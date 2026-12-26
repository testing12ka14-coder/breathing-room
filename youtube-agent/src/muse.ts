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
  try { return JSON.parse(raw) as T; }
  catch { throw new Error("Muse did not return valid JSON; refusing to continue."); }
}
