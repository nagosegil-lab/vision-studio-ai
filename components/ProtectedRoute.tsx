'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';
import { FiLoader } from 'react-icons/fi';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  // Check if Supabase is configured (client-side check)
  const isSupabaseConfigured = typeof window !== 'undefined' && !!(
    process.env.NEXT_PUBLIC_SUPABASE_URL && 
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  useEffect(() => {
    // Only redirect to login if Supabase is configured and user is not logged in
    if (!loading && !user && isSupabaseConfigured) {
      router.push('/login?redirect=' + encodeURIComponent(window.location.pathname));
    }
  }, [user, loading, router, isSupabaseConfigured]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <FiLoader className="w-8 h-8 animate-spin text-amber-400 mx-auto mb-4" />
          <p className="text-slate-400">Loading...</p>
        </motion.div>
      </div>
    );
  }

  // Allow access if Supabase is not configured (development mode)
  if (!isSupabaseConfigured) {
    return <>{children}</>;
  }

  // Require authentication if Supabase is configured
  if (!user) {
    return null;
  }

  return <>{children}</>;
}
