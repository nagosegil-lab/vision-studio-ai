'use client';

import { useCallback, useState } from 'react';
import Image from 'next/image';
import { FiUpload, FiX, FiAlertCircle } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

interface ImageUploadProps {
  onImageUpload: (imageUrl: string) => void;
}

export default function ImageUpload({ onImageUpload }: ImageUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [validating, setValidating] = useState(false);

  const validateImage = useCallback((file: File): Promise<string | null> => {
    return new Promise((resolve) => {
      // Check file size (max 10MB)
      const MAX_SIZE = 10 * 1024 * 1024; // 10MB
      if (file.size > MAX_SIZE) {
        resolve('Image must be less than 10MB. Please compress your image and try again.');
        return;
      }

      // Check file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        resolve('Please upload a JPG, PNG, or WebP image file.');
        return;
      }

      // Check dimensions
      const img = new window.Image();
      img.onload = () => {
        const MIN_SIZE = 200;
        const MAX_SIZE = 5000;
        
        if (img.width < MIN_SIZE || img.height < MIN_SIZE) {
          resolve(`Image must be at least ${MIN_SIZE}x${MIN_SIZE} pixels. Current: ${img.width}x${img.height}`);
          return;
        }
        
        if (img.width > MAX_SIZE || img.height > MAX_SIZE) {
          resolve(`Image must be less than ${MAX_SIZE}x${MAX_SIZE} pixels. Current: ${img.width}x${img.height}`);
          return;
        }
        
        resolve(null); // Valid
      };
      
      img.onerror = () => {
        resolve('Invalid image file. Please try a different image.');
      };
      
      const objectUrl = URL.createObjectURL(file);
      img.src = objectUrl;
    });
  }, []);

  const handleFile = useCallback(async (file: File) => {
    setError(null);
    setValidating(true);

    // Validate image
    const validationError = await validateImage(file);
    
    if (validationError) {
      setError(validationError);
      setValidating(false);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const imageUrl = e.target?.result as string;
      setPreview(imageUrl);
      onImageUpload(imageUrl);
      setValidating(false);
    };
    reader.onerror = () => {
      setError('Failed to read image file. Please try again.');
      setValidating(false);
    };
    reader.readAsDataURL(file);
  }, [onImageUpload, validateImage]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, [handleFile]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  }, [handleFile]);

  const handleClear = useCallback(() => {
    setPreview(null);
  }, []);

  return (
    <div>
      {/* Error Message */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-4 p-4 bg-red-900/20 border border-red-500/30 rounded-xl text-red-400 flex items-start gap-3"
          >
            <FiAlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="font-semibold mb-1">Upload Error</div>
              <div className="text-sm">{error}</div>
            </div>
            <button
              onClick={() => setError(null)}
              className="text-red-400 hover:text-red-300 transition"
            >
              <FiX className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {!preview ? (
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-xl p-8 sm:p-12 text-center transition ${
            dragActive
              ? 'border-amber-500 bg-amber-500/10'
              : 'border-amber-500/30 hover:border-amber-500/50 bg-slate-800/30'
          } ${validating ? 'opacity-50 pointer-events-none' : ''}`}
        >
          {validating ? (
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 border-2 border-amber-400 border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-slate-300">Validating image...</p>
            </div>
          ) : (
            <>
              <FiUpload className="w-10 h-10 sm:w-12 sm:h-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-300 mb-2 text-sm sm:text-base">
                Drag and drop your product image here
              </p>
              <p className="text-xs sm:text-sm text-slate-500 mb-4">or</p>
              <label className="inline-block luxury-gradient text-slate-950 px-5 py-2 sm:px-6 sm:py-2.5 rounded-full cursor-pointer font-semibold hover:opacity-90 transition text-sm sm:text-base">
                <input
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  capture="environment"
                  onChange={handleChange}
                  className="hidden"
                />
                Browse Files
              </label>
              <p className="text-xs text-slate-500 mt-3">
                JPG, PNG, or WebP • Max 10MB • Min 200x200px
              </p>
            </>
          )}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative"
        >
          <div className="relative w-full aspect-[4/3] max-h-96 rounded-lg overflow-hidden bg-slate-800/50">
            <Image
              src={preview}
              alt="Preview"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain"
              unoptimized
            />
          </div>
          <button
            onClick={handleClear}
            className="absolute top-2 right-2 bg-slate-900/80 backdrop-blur-sm text-slate-200 p-2 rounded-full hover:bg-slate-800 border border-amber-500/30 transition"
          >
            <FiX className="w-5 h-5" />
          </button>
        </motion.div>
      )}
    </div>
  );
}
