import {
  createQrRedirectResponse,
  type QrRedirectConfig,
} from "@/lib/qr-redirect";

const BUSINESS_CARD_QR: QrRedirectConfig = {
  campaign: "business-card",
  destinations: {
    en: "/",
    es: "/es",
  },
};

export function GET(request: Request): Response {
  return createQrRedirectResponse(request, BUSINESS_CARD_QR);
}

export function HEAD(request: Request): Response {
  return createQrRedirectResponse(request, BUSINESS_CARD_QR);
}
