import { siteUrl, type SiteLanguage } from "@/lib/urls";

const SPAIN_REGIONAL_LANGUAGES = new Set(["ca", "eu", "gl"]);

export const LANGUAGE_PREFERENCE_COOKIE = "site_lang";

const BOT_USER_AGENT_PATTERN =
  /bot\b|crawler|spider|slurp|externalhit|externalagent|yandex|whatsapp|preview|lighthouse|pagespeed|headlesschrome/i;

export type RootAutoRouteDecision =
  | { readonly action: "redirect"; readonly location: string }
  | { readonly action: "next"; readonly persistEnglishCookie: boolean };

function readCookieValue(
  cookieHeader: string,
  cookieName: string,
): string | null {
  if (!cookieHeader) {
    return null;
  }

  const parts = cookieHeader.split(";");
  const prefix = `${cookieName}=`;

  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      return trimmed.slice(prefix.length).trim().toLowerCase();
    }
  }

  return null;
}

function isSameOriginSpanishReferer(
  requestUrl: string,
  referer: string,
): boolean {
  if (!referer) {
    return false;
  }

  try {
    const current = new URL(requestUrl);
    const ref = new URL(referer);
    return (
      ref.origin === current.origin &&
      (ref.pathname === "/es" || ref.pathname.startsWith("/es/"))
    );
  } catch {
    return false;
  }
}

export function evaluateRootLanguageRedirect(
  request: Request,
): RootAutoRouteDecision {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return { action: "next", persistEnglishCookie: false };
  }

  const reqHeaders = request.headers;

  // Never hijack Next.js internal RSC / prefetch fetches.
  if (
    reqHeaders.has("rsc") ||
    reqHeaders.has("next-router-prefetch") ||
    reqHeaders.get("purpose")?.toLowerCase() === "prefetch"
  ) {
    return { action: "next", persistEnglishCookie: false };
  }

  // Keep "/" crawlable in English for search engines and social preview bots.
  const userAgent = reqHeaders.get("user-agent") ?? "";
  if (BOT_USER_AGENT_PATTERN.test(userAgent)) {
    return { action: "next", persistEnglishCookie: false };
  }

  const savedPreference = readCookieValue(
    reqHeaders.get("cookie") ?? "",
    LANGUAGE_PREFERENCE_COOKIE,
  );
  if (savedPreference === "en") {
    return { action: "next", persistEnglishCookie: false };
  }

  // Navigating from /es back to / explicitly opts into English.
  if (
    isSameOriginSpanishReferer(request.url, reqHeaders.get("referer") ?? "")
  ) {
    return { action: "next", persistEnglishCookie: true };
  }

  const shouldRedirectToSpanish =
    savedPreference === "es" || resolveQrLanguage(reqHeaders) === "es";

  if (!shouldRedirectToSpanish) {
    return { action: "next", persistEnglishCookie: false };
  }

  const currentUrl = new URL(request.url);
  const destination = new URL("/es", resolveOrigin(request.url));
  destination.search = currentUrl.search;

  return { action: "redirect", location: destination.toString() };
}

export interface QrRedirectConfig {
  readonly campaign: string;
  readonly destinations: Record<SiteLanguage, string>;
}

interface ParsedLanguageEntry {
  readonly primary: string;
  readonly quality: number;
  readonly index: number;
}

function parseAcceptLanguage(
  headerValue: string,
): readonly ParsedLanguageEntry[] {
  if (!headerValue.trim()) {
    return [];
  }

  const parsed: ParsedLanguageEntry[] = [];
  const rawParts = headerValue.split(",");

  for (let index = 0; index < rawParts.length; index += 1) {
    const part = rawParts[index]?.trim();
    if (!part) {
      continue;
    }

    const segments = part.split(";");
    const rawTag = segments[0]?.trim().toLowerCase() ?? "";
    if (!rawTag || rawTag === "*") {
      continue;
    }

    let quality = 1;
    for (let i = 1; i < segments.length; i += 1) {
      const param = segments[i]?.trim().toLowerCase() ?? "";
      if (param.startsWith("q=")) {
        const parsedQuality = Number.parseFloat(param.slice(2));
        quality = Number.isFinite(parsedQuality) ? parsedQuality : 0;
        break;
      }
    }

    if (quality <= 0) {
      continue;
    }

    const primary = rawTag.split("-")[0] ?? "";
    if (!primary) {
      continue;
    }

    parsed.push({ primary, quality, index });
  }

  parsed.sort((a, b) => {
    if (b.quality !== a.quality) {
      return b.quality - a.quality;
    }
    return a.index - b.index;
  });

  return parsed;
}

export function resolveQrLanguage(requestHeaders: Headers): SiteLanguage {
  const acceptLanguage = requestHeaders.get("accept-language") ?? "";
  const entries = parseAcceptLanguage(acceptLanguage);

  for (const entry of entries) {
    if (entry.primary === "es" || SPAIN_REGIONAL_LANGUAGES.has(entry.primary)) {
      return "es";
    }
    if (entry.primary === "en") {
      return "en";
    }
  }

  const country = (requestHeaders.get("cf-ipcountry") ?? "")
    .trim()
    .toUpperCase();
  if (country === "ES") {
    return "es";
  }

  return "en";
}

function resolveOrigin(requestUrl: string): string {
  try {
    const parsed = new URL(requestUrl);
    if (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1") {
      return parsed.origin;
    }
  } catch {
    // Fall back to canonical siteUrl when request URL is malformed.
  }
  return siteUrl;
}

export function buildQrRedirectUrl(
  requestUrl: string,
  requestHeaders: Headers,
  config: QrRedirectConfig,
): string {
  const language = resolveQrLanguage(requestHeaders);
  const path = config.destinations[language];
  const target = new URL(path, resolveOrigin(requestUrl));

  target.searchParams.set("utm_source", "qr");
  target.searchParams.set("utm_medium", "print");
  target.searchParams.set("utm_campaign", config.campaign);

  return target.toString();
}

export function createQrRedirectResponse(
  request: Request,
  config: QrRedirectConfig,
): Response {
  const location = buildQrRedirectUrl(request.url, request.headers, config);

  return new Response(null, {
    status: 302,
    headers: {
      Location: location,
      "Cache-Control": "no-store, no-cache, must-revalidate",
      Vary: "Accept-Language, CF-IPCountry",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
