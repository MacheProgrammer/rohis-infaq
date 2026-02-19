// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // 1. Mengecek keberadaan cookie dengan nama 'user_session'
  const session = request.cookies.get("user_session");

  // 2. Mengecek rute yang sedang diakses
  const isLoginPage = request.nextUrl.pathname.startsWith("/login");

  // 3. Jika belum login dan mencoba akses halaman tertutup (selain login)
  if (!session && !isLoginPage) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // 4. Jika sudah login tapi malah buka halaman login lagi
  if (session && isLoginPage) {
    return NextResponse.redirect(new URL("/", request.url)); // Arahkan ke dashboard/home
  }

  // Lanjutkan request jika aman
  return NextResponse.next();
}

// Konfigurasi route mana saja yang dilewati middleware ini
export const config = {
  // Mengecualikan API routes, file static, dan gambar agar performa tetap cepat
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
