'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FiImage, FiCamera, FiHelpCircle, FiDownload } from 'react-icons/fi';
import { useAuth } from '@/contexts/AuthContext';

interface GalleryImage {
  id: string;
  originalUrl: string;
  processedUrl: string;
  style: string;
  upscaled: boolean;
  createdAt: Date | string;
}

export default function GalleryPage() {
  const { user } = useAuth();
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      fetch('/api/images')
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setImages(data.images || []);
          }
        })
        .catch(err => {
          console.error('Failed to fetch images:', err);
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [user]);

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-50 mb-2">My Gallery</h1>
        <p className="text-slate-400">Your processed images collection</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="w-8 h-8 border-2 border-amber-400 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : images.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-slate-900/50 via-slate-800/30 to-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-12 text-center"
        >
          <div className="max-w-md mx-auto">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 flex items-center justify-center"
            >
              <FiImage className="w-12 h-12 text-amber-400" />
            </motion.div>
            
            <h2 className="text-2xl font-bold text-slate-50 mb-3">
              Your creations will appear here
            </h2>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Start transforming your product photos in the Studio. Every image you create will be saved here for easy access.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/dashboard/studio"
                className="luxury-gradient text-slate-950 px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition flex items-center justify-center gap-2"
              >
                <FiCamera className="w-5 h-5" />
                Start Creating
              </Link>
              <Link
                href="/dashboard/help"
                className="px-6 py-3 rounded-xl font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition flex items-center justify-center gap-2"
              >
                <FiHelpCircle className="w-4 h-4" />
                Learn How
              </Link>
            </div>

            {/* Quick Tips */}
            <div className="mt-8 pt-8 border-t border-slate-800">
              <p className="text-sm text-slate-500 mb-4">Quick tips:</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
                  <div className="text-xs font-semibold text-amber-400 mb-1">STEP 1</div>
                  <div className="text-sm text-slate-300">Upload your product photo</div>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
                  <div className="text-xs font-semibold text-amber-400 mb-1">STEP 2</div>
                  <div className="text-sm text-slate-300">Choose a style</div>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
                  <div className="text-xs font-semibold text-amber-400 mb-1">STEP 3</div>
                  <div className="text-sm text-slate-300">Download & save</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-slate-900/50 backdrop-blur-sm rounded-xl border border-amber-500/20 overflow-hidden hover:border-amber-500/40 transition"
            >
              {/* Image preview */}
              <div className="aspect-square bg-slate-800/50 relative overflow-hidden">
                <Image
                  src={image.processedUrl}
                  alt={`${image.style} style product photo`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-0 left-0 right-0 p-4 flex items-center justify-between">
                    <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-1 rounded">
                      {image.style}
                    </span>
                    {image.upscaled && (
                      <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded">
                        HD
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="text-sm font-semibold text-slate-50 capitalize">
                      {image.style || 'Product Image'}
                    </div>
                    <div className="text-xs text-slate-400">
                      {new Date(image.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <a
                    href={image.processedUrl}
                    download={`product-${image.style}-${image.id}.png`}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-slate-800/50 hover:bg-slate-700 rounded-lg text-sm text-slate-300 transition"
                  >
                    <FiDownload className="w-4 h-4" />
                    Download
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

