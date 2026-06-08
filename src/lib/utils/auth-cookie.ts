/**
 * Client-side marker cookie helpers.
 * 
 * The actual auth tokens (accessToken, refreshToken) are httpOnly cookies set
 * by the backend on its own domain. Because Next.js middleware runs on the 
 * frontend domain (Vercel), it cannot read those cross-domain backend cookies.
 *
 * To fix this, we set a lightweight non-httpOnly `isLoggedIn` cookie on the 
 * frontend domain after a successful login. Middleware reads this cookie to 
 * decide routing. It carries no sensitive data — the real auth happens via
 * the backend's httpOnly tokens on every API request.
 */

const COOKIE_NAME = 'isLoggedIn';

export function setAuthMarkerCookie() {
  if (typeof document === 'undefined') return;
  // 7 days to match refreshToken lifetime
  const maxAge = 7 * 24 * 60 * 60;
  document.cookie = `${COOKIE_NAME}=true; path=/; max-age=${maxAge}; SameSite=Lax`;
}

export function clearAuthMarkerCookie() {
  if (typeof document === 'undefined') return;
  document.cookie = `${COOKIE_NAME}=; path=/; max-age=0; SameSite=Lax`;
}
