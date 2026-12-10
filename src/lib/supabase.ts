import { createClient } from "@supabase/supabase-js";
import type { SupabaseClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

/** True only when both env vars are set. */
export const supabaseConfigured = Boolean(url && key);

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
export const supabase: SupabaseClient | null =
  supabaseConfigured && url && key
    ? createClient(url, key, {
        auth: {
          flowType: "pkce",
          detectSessionInUrl: true,
          persistSession: true,
          autoRefreshToken: true,
        },
      })
    : null;
