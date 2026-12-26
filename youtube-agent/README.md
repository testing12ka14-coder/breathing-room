# The Real Cost of Living — Muse-powered YouTube Agent

Self-contained TypeScript agent for an original US consumer-economics channel: housing, rent, insurance, household bills, consumer costs and practical money decisions. Produces one long-form explainer plus a separately generated vertical Short.

## Architecture
- Muse Spark: grounded web research, story angle, script, source ledger, metadata and scene plan via Meta Model API Responses.
- Muse Image 2: original thumbnail.
- Muse Video 2: 4–30 second cinematic clips, joined with FFmpeg; vertical Short generated in 9:16.
- YouTube Data API v3: OAuth 2.0 offline refresh token, channel identity check, video upload and thumbnail.
- GitHub Actions: scheduled workflow, manual dry-run, concurrency lock and artifacts.

## Safety and cost controls
- No secrets in source, logs, artifacts or Git.
- Paid rendering is disabled unless MAX_VIDEO_BUDGET_USD and MAX_VIDEO_SECONDS_PER_RUN are explicitly set above zero; thumbnail generation also requires MAX_IMAGE_BUDGET_USD >= 0.01.
- Muse Video 2 costs $0.08 per generated second. A 6-minute master plus 30-second Short costs about $31.20 before retries; an 8-minute master plus Short costs about $40.80.
- Public publishing is blocked unless AUTO_PUBLISH=true and PUBLISH_PRIVACY=public are intentionally configured.
- Research must include at least 3 HTTPS sources and 5 fact checks. Unsupported facts stop the pipeline.
- One long video plus one Short per run. Actions concurrency prevents overlapping scheduled runs.
- No copied scripts, third-party copyrighted footage/music, fake endorsements, or cloned real-person voices. Add synthetic-content disclosure where YouTube requires it.
- Educational content only; not individualized financial, legal, tax or investment advice.

## Setup
1. Node.js 22+ and FFmpeg.
2. In this folder run npm install.
3. Copy .env.example to .env and fill credentials locally only.
4. Create the channel in YouTube Studio using the Google account you intend to authorize. Keep the channel country accurate to the creator's actual residence or business location; reach US viewers through English-language topics, research, titles, upload timing and audience analytics rather than misrepresenting location.
5. In Google Cloud create a project, enable YouTube Data API v3, configure OAuth consent and create an OAuth Desktop app client.
6. Set YOUTUBE_CLIENT_ID and YOUTUBE_CLIENT_SECRET locally. Run npm run youtube:auth, open the URL, authorize the intended channel, then paste the returned code. The refresh token is saved under .secrets and gitignored.
7. Add GitHub Actions secrets MODEL_API_KEY, YOUTUBE_CLIENT_ID, YOUTUBE_CLIENT_SECRET and YOUTUBE_REFRESH_TOKEN. Never paste credentials into chat or commit them.
8. Add GitHub Actions variable YOUTUBE_CHANNEL_ID with the channel ID shown in YouTube Studio. Also add AUTO_PUBLISH=true, PUBLISH_PRIVACY=public, MAX_VIDEO_BUDGET_USD (your chosen spend cap), MAX_VIDEO_SECONDS_PER_RUN (hard seconds cap) and MAX_IMAGE_BUDGET_USD (at least 0.01).
9. Run the workflow manually with dry_run=true first. Only set dry_run=false once Google OAuth, channel ID and spend caps are verified.

## Commands
- npm run youtube:auth — one-time Google OAuth.
- npm run agent:dry — research and validate, no render or upload.
- npm run agent:run — full paid render and public upload, requiring all explicit controls.

## Production note\nMuse Video generates audio with each clip; narrator voice consistency can vary between clips. The workflow does not clone a real person’s voice. Review early outputs and, if a stable narrator is required, add a licensed reference voice track before scaling.\n\n## OAuth caveat
Google documents that refresh tokens for an OAuth app left in Testing may expire after 7 days. Move the consent app to the appropriate production state and complete verification if Google requires it. YouTube upload requires OAuth 2.0, not an API key alone.

## Boundary
This folder is isolated from the MY MONEY FLOW app. This PR does not create Google Cloud credentials, grant channel access, set repository secrets, spend money, or upload videos. The scheduled workflow remains inactive until credentials and variables are configured.
