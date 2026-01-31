'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface AutoRevealSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export default function AutoRevealSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'Original Photo',
  afterLabel = 'AI Enhanced',
}: AutoRevealSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [direction, setDirection] = useState<'left' | 'right'>('right');

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setSliderPosition((prev) => {
        if (direction === 'right') {
          if (prev >= 95) {
            setDirection('left');
            return 95;
          }
          return prev + 0.5;
        } else {
          if (prev <= 5) {
            setDirection('right');
            return 5;
          }
          return prev - 0.5;
        }
      });
    }, 30); // Smooth animation

    return () => clearInterval(interval);
  }, [isAutoPlaying, direction]);

  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isAutoPlaying) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percentage = (x / rect.width) * 100;
      setSliderPosition(Math.max(0, Math.min(100, percentage)));
    }
  };

  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden cursor-col-resize select-none group"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
    >
      {/* Before Image (Background) */}
      <div className="relative w-full aspect-[4/3]">
        <Image
          src={beforeImage}
          alt="Before"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      {/* After Image (Foreground) */}
      <motion.div
        className="absolute top-0 left-0 right-0 bottom-0 overflow-hidden"
        style={{
          clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
        }}
        transition={{ duration: 0 }}
      >
        <div className="relative w-full h-full">
          <Image
            src={afterImage}
            alt="After"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </div>
      </motion.div>

      {/* Slider Line with Glow */}
      <motion.div
        className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-amber-400 to-transparent shadow-2xl shadow-amber-500/60 z-20"
        style={{ left: `${sliderPosition}%` }}
        transition={{ duration: 0 }}
      >
        {/* Slider Handle */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <motion.div
            className="w-12 h-12 bg-slate-900 border-2 border-amber-400 rounded-full shadow-2xl flex items-center justify-center backdrop-blur-sm"
            animate={{
              scale: isAutoPlaying ? [1, 1.1, 1] : 1,
            }}
            transition={{
              duration: 2,
              repeat: isAutoPlaying ? Infinity : 0,
              ease: 'easeInOut',
            }}
          >
            <div className="flex gap-1">
              <div className="w-1 h-5 bg-amber-400 rounded-full" />
              <div className="w-1 h-5 bg-amber-400 rounded-full" />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Labels */}
      <motion.div
        className="absolute top-6 left-6 bg-slate-900/90 backdrop-blur-md text-slate-50 px-4 py-2 rounded-lg text-sm font-bold border border-amber-500/30 shadow-lg"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
      >
        {beforeLabel}
      </motion.div>
      <motion.div
        className="absolute top-6 right-6 bg-slate-900/90 backdrop-blur-md text-slate-50 px-4 py-2 rounded-lg text-sm font-bold border border-amber-500/30 shadow-lg"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
      >
        {afterLabel}
      </motion.div>

      {/* Instruction Text */}
      {isAutoPlaying && (
        <motion.div
          className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-slate-900/80 backdrop-blur-sm text-slate-300 px-4 py-2 rounded-full text-xs font-medium border border-amber-500/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          Hover to control • Auto-revealing
        </motion.div>
      )}
    </div>
  );
}
