'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import CreditPurchase from '@/components/CreditPurchase';
import { useCredits } from '@/store/creditsStore';
import { useAuth } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';

function BillingContent() {
  const searchParams = useSearchParams();
  const [showSuccess, setShowSuccess] = useState(false);
  const { user } = useAuth();

  // Handle Stripe payment success
  useEffect(() => {
    const success = searchParams.get('success');

    if (success === 'true') {
      // Reload credits from database to sync (if user is logged in)
      if (user?.id) {
        fetch('/api/user/credits')
          .then((res) => res.json())
          .then((data) => {
            if (data.credits !== undefined) {
              useCredits.getState().setCredits(data.credits);
              useCredits.getState().setPremium(data.isPremium || false);
            }
          })
          .catch((err) => console.error('Failed to sync credits:', err));
      }

      // Show success message
      setShowSuccess(true);

      // Clean URL
      window.history.replaceState({}, '', '/dashboard/billing');

      // Hide success message after 5 seconds
      setTimeout(() => setShowSuccess(false), 5000);
    }
  }, [searchParams, user]);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-50 mb-2">Billing & Credits</h1>
        <p className="text-slate-400">Subscribe securely and unlock Premium features. All payments are processed through Stripe.</p>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="mb-6 p-4 bg-green-900/20 border border-green-500/30 rounded-xl text-green-400 flex items-center gap-3"
        >
          <FiCheckCircle className="w-5 h-5 flex-shrink-0" />
          <div>
            <div className="font-semibold">Subscription activated!</div>
            <div className="text-sm text-green-300">Your Premium access is enabled. Your credits will sync automatically.</div>
          </div>
        </motion.div>
      )}

      <CreditPurchase />
    </div>
  );
}

export default function BillingPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center h-64">
        <div className="text-slate-400">Loading...</div>
      </div>
    }>
      <BillingContent />
    </Suspense>
  );
}
