# The Real Cost of Living — Muse-powered YouTube Agent

Self-contained TypeScript agent for an original US consumer-economics channel: housing, rent, insurance, household bills, consumer costs and practical money decisions. Produces one long-form explainer plus a derived Short.

## Architecture
- Muse Spark: grounded web research, story angle, script, source ledger, metadata and scene plan via Meta Model API Responses.
- Muse Video 2: 4–30 second cinematic clips, joined with FFmpeg; vertical Short derived from the master.
- YouTube Data API v3: OAuth 2.0 offline refresh token and video upload.
- GitHub Actions: scheduled workflow, manual dry-run, concurrency lock and artifacts.

## Safety and cost controls
- No secrets in source, logs, artifacts or Git.
- Paid video rendering is disabled unless MAX_VIDEO_BUDGET_USD and MAX_VIDEO_SECONDS_PER_RUN are explicitly set above zero.
- Muse Video 2 costs $0.08 per generated second. A 6-minute master made from 12 x 30-second clips costs about $28.80 before retries.
- Public publishing is blocked unless AUTO_PUBLISH=true and PUBLISH_PRIVACY=public are intentionally configured.
- Research must include at least 3 HTTPS sources and 5 fact checks. Unsupported facts stop the pipeline.
- One long video plus one Short per run. Actions concurrency prevents overlapping scheduled runs.
- No copied scripts, third-party copyrighted footage/music, fake endorsements, or cloned real-person voices. Add synthetic-content disclosure where YouTube requires it.
- Educational content only; not individualized financial, legal, tax or investment advice.

## Setup
1. Node.js 22+ and FFmpeg.
2. In this folder run npm install.
3. Copy .env.example to .env and fill credentials locally only.
4. In Google Cloud create a project, enable YouTube Data API v3, configure OAuth consent and create an OAuth Desktop app client.
5. Set YOUTUBE_CLIENT_ID and YOUTUBE_CLIENT_SECRET locally. Run npm run youtube:auth, open the URL, authorize your channel, then paste the returned code. The refresh token is saved under .secrets and gitignored.
6. Add GitHub Actions secrets MODEL_API_KEY, YOUTUBE_CLIENT_ID, YOUTUBE_CLIENT_SECRET and YOUTUBE_REFRESH_TOKEN. Never paste credentials into chat or commit them.
7. Add GitHub Actions variables AUTO_PUBLISH=true, PUBLISH_PRIVACY=public, MAX_VIDEO_BUDGET_USD (your chosen spend cap), MAX_VIDEO_SECONDS_PER_RUN (hard seconds cap). Optional YOUTUBE_CATEGORY_ID defaults to 27.
8. Run the workflow manually with dry_run=true first. Only set dry_run=false once Google OAuth and the spend cap are verified.

## Commands
- npm run youtube:auth — one-time Google OAuth.
- npm run agent:dry — research and validate, no render or upload.
- npm run agent:run — full paid render and public upload, requiring all explicit controls.

## OAuth caveat
Google documents that refresh tokens for an OAuth app left in Testing may expire after 7 days. Move the consent app to the appropriate production state and complete verification if Google requires it. YouTube API upload requires OAuth 2.0, not an API key alone.

## Boundary
This folder is isolated from the MY MONEY FLOW app. This PR does not create Google Cloud credentials, grant channel access, set repository secrets, spend money, or upload videos. The scheduled workflow remains inactive until credentials and variables are configured.
