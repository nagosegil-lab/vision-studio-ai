'use client';

import { useState, useCallback, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { FiUpload, FiDownload, FiZap, FiLoader, FiStar } from 'react-icons/fi';
import ImageUpload from '@/components/ImageUpload';
import BackgroundSelector from '@/components/BackgroundSelector';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import { generateProductImage } from '@/lib/api';
import { useCredits } from '@/store/creditsStore';
import { BackgroundStyle } from '@/types';
import { addWatermark, shouldWatermark } from '@/lib/watermark';
import { useAuth } from '@/contexts/AuthContext';

export default function StudioPage() {
  const searchParams = useSearchParams();
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<BackgroundStyle>('luxury');
  
  // Load style from URL parameter (from gallery "Try this style" button)
  useEffect(() => {
    const styleParam = searchParams?.get('style');
    if (styleParam && ['luxury', 'nature', 'minimalist'].includes(styleParam)) {
      setSelectedStyle(styleParam as BackgroundStyle);
    }
  }, [searchParams]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isUpscaling, setIsUpscaling] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { credits, decrementCredit, isPremium } = useCredits();
  const { user } = useAuth();

  const handleImageUpload = useCallback((imageUrl: string) => {
    setOriginalImage(imageUrl);
    setProcessedImage(null);
    setError(null);
  }, []);

  const handleProcess = async () => {
    if (!originalImage) return;

    setIsProcessing(true);
    setError(null);

    try {
      const result = await generateProductImage(originalImage, selectedStyle, false);
      if (result.success && result.imageUrl) {
        setProcessedImage(result.imageUrl);
        decrementCredit();
        
        // Save image to database
        if (user?.id) {
          try {
            await fetch('/api/images/save', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                originalUrl: originalImage,
                processedUrl: result.imageUrl,
                style: selectedStyle,
                upscaled: false,
              }),
            });
          } catch (saveError) {
            console.error('[STUDIO] Failed to save image:', saveError);
            // Don't fail the request if save fails
          }
        }
      } else {
        setError(result.error || 'Failed to process image');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleUpscale = async () => {
    if (!processedImage) return;

    setIsUpscaling(true);
    setError(null);

    try {
      const result = await generateProductImage(processedImage, selectedStyle, true);
      if (result.success && result.imageUrl) {
        setProcessedImage(result.imageUrl);
        decrementCredit();
        
        // Save upscaled image to database
        if (user?.id && originalImage) {
          try {
            await fetch('/api/images/save', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                originalUrl: originalImage,
                processedUrl: result.imageUrl,
                style: selectedStyle,
                upscaled: true,
              }),
            });
          } catch (saveError) {
            console.error('[STUDIO] Failed to save upscaled image:', saveError);
            // Don't fail the request if save fails
          }
        }
      } else {
        setError(result.error || 'Failed to upscale image');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsUpscaling(false);
    }
  };

  const handleDownload = async () => {
    if (!processedImage) return;

    setIsDownloading(true);
    setError(null);

    try {
      const needsWatermark = shouldWatermark(credits, isPremium);

      if (needsWatermark) {
        // Add watermark for free/trial users
        const watermarkedImage = await addWatermark(processedImage, {
          text: 'Vision Studio AI',
          position: 'bottom-right',
          opacity: 0.7,
        });
        
        const link = document.createElement('a');
        link.href = watermarkedImage;
        link.download = 'product-photo-enhanced-watermarked.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        // Premium users get clean image
        const link = document.createElement('a');
        link.href = processedImage;
        link.download = 'product-photo-enhanced.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to download image');
      console.error('Download error:', err);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-50 mb-2">Studio</h1>
        <p className="text-slate-400">Transform your product photos with AI-powered backgrounds</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left Column - Upload & Settings */}
        <div className="space-y-6">
          {/* Upload Zone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <FiUpload className="w-5 h-5 text-amber-400" />
              <h2 className="text-xl font-bold text-slate-50">Upload Product Photo</h2>
            </div>
            <ImageUpload onImageUpload={handleImageUpload} />
          </motion.div>

          {/* Scene Selector */}
          {originalImage && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <FiStar className="w-5 h-5 text-amber-400" />
                <h2 className="text-xl font-bold text-slate-50">Scene Selector</h2>
              </div>
              <BackgroundSelector
                selectedStyle={selectedStyle}
                onStyleChange={setSelectedStyle}
              />

              <button
                onClick={handleProcess}
                disabled={isProcessing || credits === 0}
                className="mt-6 w-full luxury-gradient text-slate-950 px-6 py-4 rounded-xl font-semibold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <FiLoader className="w-5 h-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <FiZap className="w-5 h-5" />
                    Transform Image (1 Credit)
                  </>
                )}
              </button>

              {error && (
                <div className="mt-4 p-4 bg-red-900/20 border border-red-500/30 rounded-lg text-red-400 text-sm">
                  {error}
                </div>
              )}

              {credits === 0 && (
                <div className="mt-4 p-4 bg-amber-900/20 border border-amber-500/30 rounded-lg text-amber-400 text-sm">
                  You have no credits. Please purchase more in Billing.
                </div>
              )}

              {shouldWatermark(credits, isPremium) && credits > 0 && (
                <div className="mt-4 p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg text-blue-400 text-sm flex items-start gap-2">
                  <div>
                    <div className="font-semibold mb-1">Free Trial Mode</div>
                    <div>Downloaded images include watermark. Purchase credits to download clean images.</div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </div>

        {/* Right Column - Preview */}
        <div className="space-y-6">
          {originalImage || processedImage ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-6"
            >
              <h2 className="text-xl font-bold text-slate-50 mb-4">Preview</h2>
              {originalImage && processedImage ? (
                <BeforeAfterSlider
                  beforeImage={originalImage}
                  afterImage={processedImage}
                />
              ) : originalImage ? (
                <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-slate-800/40 border border-amber-500/10">
                  <Image
                    src={originalImage}
                    alt="Original product"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain"
                    unoptimized
                  />
                </div>
              ) : null}

              {processedImage && (
                <div className="mt-6 flex gap-4">
                  <button
                    onClick={handleUpscale}
                    disabled={isUpscaling || credits === 0}
                    className="flex-1 luxury-gradient text-slate-950 px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isUpscaling ? (
                      <>
                        <FiLoader className="w-5 h-5 animate-spin" />
                        Upscaling...
                      </>
                    ) : (
                      <>
                        <FiZap className="w-5 h-5" />
                        Enlarge to High Quality (1 Credit)
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleDownload}
                    disabled={isDownloading}
                    className="flex-1 border-2 border-amber-500/30 text-amber-400 px-6 py-3 rounded-xl font-semibold hover:bg-amber-500/10 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isDownloading ? (
                      <>
                        <FiLoader className="w-5 h-5 animate-spin" />
                        Processing...
                      </>
                    ) : shouldWatermark(credits, isPremium) ? (
                      <>
                        <FiDownload className="w-5 h-5" />
                        Download (Watermarked)
                      </>
                    ) : (
                      <>
                        <FiDownload className="w-5 h-5" />
                        Download
                      </>
                    )}
                  </button>
                </div>
              )}
            </motion.div>
          ) : (
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-12 text-center">
              <FiUpload className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400">Upload a product image to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
