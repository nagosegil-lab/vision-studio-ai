'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  FiCamera, 
  FiImage, 
  FiDownload, 
  FiArrowRight, 
  FiStar,
  FiTrendingUp,
  FiZap
} from 'react-icons/fi';
import { useCredits } from '@/store/creditsStore';

export default function DashboardPage() {
  const { credits, isPremium } = useCredits();
  const [userName, setUserName] = useState<string>('Guest');

  useEffect(() => {
    const storedName = localStorage.getItem('userName');
    if (storedName) {
      setUserName(storedName);
    }
  }, []);

  const steps = [
    {
      number: 1,
      title: 'Upload a clean photo',
      description: 'Take or upload a high-quality photo of your product',
      icon: FiCamera,
    },
    {
      number: 2,
      title: 'Choose a style',
      description: 'Select Luxury, Nature, or Minimalist background',
      icon: FiStar,
    },
    {
      number: 3,
      title: 'Download your image',
      description: 'Get your high-res commercial-ready image instantly',
      icon: FiDownload,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="bg-gradient-to-br from-slate-900/50 via-slate-800/30 to-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-50 mb-2">
                Hello, {userName}! 👋
              </h1>
              <p className="text-slate-400 text-lg">
                {credits > 0 ? (
                  <>
                    You have <span className="font-bold text-amber-400">{credits}</span> credits left
                    {!isPremium && credits < 5 && (
                      <span className="ml-2 text-sm">— Running low!</span>
                    )}
                  </>
                ) : (
                  <>You're out of credits. Purchase more to continue creating!</>
                )}
              </p>
            </div>
            {credits < 5 && (
              <Link
                href="/dashboard/billing"
                className="luxury-gradient text-slate-950 px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition flex items-center gap-2 whitespace-nowrap"
              >
                <FiTrendingUp className="w-5 h-5" />
                Upgrade Now
              </Link>
            )}
          </div>
        </div>
      </motion.div>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Link
          href="/dashboard/studio"
          className="group bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-6 hover:border-amber-500/40 transition-all hover:shadow-lg hover:shadow-amber-500/10"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <FiCamera className="w-6 h-6 text-amber-400" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-slate-50 group-hover:text-amber-400 transition">
                Start Creating
              </h3>
              <p className="text-sm text-slate-400">Transform your photos</p>
            </div>
            <FiArrowRight className="w-5 h-5 text-slate-400 group-hover:text-amber-400 group-hover:translate-x-1 transition" />
          </div>
        </Link>

        <Link
          href="/dashboard/gallery"
          className="group bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-6 hover:border-amber-500/40 transition-all hover:shadow-lg hover:shadow-amber-500/10"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <FiImage className="w-6 h-6 text-blue-400" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-slate-50 group-hover:text-blue-400 transition">
                My Gallery
              </h3>
              <p className="text-sm text-slate-400">View your creations</p>
            </div>
            <FiArrowRight className="w-5 h-5 text-slate-400 group-hover:text-blue-400 group-hover:translate-x-1 transition" />
          </div>
        </Link>

        <Link
          href="/dashboard/billing"
          className="group bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-6 hover:border-amber-500/40 transition-all hover:shadow-lg hover:shadow-amber-500/10"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/20 to-green-600/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <FiZap className="w-6 h-6 text-green-400" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-slate-50 group-hover:text-green-400 transition">
                Get Credits
              </h3>
              <p className="text-sm text-slate-400">Purchase more credits</p>
            </div>
            <FiArrowRight className="w-5 h-5 text-slate-400 group-hover:text-green-400 group-hover:translate-x-1 transition" />
          </div>
        </Link>
      </div>

      {/* Onboarding / Quick Start */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-8 mb-8"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 flex items-center justify-center">
            <FiStar className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-50">How to Use</h2>
            <p className="text-slate-400 text-sm">Get started in 3 simple steps</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="relative"
              >
                <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-amber-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-bold text-amber-400 bg-amber-500/20 px-2 py-1 rounded">
                          STEP {step.number}
                        </span>
                      </div>
                      <h3 className="font-semibold text-slate-50 mb-1">{step.title}</h3>
                      <p className="text-sm text-slate-400">{step.description}</p>
                    </div>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                    <FiArrowRight className="w-5 h-5 text-slate-600" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="mt-6 pt-6 border-t border-slate-800">
          <Link
            href="/dashboard/studio"
            className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 font-medium transition"
          >
            Start creating now
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.div>

      {/* Stats / Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl border border-amber-500/20 p-6">
          <div className="text-sm text-slate-400 mb-1">Your Credits</div>
          <div className="text-3xl font-bold text-amber-400 mb-2">{credits}</div>
          <div className="text-xs text-slate-500">
            {isPremium ? 'Premium Member' : 'Free Trial'}
          </div>
        </div>

        <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl border border-amber-500/20 p-6">
          <div className="text-sm text-slate-400 mb-1">Images Created</div>
          <div className="text-3xl font-bold text-slate-50 mb-2">0</div>
          <div className="text-xs text-slate-500">View in Gallery</div>
        </div>

        <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl border border-amber-500/20 p-6">
          <div className="text-sm text-slate-400 mb-1">Status</div>
          <div className="text-3xl font-bold text-green-400 mb-2">Active</div>
          <div className="text-xs text-slate-500">Ready to create</div>
        </div>
      </div>
    </div>
  );
}
