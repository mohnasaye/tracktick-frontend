import { NextResponse } from 'next/server';

// Define protected routes
const protectedRoutes = [
  '/dashboard',
  '/campaigns',
  // Add more protected routes here as needed
];

// Define public routes that don't need authentication
const publicRoutes = [
  '/',
  '/sign-in',
  '/sign-up',
  '/forgot-password',
  '/about',
  '/contact',
  '/pricing',
  '/integrations',
  '/resources',
];

/**
 * Basic token validation (format checking)
 * More detailed validation happens in the useAuth hook
 */
function isValidTokenFormat(token) {
  if (!token || typeof token !== 'string') {
    return false;
  }

  // Check if token has reasonable length (JWT tokens are typically longer)
  if (token.length < 10) {
    return false;
  }

  // Check if it looks like a JWT token (has dots) or other valid format
  // Adjust this based on your token format
  if (token.includes('.') && token.split('.').length === 3) {
    return true; // Looks like JWT
  }

  // If it's not JWT but has reasonable length, allow it
  // The real validation will happen server-side
  return token.length > 20;
}

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Check if the current path is a protected route
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  // Check if the current path is a public route
  const isPublicRoute = publicRoutes.some(
    (route) => pathname === route || pathname.startsWith(route)
  );

  // Get auth token from cookies
  const authToken = request.cookies.get('authToken')?.value;
  const hasValidTokenFormat = isValidTokenFormat(authToken);

  // If it's a protected route and user doesn't have a valid token format
  if (isProtectedRoute && !hasValidTokenFormat) {
    // Redirect to sign-in page
    const signInUrl = new URL('/sign-in', request.url);
    signInUrl.searchParams.set('redirect', pathname); // Add redirect parameter
    return NextResponse.redirect(signInUrl);
  }

  // If user has a token and tries to access sign-in/sign-up
  if (
    hasValidTokenFormat &&
    (pathname === '/sign-in' || pathname === '/sign-up')
  ) {
    // Redirect to dashboard
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

// Configure which routes this middleware runs on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public assets
     */
    '/((?!api|_next/static|_next/image|favicon.ico|assets|documentation).*)',
  ],
};
