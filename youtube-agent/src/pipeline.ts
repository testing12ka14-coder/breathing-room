import { mkdir, writeFile } from "node:fs/promises";
import { config } from "./config.js";
import { groundedJson } from "./muse.js";
import { renderScenes, makeShort } from "./video.js";
import { uploadVideo } from "./youtube.js";
import type { EditorialPackage } from "./types.js";

const editorialPrompt = `You are the editorial team for a US consumer-economics YouTube channel called The Real Cost of Living.
Create one original, evidence-led 6–8 minute explainer and one 45–58 second Short from the same topic.
Audience: adults in the United States. Cover housing, rent, insurance, household bills, consumer costs and practical money decisions.
Choose a timely but durable topic with primary-source data. Search the web. Prefer US government, regulators, public datasets, research institutions and original company disclosures. Never invent statistics, source URLs, quotes or dates. Do not give personalized financial, legal, tax or investment advice.
Avoid copied scripts, derivative creator formats, sensational claims, fake endorsements or guaranteed savings.
Return JSON: topic, angle, title, description, tags array, sources (at least 3 objects with title/url/publisher/accessedAt), factCheck (at least 5 explicit checks and limitations), script (complete original narration), scenes (12–16 objects with narration, visualPrompt, durationSeconds 20–30; total 360–480 seconds), short (title, hook, narration, visualPrompt), thumbnailPrompt, syntheticDisclosure boolean.
Each scene narration must be a verbatim contiguous part of the script. Visual prompts must avoid logos, trademarks and copyrighted characters. Distinguish national averages from local variation. Cite sources by name naturally in the narration.`;

function validate(pkg: EditorialPackage) {
  if (!pkg.title || pkg.title.length > 100 || !pkg.script || pkg.sources.length < 3 || pkg.factCheck.length < 5) throw new Error("Editorial validation failed.");
  for (const source of pkg.sources) {
    const url = new URL(source.url);
    if (url.protocol !== "https:") throw new Error("Only HTTPS sources are accepted.");
  }
  if (pkg.scenes.length < 8 || pkg.scenes.some((s) => s.durationSeconds < 4 || s.durationSeconds > 30 || !s.narration || !s.visualPrompt)) throw new Error("Scene plan validation failed.");
  if (pkg.scenes.some((s) => !pkg.script.includes(s.narration))) throw new Error("Scene narration is not verbatim from the script.");
}

export async function runAgent(dryRun: boolean) {
  const env = config();
  const pkg = await groundedJson<EditorialPackage>(editorialPrompt);
  validate(pkg);
  await mkdir("artifacts", { recursive: true });
  await writeFile("artifacts/editorial-package.json", JSON.stringify(pkg, null, 2));
  if (dryRun) { console.log("Dry run complete. No video generation or YouTube upload performed."); return; }
  if (env.AUTO_PUBLISH !== "true" || env.PUBLISH_PRIVACY !== "public") throw new Error("Public auto-publishing is disabled by configuration.");
  const rendered = await renderScenes(pkg.scenes, "16:9", "artifacts/long", env.MAX_VIDEO_BUDGET_USD, env.MAX_VIDEO_SECONDS_PER_RUN);
  const shortFile = "artifacts/short.mp4";
  await makeShort(rendered.master, shortFile);
  const description = pkg.description + "\n\nSources:\n" + pkg.sources.map((s) => "- " + s.publisher + ": " + s.url).join("\n") + (pkg.syntheticDisclosure ? "\n\nThis video contains AI-generated or altered content." : "");
  const longId = await uploadVideo(rendered.master, { title: pkg.title, description, tags: pkg.tags }, "public");
  const shortId = await uploadVideo(shortFile, { title: pkg.short.title, description, tags: pkg.tags }, "public");
  await writeFile("artifacts/upload-receipt.json", JSON.stringify({ longId, shortId, estimatedVideoCostUsd: rendered.estimatedCost, publishedAt: new Date().toISOString() }, null, 2));
  console.log("Published long video " + longId + " and Short " + shortId);
}
