import assert from "node:assert/strict";
import test from "node:test";

const hooksModuleUrl = new URL("./test-hooks.mts", import.meta.url).href;
const hooksModule = (await import(hooksModuleUrl)) as {
  registerTestModuleHooks: () => void;
};
hooksModule.registerTestModuleHooks();

const { resolveQrLanguage } = await import("@/lib/qr-redirect");
const { GET: cardGet, HEAD: cardHead } = await import("@/app/c/route");
const { GET: sampleGet } = await import("@/app/s/route");

test("routes Spanish device languages to Spanish", () => {
  assert.equal(
    resolveQrLanguage(
      new Headers({ "accept-language": "es-ES,es;q=0.9,en;q=0.8" }),
    ),
    "es",
  );
  assert.equal(
    resolveQrLanguage(new Headers({ "accept-language": "ca-ES,en;q=0.7" })),
    "es",
  );
  assert.equal(
    resolveQrLanguage(new Headers({ "accept-language": "eu,en;q=0.8" })),
    "es",
  );
  assert.equal(
    resolveQrLanguage(new Headers({ "accept-language": "gl-ES" })),
    "es",
  );
});

test("routes non-Spanish device languages to English", () => {
  assert.equal(
    resolveQrLanguage(
      new Headers({ "accept-language": "en-GB,en;q=0.9,es;q=0.5" }),
    ),
    "en",
  );
  assert.equal(
    resolveQrLanguage(new Headers({ "accept-language": "fr-FR,en-US;q=0.8" })),
    "en",
  );
  assert.equal(
    resolveQrLanguage(new Headers({ "accept-language": "de-DE,de;q=0.9" })),
    "en",
  );
});

test("falls back to Spain country header only when Accept-Language has no es/en signal", () => {
  assert.equal(resolveQrLanguage(new Headers({ "cf-ipcountry": "ES" })), "es");
  assert.equal(
    resolveQrLanguage(
      new Headers({
        "accept-language": "en-US,en;q=0.9",
        "cf-ipcountry": "ES",
      }),
    ),
    "en",
  );
  assert.equal(resolveQrLanguage(new Headers({ "cf-ipcountry": "IN" })), "en");
});

test("/c redirects with 302, no-store, Vary, and campaign UTMs", () => {
  const esRes = cardGet(
    new Request("https://karmarisedglobal.com/c", {
      headers: { "accept-language": "es-ES,es;q=0.9" },
    }),
  );
  assert.equal(esRes.status, 302);
  assert.equal(
    esRes.headers.get("location"),
    "https://karmarisedglobal.com/es?utm_source=qr&utm_medium=print&utm_campaign=business-card",
  );
  assert.equal(
    esRes.headers.get("cache-control"),
    "no-store, no-cache, must-revalidate",
  );
  assert.equal(esRes.headers.get("vary"), "Accept-Language, CF-IPCountry");
  assert.equal(esRes.headers.get("x-robots-tag"), "noindex, nofollow");

  const enHeadRes = cardHead(
    new Request("https://karmarisedglobal.com/c", {
      headers: { "accept-language": "en-GB,en;q=0.9" },
    }),
  );
  assert.equal(enHeadRes.status, 302);
  assert.equal(
    enHeadRes.headers.get("location"),
    "https://karmarisedglobal.com/?utm_source=qr&utm_medium=print&utm_campaign=business-card",
  );
});

test("/s redirects sample box scans to how-we-work in device language", () => {
  const esRes = sampleGet(
    new Request("https://karmarisedglobal.com/s", {
      headers: { "accept-language": "es-ES" },
    }),
  );
  assert.equal(esRes.status, 302);
  assert.equal(
    esRes.headers.get("location"),
    "https://karmarisedglobal.com/es/how-we-work?utm_source=qr&utm_medium=print&utm_campaign=sample-box",
  );

  const enRes = sampleGet(
    new Request("https://karmarisedglobal.com/s", {
      headers: { "accept-language": "pt-PT,en;q=0.7" },
    }),
  );
  assert.equal(enRes.status, 302);
  assert.equal(
    enRes.headers.get("location"),
    "https://karmarisedglobal.com/how-we-work?utm_source=qr&utm_medium=print&utm_campaign=sample-box",
  );
});
