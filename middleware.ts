import { NextRequest, NextResponse } from 'next/server';

const PUBLIC_ROUTES = ['/login', '/register'];
const AUTH_ROUTES = ['/login', '/register'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // We check 'isLoggedIn' — a non-httpOnly marker cookie set by the client
  // after a successful login. The actual auth tokens (httpOnly accessToken /
  // refreshToken) live on the backend domain and are invisible to this Edge
  // middleware, so we use this lightweight cookie purely for routing decisions.
  const isAuthenticated = request.cookies.has('isLoggedIn');

  if (pathname === '/') {
    return NextResponse.redirect(new URL(isAuthenticated ? '/dashboard' : '/login', request.url));
  }

  // Public page → authenticated user-কে dashboard-এ পাঠাও
  if (AUTH_ROUTES.includes(pathname) && isAuthenticated) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Protected pages → unauthenticated user-কে login-এ পাঠাও
  if (!PUBLIC_ROUTES.includes(pathname) && !isAuthenticated) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|public).*)',
  ],
};
