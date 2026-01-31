'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiMinus, FiHelpCircle } from 'react-icons/fi';
import { marketingFaq, type FaqItem } from '@/lib/marketing';

export default function FaqSection({
  items = marketingFaq,
  title = 'FAQ',
  subtitle = 'Answers to the most common questions before you launch.',
}: {
  items?: FaqItem[];
  title?: string;
  subtitle?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const safeItems = useMemo(() => items.filter(Boolean), [items]);

  return (
    <section className="py-20 bg-slate-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/20 to-amber-600/20 border border-amber-500/30 backdrop-blur-sm mb-6">
            <FiHelpCircle className="w-4 h-4 text-amber-300" />
            <span className="text-sm font-semibold text-amber-300">Help</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-50">{title}</h2>
          <p className="mt-3 text-lg text-slate-300 max-w-2xl mx-auto">{subtitle}</p>
        </div>

        <div className="space-y-4">
          {safeItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={`${item.q}-${idx}`}
                className="bg-slate-900/50 backdrop-blur-sm border border-amber-500/20 rounded-2xl overflow-hidden hover:border-amber-500/35 transition"
              >
                <button
                  type="button"
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-semibold text-slate-50">{item.q}</span>
                  <span className="shrink-0 w-10 h-10 rounded-xl border border-amber-500/20 bg-slate-950/40 flex items-center justify-center">
                    {isOpen ? (
                      <FiMinus className="w-5 h-5 text-amber-300" />
                    ) : (
                      <FiPlus className="w-5 h-5 text-amber-300" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="px-6 pb-6"
                    >
                      <div className="text-slate-300 leading-relaxed">{item.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center text-sm text-slate-500">
          Still have questions?{' '}
          <a className="text-amber-400 hover:text-amber-300 font-semibold" href="mailto:support@visionstudio.ai">
            Contact support
          </a>
          .
        </div>
      </div>
    </section>
  );
}

