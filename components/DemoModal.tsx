'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiArrowRight, FiZap, FiCheckCircle, FiPlay } from 'react-icons/fi';
import AutoRevealSlider from '@/components/AutoRevealSlider';

export default function DemoModal({
  open,
  onClose,
  beforeImage,
  afterImage,
}: {
  open: boolean;
  onClose: () => void;
  beforeImage: string;
  afterImage: string;
}) {
  const [videoSupported, setVideoSupported] = useState<boolean | null>(null);
  const [tab, setTab] = useState<'video' | 'interactive'>('interactive');

  const showVideo = useMemo(() => videoSupported === true && tab === 'video', [tab, videoSupported]);

  useEffect(() => {
    if (!open) return;

    const controller = new AbortController();

    (async () => {
      try {
        // Only show Video tab if the file actually exists.
        const res = await fetch('/demo.mp4', { method: 'HEAD', signal: controller.signal });
        const ok = res.ok;
        setVideoSupported(ok);
        setTab(ok ? 'video' : 'interactive');
      } catch {
        setVideoSupported(false);
        setTab('interactive');
      }
    })();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      controller.abort();
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center px-4 sm:px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <button
            aria-label="Close demo"
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            type="button"
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="relative w-full max-w-5xl rounded-3xl border border-amber-500/25 bg-slate-950/85 backdrop-blur-xl shadow-2xl shadow-amber-500/10 overflow-hidden"
            role="dialog"
            aria-modal="true"
          >
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl" />
            </div>

            <div className="relative p-5 sm:p-7 border-b border-amber-500/15 flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-amber-300">
                  <FiZap className="w-4 h-4" />
                  <span className="text-sm font-semibold">Live Demo</span>
                </div>
                <div className="mt-2 text-xl sm:text-2xl font-bold text-slate-50">
                  Before → After in seconds
                </div>
                <div className="mt-1 text-sm text-slate-300">
                  Hover to control the slider. Press <span className="text-slate-100 font-semibold">Esc</span> to close.
                </div>
              </div>

              <div className="flex items-center gap-2">
                {videoSupported === true && (
                  <div className="hidden sm:flex items-center gap-2 rounded-2xl border border-amber-500/20 bg-slate-950/40 p-1">
                    <button
                      type="button"
                      onClick={() => setTab('video')}
                      className={`px-3 py-2 text-xs font-semibold rounded-xl transition ${
                        tab === 'video'
                          ? 'bg-amber-500/20 text-amber-200'
                          : 'text-slate-300 hover:text-slate-100'
                      }`}
                    >
                      Video
                    </button>
                    <button
                      type="button"
                      onClick={() => setTab('interactive')}
                      className={`px-3 py-2 text-xs font-semibold rounded-xl transition ${
                        tab === 'interactive'
                          ? 'bg-amber-500/20 text-amber-200'
                          : 'text-slate-300 hover:text-slate-100'
                      }`}
                    >
                      Interactive
                    </button>
                  </div>
                )}

                <button
                  onClick={onClose}
                  className="shrink-0 w-11 h-11 rounded-2xl border border-amber-500/20 bg-slate-950/40 hover:bg-slate-900/60 transition flex items-center justify-center"
                  aria-label="Close"
                  type="button"
                >
                  <FiX className="w-5 h-5 text-slate-200" />
                </button>
              </div>

            </div>

            <div className="relative p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-5 gap-6">
              <div className="lg:col-span-3">
                <div className="rounded-2xl overflow-hidden border border-amber-500/20 bg-slate-900/40">
                  {showVideo ? (
                    <div className="relative w-full aspect-[4/3] bg-slate-950/60">
                      <video
                        className="w-full h-full object-cover"
                        controls
                        autoPlay
                        playsInline
                        muted
                        onError={() => {
                          setVideoSupported(false);
                          setTab('interactive');
                        }}
                        src="/demo.mp4"
                      />
                      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                    </div>
                  ) : (
                    <AutoRevealSlider beforeImage={beforeImage} afterImage={afterImage} />
                  )}
                </div>
                {process.env.NODE_ENV !== 'production' && videoSupported === false && (
                  <div className="mt-3 text-xs text-slate-500 flex items-center gap-2">
                    <FiPlay className="w-4 h-4" />
                    Add <span className="text-slate-200 font-semibold">public/demo.mp4</span> to enable video demo.
                  </div>
                )}
              </div>

              <div className="lg:col-span-2">
                <div className="bg-slate-900/40 border border-amber-500/15 rounded-2xl p-5">
                  <div className="text-sm font-semibold text-slate-100 mb-3">What you’ll see</div>
                  <ul className="space-y-3 text-sm text-slate-300">
                    {[
                      'Product preserved (no weird warping)',
                      'Luxury lighting + premium background',
                      'Ready-to-use e‑commerce asset',
                    ].map((t) => (
                      <li key={t} className="flex items-start gap-3">
                        <FiCheckCircle className="w-4 h-4 text-amber-300 mt-0.5" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <Link
                      href="/signup"
                      onClick={onClose}
                      className="w-full inline-flex items-center justify-center gap-2 luxury-gradient text-slate-950 px-6 py-3 rounded-2xl font-semibold hover:opacity-90 transition shadow-lg shadow-amber-500/20"
                    >
                      Try it free
                      <FiArrowRight className="w-4 h-4" />
                    </Link>
                    <div className="mt-3 text-xs text-slate-500 text-center">No credit card required to start.</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

