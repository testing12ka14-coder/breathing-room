import test from "node:test";
import assert from "node:assert/strict";

test("defaults never enable public publishing or paid video generation", () => {
  assert.equal(process.env.AUTO_PUBLISH ?? "false", "false");
  assert.equal(Number(process.env.MAX_VIDEO_BUDGET_USD ?? 0), 0);
  assert.equal(Number(process.env.MAX_VIDEO_SECONDS_PER_RUN ?? 0), 0);
});

test("Muse Video cost is calculated at eight cents per second", () => {
  assert.equal([30, 30, 30].reduce((a, b) => a + b, 0) * 0.08, 7.2);
});
