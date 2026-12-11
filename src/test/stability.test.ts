import { describe, expect, it } from "vitest";
import { parseSupabaseEnv } from "../lib/supabase";

describe("parseSupabaseEnv", () => {
  it("accepts a clean pair and strips baked-in quotes", () => {
    expect(
      parseSupabaseEnv(
        '"https://freqksgnswajwhfbubec.supabase.co"',
        '"sb_publishable_abc"',
      ),
    ).toEqual({
      url: "https://freqksgnswajwhfbubec.supabase.co",
      key: "sb_publishable_abc",
    });
  });

  it("rejects missing, malformed, placeholder, and secret values", () => {
    expect(parseSupabaseEnv(undefined, "sb_publishable_abc")).toBeNull();
    expect(parseSupabaseEnv("not a url", "sb_publishable_abc")).toBeNull();
    expect(
      parseSupabaseEnv(
        "https://freqksgnswajwhfbubec.supabase.co",
        "sb_publishable_your_key_here",
      ),
    ).toBeNull();
    expect(
      parseSupabaseEnv(
        "https://freqksgnswajwhfbubec.supabase.co",
        "sb_secret_abc",
      ),
    ).toBeNull();
    expect(
      parseSupabaseEnv("http://example.com", "sb_publishable_abc"),
    ).toBeNull();
  });
});
