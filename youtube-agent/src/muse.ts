import OpenAI from "openai";
import { config } from "./config.js";

export function museClient() {
  const apiKey = config().MODEL_API_KEY;
  if (!apiKey) throw new Error("MODEL_API_KEY is missing.");
  return new OpenAI({ apiKey, baseURL: "https://api.meta.ai/v1" });
}

export async function groundedJson<T>(prompt: string): Promise<T> {
  const env = config();
  const response = await museClient().responses.create({
    model: env.MUSE_TEXT_MODEL,
    reasoning: { effort: "high" },
    tools: [{ type: "web_search" }],
    input: prompt + "\nReturn only valid JSON. Never invent statistics, dates, quotes or URLs. Cite material factual claims with source URLs. State uncertainty when evidence is insufficient."
  });
  const raw = response.output_text.trim().replace(/^\x60\x60\x60json\s*/i, "").replace(/\x60\x60\x60\s*$/, "");
  let parsed: T;
  try { parsed = JSON.parse(raw) as T; }
  catch { throw new Error("Muse did not return valid JSON; refusing to continue."); }
  const output = response.output as unknown as Array<{ type: string; content?: Array<{ type: string; annotations?: Array<{ type: string; url?: string }> }> }>;
  const citedUrls = new Set(output.flatMap((item) => item.type === "message"
    ? (item.content || []).flatMap((part) => part.type === "output_text"
      ? (part.annotations || []).filter((a) => a.type === "url_citation" && a.url).map((a) => new URL(a.url!).href.replace(/\/$/, ""))
      : [])
    : []));
  const sources = (parsed as { sources?: Array<{ url: string }> }).sources;
  if (!sources || sources.length < 3) throw new Error("Muse research did not return at least three sources.");
  const unsupported = sources.filter((source) => !citedUrls.has(new URL(source.url).href.replace(/\/$/, "")));
  if (unsupported.length) throw new Error("One or more source URLs were not present in Muse web-search citations; refusing to publish.");
  return parsed;
}
