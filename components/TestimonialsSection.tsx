'use client';

import { motion } from 'framer-motion';
import { FiStar, FiTrendingUp, FiClock, FiDollarSign } from 'react-icons/fi';

type Testimonial = {
  name: string;
  role: string;
  quote: string;
  metric: string;
};

const testimonials: Testimonial[] = [
  {
    name: 'Ava',
    role: 'DTC Brand Owner',
    quote:
      'We replaced our “good enough” phone shots with premium visuals in a single afternoon. The consistency is what sold me.',
    metric: '3× faster launches',
  },
  {
    name: 'Noah',
    role: 'E‑commerce Manager',
    quote:
      'The backgrounds look like a studio set. The product stays clean and sharp—no weird distortions.',
    metric: 'Higher CTR on ads',
  },
  {
    name: 'Maya',
    role: 'Marketplace Seller',
    quote:
      'The before/after preview makes it easy to pick a style that converts. Downloads are ready instantly.',
    metric: 'Less editing time',
  },
];

const statCards = [
  { icon: FiDollarSign, label: 'Lower cost per asset', value: 'Up to 96% cheaper' },
  { icon: FiClock, label: 'Speed to publish', value: 'Seconds per image' },
  { icon: FiTrendingUp, label: 'Conversion lift', value: 'Better catalog consistency' },
] as const;

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/20 to-amber-600/20 border border-amber-500/30 backdrop-blur-sm mb-6">
            <span className="text-sm font-semibold text-amber-300">Results</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-50">
            Designed to{' '}
            <span className="luxury-gradient bg-clip-text text-transparent">convert</span>
          </h2>
          <p className="mt-3 text-lg text-slate-300 max-w-2xl mx-auto">
            Premium visuals, consistent style, and faster iteration—without the studio overhead.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          {statCards.map((s, idx) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="rounded-3xl border border-amber-500/20 bg-slate-900/45 backdrop-blur-sm p-7"
            >
              <div className="w-11 h-11 rounded-2xl luxury-gradient flex items-center justify-center">
                <s.icon className="w-5 h-5 text-slate-950" />
              </div>
              <div className="mt-4 text-2xl font-bold text-slate-50">{s.value}</div>
              <div className="mt-1 text-sm text-slate-400">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="rounded-3xl border border-amber-500/20 bg-slate-900/50 backdrop-blur-sm p-7"
            >
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FiStar key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="mt-4 text-slate-200 leading-relaxed">“{t.quote}”</p>
              <div className="mt-5 pt-5 border-t border-slate-800 flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-50">{t.name}</div>
                  <div className="text-xs text-slate-400">{t.role}</div>
                </div>
                <div className="text-xs font-semibold text-amber-300 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
                  {t.metric}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center text-xs text-slate-500">
          Testimonials are illustrative. Results vary by input image quality and product type.
        </div>
      </div>
    </section>
  );
}

