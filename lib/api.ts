import { BackgroundStyle } from '@/types';

interface ApiResponse {
  success: boolean;
  imageUrl?: string;
  error?: string;
}

// High-end prompts optimized for product photography
const STYLE_PROMPTS: Record<BackgroundStyle, string> = {
  luxury: 'Premium marble table, soft studio lighting, architectural shadows, 8k photo, professional product photography, elegant composition, high-end commercial, luxury aesthetic',
  nature: 'Forest floor, morning sunlight through leaves, organic textures, hyper-realistic, natural environment, soft focus background, professional photography, depth of field',
  minimalist: 'Clean pastel background, sharp focus, magazine aesthetic, high-end commercial, professional studio lighting, simple elegant, minimalist design, premium quality',
};

export async function generateProductImage(
  imageUrl: string,
  style: BackgroundStyle,
  upscale: boolean = false
): Promise<ApiResponse> {
  try {
    const response = await fetch('/api/stability-ai', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        imageUrl,
        prompt: STYLE_PROMPTS[style],
        style,
        upscale,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: data.error || 'Failed to process image',
      };
    }

    return {
      success: true,
      imageUrl: data.imageUrl,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'An error occurred',
    };
  }
}
