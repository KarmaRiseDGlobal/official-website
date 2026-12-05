import {
  createQrRedirectResponse,
  type QrRedirectConfig,
} from "@/lib/qr-redirect";

const SAMPLE_BOX_QR: QrRedirectConfig = {
  campaign: "sample-box",
  destinations: {
    en: "/how-we-work",
    es: "/es/how-we-work",
  },
};

export function GET(request: Request): Response {
  return createQrRedirectResponse(request, SAMPLE_BOX_QR);
}

export function HEAD(request: Request): Response {
  return createQrRedirectResponse(request, SAMPLE_BOX_QR);
}
