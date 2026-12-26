import { mkdir, writeFile } from "node:fs/promises";
import { config } from "./config.js";
import { groundedJson, museClient } from "./muse.js";
import { renderScenes } from "./video.js";
import { uploadVideo } from "./youtube.js";
import type { EditorialPackage } from "./types.js";

const editorialPrompt = `You are the editorial team for a US consumer-economics YouTube channel called The Real Cost of Living.
Create one original, evidence-led 6–8 minute explainer and one 25–30 second vertical Short from the same topic.
Audience: adults in the United States. Cover housing, rent, insurance, household bills, consumer costs and practical money decisions.
Choose a timely but durable topic with primary-source data. Search the web. Prefer US government, regulators, public datasets, research institutions and original company disclosures. Never invent statistics, source URLs, quotes or dates. Do not give personalized financial, legal, tax or investment advice.
Avoid copied scripts, derivative creator formats, sensational claims, fake endorsements or guaranteed savings.
Return JSON: topic, angle, title, description, tags array, sources (at least 3 objects with title/url/publisher/accessedAt), factCheck (at least 5 explicit checks and limitations), script (complete original narration), scenes (12–16 objects with narration, visualPrompt, durationSeconds 20–30; total 360–480 seconds), short (title, hook, narration, visualPrompt), thumbnailPrompt, syntheticDisclosure boolean.
Each scene narration must be a verbatim contiguous part of the script. Visual prompts must avoid logos, trademarks and copyrighted characters. Distinguish national averages from local variation. Cite sources by name naturally in the narration.`;

function validate(pkg: EditorialPackage) {
  if (!pkg.title || pkg.title.length > 100 || !pkg.script || pkg.sources.length < 3 || pkg.factCheck.length < 5) throw new Error("Editorial validation failed.");
  for (const source of pkg.sources) if (new URL(source.url).protocol !== "https:") throw new Error("Only HTTPS sources are accepted.");
  if (pkg.scenes.length < 8 || pkg.scenes.some((s) => s.durationSeconds < 4 || s.durationSeconds > 30 || !s.narration || !s.visualPrompt)) throw new Error("Scene plan validation failed.");
  const longSeconds = pkg.scenes.reduce((sum, scene) => sum + scene.durationSeconds, 0);
  if (longSeconds < 360 || longSeconds > 480) throw new Error("Long-form video must be 6–8 minutes.");
  if (pkg.scenes.some((s) => !pkg.script.includes(s.narration))) throw new Error("Scene narration is not verbatim from the script.");
  if (!pkg.short?.title || !pkg.short?.narration || !pkg.short?.visualPrompt) throw new Error("Short-form script is missing.");
}

async function makeThumbnail(prompt: string) {
  const env = config();
  if (env.MAX_IMAGE_BUDGET_USD < 0.01) throw new Error("Thumbnail generation disabled: set MAX_IMAGE_BUDGET_USD to at least 0.01.");
  const result = await museClient().images.generate({ model: env.MUSE_IMAGE_MODEL, prompt: prompt + ". YouTube documentary thumbnail, 16:9 landscape, clear focal point, high contrast, no brand logos, no misleading text.", size: "1280x720" as never, output_format: "png" });
  const image = result.data?.[0]?.b64_json;
  if (!image) throw new Error("Muse Image returned no thumbnail.");
  const file = "artifacts/thumbnail.png";
  await writeFile(file, Buffer.from(image, "base64"));
  return file;
}

export async function runAgent(dryRun: boolean) {
  const env = config();
  const pkg = await groundedJson<EditorialPackage>(editorialPrompt);
  validate(pkg);
  await mkdir("artifacts", { recursive: true });
  await writeFile("artifacts/editorial-package.json", JSON.stringify(pkg, null, 2));
  if (dryRun) { console.log("Dry run complete. No image/video generation or YouTube upload performed."); return; }
  if (env.AUTO_PUBLISH !== "true" || env.PUBLISH_PRIVACY !== "public") throw new Error("Public auto-publishing is disabled by configuration.");
  const shortScene = { narration: pkg.short.narration, visualPrompt: pkg.short.visualPrompt, durationSeconds: 30 };
  const totalSeconds = pkg.scenes.reduce((sum, scene) => sum + scene.durationSeconds, 0) + shortScene.durationSeconds;
  const totalVideoCost = totalSeconds * 0.08;
  if (env.MAX_VIDEO_BUDGET_USD <= 0 || env.MAX_VIDEO_SECONDS_PER_RUN <= 0 || totalSeconds > env.MAX_VIDEO_SECONDS_PER_RUN || totalVideoCost > env.MAX_VIDEO_BUDGET_USD) {
    throw new Error("Combined long + Short video render exceeds the configured budget/seconds cap.");
  }
  const thumbnail = await makeThumbnail(pkg.thumbnailPrompt);
  const long = await renderScenes(pkg.scenes, "16:9", "artifacts/long", env.MAX_VIDEO_BUDGET_USD, env.MAX_VIDEO_SECONDS_PER_RUN);
  const short = await renderScenes([shortScene], "9:16", "artifacts/short", env.MAX_VIDEO_BUDGET_USD, env.MAX_VIDEO_SECONDS_PER_RUN);
  const description = pkg.description + "\n\nSources:\n" + pkg.sources.map((s) => "- " + s.publisher + ": " + s.url).join("\n") + "\n\nThis video uses AI-generated visuals and audio. Factual claims are supported by the sources listed above.";
  const longId = await uploadVideo(long.master, { title: pkg.title, description, tags: pkg.tags }, "public", thumbnail);
  const shortId = await uploadVideo(short.master, { title: pkg.short.title, description, tags: pkg.tags }, "public", thumbnail);
  await writeFile("artifacts/upload-receipt.json", JSON.stringify({ longId, shortId, totalVideoSeconds: totalSeconds, estimatedVideoCostUsd: totalVideoCost, estimatedImageCostUsd: 0.01, publishedAt: new Date().toISOString() }, null, 2));
  console.log("Published long video " + longId + " and Short " + shortId);
}
