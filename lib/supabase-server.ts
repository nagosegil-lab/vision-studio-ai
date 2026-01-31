import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import type { CookieOptions } from '@supabase/ssr';
import type { User } from '@supabase/supabase-js';

type SupabaseServerClient = ReturnType<typeof createServerClient>;

function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  return { url, anonKey };
}

export function createSupabaseServerClient(): SupabaseServerClient {
  const { url, anonKey } = getSupabaseEnv();

  if (!url || !anonKey) {
    throw new Error(
      'Missing Supabase environment variables. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.'
    );
  }

  const cookieStore = cookies();

  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        for (const { name, value, options } of cookiesToSet) {
          cookieStore.set(name, value, options as CookieOptions);
        }
      },
    },
  });
}

export async function getServerUser(): Promise<User | null> {
  let supabase: SupabaseServerClient;
  try {
    supabase = createSupabaseServerClient();
  } catch (e) {
    // Allow local/dev runs without Supabase env configured.
    if (process.env.NODE_ENV === 'production') {
      throw e;
    }
    return null;
  }

  const { data, error } = await supabase.auth.getUser();

  if (error) {
    // Treat as unauthenticated (bad/expired cookie, missing session, etc.)
    return null;
  }

  return data.user ?? null;
}

export async function requireServerUser(): Promise<User> {
  const user = await getServerUser();
  if (!user) {
    throw new Error('Unauthorized');
  }
  return user;
}

