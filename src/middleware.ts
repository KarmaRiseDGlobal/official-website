import { NextResponse, type NextRequest } from "next/server";

import {
  evaluateRootLanguageRedirect,
  LANGUAGE_PREFERENCE_COOKIE,
} from "@/lib/qr-redirect";

export function middleware(request: NextRequest): NextResponse {
  const decision = evaluateRootLanguageRedirect(request);

  if (decision.action === "redirect") {
    const response = NextResponse.redirect(decision.location, 302);
    response.headers.set(
      "Cache-Control",
      "no-store, no-cache, must-revalidate",
    );
    response.headers.set("Vary", "Accept-Language, CF-IPCountry, Cookie");
    return response;
  }

  const response = NextResponse.next();
  if (decision.persistEnglishCookie) {
    response.cookies.set(LANGUAGE_PREFERENCE_COOKIE, "en", {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
  }
  return response;
}

export const config = {
  matcher: ["/"],
};
