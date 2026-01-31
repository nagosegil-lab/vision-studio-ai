import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerUser } from '@/lib/supabase-server';

/**
 * Save processed image to database
 */
export async function POST(request: NextRequest) {
  try {
    const user = await getServerUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { originalUrl, processedUrl, style, upscaled } = (await request.json()) as {
      originalUrl?: unknown;
      processedUrl?: unknown;
      style?: unknown;
      upscaled?: unknown;
    };

    if (typeof originalUrl !== 'string' || typeof processedUrl !== 'string') {
      return NextResponse.json(
        { error: 'Missing required fields: originalUrl, processedUrl' },
        { status: 400 }
      );
    }

    // Ensure user exists in DB
    const dbUser = await prisma.user.findUnique({ where: { id: user.id } });
    if (!dbUser) {
      await prisma.user.create({
        data: {
          id: user.id,
          email: user.email || null,
          credits: 3,
        },
      });
    }

    const image = await prisma.image.create({
      data: {
        userId: user.id,
        originalUrl,
        processedUrl,
        style: typeof style === 'string' ? style : 'luxury',
        upscaled: typeof upscaled === 'boolean' ? upscaled : false,
      },
    });

    return NextResponse.json({
      success: true,
      image: {
        id: image.id,
        originalUrl: image.originalUrl,
        processedUrl: image.processedUrl,
        style: image.style,
        upscaled: image.upscaled,
        createdAt: image.createdAt,
      },
    });
  } catch (error) {
    console.error('[API] Error saving image:', error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Failed to save image',
      },
      { status: 500 }
    );
  }
}
