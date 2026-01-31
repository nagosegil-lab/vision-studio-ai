import { NextRequest, NextResponse } from 'next/server';
import { BackgroundStyle } from '@/types';
import { agent } from '@/lib/agent/boss';
import { prisma } from '@/lib/prisma';
import { getServerUser } from '@/lib/supabase-server';
import { checkRateLimit, getRateLimitIdentifier, RATE_LIMITS } from '@/lib/rate-limit';
import { captureException, setUser, clearUser } from '@/lib/sentry';

// High-end prompts optimized for product photography with ControlNet
const STYLE_PROMPTS: Record<BackgroundStyle, string> = {
  luxury: 'Premium marble table, soft studio lighting, architectural shadows, 8k photo, professional product photography, elegant composition, high-end commercial, luxury aesthetic',
  nature: 'Forest floor, morning sunlight through leaves, organic textures, hyper-realistic, natural environment, soft focus background, professional photography, depth of field',
  minimalist: 'Clean pastel background, sharp focus, magazine aesthetic, high-end commercial, professional studio lighting, simple elegant, minimalist design, premium quality',
};

export async function POST(request: NextRequest) {
  let userId: string | undefined;
  let userEmail: string | null = null;
  let imageUrl: string | undefined;
  let style: BackgroundStyle | undefined;
  
  try {
    const body = await request.json();
    imageUrl = body.imageUrl;
    style = body.style;
    const { prompt, upscale } = body;

    const user = await getServerUser();
    if (!user) {
      // Development fallback: allow generating without auth
      if (process.env.NODE_ENV !== 'production') {
        userId = undefined;
      } else {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
    } else {
      userId = user.id;
      userEmail = user.email || null;
      // Set user context for error tracking
      setUser({ id: userId, email: userEmail || undefined });
    }

    if (!imageUrl) {
      return NextResponse.json(
        { error: 'Image URL is required' },
        { status: 400 }
      );
    }

    // Rate limiting - protect against abuse
    const identifier = getRateLimitIdentifier(request, userId);
    const rateLimitResult = checkRateLimit(identifier, RATE_LIMITS.STABILITY_AI);
    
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

    // Check user credits (production requires an authenticated user)
    if (process.env.NODE_ENV === 'production' && !userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (userId) {
      let dbUser = await prisma.user.findUnique({ where: { id: userId } });
      if (!dbUser) {
        dbUser = await prisma.user.create({
          data: { id: userId, email: userEmail, credits: 3 },
        });
      }

      if (dbUser.credits < 1) {
        return NextResponse.json({ error: 'Insufficient credits. Please purchase more credits.' }, { status: 403 });
      }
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

    // Stability AI API endpoint
    const apiKey = process.env.STABILITY_AI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Stability AI API key not configured' },
        { status: 500 }
      );
    }

    // For Image-to-Image with ControlNet (structure preservation)
    const FormData = (await import('form-data')).default;
    const formData = new FormData();
    
    formData.append('image', imageBuffer, {
      filename: 'product.png',
      contentType: 'image/png',
    });
    
    // Use provided prompt or style-based prompt
    let finalPrompt = prompt;
    if (!finalPrompt && style) {
      finalPrompt = STYLE_PROMPTS[style] || 'professional product photography';
    }
    if (!finalPrompt) {
      finalPrompt = 'professional product photography';
    }
    formData.append('text_prompts[0][text]', finalPrompt);
    formData.append('text_prompts[0][weight]', '1.0');
    
    // Negative prompt to preserve product shape
    formData.append('text_prompts[1][text]', 'blurry, distorted product, changed logo, deformed product, low quality, bad composition');
    formData.append('text_prompts[1][weight]', '-1.0');
    
    // ControlNet settings - lower image_strength = more structure preservation
    formData.append('init_image_mode', 'IMAGE_STRENGTH');
    formData.append('image_strength', '0.35'); // Preserve product shape (0.35-0.5 ideal range)
    formData.append('cfg_scale', '7');
    formData.append('samples', '1');
    formData.append('steps', upscale ? '50' : '30');
    formData.append('width', upscale ? '1024' : '512');
    formData.append('height', upscale ? '1024' : '512');

    // Get headers from form-data (includes boundary)
    const headers = {
      ...formData.getHeaders(),
      Authorization: `Bearer ${apiKey}`,
      Accept: 'application/json',
    };

    const stabilityResponse = await fetch(
      'https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/image-to-image',
      {
        method: 'POST',
        headers,
        body: formData as unknown as BodyInit, // form-data is compatible with fetch body
      }
    );

    if (!stabilityResponse.ok) {
      const errorData = await stabilityResponse.text();
      console.error('Stability AI Error:', errorData);
      return NextResponse.json(
        { error: 'Failed to process image with Stability AI' },
        { status: stabilityResponse.status }
      );
    }

    const result = await stabilityResponse.json();
    
    // Extract the image from the response
    // Stability AI returns base64 encoded image in artifacts[0].base64
    if (result.artifacts && result.artifacts.length > 0) {
      const base64Image = result.artifacts[0].base64;
      const generatedImageUrl = `data:image/png;base64,${base64Image}`;

      // Decrement user credits only after successful generation
      if (userId) {
        try {
          await prisma.user.update({
            where: { id: userId },
            data: { credits: { decrement: 1 } },
          });
        } catch (e) {
          console.error('[CREDITS] Failed to decrement credits, but image was generated:', e);
        }
      }

      // Executive Directive: Viral Growth - Generate Instagram content for Luxury style
      if (style === 'luxury' && userId) {
        try {
          // Trigger viral content generation asynchronously (don't block the response)
          agent.generateViralContent(userId, generatedImageUrl).catch(err => {
            console.error('[AGENT] Failed to generate viral content:', err);
          });
        } catch (err) {
          // Don't fail the request if viral content generation fails
          console.error('[AGENT] Error triggering viral content:', err);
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
    
    // Capture error in Sentry
    const errorObj = error instanceof Error ? error : new Error(String(error));
    captureException(errorObj, {
      endpoint: '/api/stability-ai',
      userId,
      imageUrl: imageUrl ? 'provided' : 'missing',
      style,
    });
    
    // Let the Agent handle the error autonomously
    try {
      await agent.handleError(errorObj, userId, {
        endpoint: '/api/stability-ai',
        imageUrl,
        style,
      });
    } catch (agentError) {
      console.error('[AGENT] Failed to handle error:', agentError);
      captureException(agentError instanceof Error ? agentError : new Error(String(agentError)), {
        context: 'agent_error_handling',
      });
    } finally {
      // Clear user context
      clearUser();
    }
    
    return NextResponse.json(
      { error: errorObj.message || 'An error occurred.' },
      { status: 500 }
    );
  }
}
