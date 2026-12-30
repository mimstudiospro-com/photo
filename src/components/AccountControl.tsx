import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  consumeOAuthReturn,
  getDisplayName,
  parseAuthRedirectError,
  requestPasswordReset,
  signInWithGoogle,
  signInWithPassword,
  signOut,
  updatePassword,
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

type Mode = "signin" | "forgot" | "reset";

/**
 * Minimal optional account UI for the header: "Sign in" opens a small
 * dialog (Google, or email + password against the main
 * mimstudiospro.com account system); signed in, it shows the account
 * name and Sign out. Nothing on the portfolio requires an account,
 * and there is no sign-up here — accounts are created on the main
 * site. Password recovery does live here: "Forgot password?" emails
 * a reset link back to `#reset-password` on this origin, which
 * opens this dialog in reset mode once the recovery session lands.
 */
export default function AccountControl() {
  const { user, loading } = useSession();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  // After a Google OAuth callback lands on the bare origin (no hash),
  // return to the section the user was reading. Only with no hash, so
  // a stale key never yanks the user away from where they are.
  useEffect(() => {
    if (!user) return;
    if (window.location.hash) return;
    const backTo = consumeOAuthReturn();
    if (backTo) window.location.hash = backTo;
  }, [user]);

  // Reset-link landing (`#reset-password`, with the PKCE code in the
  // query) opens the dialog in reset mode; a failed auth redirect
  // (expired/already-used link) arrives with error params instead of
  // a session and opens it in forgot mode with the reason, rather
  // than silently landing on the portfolio.
  useEffect(() => {
    const checkHash = () => {
      const authError = parseAuthRedirectError(
        window.location.hash,
        window.location.search,
      );
      if (authError) {
        setMode("forgot");
        setError(authError);
        setNotice(null);
        setDone(false);
        setOpen(true);
        window.history.replaceState(null, "", window.location.pathname);
        return;
      }
      if (window.location.hash === "#reset-password") {
        setMode("reset");
        setError(null);
        setNotice(null);
        setDone(false);
        setOpen(true);
      }
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // close is stable enough for this listener's lifetime.
  }, [open]);

  function close() {
    setOpen(false);
    setMode("signin");
    setPassword("");
    setConfirmPassword("");
    setError(null);
    setNotice(null);
    setDone(false);
    if (window.location.hash === "#reset-password") {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }

  function switchMode(next: Mode) {
    setMode(next);
    setError(null);
    setNotice(null);
    setDone(false);
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy || googleBusy) return;
    if (mode === "reset") {
      if (password.length < 8) {
        setError("Your new password needs at least 8 characters.");
        return;
      }
      if (password !== confirmPassword) {
        setError("The two passwords don't match.");
        return;
      }
    }
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      if (mode === "forgot") {
        await requestPasswordReset(email.trim());
        // Supabase answers success even when no account exists for
        // the email, so the notice must not claim one was sent.
        setNotice(
          "If an account exists for that email, a password reset link is on its way. Open it in this same browser.",
        );
      } else if (mode === "reset") {
        await updatePassword(password);
        setPassword("");
        setConfirmPassword("");
        setDone(true);
      } else {
        await signInWithPassword(email.trim(), password);
        setOpen(false);
        setPassword("");
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : mode === "reset"
            ? "Couldn't update your password — request a new reset link and try again."
            : "Sign-in failed — try again.",
      );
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

  if (loading && !open) return null;

  const inputClass =
    "mt-1 w-full border border-neutral-700 bg-neutral-900 px-3 py-2.5 text-white outline-none focus:border-white disabled:opacity-50";
  const primaryClass =
    "w-full border border-white bg-white px-4 py-2.5 text-sm font-medium uppercase tracking-[0.15em] text-black transition-opacity hover:opacity-90 disabled:opacity-50";

  const dialog = open && (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 px-5"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={
          mode === "reset"
            ? "Reset password"
            : mode === "forgot"
              ? "Forgot password"
              : "Sign in"
        }
        className="w-full max-w-sm border border-neutral-800 bg-neutral-950 p-6 text-left text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <h2 className="text-xl font-semibold tracking-tight">
            {mode === "reset"
              ? "Reset password"
              : mode === "forgot"
                ? "Forgot password"
                : "Sign in"}
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={close}
            className="text-white/60 hover:text-white"
          >
            ✕
          </button>
        </div>

        {mode === "reset" && done ? (
          <>
            <p className="mt-4 text-sm leading-relaxed text-neutral-300">
              Password updated. You're signed in — this password now
              works on every mimstudiospro site.
            </p>
            <button type="button" onClick={close} className={`${primaryClass} mt-5`}>
              Done
            </button>
          </>
        ) : mode === "reset" && loading ? (
          <p className="mt-4 text-sm leading-relaxed text-neutral-400">
            Checking your reset link…
          </p>
        ) : mode === "reset" && !user ? (
          <>
            <p className="mt-4 text-sm leading-relaxed text-neutral-300">
              {supabaseConfigured
                ? "This reset link has expired, was already used, or was opened in a different browser than the one that requested it. Request a fresh link and open it in that same browser."
                : "Sign-in is not connected yet."}
            </p>
            <button
              type="button"
              onClick={() => switchMode("forgot")}
              className={`${primaryClass} mt-5`}
            >
              Request a new link
            </button>
          </>
        ) : mode === "reset" ? (
          <>
            <p className="mt-2 text-sm leading-relaxed text-neutral-400">
              Pick a new password for your mimstudiospro account. It
              will work on every mimstudiospro site.
            </p>
            <form onSubmit={(e) => void onSubmit(e)} className="mt-5 space-y-3">
              <label className="block text-sm text-neutral-300">
                New password
                <input
                  type="password"
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={busy || !supabaseConfigured}
                  placeholder="At least 8 characters"
                  className={inputClass}
                />
              </label>
              <label className="block text-sm text-neutral-300">
                Confirm password
                <input
                  type="password"
                  autoComplete="new-password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  disabled={busy || !supabaseConfigured}
                  className={inputClass}
                />
              </label>
              {error && (
                <p role="alert" className="text-sm text-red-300">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={busy || !supabaseConfigured}
                className={primaryClass}
              >
                {busy ? "Hold on…" : "Update password"}
              </button>
            </form>
          </>
        ) : (
          <>
            <p className="mt-2 text-sm leading-relaxed text-neutral-400">
              {mode === "forgot"
                ? "Enter your account email and we'll send a link to set a new password. It works on every mimstudiospro site."
                : "Optional — the portfolio is open to everyone. Use your mimstudiospro.com account."}
            </p>
            {mode === "signin" && (
              <>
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
              </>
            )}
            <form
              onSubmit={(e) => void onSubmit(e)}
              className={`${mode === "forgot" ? "mt-5" : ""} space-y-3`}
            >
              <label className="block text-sm text-neutral-300">
                Email
                <input
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={busy || !supabaseConfigured}
                  className={inputClass}
                />
              </label>
              {mode === "signin" && (
                <>
                  <label className="block text-sm text-neutral-300">
                    Password
                    <input
                      type="password"
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={busy || !supabaseConfigured}
                      className={inputClass}
                    />
                  </label>
                  <p className="text-right text-sm">
                    <button
                      type="button"
                      onClick={() => switchMode("forgot")}
                      className="text-white/70 underline-offset-4 hover:text-white hover:underline"
                    >
                      Forgot password?
                    </button>
                  </p>
                </>
              )}
              {error && (
                <p role="alert" className="text-sm text-red-300">
                  {error}
                </p>
              )}
              {notice && !error && (
                <p className="text-sm leading-relaxed text-neutral-300">{notice}</p>
              )}
              <button
                type="submit"
                disabled={busy || googleBusy || !supabaseConfigured}
                className={primaryClass}
              >
                {busy
                  ? "Hold on…"
                  : mode === "forgot"
                    ? "Email me a reset link"
                    : "Sign in"}
              </button>
            </form>
            {mode === "forgot" && (
              <p className="mt-4 text-center text-sm text-neutral-400">
                Remembered it?{" "}
                <button
                  type="button"
                  onClick={() => switchMode("signin")}
                  className="text-white underline-offset-4 hover:underline"
                >
                  Sign in
                </button>
              </p>
            )}
            {!supabaseConfigured && (
              <p className="mt-4 text-sm text-neutral-400">
                Sign-in is not connected yet.
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );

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
        {dialog}
      </>
    );
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="hover:text-white">
        Sign in
      </button>
      {dialog}
    </>
  );
}
