import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerUser } from '@/lib/supabase-server';

/**
 * Get user credits from database
 * Used to sync credits store with database
 */
export async function GET(request: NextRequest) {
  try {
    const user = await getServerUser();
    if (!user) {
      // Development fallback (run without Supabase configured)
      if (process.env.NODE_ENV !== 'production') {
        return NextResponse.json({ credits: 3, isPremium: false });
      }
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userIdParam = request.nextUrl.searchParams.get('userId');
    if (userIdParam && userIdParam !== user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    let dbUser = await prisma.user.findUnique({
      where: { id: user.id },
      select: {
        credits: true,
        email: true,
        subscriptionStatus: true,
        subscriptionCurrentPeriodEnd: true,
      },
    });

    if (!dbUser) {
      dbUser = await prisma.user.create({
        data: {
          id: user.id,
          email: user.email || null,
          credits: 3,
        },
        select: {
          credits: true,
          email: true,
          subscriptionStatus: true,
          subscriptionCurrentPeriodEnd: true,
        },
      });
    }

    const subscriptionActive =
      dbUser.subscriptionStatus === 'active' ||
      (dbUser.subscriptionStatus === 'trialing' && !!dbUser.subscriptionCurrentPeriodEnd);

    // Legacy premium: completed transactions (one-time packs) or credits > 3
    const transactions = await prisma.transaction.findMany({
      where: { userId: user.id, status: 'completed' },
      take: 1,
    });

    const isPremium = subscriptionActive || transactions.length > 0 || dbUser.credits > 3;

    return NextResponse.json({
      credits: dbUser.credits,
      isPremium,
    });
  } catch (error) {
    console.error('[API] Error fetching user credits:', error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Failed to fetch credits',
      },
      { status: 500 }
    );
  }
}
