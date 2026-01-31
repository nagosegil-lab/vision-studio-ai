import { NextRequest, NextResponse } from 'next/server';

function isProd() {
  return process.env.NODE_ENV === 'production';
}

function getExpectedAdminSecret(): string | null {
  const secret = process.env.ADMIN_SECRET;

  if (isProd()) {
    if (!secret || secret.trim().length < 16) return null;
    if (secret === 'change-me-in-production') return null;
  }

  return secret && secret.trim().length > 0 ? secret : null;
}

export async function POST(request: NextRequest) {
  const expected = getExpectedAdminSecret();
  if (!expected) {
    return NextResponse.json(
      { error: 'Admin is not configured (missing ADMIN_SECRET).' },
      { status: 503 }
    );
  }

  let secret: string | undefined;
  try {
    const body = (await request.json()) as { secret?: unknown };
    secret = typeof body.secret === 'string' ? body.secret : undefined;
  } catch {
    secret = undefined;
  }

  if (!secret) {
    return NextResponse.json({ error: 'secret is required' }, { status: 400 });
  }

  if (secret !== expected) {
    return NextResponse.json({ error: 'Invalid admin secret' }, { status: 401 });
  }

  const response = NextResponse.json({ success: true });

  response.cookies.set('admin-secret', secret, {
    httpOnly: true,
    secure: isProd(),
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24, // 24h
  });

  return response;
}

