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
  vulnerability auditing, and CodeQL analysis.
- Dependabot checks npm and GitHub Actions dependencies weekly.

## Limitations

No website can be guaranteed to be impossible to hack. These controls reduce
risk but do not replace secure Supabase project settings, strong account
passwords, multi-factor authentication where available, backups, monitoring,
and timely dependency updates. Never store payment card data or bank login
credentials in this application.
