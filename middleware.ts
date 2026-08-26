import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const authRoutes = ["/login", "/signup", "/verify-email", "/forget-password"];
const protectedRoutes = ["/profile", "/booking"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accessToken = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value;
  const hasToken = !!(accessToken || refreshToken);

  const isAuthRoute = authRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
  const isProtectedRoute = protectedRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
  const isAdminRoute = pathname.startsWith("/admin");
  const isPublicRoute = !isAdminRoute && !isAuthRoute && !isProtectedRoute;

  if (isAuthRoute && hasToken) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if ((isProtectedRoute || isAdminRoute) && !hasToken) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (isAdminRoute && accessToken) {
    try {
      const payloadBase64 = accessToken.split(".")[1];
      const decodedPayload = JSON.parse(atob(payloadBase64));

      if (decodedPayload.role !== "ADMIN") {
        return NextResponse.redirect(new URL("/", request.url));
      }
    } catch {
      return NextResponse.next();
    }
  }

  if (isPublicRoute && accessToken) {
    try {
      const payloadBase64 = accessToken.split(".")[1];
      const decodedPayload = JSON.parse(atob(payloadBase64));

      if (decodedPayload.role === "ADMIN") {
        return NextResponse.redirect(new URL("/admin", request.url));
      }
    } catch {
      return NextResponse.next();
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
