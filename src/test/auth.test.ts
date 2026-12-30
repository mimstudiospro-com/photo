import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { User } from "@supabase/supabase-js";

const mockCreateClient = vi.hoisted(() => vi.fn(() => ({ fake: "client" })));
const mockSignInWithOAuth = vi.hoisted(() => vi.fn());
const mockSignInWithPassword = vi.hoisted(() => vi.fn());

vi.mock("@supabase/supabase-js", () => ({
  createClient: mockCreateClient,
}));

vi.mock("../lib/supabase", () => ({
  supabase: {
    auth: {
      signInWithOAuth: mockSignInWithOAuth,
      signInWithPassword: mockSignInWithPassword,
    },
  },
  supabaseConfigured: true,
}));

import { consumeOAuthReturn, getDisplayName, signInWithGoogle, signInWithPassword } from "../lib/auth";

const ORIGIN = "https://photo.mimstudiospro.com";

function stubWindow(hash: string) {
  const store = new Map<string, string>();
  const sessionStorage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
  };
  Object.defineProperty(globalThis, "window", {
    value: { location: { hash, origin: ORIGIN }, sessionStorage },
    configurable: true,
  });
  return store;
}

describe("supabase client (main-site account system)", () => {
  afterEach(() => {
    vi.resetModules();
    vi.unstubAllEnvs();
    mockCreateClient.mockClear();
  });

  it("creates the client with PKCE, detectSessionInUrl, and a persisted auto-refreshing session", async () => {
    vi.stubEnv("VITE_SUPABASE_URL", "https://freqksgnswajwhfbubec.supabase.co");
    vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY", "sb_publishable_test");
    // The real client module, bypassing the ../lib/supabase mock above.
    const actual = await vi.importActual<typeof import("../lib/supabase")>("../lib/supabase");
    expect(actual.supabaseConfigured).toBe(true);
    expect(mockCreateClient).toHaveBeenCalledWith(
      "https://freqksgnswajwhfbubec.supabase.co",
      "sb_publishable_test",
      {
        auth: {
          flowType: "pkce",
          detectSessionInUrl: true,
          // No window in the test env, so sharedAuthStorage() is
          // undefined here; in a browser on a production host it is
          // the Domain=.mimstudiospro.com cookie adapter (covered by
          // sso-reset.test.ts).
          storage: undefined,
          persistSession: true,
          autoRefreshToken: true,
        },
      },
    );
  });
});

describe("signInWithGoogle", () => {
  beforeEach(() => {
    mockSignInWithOAuth.mockReset();
    mockSignInWithOAuth.mockResolvedValue({
      data: { url: "https://accounts.google.com/o/oauth2/auth" },
      error: null,
    });
  });

  afterEach(() => {
    Reflect.deleteProperty(globalThis, "window");
  });

  it("starts Google OAuth with provider 'google' and the site origin as redirect", async () => {
    stubWindow("");
    await signInWithGoogle();
    expect(mockSignInWithOAuth).toHaveBeenCalledWith({
      provider: "google",
      options: { redirectTo: `${ORIGIN}/` },
    });
  });

  it("remembers the section anchor, and consumeOAuthReturn returns it once", async () => {
    const store = stubWindow("#work");
    await signInWithGoogle();
    expect(store.get("photo-oauth-return")).toBe("#work");
    expect(consumeOAuthReturn()).toBe("#work");
    expect(consumeOAuthReturn()).toBeNull();
  });

  it("throws the Supabase message when OAuth fails to start", async () => {
    stubWindow("");
    mockSignInWithOAuth.mockResolvedValue({
      data: { url: null },
      error: { message: "Provider is not enabled" },
    });
    await expect(signInWithGoogle()).rejects.toThrow("Provider is not enabled");
  });
});

describe("signInWithPassword", () => {
  beforeEach(() => {
    mockSignInWithPassword.mockReset();
  });

  it("signs in with email + password", async () => {
    mockSignInWithPassword.mockResolvedValue({ data: {}, error: null });
    await signInWithPassword("fan@example.com", "secret123");
    expect(mockSignInWithPassword).toHaveBeenCalledWith({
      email: "fan@example.com",
      password: "secret123",
    });
  });

  it("throws the Supabase message on failure", async () => {
    mockSignInWithPassword.mockResolvedValue({
      data: {},
      error: { message: "Invalid login credentials" },
    });
    await expect(signInWithPassword("fan@example.com", "wrong")).rejects.toThrow(
      "Invalid login credentials",
    );
  });
});

describe("getDisplayName", () => {
  const user = (overrides: Partial<User>): User =>
    ({ id: "user-1", email: "fan@example.com", user_metadata: {}, ...overrides }) as User;

  it("prefers display name, then Google full name, then email local part", () => {
    expect(getDisplayName(user({ user_metadata: { display_name: "Fan" } }))).toBe("Fan");
    expect(getDisplayName(user({ user_metadata: { full_name: "Hiram Morales" } }))).toBe(
      "Hiram Morales",
    );
    expect(getDisplayName(user({}))).toBe("fan");
    expect(getDisplayName(null)).toBe("");
  });
});
