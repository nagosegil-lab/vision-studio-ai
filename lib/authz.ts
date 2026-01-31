import type { NextRequest } from 'next/server';

function isProd() {
  return process.env.NODE_ENV === 'production';
}

function getExpectedAdminSecret(): string | null {
  const secret = process.env.ADMIN_SECRET;

  // Fail-closed in production if not configured.
  if (isProd()) {
    if (!secret || secret.trim().length < 16) return null;
    if (secret === 'change-me-in-production') return null;
  }

  // In non-prod allow any non-empty secret (still recommended to set).
  return secret && secret.trim().length > 0 ? secret : null;
}

export function getAdminSecretFromRequest(request: NextRequest): string | null {
  const header = request.headers.get('x-admin-secret');
  if (header) return header;

  const cookie = request.cookies.get('admin-secret')?.value;
  if (cookie) return cookie;

  return null;
}

export function isAdminRequestAuthorized(request: NextRequest): boolean {
  const expected = getExpectedAdminSecret();
  if (!expected) return false;

  const provided = getAdminSecretFromRequest(request);
  if (!provided) return false;

  return provided === expected;
}

export function assertAdmin(request: NextRequest): { ok: true } | { ok: false; status: number; message: string } {
  const expected = getExpectedAdminSecret();
  if (!expected) {
    return {
      ok: false,
      status: 503,
      message: 'Admin is not configured (missing ADMIN_SECRET).',
    };
  }

  if (!isAdminRequestAuthorized(request)) {
    return { ok: false, status: 401, message: 'Unauthorized. Admin access required.' };
  }

  return { ok: true };
}

function getExpectedCronSecret(): string | null {
  const secret = process.env.CRON_SECRET;
  if (isProd() && (!secret || secret.trim().length < 16)) return null;
  return secret && secret.trim().length > 0 ? secret : null;
}

export function assertCron(request: NextRequest): { ok: true } | { ok: false; status: number; message: string } {
  const expected = getExpectedCronSecret();
  if (!expected) {
    return {
      ok: false,
      status: 503,
      message: 'Cron is not configured (missing CRON_SECRET).',
    };
  }

  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${expected}`) {
    return { ok: false, status: 401, message: 'Unauthorized' };
  }

  return { ok: true };
}

