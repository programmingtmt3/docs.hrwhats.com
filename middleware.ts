import { NextResponse, type NextRequest } from "next/server";

// لوحة التحكم انتقلت إلى لوحة الدعم: كل روابط /admin تتحول إلى هناك.
export function middleware() {
  const panel = process.env.ADMIN_PANEL_URL || "https://support.hrwhats.com/docs";
  return NextResponse.redirect(panel);
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
