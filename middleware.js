import { NextResponse } from 'next/server';

export const config = {
  matcher: '/((?!_next|favicon.ico).*)',
};

export function middleware(request) {
  const country = request.geo?.country || request.headers.get('x-vercel-ip-country');
  if (country === 'TR') {
    return new NextResponse(
      `<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>Erişim Engellendi</title></head>
      <body style="background:#050505;color:#fff;font-family:Inter,sans-serif;display:flex;justify-content:center;align-items:center;height:100vh;text-align:center;">
      <div><div style="font-size:4rem;">🚫</div><h1>Erişim Engellendi</h1>
      <p style="color:#9a9a9a;">Bu siteye Türkiye'den erişim kısıtlanmıştır. VPN kullanarak farklı bir ülkeden bağlan.</p></div></body></html>`,
      { status: 403, headers: { 'content-type': 'text/html; charset=utf-8' } }
    );
  }
  return NextResponse.next();
}
