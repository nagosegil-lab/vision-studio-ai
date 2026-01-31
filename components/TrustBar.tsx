'use client';

import { motion } from 'framer-motion';
import { FiTrendingUp, FiImage, FiUsers } from 'react-icons/fi';

export default function TrustBar() {
  const stats = [
    {
      icon: <FiImage className="w-5 h-5" />,
      value: '10,000+',
      label: 'Images Created This Month',
      color: 'text-amber-400',
    },
    {
      icon: <FiUsers className="w-5 h-5" />,
      value: '500+',
      label: 'E-commerce Brands',
      color: 'text-blue-400',
    },
    {
      icon: <FiTrendingUp className="w-5 h-5" />,
      value: '98%',
      label: 'Customer Satisfaction',
      color: 'text-green-400',
    },
  ];

  // Mock company logos (using text placeholders - replace with actual logos)
  const companies = [
    { name: 'Shopify', logo: '🛍️' },
    { name: 'WooCommerce', logo: '🛒' },
    { name: 'Etsy', logo: '🎨' },
    { name: 'Amazon', logo: '📦' },
    { name: 'eBay', logo: '💰' },
  ];

  return (
    <div className="relative py-12 border-t border-b border-slate-800/50 bg-slate-900/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Company Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <p className="text-center text-sm text-slate-400 mb-4 font-medium">
            Trusted by leading e-commerce platforms
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-60 hover:opacity-100 transition-opacity">
            {companies.map((company, index) => (
              <motion.div
                key={company.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="text-3xl">{company.logo}</div>
                <span className="text-xs text-slate-500 font-medium">{company.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
              className="text-center"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-800/50 border border-amber-500/20 mb-3 ${stat.color}`}>
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-slate-50 mb-1">{stat.value}</div>
              <div className="text-sm text-slate-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
