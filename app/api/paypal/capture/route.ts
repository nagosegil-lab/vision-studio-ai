import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const PAYPAL_API_URL = process.env.NODE_ENV === 'production' 
  ? 'https://api-m.paypal.com'
  : 'https://api-m.sandbox.paypal.com';

async function getPayPalAccessToken() {
  const clientId = process.env.PAYPAL_CLIENT_ID;
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error('PayPal credentials not configured');
  }

  const auth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

  const response = await fetch(`${PAYPAL_API_URL}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });

  const data = await response.json();
  return data.access_token;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const token = searchParams.get('token'); // PayPal order ID

    if (!token) {
      return NextResponse.redirect(new URL('/pricing?error=missing_token', request.url));
    }

    const accessToken = await getPayPalAccessToken();

    // Capture the payment
    const response = await fetch(`${PAYPAL_API_URL}/v2/checkout/orders/${token}/capture`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    });

    const captureData = await response.json();

    if (!response.ok || captureData.status !== 'COMPLETED') {
      console.error('PayPal capture error:', captureData);
      return NextResponse.redirect(new URL('/pricing?error=payment_failed', request.url));
    }

    // Extract custom data
    const customId = captureData.purchase_units?.[0]?.payments?.captures?.[0]?.custom_id 
      || captureData.purchase_units?.[0]?.custom_id;
    
    if (!customId) {
      console.error('No custom_id in PayPal response');
      return NextResponse.redirect(new URL('/pricing?error=invalid_order', request.url));
    }

    const { userId, credits } = JSON.parse(customId);

    // Add credits to user
    await prisma.user.update({
      where: { id: userId },
      data: {
        credits: {
          increment: credits,
        },
      },
    });

    // Log transaction
    await prisma.transaction.create({
      data: {
        userId,
        stripeId: token, // Using PayPal order ID
        amount: Math.round(parseFloat(captureData.purchase_units[0].payments.captures[0].amount.value) * 100),
        credits,
        status: 'completed',
      },
    });

    // Redirect to success page
    return NextResponse.redirect(new URL('/dashboard/studio?payment=success', request.url));
  } catch (error) {
    console.error('Error capturing PayPal payment:', error);
    return NextResponse.redirect(new URL('/pricing?error=capture_failed', request.url));
  }
}
