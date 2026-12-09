import { describe, expect, it } from "vitest";
import { createClient } from "@supabase/supabase-js";
import { BROWSER_SUPABASE_URL, LEGACY_SUPABASE_HOST, browserStorageData, browserStorageUrl, signedStorageUrl } from "@/integrations/supabase/browser-url";

describe("custom browser domain", () => {
  it("uses the required public URL for auth, REST, storage, functions and realtime", async () => {
    expect(BROWSER_SUPABASE_URL).toBe("https://api.sunrich.in");
    const urls: string[] = [];
    const client = createClient(BROWSER_SUPABASE_URL, "sb_publishable_test", {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      global: { fetch: async (input) => {
        urls.push(typeof input === "string" ? input : input instanceof URL ? input.href : input.url);
        return new Response("{}", { headers: { "content-type": "application/json" } });
      } },
    });
    await client.auth.getUser("test-token");
    await client.from("products").select("id");
    await client.functions.invoke("test-function");
    expect(urls).toContain("https://api.sunrich.in/auth/v1/user");
    expect(urls).toContain("https://api.sunrich.in/rest/v1/products?select=id");
    expect(urls).toContain("https://api.sunrich.in/functions/v1/test-function");
    expect(client.storage.from("products").getPublicUrl("a.jpg").data.publicUrl).toBe("https://api.sunrich.in/storage/v1/object/public/products/a.jpg");
    expect(client.realtime.endPoint).toBe("wss://api.sunrich.in/realtime/v1/websocket");
  });
  it("preserves signed storage paths and tokens while upgrading old links", () => {
    const path = "/storage/v1/object/sign/bills/a%20b.pdf?token=a.b-c&download=invoice.pdf";
    expect(browserStorageUrl(`https://${LEGACY_SUPABASE_HOST}${path}`)).toBe(`https://api.sunrich.in${path}`);
    expect(signedStorageUrl(`http://internal-backend${path}`)).toBe(`https://api.sunrich.in${path}`);
  });
  it("upgrades nested cached links without changing other origins or non-storage URLs", () => {
    const old = `https://${LEGACY_SUPABASE_HOST}`;
    const data = { photo: `${old}/storage/v1/object/public/a.jpg`, links: ["https://other.example/storage/v1/a.jpg", `${old}/auth/v1`], count: 2, note: null };
    expect(browserStorageData(data)).toEqual({ ...data, photo: "https://api.sunrich.in/storage/v1/object/public/a.jpg" });
    expect(data.photo).toBe(`${old}/storage/v1/object/public/a.jpg`);
  });
});