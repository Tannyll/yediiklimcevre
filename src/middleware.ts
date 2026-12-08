import { NextResponse, type NextRequest } from "next/server";
import { PANEL_PATHS } from "@/lib/auth/paths";
import { ADMIN_SESSION_COOKIE, verifyAdminSessionToken } from "@/lib/auth/token";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLoginRoute =
    pathname === PANEL_PATHS.login || pathname === `${PANEL_PATHS.login}/`;

  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const session = await verifyAdminSessionToken(token);

  if (isLoginRoute) {
    if (session) {
      return NextResponse.redirect(new URL(PANEL_PATHS.root, request.url));
    }
    return NextResponse.next();
  }

  if (!session) {
    return NextResponse.redirect(new URL(PANEL_PATHS.login, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/vega/:path*"],
};
