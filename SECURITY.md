# Security policy

MY MONEY FLOW is a personal budgeting application. Security issues should be
reported privately to the repository owner rather than disclosed in a public
issue with exploit details.

## Reporting a vulnerability

Please use GitHub's private vulnerability reporting for this repository when
available. Include the affected page or component, impact, reproduction steps,
and a safe proof of concept. Do not include real user financial data, passwords,
session tokens, API keys, or other secrets.

## Security controls

- Supabase Row Level Security is required for account-owned database rows.
- The browser must use only the Supabase publishable/anon key. Never expose a
  service-role key or other privileged secret in a `NEXT_PUBLIC_*` variable.
- Production responses set security headers, including a Content Security
  Policy, HSTS, frame restrictions, MIME sniffing protection, and a restrictive
  permissions policy.
- GitHub Actions runs TypeScript checks, a production build, dependency
  vulnerability auditing (moderate and above), a production response/header
  smoke test, and CodeQL analysis.
- Dependabot checks npm and GitHub Actions dependencies weekly.
- Imported backup files are size-limited; toolkit records are validated and
  rebuilt from explicit field allowlists before browser storage or cloud sync.
- Full-backup history and saved-quote fields have length and numeric bounds; only
  the app's expected storage keys are restored.

## Required Supabase production checklist

Before enabling account sync on a production deployment:

1. Run the current `supabase/schema.sql` in the Supabase SQL editor (it
   does not apply itself), then confirm Row Level Security is enabled on
   both `public.budgets` and `public.financial_toolkits`, and verify that
   SELECT, INSERT, UPDATE, and DELETE policies restrict rows to
   `auth.uid() = user_id`. Also confirm the `delete_own_account()`
   function exists; without it, in-app account deletion can only erase
   cloud rows and the sign-in must be removed manually.
2. Use only the publishable/anon key in Vercel environment variables. If a
   service-role key or database password was ever exposed publicly, rotate it.
3. Keep email confirmation enabled and configure the production site URL plus
   only the exact required redirect URLs in Supabase Auth.
4. Use a strong password policy and enable leaked-password protection and
   CAPTCHA/rate-limit protections where available in the Supabase plan.
5. Review database backups and restore procedures before applying any manual
   SQL changes. Do not run schema scripts blindly against production.
6. Review Auth logs and database activity periodically for unusual sign-ins or
   access patterns.

## Limitations

No website can be guaranteed to be impossible to hack. These controls reduce
risk but do not replace secure Supabase project settings, strong account
passwords, multi-factor authentication where available, backups, monitoring,
and timely dependency updates. The current Content Security Policy permits
inline scripts required by the current Next.js output; this is not equivalent
to a nonce-based strict CSP, so preventing injection through safe coding and
dependency hygiene remains important. Never store payment card data or bank
login credentials in this application.
