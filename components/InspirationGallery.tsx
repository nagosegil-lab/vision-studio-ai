'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { FiArrowRight, FiStar, FiZap, FiEye, FiEyeOff } from 'react-icons/fi';
import { BackgroundStyle } from '@/types';
import { featuredDemoImages } from '@/lib/constants';

interface GalleryImage {
  id: string;
  beforeUrl: string;
  afterUrl: string;
  style: BackgroundStyle;
  category: string;
  brand?: string;
  title?: string;
  prompt?: string;
}

interface InspirationGalleryProps {
  images?: GalleryImage[];
  showFilters?: boolean;
  showUpsell?: boolean;
}

// Use featured demo images from constants
const defaultImages: GalleryImage[] = featuredDemoImages.map((img) => ({
  id: img.id,
  beforeUrl: img.beforeUrl,
  afterUrl: img.afterUrl,
  style: img.style,
  category: img.category,
  brand: img.brand,
  title: img.title,
  prompt: img.prompt,
}));

const categories = [
  { id: 'all', label: 'All', icon: '✨' },
  { id: 'cosmetics', label: 'Cosmetics', icon: '💄' },
  { id: 'electronics', label: 'Electronics', icon: '📱' },
  { id: 'fashion', label: 'Fashion', icon: '👗' },
  { id: 'jewelry', label: 'Jewelry', icon: '💍' },
  { id: 'food', label: 'Food', icon: '🍰' },
];

const styleLabels: Record<BackgroundStyle, string> = {
  luxury: 'Luxury Marble',
  nature: 'Tropical Garden',
  minimalist: 'Minimalist Studio',
};

export default function InspirationGallery({
  images = defaultImages,
  showFilters = true,
  showUpsell = true,
}: InspirationGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [loadedCount, setLoadedCount] = useState(8);
  const [showOriginal, setShowOriginal] = useState<Record<string, boolean>>({});

  const filteredImages = useMemo(() => {
    if (selectedCategory === 'all') return images;
    return images.filter((img) => img.category === selectedCategory);
  }, [images, selectedCategory]);

  const displayedImages = filteredImages.slice(0, loadedCount);
  const hasMore = loadedCount < filteredImages.length;

  const handleLoadMore = () => {
    setLoadedCount((prev) => Math.min(prev + 8, filteredImages.length));
  };

  return (
    <div className="w-full">
      {/* Filters */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-12 px-4"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => {
                setSelectedCategory(category.id);
                setLoadedCount(8);
              }}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                selectedCategory === category.id
                  ? 'luxury-gradient text-slate-950 shadow-lg shadow-amber-500/30'
                  : 'bg-slate-800/50 text-slate-300 border border-slate-700/50 hover:border-amber-500/30 hover:bg-slate-800'
              }`}
            >
              <span>{category.icon}</span>
              <span>{category.label}</span>
            </button>
          ))}
        </motion.div>
      )}

      {/* Masonry Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-2 xl:columns-3 gap-6 px-4">
        <AnimatePresence mode="popLayout">
          {displayedImages.map((image, index) => {
            // Use the image URLs directly (they are already SVG data URLs from constants)
            const beforeUrl = image.beforeUrl;
            const afterUrl = image.afterUrl;
            
            return (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.05 }}
              className="mb-4 break-inside-avoid group relative"
              onMouseEnter={() => setHoveredId(image.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative rounded-xl overflow-hidden border border-amber-500/20 bg-slate-900/50 backdrop-blur-sm hover:border-amber-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/20">
                  {/* Main Image - Shows "After" by default, "Before" when toggled */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <AnimatePresence mode="wait">
                    {showOriginal[image.id] ? (
                      <motion.img
                        key={`before-${image.id}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        src={beforeUrl}
                        alt="Original photo"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = 'data:image/svg+xml;base64,' + btoa(`
                            <svg width="400" height="600" xmlns="http://www.w3.org/2000/svg">
                              <rect width="100%" height="100%" fill="#2a2a2a"/>
                              <text x="50%" y="50%" text-anchor="middle" fill="#999" font-size="14">Before</text>
                            </svg>
                          `);
                        }}
                      />
                    ) : (
                      <motion.img
                        key={`after-${image.id}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        src={afterUrl}
                        alt={image.title || 'AI Enhanced'}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = 'data:image/svg+xml;base64,' + btoa(`
                            <svg width="400" height="600" xmlns="http://www.w3.org/2000/svg">
                              <rect width="100%" height="100%" fill="#f8f8f8"/>
                              <text x="50%" y="50%" text-anchor="middle" fill="#999" font-size="14">After</text>
                            </svg>
                          `);
                        }}
                      />
                    )}
                  </AnimatePresence>
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Toggle Button - Show Original */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setShowOriginal((prev) => ({
                        ...prev,
                        [image.id]: !prev[image.id],
                      }));
                    }}
                    className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md px-3 py-2 rounded-lg border border-amber-500/30 shadow-lg hover:bg-slate-800/90 transition-all z-20 flex items-center gap-2 group/btn"
                    title={showOriginal[image.id] ? 'Show AI Enhanced' : 'Show Original'}
                  >
                    {showOriginal[image.id] ? (
                      <>
                        <FiEyeOff className="w-4 h-4 text-amber-300" />
                        <span className="text-xs font-semibold text-amber-300">AI Enhanced</span>
                      </>
                    ) : (
                      <>
                        <FiEye className="w-4 h-4 text-slate-300" />
                        <span className="text-xs font-semibold text-slate-300">Show Original</span>
                      </>
                    )}
                  </button>

                  {/* Before Thumbnail on Hover (when showing After) */}
                  {hoveredId === image.id && !showOriginal[image.id] && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8, x: -20 }}
                      animate={{ opacity: 1, scale: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="absolute top-4 left-20 w-20 h-20 rounded-lg overflow-hidden border-2 border-amber-400 shadow-lg"
                    >
                      <Image
                        src={beforeUrl}
                        alt="Before"
                        fill
                        sizes="80px"
                        className="object-cover"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <span className="text-xs font-bold text-white">Before</span>
                      </div>
                    </motion.div>
                  )}

                  {/* Style Badge with Prompt */}
                  {hoveredId === image.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="absolute top-4 right-4 bg-slate-900/90 backdrop-blur-md px-3 py-2 rounded-lg border border-amber-500/30 shadow-lg max-w-[180px]"
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <FiStar className="w-3 h-3 text-amber-300" />
                        <span className="text-xs font-bold text-amber-300">
                          {styleLabels[image.style]}
                        </span>
                      </div>
                      {image.prompt && (
                        <p className="text-[10px] text-slate-400 leading-tight">
                          {image.prompt}
                        </p>
                      )}
                    </motion.div>
                  )}

                  {/* Try This Style Button */}
                  {hoveredId === image.id && !showOriginal[image.id] && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10"
                    >
                      <Link
                        href={`/dashboard/studio?style=${image.style}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 luxury-gradient text-slate-950 rounded-full text-sm font-bold shadow-lg shadow-amber-500/40 hover:shadow-amber-500/60 transition-all duration-300 hover:scale-105"
                      >
                        Try this style
                        <FiArrowRight className="w-4 h-4" />
                      </Link>
                    </motion.div>
                  )}
                </div>

                {/* Image Info */}
                <div className="p-4">
                  {image.title && (
                    <h3 className="text-sm font-semibold text-slate-50 mb-1">
                      {image.title}
                    </h3>
                  )}
                  {image.brand && (
                    <p className="text-xs text-slate-400">
                      Generated for <span className="text-amber-400 font-medium">{image.brand}</span>
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
            );
          })}
        </AnimatePresence>

        {/* CTA Card - "Your Product Here" */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 break-inside-avoid"
        >
          <Link
            href="/signup"
            className="group relative block rounded-xl overflow-hidden border-2 border-dashed border-amber-500/30 bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm hover:border-amber-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/20"
          >
            <div className="aspect-[3/4] flex flex-col items-center justify-center p-8 text-center">
              <div className="w-16 h-16 luxury-gradient rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FiZap className="w-8 h-8 text-slate-950" />
              </div>
              <h3 className="text-xl font-bold text-slate-50 mb-2">
                Your Product Here
              </h3>
              <p className="text-sm text-slate-400 mb-6">
                Start creating stunning product photos in seconds
              </p>
              <span className="inline-flex items-center gap-2 px-6 py-3 luxury-gradient text-slate-950 rounded-full text-sm font-bold group-hover:scale-105 transition-transform">
                Start Creating
                <FiArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        </motion.div>
      </div>

      {/* Load More Button */}
      {hasMore && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex justify-center mt-8"
        >
          <button
            onClick={handleLoadMore}
            className="px-8 py-3 border-2 border-amber-500/30 text-amber-400 rounded-full font-semibold hover:border-amber-500/50 hover:bg-amber-500/10 transition-all duration-300"
          >
            Load More
          </button>
        </motion.div>
      )}

      {/* Upsell Banner */}
      {showUpsell && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 mx-4 rounded-2xl overflow-hidden border-2 border-amber-500/30 bg-gradient-to-r from-slate-900/90 via-slate-800/90 to-slate-900/90 backdrop-blur-md"
        >
          <div className="p-8 md:p-12 text-center">
            <h3 className="text-3xl md:text-4xl font-bold text-slate-50 mb-4">
              Want Results Like These for Your Brand?
            </h3>
            <p className="text-lg text-slate-300 mb-6 max-w-2xl mx-auto">
              Join hundreds of brands creating stunning product photos with AI. Start free with 3 credits—no credit card required.
            </p>
            <Link
              href="/signup"
              className="inline-flex items-center gap-3 px-10 py-4 luxury-gradient text-slate-950 rounded-full text-lg font-bold shadow-2xl shadow-amber-500/40 hover:shadow-amber-500/60 transition-all duration-300 hover:scale-105"
            >
              Start Creating Now
              <FiArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      )}
    </div>
  );
}
