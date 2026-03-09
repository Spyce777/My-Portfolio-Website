import { NextResponse, type NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  if (path.startsWith('/admin')) {
    const authCookie = request.cookies.get('admin_auth');
    
    // In a real app, you'd verify the token. 
    // Here we just check if it exists for the MVP.
    if (!authCookie && path !== '/admin/login') {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/admin/:path*',
};
