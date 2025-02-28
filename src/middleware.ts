import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// This middleware handles authentication redirects
export function middleware(request: NextRequest) {
  // For static export, we need to handle these routes specially
  const authPaths = ['/auth/signin', '/auth/error', '/admin/reviews'];
  
  // Check if the current path is in the auth paths
  if (authPaths.some(path => request.nextUrl.pathname.startsWith(path))) {
    // For static export, we'll just let the client-side handle the authentication
    return NextResponse.next();
  }
  
  return NextResponse.next();
}

// Configure the middleware to run only on specific paths
export const config = {
  matcher: [
    '/auth/:path*',
    '/admin/:path*',
  ],
};
