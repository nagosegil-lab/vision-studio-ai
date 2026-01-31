'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import InspirationGallery from '@/components/InspirationGallery';
import { FiImage, FiStar } from 'react-icons/fi';

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/20 to-amber-600/20 border border-amber-500/30 backdrop-blur-sm mb-6">
              <FiStar className="w-4 h-4 text-amber-300" />
              <span className="text-sm font-semibold text-amber-300">
                Inspiration Gallery
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-slate-50 mb-6 tracking-tight">
              See What{' '}
              <span className="luxury-gradient bg-clip-text text-transparent">
                AI Can Create
              </span>
            </h1>

            <p className="text-xl sm:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto">
              Browse our collection of stunning AI-generated product photos. 
              Each image started as a simple mobile photo and transformed into a professional studio masterpiece.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <FiImage className="w-4 h-4 text-amber-400" />
                <span>10,000+ Images</span>
              </div>
              <span>•</span>
              <span>500+ Brands</span>
              <span>•</span>
              <span>3 Styles Available</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <InspirationGallery showFilters={true} showUpsell={true} />
        </div>
      </section>
    </div>
  );
}
