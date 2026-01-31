import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerUser } from '@/lib/supabase-server';

/**
 * Get user's images from database
 */
export async function GET(request: NextRequest) {
  try {
    const limit = parseInt(request.nextUrl.searchParams.get('limit') || '50', 10);

    const user = await getServerUser();
    if (!user) {
      // Development fallback (run without Supabase configured)
      if (process.env.NODE_ENV !== 'production') {
        return NextResponse.json({ success: true, images: [], count: 0 });
      }
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const images = await prisma.image.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
      take: limit,
      select: {
        id: true,
        originalUrl: true,
        processedUrl: true,
        style: true,
        upscaled: true,
        createdAt: true,
      },
    });

    return NextResponse.json({
      success: true,
      images,
      count: images.length,
    });
  } catch (error) {
    console.error('[API] Error fetching images:', error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Failed to fetch images',
      },
      { status: 500 }
    );
  }
}
