import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("AdSense loader is not injected into the application shell", async () => {
  const layout = await read("app/layout.tsx");
  assert.doesNotMatch(layout, /pagead\\.googlesyndication\\.com\\/pagead\\/js\\/adsbygoogle\\.js/);
  assert.match(layout, /google-adsense-account/);
});

test("ad slots fail closed regardless of public environment variables", async () => {
  const slot = await read("components/ad-slot.tsx");
  assert.match(slot, /const enabled = false/);
  assert.doesNotMatch(slot, /NEXT_PUBLIC_ADSENSE_ENABLED === "true"/);
});

test("CSP keeps frames blocked and does not allow ad delivery origins", async () => {
  const config = await read("next.config.ts");
  assert.match(config, /frame-src 'none'/);
  assert.match(config, /frame-ancestors 'none'/);
  assert.doesNotMatch(config, /pagead\\.googlesyndication\\.com|googlesyndication\\.com|doubleclick\\.net/);
  assert.doesNotMatch(config, /unsafe-eval/);
});

test("analytics script is loaded only after explicit analytics opt-in", async () => {
  const consent = await read("components/analytics-consent.tsx");
  assert.match(consent, /choice === "granted"/);
  assert.match(consent, /choose\\("denied"\\)/);
});
