import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("root layout never loads the AdSense JavaScript", async () => {
  const layout = await read("../app/layout.tsx");
  assert.doesNotMatch(layout, /pagead2\.googlesyndication\.com|adsbygoogle\.js|adsbygoogle/);
  assert.match(layout, /AnalyticsConsent/);
});
test("ad slot is a hard no-op regardless of environment variables", async () => {
  const slot = await read("../components/ad-slot.tsx");
  assert.match(slot, /return null/);
  assert.doesNotMatch(slot, /NEXT_PUBLIC_ADSENSE_ENABLED|adsbygoogle|pagead2\.googlesyndication\.com/);
});
test("CSP keeps ad frames and ad network script origins blocked", async () => {
  const config = await read("../next.config.ts");
  assert.match(config, /frame-src 'none'/);
  assert.match(config, /frame-ancestors 'none'/);
  assert.match(config, /script-src[^\n]*www\.googletagmanager\.com/);
  assert.doesNotMatch(config, /pagead2\.googlesyndication\.com|googlesyndication\.com|doubleclick\.net/);
  assert.doesNotMatch(config, /unsafe-eval/);
});
test("analytics script remains consent-gated and can be rejected", async () => {
  const consent = await read("../components/analytics-consent.tsx");
  assert.match(consent, /choice === "granted"/);
  assert.match(consent, /choice === "denied"/);
  assert.match(consent, /choose\("denied"\)/);
  assert.match(consent, /Privacy settings/);
});
test("privacy and terms accurately state that ads are not currently displayed", async () => {
  const privacy = await read("../app/privacy/page.tsx");
  const terms = await read("../app/terms/page.tsx");
  assert.match(privacy, /does not currently display advertising/i);
  assert.match(terms, /does not currently display advertising/i);
});
