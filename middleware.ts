import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { isAdminRequestAuthorized } from '@/lib/authz';

/**
 * Middleware to protect routes
 * - /dashboard routes: Auth check is done client-side in AuthProvider
 * - /admin routes: Require admin secret
 */

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Allow accessing the admin login page without auth
  if (pathname === '/admin/login') {
    return NextResponse.next();
  }

  // Protect /admin/* and /api/admin/*
  if (pathname.startsWith('/admin') || pathname.startsWith('/api/admin')) {
    const authorized = isAdminRequestAuthorized(request);
    if (!authorized) {
      if (pathname.startsWith('/api/admin')) {
        return NextResponse.json({ error: 'Unauthorized. Admin access required.' }, { status: 401 });
      }

      const url = request.nextUrl.clone();
      url.pathname = '/admin/login';
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*'],
};
