import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { isAuthPage } from './utils/router.helper';

export function middleware(req: NextRequest) {
  const token = req.cookies.get('token')?.value.trim();

  const authPage = isAuthPage(req.nextUrl.pathname);

  if (!token && !authPage) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  if (token && authPage) {
    return NextResponse.redirect(new URL('/dashboard', req.url));
  }

  return NextResponse.next(); 
}

export const config = {
  matcher: ['/dashboard/:path*', '/profile/:path*', '/settings/:path*', '/login', '/signup'],
};
