import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("brand icons and social preview are served by this website", async () => {
  const layout = await read("../app/layout.tsx");
  const icon = await read("../app/icon.svg");
  const appleIcon = await read("../app/apple-icon.tsx");
  const socialImage = await read("../app/opengraph-image.tsx");

  assert.doesNotMatch(layout, /mymoneyflowblog\.wordpress\.com/);
  assert.match(layout, /\/opengraph-image/);
  assert.match(icon, /<svg/);
  assert.match(appleIcon, /ImageResponse/);
  assert.match(socialImage, /ImageResponse/);
});

test("the sitemap derives article URLs from the published blog data", async () => {
  const sitemap = await read("../app/sitemap.ts");
  assert.match(sitemap, /import \{ blogPosts \} from ["']@\/lib\/blog["']/);
  assert.match(sitemap, /blogPosts\.map\(\(post\)/);
  assert.doesNotMatch(sitemap, /"how-to-make-a-monthly-budget"/);
});
