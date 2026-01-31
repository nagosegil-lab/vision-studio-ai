import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { headers } from 'next/headers';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

const MONTHLY_CREDITS_BY_PLAN: Record<string, number> = {
  starter: 200,
  pro: 1000,
};

const MONTHLY_CREDITS_BY_PRICE_ID: Record<string, number> = {
  [process.env.STRIPE_PRICE_STARTER_MONTHLY || '']: 200,
  [process.env.STRIPE_PRICE_PRO_MONTHLY || '']: 1000,
};

export async function POST(request: NextRequest) {
  const body = await request.text();
  const headersList = headers();
  const signature = headersList.get('stripe-signature');

  if (!signature) {
    return NextResponse.json(
      { error: 'No signature' },
      { status: 400 }
    );
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    console.error('Webhook signature verification failed:', err);
    return NextResponse.json(
      { error: 'Webhook signature verification failed' },
      { status: 400 }
    );
  }

  const { prisma } = await import('@/lib/prisma');

  // Subscription: link user <-> Stripe customer/subscription
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;

    try {
      const userId = session.metadata?.userId || undefined;
      const customerId = typeof session.customer === 'string' ? session.customer : undefined;
      const subscriptionId =
        typeof session.subscription === 'string' ? session.subscription : undefined;
      const customerEmail = session.customer_email || session.customer_details?.email || undefined;
      const mode = session.mode;

      // If this is a subscription checkout, we only attach Stripe ids (credits are granted via invoice.paid).
      if (mode === 'subscription' && (userId || customerEmail) && customerId) {
        const plan = session.metadata?.plan || undefined;
        const monthlyCredits =
          (plan && MONTHLY_CREDITS_BY_PLAN[plan]) ||
          (session.metadata?.monthlyCredits ? parseInt(session.metadata.monthlyCredits, 10) : undefined);

        const subscription = subscriptionId
          ? await stripe.subscriptions.retrieve(subscriptionId)
          : null;

        const whereUser = userId ? { id: userId } : { email: customerEmail! };
        const updateResult = await prisma.user.updateMany({
          where: whereUser as { id: string } | { email: string },
          data: {
            stripeCustomerId: customerId,
            stripeSubscriptionId: subscriptionId || null,
            subscriptionStatus: subscription?.status || 'active',
            subscriptionCurrentPeriodEnd: subscription
              ? new Date(subscription.current_period_end * 1000)
              : undefined,
            monthlyCredits: Number.isFinite(monthlyCredits) ? monthlyCredits : null,
            email: customerEmail || undefined,
          },
        });

        if (updateResult.count === 0) {
          console.warn('checkout.session.completed(subscription): user not found', {
            userId,
            customerEmail,
            customerId,
          });
        }

        return NextResponse.json({ received: true });
      }

      // Legacy one-time credit pack
      if (mode === 'payment') {
        const creditsParam = session.metadata?.credits;
        const creditsFromMeta = creditsParam ? parseInt(creditsParam, 10) : NaN;

        let credits = Number.isFinite(creditsFromMeta) ? creditsFromMeta : 0;
        if (!credits && session.amount_total) {
          credits = session.amount_total === 1900 ? 20 : session.amount_total === 4900 ? 100 : 0;
        }

        if (!credits) return NextResponse.json({ received: true });

        if (userId) {
          await prisma.user.upsert({
            where: { id: userId },
            update: { credits: { increment: credits }, email: customerEmail || undefined },
            create: { id: userId, email: customerEmail || null, credits },
          });

          await prisma.transaction.create({
            data: {
              userId,
              stripeId: session.id,
              amount: session.amount_total || 0,
              credits,
              status: 'completed',
            },
          });
        }
      }
    } catch (error) {
      console.error('Error processing webhook (checkout.session.completed):', error);
    }
  }

  // Subscription billing: add monthly credits on successful payment (rollover by increment)
  if (event.type === 'invoice.paid') {
    const invoice = event.data.object as Stripe.Invoice;

    try {
      const customerId = typeof invoice.customer === 'string' ? invoice.customer : undefined;
      const subscriptionId =
        typeof invoice.subscription === 'string' ? invoice.subscription : undefined;
      if (!customerId || !subscriptionId) return NextResponse.json({ received: true });

      const sub = await stripe.subscriptions.retrieve(subscriptionId);
      const priceId = sub.items.data[0]?.price?.id;
      const monthlyCredits =
        (priceId && MONTHLY_CREDITS_BY_PRICE_ID[priceId]) || undefined;

      if (!monthlyCredits) {
        console.warn('invoice.paid: unknown subscription price id', priceId);
        return NextResponse.json({ received: true });
      }

      const user = await prisma.user.findFirst({
        where: { stripeCustomerId: customerId },
        select: { id: true },
      });
      if (!user) return NextResponse.json({ received: true });

      await prisma.user.update({
        where: { id: user.id },
        data: {
          credits: { increment: monthlyCredits },
          monthlyCredits,
          stripeSubscriptionId: subscriptionId,
          subscriptionStatus: sub.status,
          subscriptionCurrentPeriodEnd: new Date(sub.current_period_end * 1000),
        },
      });

      // Record transaction for bookkeeping (credits granted this cycle)
      await prisma.transaction.create({
        data: {
          userId: user.id,
          stripeId: invoice.id,
          amount: invoice.amount_paid || 0,
          credits: monthlyCredits,
          status: 'completed',
        },
      });
    } catch (error) {
      console.error('Error processing webhook (invoice.paid):', error);
    }
  }

  // Subscription ended: credits expire at end of active period (Stripe emits deleted when ended)
  if (event.type === 'customer.subscription.deleted') {
    const sub = event.data.object as Stripe.Subscription;
    try {
      const customerId = typeof sub.customer === 'string' ? sub.customer : undefined;
      if (!customerId) return NextResponse.json({ received: true });

      const user = await prisma.user.findFirst({
        where: { stripeCustomerId: customerId },
        select: { id: true },
      });
      if (!user) return NextResponse.json({ received: true });

      await prisma.user.update({
        where: { id: user.id },
        data: {
          subscriptionStatus: sub.status,
          stripeSubscriptionId: null,
          subscriptionCurrentPeriodEnd: new Date(sub.current_period_end * 1000),
          // expire remaining credits only after the active period ends
          ...(sub.current_period_end * 1000 <= Date.now()
            ? { credits: 0, monthlyCredits: null }
            : {}),
        },
      });
    } catch (error) {
      console.error('Error processing webhook (customer.subscription.deleted):', error);
    }
  }

  // Subscription updated: keep status/period end in sync (e.g. cancel_at_period_end, past_due, etc.)
  if (event.type === 'customer.subscription.updated') {
    const sub = event.data.object as Stripe.Subscription;
    try {
      const customerId = typeof sub.customer === 'string' ? sub.customer : undefined;
      if (!customerId) return NextResponse.json({ received: true });

      const user = await prisma.user.findFirst({
        where: { stripeCustomerId: customerId },
        select: { id: true },
      });
      if (!user) return NextResponse.json({ received: true });

      await prisma.user.update({
        where: { id: user.id },
        data: {
          stripeSubscriptionId: sub.id,
          subscriptionStatus: sub.status,
          subscriptionCurrentPeriodEnd: new Date(sub.current_period_end * 1000),
          ...(sub.status === 'canceled' && sub.current_period_end * 1000 <= Date.now()
            ? { credits: 0, monthlyCredits: null }
            : {}),
        },
      });
    } catch (error) {
      console.error('Error processing webhook (customer.subscription.updated):', error);
    }
  }

  // Subscription invoice failed: mark status (credits are not granted)
  if (event.type === 'invoice.payment_failed') {
    const invoice = event.data.object as Stripe.Invoice;
    try {
      const customerId = typeof invoice.customer === 'string' ? invoice.customer : undefined;
      const subscriptionId =
        typeof invoice.subscription === 'string' ? invoice.subscription : undefined;
      if (!customerId || !subscriptionId) return NextResponse.json({ received: true });

      const user = await prisma.user.findFirst({
        where: { stripeCustomerId: customerId },
        select: { id: true },
      });
      if (!user) return NextResponse.json({ received: true });

      await prisma.user.update({
        where: { id: user.id },
        data: {
          stripeSubscriptionId: subscriptionId,
          subscriptionStatus: 'past_due',
        },
      });
    } catch (error) {
      console.error('Error processing webhook (invoice.payment_failed):', error);
    }
  }

  return NextResponse.json({ received: true });
}
