import { NextResponse } from 'next/server';
import { AUTH_COOKIE } from '@/lib/authConstants';

// Middleware runs on the edge runtime, so this only checks whether a token
// cookie is present (fast redirect for a clearly logged-out visitor).
// The real signature/expiry check happens server-side in each API route
// via getCurrentUser(), which runs in the Node runtime.

const PUBLIC_PATHS = ['/login', '/signup'];

export function middleware(request) {
  const { pathname } = request.nextUrl;

  const isPublic = PUBLIC_PATHS.some((p) => pathname === p);
  const isApiAuth = pathname.startsWith('/api/auth');
  const isStatic = pathname.startsWith('/_next') || pathname.startsWith('/favicon');

  if (isPublic || isApiAuth || isStatic) {
    return NextResponse.next();
  }

  const token = request.cookies.get(AUTH_COOKIE)?.value;

  // Protect page routes (not /api/* — those return their own 401 JSON)
  if (!token && !pathname.startsWith('/api')) {
    const loginUrl = new URL('/login', request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
