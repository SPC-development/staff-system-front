import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Middleware for future RBAC implementation.
 *
 * CURRENT STATUS:
 * - Authentication is handled client-side via AuthContext and localStorage.
 * - Middleware is effectively disabled for auth checks because it cannot access localStorage.
 *
 * FUTURE PLAN:
 * - Implement cookie-based authentication.
 * - Use middleware to check cookies and redirect before page load.
 */
export function middleware(req: NextRequest) {
  // Placeholder for future cookie checking
  // const token = req.cookies.get('token');

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|api|images|favicon.ico).*)'],
};
