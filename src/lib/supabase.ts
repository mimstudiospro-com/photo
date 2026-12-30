import { createClient } from "@supabase/supabase-js";
import type { SupabaseClient } from "@supabase/supabase-js";
import { sharedAuthStorage } from "./sharedCookieStorage";

/** Strip whitespace and one pair of surrounding quotes (a value copied
 * from a .env file with its quotes baked in broke a live site before). */
function cleanEnv(value: string | undefined): string {
  const trimmed = (value ?? "").trim();
  return trimmed.length >= 2 &&
    ((trimmed.startsWith('"') && trimmed.endsWith('"')) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'")))
    ? trimmed.slice(1, -1).trim()
    : trimmed;
}

/**
 * Validate the env pair. A malformed URL, a placeholder key, or a
 * secret key pasted by mistake must degrade to "sign-in unavailable",
 * never throw at module load and white-screen the portfolio.
 */
export function parseSupabaseEnv(
  rawUrl: string | undefined,
  rawKey: string | undefined,
): { url: string; key: string } | null {
  const url = cleanEnv(rawUrl);
  const key = cleanEnv(rawKey);
  if (!url || !key) return null;
  if (/your[_-]?key|placeholder|example/i.test(key)) return null;
  if (key.startsWith("sb_secret_")) return null;
  try {
    const parsed = new URL(url);
    const local =
      parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1";
    if (parsed.protocol !== "https:" && !(local && parsed.protocol === "http:")) {
      return null;
    }
    return { url: parsed.origin, key };
  } catch {
    return null;
  }
}

const rawUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const rawKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;
// The raw check first lets the bundler drop the Supabase client
// entirely from builds made without the env vars.
const env = rawUrl && rawKey ? parseSupabaseEnv(rawUrl, rawKey) : null;


/**
 * Null when unconfigured — the portfolio must not crash, it just shows
 * the public page with sign-in unavailable.
 *
 * This is the main mimstudiospro.com Supabase project, so the same
 * account works here as on the main site (and Sabor / GOAT Debate).
 * Only the publishable key is used; never a secret/service key.
 *
 * Auth is PKCE, not implicit: the Google OAuth callback arrives as a
 * `?code=` query param, leaving the URL fragment free for this page's
 * section anchors (#about, #work, …). `detectSessionInUrl` exchanges
 * that code for a session when the client is created, so a returning
 * OAuth user is signed in on load. The session persists across
 * reloads and refreshes itself.
 */
function createSupabase(): SupabaseClient | null {
  if (!env) return null;
  try {
    return createClient(env.url, env.key, {
        auth: {
          flowType: "pkce",
          detectSessionInUrl: true,
          // Shared SSO: on production hosts the session lives in a
          // Domain=.mimstudiospro.com cookie (see sharedCookieStorage),
          // so signing in here, on the main site, or on any other
          // participating subdomain signs you in everywhere — and one
          // sign-out ends it everywhere. Localhost/preview keeps
          // per-origin localStorage.
          storage: sharedAuthStorage(),
          persistSession: true,
          autoRefreshToken: true,
        },
    });
  } catch {
    return null;
  }
}

export const supabase: SupabaseClient | null = createSupabase();

/** True only when a usable client was actually created. */
export const supabaseConfigured = supabase !== null;
