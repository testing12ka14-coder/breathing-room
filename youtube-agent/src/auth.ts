import { mkdir, writeFile } from "node:fs/promises";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { authorizationUrl, exchangeCode } from "./youtube.js";

const rl = createInterface({ input: stdin, output: stdout });
try {
  console.log("Open this Google OAuth URL in your browser:\n" + authorizationUrl());
  const code = await rl.question("\nPaste the authorization code here (never share it in chat): ");
  const refreshToken = await exchangeCode(code.trim());
  await mkdir(".secrets", { recursive: true });
  await writeFile(".secrets/youtube-token.json", JSON.stringify({ refresh_token: refreshToken }, null, 2), { mode: 0o600 });
  console.log("Saved locally in .secrets/youtube-token.json. Copy it to GitHub Actions secret YOUTUBE_REFRESH_TOKEN; never commit it.");
} finally { rl.close(); }
