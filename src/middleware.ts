import { SERVICE_CENTER_PREVIEW } from '@/lib/service-center-preview';
import { NextResponse, type NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const pathname = request.nextUrl.pathname;

  // Preview-only isolation. Existing commercial APIs, mail and cron must not
  // use the live project credentials when browsing the service design.
  if (SERVICE_CENTER_PREVIEW && (pathname === "/api" || pathname.startsWith("/api/"))) {
    return NextResponse.json({ error: "API indisponibil în preview-ul Centru Service." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }

  const shouldDisableCache =
    pathname === '/admin' ||
    pathname.startsWith('/admin/') ||
    pathname.startsWith('/api/admin/') ||
    pathname.startsWith('/produse/') ||
    pathname.startsWith('/api/products/');

  if (shouldDisableCache) {
    response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0');
    response.headers.set('Pragma', 'no-cache');
    response.headers.set('Expires', '0');
    response.headers.set('Surrogate-Control', 'no-store');
  }

  return response;
}

export const config = {
  matcher: ['/admin/:path*', '/api/:path*', '/produse/:path*'],
};
