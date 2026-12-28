import type { NextConfig } from "next";
const securityHeaders = [
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'", "base-uri 'self'", "object-src 'none'",
      // Advertising is disabled; keep third-party ad frames blocked.
      "frame-src 'none'", "frame-ancestors 'none'", "form-action 'self'",
      // Keep Next.js bootstrap support without enabling dynamic code evaluation.
      // Only the consent-gated Google Analytics loader is allowlisted; AdSense is not.
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "img-src 'self' data: blob: https://mymoneyflowblog.wordpress.com",
      "font-src 'self' data: https://fonts.gstatic.com",
      "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com",
      "media-src 'self' blob:", "worker-src 'self' blob:", "manifest-src 'self'", "upgrade-insecure-requests"
    ].join("; "),
  },
];
const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() { return [{ source: "/:path*", headers: securityHeaders }]; },
};
export default nextConfig;
