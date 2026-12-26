import { google } from "googleapis";
import { OAuth2Client } from "google-auth-library";
import { createReadStream } from "node:fs";
import { config } from "./config.js";

export function oauthClient() {
  const env = config();
  if (!env.YOUTUBE_CLIENT_ID || !env.YOUTUBE_CLIENT_SECRET) throw new Error("YouTube OAuth client credentials are missing.");
  return new google.auth.OAuth2(env.YOUTUBE_CLIENT_ID, env.YOUTUBE_CLIENT_SECRET, env.YOUTUBE_REDIRECT_URI);
}

export async function youtubeClient() {
  const env = config();
  if (!env.YOUTUBE_REFRESH_TOKEN) throw new Error("YOUTUBE_REFRESH_TOKEN is missing; complete OAuth setup first.");
  const auth = oauthClient();
  auth.setCredentials({ refresh_token: env.YOUTUBE_REFRESH_TOKEN });
  await auth.getAccessToken();
  const youtube = google.youtube({ version: "v3", auth });
  const channel = await youtube.channels.list({ part: ["id", "snippet"], mine: true });
  const actualId = channel.data.items?.[0]?.id;
  if (!actualId) throw new Error("OAuth account has no accessible YouTube channel.");
  if (process.env.YOUTUBE_CHANNEL_ID && process.env.YOUTUBE_CHANNEL_ID !== actualId) throw new Error("OAuth token belongs to a different YouTube channel than YOUTUBE_CHANNEL_ID.");
  return youtube;
}

export async function uploadVideo(file: string, meta: { title: string; description: string; tags: string[] }, privacyStatus: "private" | "unlisted" | "public", thumbnail?: string) {
  const youtube = await youtubeClient();
  const result = await youtube.videos.insert({
    part: ["snippet", "status"], notifySubscribers: true,
    requestBody: {
      snippet: { title: meta.title.slice(0, 100), description: meta.description.slice(0, 5000), tags: meta.tags.slice(0, 500), categoryId: config().YOUTUBE_CATEGORY_ID, defaultLanguage: "en", defaultAudioLanguage: "en" },
      status: { privacyStatus, selfDeclaredMadeForKids: false }
    },
    media: { body: createReadStream(file) }
  });
  if (!result.data.id) throw new Error("YouTube upload returned no video ID.");
  if (thumbnail) await youtube.thumbnails.set({ videoId: result.data.id, media: { body: createReadStream(thumbnail) } });
  return result.data.id;
}

export function authorizationUrl() {
  return oauthClient().generateAuthUrl({ access_type: "offline", prompt: "consent", scope: ["https://www.googleapis.com/auth/youtube.upload", "https://www.googleapis.com/auth/youtube.readonly"] });
}

export async function exchangeCode(code: string) {
  const auth: OAuth2Client = oauthClient();
  const { tokens } = await auth.getToken(code);
  if (!tokens.refresh_token) throw new Error("Google did not return a refresh token. Revoke prior app access and repeat consent.");
  return tokens.refresh_token;
}
