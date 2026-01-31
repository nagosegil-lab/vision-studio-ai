'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { FiCheck, FiShield, FiArrowLeft } from 'react-icons/fi';
import Link from 'next/link';

declare global {
  interface Window {
    paypal?: {
      Buttons: (config: {
        createOrder: () => Promise<string>;
        onApprove: (data: { orderID: string }) => Promise<void>;
        onError: (err: Error) => void;
        style?: {
          color?: string;
          shape?: string;
          label?: string;
          height?: number;
        };
      }) => {
        render: (selector: string) => void;
      };
    };
  }
}

const PACKAGES = {
  starter: { 
    credits: 200, 
    price: 19, 
    name: 'Starter Package',
    features: ['200 credits', 'No watermark', 'Priority queue', 'Email support']
  },
  pro: { 
    credits: 1000, 
    price: 49, 
    name: 'Pro Package',
    features: ['1000 credits', 'No watermark', 'Fastest queue', 'Priority support']
  },
};

export default function CheckoutPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const plan = searchParams.get('plan') as 'starter' | 'pro';
  const packageInfo = plan ? PACKAGES[plan] : null;

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      router.push('/login?redirect=/checkout?plan=' + plan);
      return;
    }

    if (!packageInfo) {
      router.push('/pricing');
      return;
    }

    // Load PayPal SDK
    const script = document.createElement('script');
    script.src = `https://www.paypal.com/sdk/js?client-id=${process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID}&currency=USD`;
    script.async = true;
    script.onload = () => {
      setLoading(false);
      renderPayPalButtons();
    };
    script.onerror = () => {
      setError('Failed to load PayPal');
      setLoading(false);
    };
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, [user, authLoading, plan, packageInfo, router]);

  const renderPayPalButtons = () => {
    if (!window.paypal) return;

    window.paypal.Buttons({
      createOrder: async () => {
        const response = await fetch('/api/paypal/create-order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ plan }),
        });
        const data = await response.json();
        if (data.error) throw new Error(data.error);
        return data.orderId;
      },
      onApprove: async (data) => {
        // Redirect to capture endpoint
        window.location.href = `/api/paypal/capture?token=${data.orderID}`;
      },
      onError: (err) => {
        console.error('PayPal error:', err);
        setError('Payment failed. Please try again.');
      },
      style: {
        color: 'gold',
        shape: 'rect',
        label: 'paypal',
        height: 50,
      },
    }).render('#paypal-button-container');
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!packageInfo) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50 py-12 px-4">
      <div className="max-w-lg mx-auto">
        <Link 
          href="/pricing" 
          className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-8"
        >
          <FiArrowLeft className="w-4 h-4" />
          Back to Pricing
        </Link>

        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-8 text-white">
            <h1 className="text-2xl font-bold">{packageInfo.name}</h1>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold">${packageInfo.price}</span>
              <span className="text-blue-200">one-time</span>
            </div>
            <p className="mt-2 text-blue-100">{packageInfo.credits} credits</p>
          </div>

          {/* Features */}
          <div className="px-6 py-6 border-b border-slate-100">
            <h3 className="font-semibold text-slate-900 mb-4">What's included:</h3>
            <ul className="space-y-3">
              {packageInfo.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-slate-600">
                  <FiCheck className="w-5 h-5 text-green-500 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* PayPal Button */}
          <div className="px-6 py-6">
            {error && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}

            <div id="paypal-button-container" className="min-h-[50px]"></div>

            {/* Security Badge */}
            <div className="mt-6 flex items-center justify-center gap-2 text-slate-500 text-sm">
              <FiShield className="w-4 h-4" />
              <span>Secure payment via PayPal</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
