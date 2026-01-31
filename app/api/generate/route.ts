import { NextRequest, NextResponse } from 'next/server';
import { BackgroundStyle } from '@/types';
import { prisma } from '@/lib/prisma';
import { getServerUser } from '@/lib/supabase-server';
import { checkRateLimit, getRateLimitIdentifier, RATE_LIMITS } from '@/lib/rate-limit';

interface GenerateRequest {
  imageUrl: string;
  style: BackgroundStyle;
  upscale?: boolean;
}

// High-end prompts optimized for product photography with ControlNet
const STYLE_PROMPTS: Record<BackgroundStyle, string> = {
  luxury: 'Premium marble table, soft studio lighting, architectural shadows, 8k photo, professional product photography, elegant composition, high-end commercial, luxury aesthetic',
  nature: 'Forest floor, morning sunlight through leaves, organic textures, hyper-realistic, natural environment, soft focus background, professional photography, depth of field',
  minimalist: 'Clean pastel background, sharp focus, magazine aesthetic, high-end commercial, professional studio lighting, simple elegant, minimalist design, premium quality',
};

export async function POST(request: NextRequest) {
  try {
    const { imageUrl, style, upscale = false }: GenerateRequest = await request.json();

    const user = await getServerUser();
    if (!user) {
      if (process.env.NODE_ENV !== 'production') {
        // allow dev runs without auth
      } else {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
    }

    // Validate inputs
    if (!imageUrl) {
      return NextResponse.json(
        { error: 'Image URL is required' },
        { status: 400 }
      );
    }

    if (!style || !STYLE_PROMPTS[style]) {
      return NextResponse.json(
        { error: 'Valid style is required (luxury, nature, minimalist)' },
        { status: 400 }
      );
    }

    // Rate limiting - protect against abuse
    const identifier = getRateLimitIdentifier(request, user?.id);
    const rateLimitResult = checkRateLimit(identifier, RATE_LIMITS.GENERATE);
    
    if (!rateLimitResult.success) {
      return NextResponse.json(
        {
          error: 'Rate limit exceeded. Please try again later.',
          retryAfter: Math.ceil((rateLimitResult.resetAt - Date.now()) / 1000),
        },
        {
          status: 429,
          headers: {
            'X-RateLimit-Limit': rateLimitResult.limit.toString(),
            'X-RateLimit-Remaining': rateLimitResult.remaining.toString(),
            'X-RateLimit-Reset': new Date(rateLimitResult.resetAt).toISOString(),
            'Retry-After': Math.ceil((rateLimitResult.resetAt - Date.now()) / 1000).toString(),
          },
        }
      );
    }

    if (process.env.NODE_ENV === 'production' && !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (user) {
      let dbUser = await prisma.user.findUnique({ where: { id: user.id } });
      if (!dbUser) {
        dbUser = await prisma.user.create({
          data: { id: user.id, email: user.email || null, credits: 3 },
        });
      }
      if (dbUser.credits < 1) {
        return NextResponse.json({ error: 'Insufficient credits. Please purchase more credits.' }, { status: 403 });
      }
    }

    // Stability AI API key
    const apiKey = process.env.STABILITY_AI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Stability AI API key not configured' },
        { status: 500 }
      );
    }

    // Convert base64 to buffer if needed
    let imageBuffer: Buffer;
    if (imageUrl.startsWith('data:image')) {
      const base64Data = imageUrl.split(',')[1];
      imageBuffer = Buffer.from(base64Data, 'base64');
    } else {
      const response = await fetch(imageUrl);
      const arrayBuffer = await response.arrayBuffer();
      imageBuffer = Buffer.from(arrayBuffer);
    }

    // Validate image buffer
    if (!imageBuffer || imageBuffer.length === 0) {
      return NextResponse.json(
        { error: 'Invalid image data' },
        { status: 400 }
      );
    }

    // Prepare FormData for Stability AI API
    const FormData = (await import('form-data')).default;
    const formData = new FormData();

    formData.append('image', imageBuffer, {
      filename: 'product.png',
      contentType: 'image/png',
    });
    
    // Use high-end prompt for the selected style
    const prompt = STYLE_PROMPTS[style];
    formData.append('text_prompts[0][text]', prompt);
    formData.append('text_prompts[0][weight]', '1.0');
    
    // Negative prompt to preserve product shape
    formData.append('text_prompts[1][text]', 'blurry, distorted product, changed logo, deformed product, low quality, bad composition');
    formData.append('text_prompts[1][weight]', '-1.0');
    
    // ControlNet settings to preserve product structure
    formData.append('init_image_mode', 'IMAGE_STRENGTH');
    formData.append('image_strength', '0.35'); // Lower = more structure preservation (0.35-0.5 ideal)
    
    // Quality settings
    formData.append('cfg_scale', '7');
    formData.append('samples', '1');
    formData.append('steps', upscale ? '50' : '30');
    
    // Dimensions (upscale for higher quality)
    if (upscale) {
      formData.append('width', '1024');
      formData.append('height', '1024');
    } else {
      formData.append('width', '512');
      formData.append('height', '512');
    }

    // Get headers from form-data
    const headers = {
      ...formData.getHeaders(),
      Authorization: `Bearer ${apiKey}`,
      Accept: 'application/json',
    };

    // Call Stability AI API
    const stabilityResponse = await fetch(
      'https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/image-to-image',
      {
        method: 'POST',
        headers,
        body: formData as unknown as BodyInit,
      }
    );

    if (!stabilityResponse.ok) {
      const errorData = await stabilityResponse.text();
      console.error('Stability AI Error:', errorData);
      
      // Don't charge credits if API call failed
      return NextResponse.json(
        { error: 'Failed to process image with Stability AI. Please try again.' },
        { status: stabilityResponse.status }
      );
    }

    const result = await stabilityResponse.json();

    // Extract the generated image
    if (result.artifacts && result.artifacts.length > 0) {
      const base64Image = result.artifacts[0].base64;
      const generatedImageUrl = `data:image/png;base64,${base64Image}`;

      // Decrement user credits only after successful generation
      if (user) {
        try {
          await prisma.user.update({
            where: { id: user.id },
            data: { credits: { decrement: 1 } },
          });
        } catch (e) {
          console.error('[CREDITS] Failed to decrement credits, but image was generated:', e);
        }
      }

      return NextResponse.json({
        success: true,
        imageUrl: generatedImageUrl,
      });
    }

    return NextResponse.json(
      { error: 'No image returned from Stability AI' },
      { status: 500 }
    );
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { 
        error: error instanceof Error ? error.message : 'An error occurred while processing the image' 
      },
      { status: 500 }
    );
  }
}
