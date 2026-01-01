import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { isAuthPath, PATHS } from './utils/router.helper';

export function middleware(req: NextRequest) {
  return NextResponse.next();
  if (isAuthPath(req.nextUrl.pathname)) {
    return NextResponse.next();
  }
  const refreshToken = req.cookies.get('refreshToken')?.value.trim();

  if (!refreshToken) {
    const response = NextResponse.redirect(new URL(PATHS.AUTH.LOGIN, req.url));

    response.cookies.set('targetPath', req.nextUrl.pathname, {
      path: '/',
      httpOnly: false,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
    });

    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|api|images|favicon.ico).*)'],
};
