import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerUser } from '@/lib/supabase-server';

export async function POST(_request: NextRequest) {
  try {
    const user = await getServerUser();
    if (!user) {
      // Development fallback (run without Supabase configured)
      if (process.env.NODE_ENV !== 'production') {
        return NextResponse.json({ success: true, message: 'Supabase not configured (dev mode)' });
      }
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { id: user.id },
    });

    if (existingUser) {
      return NextResponse.json({
        success: true,
        message: 'User profile already exists',
      });
    }

    // Create new user profile with free credits (no Stripe)
    const newUser = await prisma.user.create({
      data: {
        id: user.id,
        email: user.email || null,
        credits: 50, // Free credits (Stripe not available)
      },
    });

    return NextResponse.json({
      success: true,
      user: newUser,
    });
  } catch (error) {
    console.error('Error creating user profile:', error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Failed to create profile',
      },
      { status: 500 }
    );
  }
}
