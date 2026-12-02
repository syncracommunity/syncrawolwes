import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Bakım modu anahtarı: Vercel'de ortam değişkeni ayarlayarak kontrol edin
const IS_MAINTENANCE = process.env.MAINTENANCE_MODE === 'true'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Beyaz liste: statik kaynaklar, API, bakım sayfasının kendisi engellenmez
  // Admin arka plan yolunuz varsa (örneğin /admin), onu da buraya ekleyin, yoksa kendiniz de giremezsiniz
  const bypassPaths = [
    '/_next',           // Next.js statik kaynakları
    '/api',             // API rotaları
    '/favicon.ico',
    '/maintenance',     // Bakım sayfasının kendisi
    // '/admin',        // Admin arka planınız varsa yorumu kaldırın
  ]

  if (bypassPaths.some(path => pathname.startsWith(path))) {
    return NextResponse.next()
  }

  // Bakım modu açıksa, tüm istekleri bakım sayfasına yönlendir
  if (IS_MAINTENANCE) {
    return NextResponse.rewrite(new URL('/maintenance', request.url), {
      status: 503, // Arama motorlarına geçici olduğunu bildirir, sıralamayı silmez
    })
  }

  return NextResponse.next()
}

// Eşleştirme kuralları: statik kaynakları hariç tut, gereksiz performans kaybını önle
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
