'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiCheck, FiCreditCard, FiZap } from 'react-icons/fi';
import { pricingTiers } from '@/lib/marketing';

export default function PricingSection({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <section id="pricing" className="py-20 bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/20 to-amber-600/20 border border-amber-500/30 backdrop-blur-sm mb-6">
            <FiCreditCard className="w-4 h-4 text-amber-300" />
            <span className="text-sm font-semibold text-amber-300">Pricing</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-50">
            Simple pricing for{' '}
            <span className="luxury-gradient bg-clip-text text-transparent">real output</span>
          </h2>
          <p className="mt-3 text-lg text-slate-300 max-w-2xl mx-auto">
            Start free, then buy credits when you’re ready for watermark‑free downloads and faster throughput.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className={`relative rounded-3xl border backdrop-blur-sm overflow-hidden ${
                tier.highlight
                  ? 'border-amber-500/50 bg-slate-950/60 shadow-2xl shadow-amber-500/15'
                  : 'border-amber-500/20 bg-slate-900/50'
              }`}
            >
              {tier.badge && (
                <div className="absolute top-4 right-4">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {tier.badge}
                  </span>
                </div>
              )}

              <div className="p-8">
                <div className="flex items-center gap-2 text-slate-300">
                  <FiZap className="w-4 h-4 text-amber-400" />
                  <span className="text-sm font-semibold">{tier.name}</span>
                </div>

                <div className="mt-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-extrabold text-slate-50">{tier.price}</span>
                    <span className="text-slate-400">{tier.cadence}</span>
                  </div>
                  <p className="mt-3 text-slate-300">{tier.description}</p>
                </div>

                <div className="mt-6">
                  <Link
                    href={tier.ctaHref}
                    className={
                      tier.highlight
                        ? 'block text-center luxury-gradient text-slate-950 px-6 py-3 rounded-2xl font-semibold hover:opacity-90 transition shadow-lg shadow-amber-500/20'
                        : 'block text-center border border-amber-500/30 text-amber-300 px-6 py-3 rounded-2xl font-semibold hover:bg-amber-500/10 transition'
                    }
                  >
                    {tier.ctaLabel}
                  </Link>
                </div>

                {!compact && (
                  <ul className="mt-7 space-y-3 text-sm text-slate-300">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <FiCheck className="w-4 h-4 text-amber-300 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 font-semibold transition-colors"
          >
            View full pricing & FAQ
          </Link>
        </div>
      </div>
    </section>
  );
}

