# # MY MONEY FLOW — Personal Money Management
A responsive Next.js 15 website for a US-focused monthly budgeting tool. The planner is free to use and works locally without third-party accounts. Optional Supabase authentication and private cloud saving can be enabled. AdSense placements remain placeholders until Google approves the site and you configure a real publisher ID and ad-unit ID.

## Requirements
- Node.js 20.9 or newer
- npm

## Run locally
1. Copy `.env.example` to `.env.local`.
2. Leave the Supabase values blank if you only want local browser saving.
3. Install dependencies: `npm install`.
4. Start the development server: `npm run dev`.
5. Open `http://localhost:3000`.

The planner calculations and local saving work without Supabase, AdSense, a domain, or payment credentials.

## Optional Supabase accounts and cloud saving
1. Create a project at [Supabase](https://supabase.com/).
2. Add the project URL to `NEXT_PUBLIC_SUPABASE_URL` and the public anon/publishable key to `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local`.
3. Run `supabase/schema.sql` in the Supabase SQL Editor. It can safely be run again to recreate the policies.
4. In Supabase Authentication, enable Email. Configure Google as an OAuth provider only if you want Google sign-in.
5. Set the Supabase Site URL and allowed redirect URLs to your local and deployed website URLs.
6. Test sign-up, email confirmation (if enabled), sign-in, sign-out, cloud save, and loading a saved budget.

Only use the Supabase public anon/publishable key in this browser app. Never put a Supabase service-role key in a `NEXT_PUBLIC_` variable or client-side code. Row-level security is enabled on the budgets table; authenticated users can access only rows with their own user ID.

If the Supabase variables are blank, account buttons will explain that accounts are not configured and the local planner remains usable.

## Google AdSense
1. Deploy the site to your own HTTPS domain.
2. Add a real support email, complete the privacy disclosures, and publish useful original content around the tool.
3. Apply to AdSense and wait for Google's review and approval.
4. After approval, add your publisher ID to `NEXT_PUBLIC_ADSENSE_CLIENT` and the real numeric ad-unit ID to `NEXT_PUBLIC_ADSENSE_SLOT`.
5. Follow Google's current site-verification, ads.txt, privacy/consent, and ad-placement instructions for your account and audience.

Until both IDs are valid, the site shows a labelled placeholder and does not request ads. Never click your own ads or encourage visitors to click them. Approval and revenue are not guaranteed.

## Deploy to Vercel
1. Push this project to a Git repository.
2. Import it at [Vercel](https://vercel.com/new).
3. Add the environment variables you actually use. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS URL and `NEXT_PUBLIC_CONTACT_EMAIL` to a monitored address.
4. Deploy and attach your domain.
5. If using Supabase, add the deployed URL to its allowed redirect URLs and test authentication again.
6. Verify `/robots.txt` and `/sitemap.xml` after deployment.

## Before public launch
- Replace the sample domain in environment settings with your real HTTPS domain.
- Set a monitored support/privacy email in `NEXT_PUBLIC_CONTACT_EMAIL`.
- Review the Privacy Policy and Terms for your actual practices and applicable laws; they are starter drafts, not legal advice.
- If you enable AdSense, complete the consent and privacy requirements applicable to your visitors, including US state privacy requirements where relevant.
- Test the planner on current desktop and mobile browsers, including private browsing/storage restrictions.
- Test the complete Supabase account lifecycle if accounts are enabled.
- Do not enable payments in this release. The product is currently free and ad-supported; there is no checkout or payment integration.

## Current scope and limitations
- Budget calculations: client-side, USD display, no connection to bank accounts.
- Browser saving: local storage on the current browser/device.
- Optional cloud saving: Supabase, only after you configure it and run the SQL schema.
- Advertising: placeholder until AdSense approval and configuration.
- Payments/subscriptions: not implemented.
- Domain, hosting, FBR/tax registration, AdSense approval, and legal review are separate owner tasks.

This project is a deployable starting point, not a guarantee of production certification, AdSense approval, legal compliance, or uninterrupted availability.


## Exporting a budget

From the planner, users can:
- Save their budget in browser storage (and to Supabase when signed in and configured).
- Download a CSV containing their income, savings, expense categories, and summary figures.
- Use **Save as PDF** to open the browser print dialog and choose **Save as PDF**.

## Before public launch

- Configure the Supabase environment variables and apply `supabase/schema.sql` if account sync is enabled.
- Add a monitored contact email and review the Privacy Policy and Terms for the actual operating business and audience.
- Complete the applicable Google AdSense approval and consent requirements before enabling ads.
- Test sign-up, sign-in, sign-out, cloud sync, CSV download, PDF printing, and mobile layouts on the deployed domain.
