'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase-client';
import { User } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';
import { useCredits } from '@/store/creditsStore';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signUp: (email: string, password: string) => Promise<{ error: Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  
  // Check if Supabase is configured
  const isSupabaseConfigured = !!(
    process.env.NEXT_PUBLIC_SUPABASE_URL && 
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
  
  const supabase = isSupabaseConfigured ? createClient() : null;

  useEffect(() => {
    // If Supabase is not configured, skip auth and set default credits
    if (!isSupabaseConfigured || !supabase) {
      console.warn('⚠️ Supabase not configured - running without authentication');
      setUser(null);
      setLoading(false);
      // Set default credits for development
      useCredits.getState().setCredits(3);
      useCredits.getState().setPremium(false);
      return;
    }

    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
      
      // Load credits from database if user is logged in
      if (session?.user) {
        loadUserCredits();
      }
    }).catch((error) => {
      console.error('[AUTH] Error getting session:', error);
      setLoading(false);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
      
      // Load credits from database when user logs in
      if (session?.user) {
        loadUserCredits();
      } else {
        // Reset credits when user logs out
        useCredits.getState().setCredits(3);
        useCredits.getState().setPremium(false);
      }
    });

    return () => subscription.unsubscribe();
  }, [supabase, isSupabaseConfigured]);

  const loadUserCredits = async () => {
    try {
      const response = await fetch('/api/user/credits');
      if (response.ok) {
        const data = await response.json();
        if (data.credits !== undefined) {
          useCredits.getState().setCredits(data.credits);
          useCredits.getState().setPremium(data.isPremium || false);
        }
      }
    } catch (error) {
      console.error('[AUTH] Failed to load user credits:', error);
    }
  };

  const signUp = async (email: string, password: string) => {
    if (!isSupabaseConfigured || !supabase) {
      return { error: new Error('Supabase is not configured. Please set up your .env.local file.') };
    }

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
      });

      return { error };
    } catch (error) {
      return { error: error as Error };
    }
  };

  const signIn = async (email: string, password: string) => {
    if (!isSupabaseConfigured || !supabase) {
      return { error: new Error('Supabase is not configured. Please set up your .env.local file.') };
    }

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      return { error };
    } catch (error) {
      return { error: error as Error };
    }
  };

  const signInWithGoogle = async () => {
    if (!isSupabaseConfigured || !supabase) {
      console.error('Supabase is not configured');
      return;
    }

    try {
      await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });
    } catch (error) {
      console.error('[AUTH] Error signing in with Google:', error);
    }
  };

  const signOut = async () => {
    if (!isSupabaseConfigured || !supabase) {
      router.push('/login');
      return;
    }

    try {
      await supabase.auth.signOut();
      router.push('/login');
    } catch (error) {
      console.error('[AUTH] Error signing out:', error);
      router.push('/login');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signUp,
        signIn,
        signInWithGoogle,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
