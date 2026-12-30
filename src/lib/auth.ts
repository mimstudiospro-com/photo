import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase, supabaseConfigured } from "./supabase";

/**
 * Optional sign-in against the main mimstudiospro.com account system.
 * Nothing on this portfolio is gated: signing in only shows the
 * account in the header. There is no sign-up form here — accounts are
 * created on the main site (or GOAT Debate); this page signs existing
 * accounts in with email + password or Google.
 */

/** The signed-in user, or null. Tracks auth state changes so the
 * header updates on sign-in and sign-out without a reload. */
export function useSession(): { user: User | null; loading: boolean } {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    // An auth event (sign-in/out, token refresh, expiry) is newer than
    // the initial getSession snapshot: if one lands first, the stale
    // snapshot must not resurrect a signed-out user.
    let sawAuthEvent = false;
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      sawAuthEvent = true;
      if (!cancelled) {
        setUser(session?.user ?? null);
        setLoading(false);
      }
    });
    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!cancelled && !sawAuthEvent) setUser(data.session?.user ?? null);
      })
      .catch(() => {
        if (!cancelled && !sawAuthEvent) setUser(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
      listener.subscription.unsubscribe();
    };
  }, []);

  return { user, loading };
}

/** Sign in with email + password. Throws with the Supabase message. */
export async function signInWithPassword(email: string, password: string): Promise<void> {
  if (!supabaseConfigured || !supabase) {
    throw new Error("Sign-in is not connected yet");
  }
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw new Error(error.message);
}

/**
 * Email a password-reset link. There is no sign-up here, but an
 * existing mimstudiospro.com account can still recover its password
 * from this site: the link returns to `#reset-password` on this
 * origin, the PKCE `?code=` lands in the query string before the
 * hash, the Supabase client exchanges it for a recovery session on
 * load (detectSessionInUrl), and the reset dialog then calls
 * updatePassword. Note the PKCE code verifier lives in the shared
 * auth storage, so the link must be opened in the same browser that
 * requested it. Supabase answers success whether or not the email
 * has an account, so callers must not claim an email was sent.
 * Throws with the Supabase message.
 */
export async function requestPasswordReset(email: string): Promise<void> {
  if (!supabaseConfigured || !supabase) {
    throw new Error("Sign-in is not connected yet");
  }
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/#reset-password`,
  });
  if (error) throw new Error(error.message);
}

/**
 * Set a new password for the signed-in (or recovery-session) user.
 * Throws with the Supabase message.
 */
export async function updatePassword(password: string): Promise<void> {
  if (!supabaseConfigured || !supabase) {
    throw new Error("Sign-in is not connected yet");
  }
  const { error } = await supabase.auth.updateUser({ password });
  if (error) throw new Error(error.message);
}

/**
 * A failed auth redirect (expired/already-used reset link, denied
 * OAuth) lands back here with error params in the hash and/or query
 * instead of a session. Returns a plain-language message for the
 * sign-in dialog, or null when the URL carries no auth error. Pure
 * function of the two URL parts, so it is unit-testable without a
 * browser.
 */
export function parseAuthRedirectError(hash: string, search: string): string | null {
  const fromHash = new URLSearchParams(hash.replace(/^#/, ""));
  const fromSearch = new URLSearchParams(search.replace(/^\?/, ""));
  const code = fromHash.get("error_code") ?? fromSearch.get("error_code");
  const description =
    fromHash.get("error_description") ?? fromSearch.get("error_description");
  if (!code && !description && !fromHash.get("error") && !fromSearch.get("error")) {
    return null;
  }
  if (code === "otp_expired") {
    return "That link has expired or was already used. Request a new one below.";
  }
  return description
    ? description.replace(/\+/g, " ")
    : "That sign-in link didn't work. Request a new one below.";
}

/** The name shown for the signed-in user: display name from the
 * account, else the part of their email before the @. */
export function getDisplayName(user: User | null): string {
  if (!user) return "";
  const meta = (user.user_metadata ?? {}) as Record<string, unknown>;
  const fromMeta = (value: unknown): string =>
    typeof value === "string" ? value.trim() : "";
  const name = fromMeta(meta["display_name"]) || fromMeta(meta["full_name"]);
  if (name) return name.slice(0, 40);
  if (user.email) {
    const local = user.email.split("@")[0] ?? "";
    if (local) return local.slice(0, 40);
  }
  return "Account";
}

/** sessionStorage key holding the section anchor to return to after a Google OAuth callback. */
const OAUTH_RETURN_KEY = "photo-oauth-return";

/**
 * Sign in with Google — the same account system as the main site.
 * The callback returns to the site origin with a `?code=` param
 * (PKCE), which the Supabase client exchanges for a session on load.
 * Throws with the Supabase message. The browser leaves for Google on
 * success, so the caller should not expect to continue after the
 * await resolves.
 */
export async function signInWithGoogle(): Promise<void> {
  if (!supabaseConfigured || !supabase) {
    throw new Error("Sign-in is not connected yet");
  }
  // Remember the section the user was reading, so the callback can
  // take them back to it.
  const hash = window.location.hash;
  if (hash && hash !== "#top") {
    try {
      window.sessionStorage.setItem(OAUTH_RETURN_KEY, hash);
    } catch {
      // Storage unavailable (private mode, etc.) — top is the fallback.
    }
  }
  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${window.location.origin}/` },
  });
  if (error) throw new Error(error.message);
}

/**
 * After an OAuth callback, the section anchor saved by
 * signInWithGoogle, or null. Consumed once — the key is removed
 * whether or not a value was stored.
 */
export function consumeOAuthReturn(): string | null {
  try {
    const hash = window.sessionStorage.getItem(OAUTH_RETURN_KEY);
    window.sessionStorage.removeItem(OAUTH_RETURN_KEY);
    // Only a plain section anchor is ever restored.
    return hash && /^#[a-z][a-z0-9-]*$/i.test(hash) ? hash : null;
  } catch {
    return null;
  }
}

/** Sign out the current user. Never throws: if the network call
 * fails (offline, expired refresh token), fall back to clearing the
 * local session so the UI cannot get stuck showing "signed in". */
export async function signOut(): Promise<void> {
  if (!supabaseConfigured || !supabase) return;
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  } catch {
    try {
      await supabase.auth.signOut({ scope: "local" });
    } catch {
      // Nothing more we can do; the auth listener settles the UI.
    }
  }
}
