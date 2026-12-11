import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  consumeOAuthReturn,
  getDisplayName,
  signInWithGoogle,
  signInWithPassword,
  signOut,
  useSession,
} from "../lib/auth";
import { supabaseConfigured } from "../lib/supabase";

/** Google "G" mark for the Continue with Google button. */
function GoogleMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

/**
 * Minimal optional account UI for the header: "Sign in" opens a small
 * dialog (Google, or email + password against the main
 * mimstudiospro.com account system); signed in, it shows the account
 * name and Sign out. Nothing on the portfolio requires an account.
 */
export default function AccountControl() {
  const { user, loading } = useSession();
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // After a Google OAuth callback lands on the bare origin (no hash),
  // return to the section the user was reading. Only with no hash, so
  // a stale key never yanks the user away from where they are.
  useEffect(() => {
    if (!user) return;
    if (window.location.hash) return;
    const backTo = consumeOAuthReturn();
    if (backTo) window.location.hash = backTo;
  }, [user]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (loading) return null;

  if (user) {
    return (
      <>
        <span
          className="hidden max-w-40 truncate text-xs text-white/50 sm:inline"
          title={user.email}
        >
          {getDisplayName(user)}
        </span>
        <button
          type="button"
          onClick={() => void signOut()}
          className="hover:text-white"
        >
          Sign out
        </button>
      </>
    );
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy || googleBusy) return;
    setBusy(true);
    setError(null);
    try {
      await signInWithPassword(email.trim(), password);
      setOpen(false);
      setPassword("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed — try again.");
    } finally {
      setBusy(false);
    }
  };

  const onGoogle = async () => {
    if (busy || googleBusy) return;
    setGoogleBusy(true);
    setError(null);
    try {
      // On success the browser leaves for Google. If it resolves
      // without navigating (blocked redirect), reset so the button
      // is not stuck on "Opening Google…" forever.
      await signInWithGoogle();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Google sign-in failed — try again.");
    } finally {
      setGoogleBusy(false);
    }
  };

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="hover:text-white">
        Sign in
      </button>
      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 px-5"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Sign in"
            className="w-full max-w-sm border border-neutral-800 bg-neutral-950 p-6 text-left text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <h2 className="text-xl font-semibold tracking-tight">Sign in</h2>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setOpen(false)}
                className="text-white/60 hover:text-white"
              >
                ✕
              </button>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-neutral-400">
              Optional — the portfolio is open to everyone. Use your
              mimstudiospro.com account.
            </p>
            <button
              type="button"
              onClick={() => void onGoogle()}
              disabled={googleBusy || busy || !supabaseConfigured}
              className="mt-5 flex w-full items-center justify-center gap-3 border border-neutral-700 bg-white px-4 py-2.5 text-sm font-medium text-black transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              <GoogleMark />
              {googleBusy ? "Opening Google…" : "Continue with Google"}
            </button>
            <div className="my-5 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-neutral-500">
              <span className="h-px flex-1 bg-neutral-800" />
              or
              <span className="h-px flex-1 bg-neutral-800" />
            </div>
            <form onSubmit={(e) => void onSubmit(e)} className="space-y-3">
              <label className="block text-sm text-neutral-300">
                Email
                <input
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={busy || !supabaseConfigured}
                  className="mt-1 w-full border border-neutral-700 bg-neutral-900 px-3 py-2.5 text-white outline-none focus:border-white disabled:opacity-50"
                />
              </label>
              <label className="block text-sm text-neutral-300">
                Password
                <input
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={busy || !supabaseConfigured}
                  className="mt-1 w-full border border-neutral-700 bg-neutral-900 px-3 py-2.5 text-white outline-none focus:border-white disabled:opacity-50"
                />
              </label>
              {error && (
                <p role="alert" className="text-sm text-red-300">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={busy || googleBusy || !supabaseConfigured}
                className="w-full border border-white bg-white px-4 py-2.5 text-sm font-medium uppercase tracking-[0.15em] text-black transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {busy ? "Hold on…" : "Sign in"}
              </button>
            </form>
            {!supabaseConfigured && (
              <p className="mt-4 text-sm text-neutral-400">
                Sign-in is not connected yet.
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
