'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { 
  FiCreditCard, 
  FiZap, 
  FiCheck, 
  FiLock, 
  FiShield, 
  FiArrowRight,
  FiChevronDown,
  FiChevronUp,
  FiStar,
  FiAward,
  FiHeadphones,
  FiMail,
  FiX,
  FiFileText,
  FiCheckCircle
} from 'react-icons/fi';

type SubscriptionPlanId = 'starter' | 'pro';

interface SubscriptionPlan {
  id: SubscriptionPlanId;
  monthlyCredits: number;
  priceMonthly: number;
  label: string;
  popular?: boolean;
  features: string[];
}

const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'starter',
    monthlyCredits: 200,
    priceMonthly: 19,
    label: 'Starter',
    features: [
      '200 credits / month',
      'Watermark‑free downloads',
      'Commercial license',
      '3 background styles',
      'Email support',
      'Unused credits roll over while active',
    ],
  },
  {
    id: 'pro',
    monthlyCredits: 1000,
    priceMonthly: 49,
    label: 'Pro',
    popular: true,
    features: [
      '1000 credits / month',
      'Watermark‑free downloads',
      'Commercial license',
      '3 background styles',
      'Priority support',
      'Unused credits roll over while active',
    ],
  },
];

const paymentSteps = [
  {
    number: 1,
    title: 'Choose a plan',
    description: 'Starter or Pro subscription',
  },
  {
    number: 2,
    title: 'Complete secure checkout',
    description: 'Powered by Stripe - industry-leading security',
  },
  {
    number: 3,
    title: 'Credits monthly',
    description: 'Credits are added each billing cycle',
  },
];

const paymentFAQs = [
  {
    question: 'Is my payment secure?',
    answer: 'Yes! All payments are processed securely through Stripe, a PCI-DSS Level 1 certified payment processor. We never store or see your credit card details - everything is handled securely by Stripe.',
  },
  {
    question: 'Do credits expire?',
    answer: 'Credits roll over while your subscription is active. If you cancel, credits remain available until the end of your current billing period (then expire).',
  },
  {
    question: 'Can I get a refund?',
    answer: 'Yes! We offer a 7-day satisfaction guarantee. If you\'re not happy with our service, contact us within 7 days of purchase for a full refund, no questions asked.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit and debit cards (Visa, Mastercard, American Express) through Stripe Checkout. All transactions are encrypted and secure.',
  },
];

export default function CreditPurchase() {
  const [loading, setLoading] = useState<string | null>(null);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const { user } = useAuth();
  const router = useRouter();

  const handleSubscribe = async (plan: SubscriptionPlanId) => {
    if (!user) {
      router.push('/login?redirect=/dashboard/billing');
      return;
    }

    setLoading(plan);
    try {
      const response = await fetch(`/api/stripe/checkout?plan=${plan}`);
      if (response.status === 401) {
        router.push('/login?redirect=/dashboard/billing');
        return;
      }
      if (response.redirected) {
        window.location.href = response.url;
        return;
      }

      // If we got here, we didn't redirect (likely a config error).
      const payload = await response.json().catch(() => null);
      console.error('Subscribe failed:', payload);
      setLoading(null);
    } catch (error) {
      console.error('Subscribe error:', error);
      setLoading(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* Trust Badges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-center justify-center gap-6 p-6 bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20"
      >
        <div className="flex items-center gap-2 text-slate-300">
          <FiLock className="w-5 h-5 text-green-400" />
          <span className="text-sm font-medium">SSL Encrypted</span>
        </div>
        <div className="flex items-center gap-2 text-slate-300">
          <FiShield className="w-5 h-5 text-blue-400" />
          <span className="text-sm font-medium">Powered by Stripe</span>
        </div>
        <div className="flex items-center gap-2 text-green-400">
          <FiStar className="w-5 h-5" />
          <span className="text-sm font-semibold">7-Day Money-Back Guarantee</span>
        </div>
      </motion.div>

      {/* Pricing Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-8"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-50 mb-2">Choose Your Plan</h2>
          <p className="text-slate-400">All plans include Premium membership and commercial license</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {subscriptionPlans.map((pack, index) => (
            <motion.div
              key={pack.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className={`relative rounded-2xl border-2 transition-all ${
                pack.popular
                  ? 'border-amber-500 bg-gradient-to-br from-amber-500/20 via-amber-600/10 to-slate-900/50 shadow-xl shadow-amber-500/20'
                  : 'border-amber-500/30 bg-slate-800/30 hover:border-amber-500/50'
              }`}
            >
              {pack.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="luxury-gradient text-slate-950 text-xs px-4 py-1.5 rounded-full font-bold shadow-lg">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="p-8">
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    pack.popular 
                      ? 'bg-gradient-to-br from-amber-500/30 to-amber-600/20' 
                      : 'bg-slate-700/50'
                  }`}>
                    {pack.popular ? (
                      <FiAward className="w-6 h-6 text-amber-400" />
                    ) : (
                      <FiZap className="w-6 h-6 text-slate-400" />
                    )}
                  </div>
                  <div>
                    <h3 className={`text-xl font-bold ${pack.popular ? 'text-amber-400' : 'text-slate-50'}`}>
                      {pack.label}
                    </h3>
                    <p className="text-sm text-slate-400">{pack.monthlyCredits} credits / month</p>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <div className={`text-4xl font-bold mb-1 ${pack.popular ? 'text-amber-400' : 'text-slate-50'}`}>
                    ${pack.priceMonthly}
                  </div>
                  <div className="text-sm text-slate-400">
                    per month
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-3 mb-6">
                  {pack.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <FiCheck className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                        pack.popular ? 'text-amber-400' : 'text-green-400'
                      }`} />
                      <span className="text-sm text-slate-300">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Purchase Button */}
                <button
                  onClick={() => handleSubscribe(pack.id)}
                  disabled={loading !== null}
                  className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                    pack.popular
                      ? 'luxury-gradient text-slate-950 hover:opacity-90 shadow-lg shadow-amber-500/20'
                      : 'bg-slate-700 text-slate-50 hover:bg-slate-600'
                  } ${loading !== null ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {loading === pack.id ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></span>
                      Processing...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <FiCreditCard className="w-5 h-5" />
                      Subscribe Now
                    </span>
                  )}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Secure Payment Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="bg-gradient-to-r from-green-900/20 via-green-800/10 to-green-900/20 backdrop-blur-sm rounded-2xl border border-green-500/20 p-6"
      >
        <div className="flex flex-wrap items-center justify-center gap-8">
          <div className="flex items-center gap-3">
            <FiShield className="w-6 h-6 text-green-400" />
            <div>
              <div className="text-sm font-semibold text-slate-50">PCI-DSS Compliant</div>
              <div className="text-xs text-slate-400">Level 1 Certified</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <FiLock className="w-6 h-6 text-blue-400" />
            <div>
              <div className="text-sm font-semibold text-slate-50">SSL Encrypted</div>
              <div className="text-xs text-slate-400">256-bit Security</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <FiCheckCircle className="w-6 h-6 text-amber-400" />
            <div>
              <div className="text-sm font-semibold text-slate-50">Stripe Verified</div>
              <div className="text-xs text-slate-400">Trusted by Millions</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 3-Step Process Infographic */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-8"
      >
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-slate-50 mb-2">How to Get Your Commercial Photos</h2>
          <p className="text-slate-400">Simple 3-step process to start creating</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {[
            { number: 1, title: 'Choose a plan', description: 'Starter or Pro subscription' },
            { number: 2, title: 'Secure checkout', description: 'Complete payment via Stripe' },
            { number: 3, title: 'Credits monthly', description: 'Credits added each billing cycle' },
          ].map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-amber-500/20 to-amber-600/10 flex items-center justify-center">
                  <span className="text-3xl font-bold text-amber-400">{step.number}</span>
                </div>
                <h3 className="font-semibold text-slate-50 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-400">{step.description}</p>
              </div>
              {index < 2 && (
                <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                  <FiArrowRight className="w-6 h-6 text-amber-400" />
                </div>
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Business Guarantee Box */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="bg-gradient-to-br from-amber-900/20 via-amber-800/10 to-amber-900/20 backdrop-blur-sm rounded-2xl border border-amber-500/30 p-8"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/30 to-amber-600/20 flex items-center justify-center">
            <FiStar className="w-5 h-5 text-amber-400" />
          </div>
          <h2 className="text-2xl font-bold text-slate-50">Business Guarantee</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
            <div className="flex items-start gap-3 mb-3">
              <FiCheckCircle className="w-6 h-6 text-green-400 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-slate-50 mb-2">Commercial License</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  You own 100% of the rights to every image generated. Use them for any commercial purpose.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
            <div className="flex items-start gap-3 mb-3">
              <FiCheckCircle className="w-6 h-6 text-blue-400 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-slate-50 mb-2">No Hidden Fees</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Monthly subscription. Cancel anytime. Credits roll over while active.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
            <div className="flex items-start gap-3 mb-3">
              <FiCheckCircle className="w-6 h-6 text-amber-400 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-slate-50 mb-2">Refund Policy</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  7-day money-back guarantee if you are not satisfied with the quality. No questions asked.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* How It Works */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-8"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center">
            <FiArrowRight className="w-5 h-5 text-blue-400" />
          </div>
          <h2 className="text-2xl font-bold text-slate-50">How It Works</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {paymentSteps.map((step, index) => (
            <div
              key={index}
              className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-amber-400 font-bold">{step.number}</span>
                </div>
                <h3 className="font-semibold text-slate-50">{step.title}</h3>
              </div>
              <p className="text-sm text-slate-400">{step.description}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Security & Privacy */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-br from-slate-900/50 via-slate-800/30 to-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-8"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500/20 to-green-600/10 flex items-center justify-center">
            <FiShield className="w-5 h-5 text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-slate-50">Security & Privacy</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
            <div className="flex items-center gap-3 mb-3">
              <FiLock className="w-5 h-5 text-green-400" />
              <h3 className="font-semibold text-slate-50">Secure Payments</h3>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              We never store your credit card details. All payments are processed securely through Stripe, 
              a PCI-DSS Level 1 certified payment processor trusted by millions of businesses worldwide.
            </p>
          </div>

          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
            <div className="flex items-center gap-3 mb-3">
              <FiShield className="w-5 h-5 text-blue-400" />
              <h3 className="font-semibold text-slate-50">Private Images</h3>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Your uploaded images are private and secure. We never share, sell, or use your images for 
              any purpose other than processing your requests. All images are encrypted in transit and at rest.
            </p>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-800">
          <div className="flex items-start gap-3">
            <FiStar className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-slate-50 mb-1">Commercial License</h3>
              <p className="text-sm text-slate-400">
                All images generated through Vision Studio AI are yours to use commercially. 
                You own full rights to use them for marketing, e-commerce, advertising, and any other business purpose.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Payment FAQ */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-8"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/10 flex items-center justify-center">
            <FiHeadphones className="w-5 h-5 text-purple-400" />
          </div>
          <h2 className="text-2xl font-bold text-slate-50">Payment FAQ</h2>
        </div>

        <div className="space-y-4">
          {paymentFAQs.map((faq, index) => {
            const isOpen = openFAQ === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="bg-slate-800/50 rounded-xl border border-slate-700/50 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFAQ(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-800/70 transition"
                >
                  <span className="font-semibold text-slate-50 pr-4">{faq.question}</span>
                  {isOpen ? (
                    <FiChevronUp className="w-5 h-5 text-amber-400 flex-shrink-0" />
                  ) : (
                    <FiChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6"
                  >
                    <p className="text-slate-400 leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Payment Methods */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="text-center p-6 bg-slate-900/50 backdrop-blur-sm rounded-xl border border-amber-500/20"
      >
        <p className="text-sm text-slate-400 mb-3">Accepted Payment Methods</p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <div className="text-xs text-slate-500 bg-slate-800/50 px-4 py-2 rounded-lg border border-slate-700/50">
            Visa
          </div>
          <div className="text-xs text-slate-500 bg-slate-800/50 px-4 py-2 rounded-lg border border-slate-700/50">
            Mastercard
          </div>
          <div className="text-xs text-slate-500 bg-slate-800/50 px-4 py-2 rounded-lg border border-slate-700/50">
            American Express
          </div>
          <div className="text-xs text-slate-500 bg-slate-800/50 px-4 py-2 rounded-lg border border-slate-700/50">
            Stripe Secure
          </div>
        </div>
      </motion.div>

      {/* Terms & Privacy & Contact */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65 }}
        className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-8"
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <button
              onClick={() => setShowTermsModal(true)}
              className="flex items-center gap-2 text-slate-400 hover:text-amber-400 transition text-sm"
            >
              <FiFileText className="w-4 h-4" />
              Terms & Privacy
            </button>
            <a
              href="mailto:support@visionstudio.ai"
              className="flex items-center gap-2 text-slate-400 hover:text-amber-400 transition text-sm"
            >
              <FiMail className="w-4 h-4" />
              Talk to a Human
            </a>
          </div>
          <div className="text-sm text-slate-500">
            Questions? We're here to help
          </div>
        </div>
      </motion.div>

      {/* Terms & Privacy Modal */}
      {showTermsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 rounded-2xl border border-amber-500/20 p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-50">Terms & Privacy</h2>
              <button
                onClick={() => setShowTermsModal(false)}
                className="text-slate-400 hover:text-slate-200 transition"
              >
                <FiX className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-6 text-slate-300">
              <div>
                <h3 className="font-semibold text-slate-50 mb-2 flex items-center gap-2">
                  <FiShield className="w-5 h-5 text-green-400" />
                  Image Processing
                </h3>
                <p className="text-sm leading-relaxed">
                  We use Stability AI for processing your images. All processing is done securely and your original photos are automatically deleted after 24 hours to ensure privacy.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-50 mb-2 flex items-center gap-2">
                  <FiLock className="w-5 h-5 text-blue-400" />
                  Data Privacy
                </h3>
                <p className="text-sm leading-relaxed">
                  We never sell your data. Your uploaded images are private and secure. We only use your images for processing your requests and they are deleted after 24 hours.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-50 mb-2 flex items-center gap-2">
                  <FiCheckCircle className="w-5 h-5 text-amber-400" />
                  Commercial License & Ownership
                </h3>
                <p className="text-sm leading-relaxed">
                  You own 100% of the rights to every image generated through Vision Studio AI. As per our terms of service, you have full copyright ownership and can use the images for any commercial purpose including marketing, e-commerce, advertising, and any other business use.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-50 mb-2 flex items-center gap-2">
                  <FiCreditCard className="w-5 h-5 text-purple-400" />
                  Payment Security
                </h3>
                <p className="text-sm leading-relaxed">
                  All payments are processed securely through Stripe. We never store or see your credit card details. Stripe is PCI-DSS Level 1 certified, the highest level of certification in the payments industry.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-50 mb-2 flex items-center gap-2">
                  <FiStar className="w-5 h-5 text-yellow-400" />
                  Refund Policy
                </h3>
                <p className="text-sm leading-relaxed">
                  We offer a 7-day money-back guarantee. If you're not satisfied with our service, contact us within 7 days of purchase for a full refund, no questions asked.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800">
              <a
                href="mailto:support@visionstudio.ai"
                className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 transition"
              >
                <FiMail className="w-4 h-4" />
                Contact Support
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
