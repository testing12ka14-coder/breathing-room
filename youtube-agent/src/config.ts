import { z } from "zod";

const schema = z.object({
  MODEL_API_KEY: z.string().optional(),
  YOUTUBE_CLIENT_ID: z.string().optional(),
  YOUTUBE_CLIENT_SECRET: z.string().optional(),
  YOUTUBE_REFRESH_TOKEN: z.string().optional(),
  YOUTUBE_CHANNEL_ID: z.string().optional(),
  YOUTUBE_REDIRECT_URI: z.string().default("http://localhost"),
  YOUTUBE_CATEGORY_ID: z.string().default("27"),
  CHANNEL_NAME: z.string().default("The Real Cost of Living"),
  AUTO_PUBLISH: z.string().default("false"),
  PUBLISH_PRIVACY: z.enum(["private", "unlisted", "public"]).default("private"),
  MAX_VIDEO_BUDGET_USD: z.coerce.number().min(0).default(0),
  MAX_VIDEO_SECONDS_PER_RUN: z.coerce.number().int().min(0).default(0),
  MAX_IMAGE_BUDGET_USD: z.coerce.number().min(0).default(0),
  MUSE_TEXT_MODEL: z.string().default("muse-spark-1.3"),
  MUSE_VIDEO_MODEL: z.string().default("muse-video-2.0"),
  MUSE_IMAGE_MODEL: z.string().default("muse-image-2.0")
});

export function config() {
  const parsed = schema.safeParse(process.env);
  if (!parsed.success) throw new Error("Invalid configuration: " + parsed.error.issues.map((issue) => issue.path.join(".")).join(", "));
  return parsed.data;
}
