import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { prisma } from '@/lib/prisma';
import { getServerUser } from '@/lib/supabase-server';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
});

const PRICE_IDS = {
  starter: process.env.STRIPE_PRICE_STARTER_MONTHLY,
  pro: process.env.STRIPE_PRICE_PRO_MONTHLY,
} as const;

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const plan = (searchParams.get('plan') || '').toLowerCase() as 'starter' | 'pro' | '';
    const credits = parseInt(searchParams.get('credits') || '0'); // legacy packs

    const origin = request.nextUrl.origin;
    const user = await getServerUser();
    if (!user) {
      return NextResponse.redirect(`${origin}/login?redirect=/pricing`);
    }

    // Ensure user exists in DB
    await prisma.user.upsert({
      where: { id: user.id },
      update: { email: user.email || null },
      create: { id: user.id, email: user.email || null, credits: 3 },
    });

    // Subscription checkout (preferred)
    if (plan === 'starter' || plan === 'pro') {
      const priceId = PRICE_IDS[plan];
      if (!priceId) {
        return NextResponse.json(
          { error: `Missing Stripe price id for plan "${plan}". Set STRIPE_PRICE_${plan.toUpperCase()}_MONTHLY.` },
          { status: 500 }
        );
      }

      const dbUser = await prisma.user.findUnique({
        where: { id: user.id },
        select: { stripeCustomerId: true, email: true },
      });

      const customerId =
        dbUser?.stripeCustomerId ||
        (
          await stripe.customers.create({
            email: dbUser?.email || user.email || undefined,
            metadata: { userId: user.id },
          })
        ).id;

      if (!dbUser?.stripeCustomerId) {
        await prisma.user.update({
          where: { id: user.id },
          data: { stripeCustomerId: customerId },
        });
      }

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        mode: 'subscription',
        customer: customerId,
        line_items: [{ price: priceId, quantity: 1 }],
        metadata: {
          userId: user.id,
          plan,
          monthlyCredits: plan === 'starter' ? '200' : '1000',
        },
        success_url: `${origin}/dashboard/billing?success=true`,
        cancel_url: `${origin}/dashboard/billing?canceled=true`,
      });

      return NextResponse.redirect(session.url!);
    }

    // Legacy credit-pack checkout (kept for backward compatibility)
    if (!Number.isFinite(credits) || credits <= 0) {
      return NextResponse.json({ error: 'Missing plan' }, { status: 400 });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `Credit Pack - ${credits} Credits`,
              description: 'Credits for AI product photography transformation. Upgrade to Premium for watermark-free downloads.',
            },
            unit_amount: credits === 20 ? 1900 : credits === 100 ? 4900 : 0,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      metadata: {
        credits: credits.toString(),
        userId: user.id,
      },
      success_url: `${origin}/dashboard/billing?success=true&credits=${credits}`,
      cancel_url: `${origin}/dashboard/billing?canceled=true`,
    });

    return NextResponse.redirect(session.url!);
  } catch (error) {
    console.error('Stripe Error:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
