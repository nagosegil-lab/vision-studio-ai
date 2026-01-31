'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiStar, FiZap, FiCheck, FiArrowRight, FiPlay, FiImage } from 'react-icons/fi';
import Navbar from '@/components/Navbar';
import AutoRevealSlider from '@/components/AutoRevealSlider';
import FloatingBadges from '@/components/FloatingBadges';
import TrustBar from '@/components/TrustBar';
import InspirationGallery from '@/components/InspirationGallery';
import PricingSection from '@/components/PricingSection';
import FaqSection from '@/components/FaqSection';
import DemoModal from '@/components/DemoModal';
import TestimonialsSection from '@/components/TestimonialsSection';
import { featuredDemoImages } from '@/lib/constants';

export default function LandingPage() {
  const [demoOpen, setDemoOpen] = useState(false);
  const luxePerfumesDemo = featuredDemoImages.find((img) => img.brand === 'Luxe Perfumes') ?? featuredDemoImages[0];
  const beforeImage = luxePerfumesDemo.beforeUrl;
  const afterImage = luxePerfumesDemo.afterUrl;

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden min-h-[90vh] flex items-center bg-gradient-to-br from-blue-50 via-white to-slate-50">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, #1e293b 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }} />
        </div>
        
        {/* Subtle Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-transparent" />

        <div className="relative max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left z-10"
            >
              {/* Headline */}
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
                Your Products,{' '}
                <span className="font-serif italic text-blue-600">
                  Reimagined
                </span>{' '}
                by AI.
              </h1>
              
              {/* Sub-headline */}
              <p className="text-xl sm:text-2xl text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Skip the $2,000 photo shoot. Transform simple mobile photos into high-converting studio assets in{' '}
                <span className="text-blue-600 font-semibold">30 seconds</span>.
              </p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center lg:items-start gap-4 mb-8"
              >
                {/* Primary CTA */}
                <Link
                  href="/signup"
                  className="group inline-flex items-center justify-center px-10 py-5 text-lg font-bold text-white rounded-lg overflow-hidden luxury-gradient shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Generate Your First Photo Free
                    <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>

                {/* Secondary CTA - Watch Demo */}
                <button
                  onClick={() => {
                    setDemoOpen(true);
                  }}
                  className="group inline-flex items-center justify-center px-8 py-5 text-lg font-semibold text-slate-700 border-2 border-slate-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all duration-300"
                >
                  <FiPlay className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                  Watch Demo
                </button>
              </motion.div>

              {/* Social Proof */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-col sm:flex-row items-center lg:items-start gap-6 text-sm text-slate-600"
              >
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <FiStar key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <span className="ml-2 font-semibold text-slate-800">4.9/5</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs">Trusted by</span>
                  <span className="font-bold text-blue-600">500+</span>
                  <span className="text-xs">E-commerce Brands</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Side - Visual Demo with Auto-Reveal */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative z-10"
            >
              <div className="relative rounded-2xl overflow-hidden border-2 border-slate-200 shadow-2xl shadow-slate-200/50 bg-white backdrop-blur-sm">
                {/* Auto-Reveal Slider */}
                <AutoRevealSlider
                  beforeImage={beforeImage}
                  afterImage={afterImage}
                  beforeLabel="Original Photo"
                  afterLabel="AI Enhanced"
                />
                
                {/* Floating Badges */}
                <FloatingBadges />
                
                {/* Enhanced Spotlight Glow Effect - 3D Depth */}
                <div className="absolute inset-0 pointer-events-none">
                  {/* Top glow */}
                  <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-amber-500/10 via-amber-500/5 to-transparent" />
                  {/* Center spotlight */}
                  <div 
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 rounded-full blur-2xl"
                    style={{
                      background: 'radial-gradient(circle, rgba(245, 158, 11, 0.15) 0%, transparent 70%)',
                    }}
                  />
                  {/* Bottom reflection */}
                  <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-amber-500/5 to-transparent" />
                </div>
              </div>
              
              {/* Enhanced 3D Glow Effect */}
              <motion.div
                className="absolute -top-6 -right-6 w-32 h-32 bg-amber-500/20 rounded-full blur-3xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
              <motion.div
                className="absolute -bottom-6 -left-6 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 1,
                }}
              />
              {/* Additional depth glow */}
              <motion.div
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-radial from-amber-500/10 via-transparent to-transparent rounded-full blur-2xl"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.5,
                }}
                style={{
                  background: 'radial-gradient(circle, rgba(245, 158, 11, 0.1) 0%, transparent 70%)',
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <TrustBar />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Inspiration Gallery Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 backdrop-blur-sm mb-6">
              <FiImage className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-semibold text-blue-600">
                Inspiration Gallery
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              See What{' '}
              <span className="text-blue-600">
                AI Can Create
              </span>
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Browse stunning examples of AI-transformed product photos. 
              Each image started as a simple mobile photo.
            </p>
          </motion.div>

          <InspirationGallery showFilters={true} showUpsell={false} />
          
          {/* View Full Gallery Link */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold transition-colors"
            >
              View Full Gallery
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-slate-600">
              Everything you need to create stunning product photos
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white backdrop-blur-sm border border-slate-200 p-8 rounded-2xl hover:border-blue-500/40 hover:shadow-lg transition"
            >
              <div className="w-12 h-12 luxury-gradient rounded-xl flex items-center justify-center mb-4">
                <FiStar className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                AI-Powered Backgrounds
              </h3>
              <p className="text-slate-600">
                Choose from luxury, nature, minimalist, and more. Our AI perfectly preserves your product shape using ControlNet technology.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white backdrop-blur-sm border border-slate-200 p-8 rounded-2xl hover:border-blue-500/40 hover:shadow-lg transition"
            >
              <div className="w-12 h-12 luxury-gradient rounded-xl flex items-center justify-center mb-4">
                <FiZap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                High-Quality Upscale
              </h3>
              <p className="text-slate-600">
                Enlarge your images to ultra-high resolution without losing quality. Perfect for print and professional use.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white backdrop-blur-sm border border-slate-200 p-8 rounded-2xl hover:border-blue-500/40 hover:shadow-lg transition"
            >
              <div className="w-12 h-12 luxury-gradient rounded-xl flex items-center justify-center mb-4">
                <FiCheck className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                Instant Results
              </h3>
              <p className="text-slate-600">
                Get professional-quality product photos in seconds, not days. Pay only for what you use with our credit system.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <PricingSection />

      {/* FAQ */}
      <FaqSection />

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to transform your products?
          </h2>
          <p className="text-xl text-blue-100 mb-10">
            Join thousands of businesses creating stunning product photos with AI
          </p>
          <Link
            href="/dashboard/studio"
            className="inline-block bg-white text-blue-600 px-10 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition shadow-lg"
          >
            Get Started Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Company */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-4">Vision Studio AI</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Professional AI-powered product photography transformation.
              </p>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>
                  <Link href="/terms" className="hover:text-blue-600 transition">Terms of Service</Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-blue-600 transition">Privacy Policy</Link>
                </li>
                <li>
                  <Link href="/refund" className="hover:text-blue-600 transition">Refund Policy</Link>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>
                  <a href="/dashboard/help" className="hover:text-blue-600 transition">Help & FAQ</a>
                </li>
                <li>
                  <a href="mailto:support@visionstudio.ai" className="hover:text-blue-600 transition">Contact Us</a>
                </li>
                <li>
                  <a href="/dashboard/billing" className="hover:text-blue-600 transition">Billing</a>
                </li>
              </ul>
            </div>

            {/* Security */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Security</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  SSL Encrypted
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  Stripe Verified
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                  PCI-DSS Compliant
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-slate-200">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-sm text-slate-600">
                <p>&copy; 2024 Vision Studio AI. All rights reserved.</p>
                <p className="mt-1 text-xs text-slate-500">
                  Your images are processed using Stability AI. Original photos are deleted after 24 hours for privacy.
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-500">
                <span>Powered by Stripe</span>
                <span>•</span>
                <span>Commercial License Included</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <DemoModal
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
        beforeImage={beforeImage}
        afterImage={afterImage}
      />
    </div>
  );
}
