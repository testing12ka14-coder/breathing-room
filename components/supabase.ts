import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;

const key =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const looksLikeSecretKey =
  !!key && (key.startsWith("sb_secret_") || key.includes("service_role"));
const validUrl = !!url && /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(url.trim());

export const supabase =
  validUrl && key && !looksLikeSecretKey
    ? createClient(url, key, {
        auth: {
          // PKCE avoids exposing access tokens in redirect fragments.
          flowType: "pkce",
          autoRefreshToken: true,
          persistSession: true,
          detectSessionInUrl: true,
        },
      })
    : null;
