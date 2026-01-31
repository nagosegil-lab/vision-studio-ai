import { NextRequest, NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase-server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');

  try {
    const supabase = createSupabaseServerClient();

    if (code) {
      await supabase.auth.exchangeCodeForSession(code);
    }

    const { data, error } = await supabase.auth.getUser();
    if (!error && data.user) {
      const existing = await prisma.user.findUnique({ where: { id: data.user.id } });
      if (!existing) {
        await prisma.user.create({
          data: {
            id: data.user.id,
            email: data.user.email || null,
            credits: 3,
          },
        });
      }
    }
  } catch (e) {
    // Don't block login flow; user can still proceed, and profile can be created later.
    console.error('[AUTH CALLBACK] Error:', e);
  }

  return NextResponse.redirect(`${requestUrl.origin}/dashboard`);
}
