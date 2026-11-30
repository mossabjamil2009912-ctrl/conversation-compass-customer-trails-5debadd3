import { describe, it, expect, vi, afterEach } from "vitest";
import { compareVersions, normalizeServiceUrl, DEFAULT_SERVICE_URL, getServiceUrl, SERVICE_URL_KEY } from "./manual-update";

afterEach(() => vi.unstubAllGlobals());

describe("manual update", () => {
  it("1.1.0 is newer than 1.0.9", () => expect(compareVersions("1.1.0", "1.0.9")).toBe(1));
  it("1.10.0 is newer than 1.9.0", () => expect(compareVersions("1.10.0", "1.9.0")).toBe(1));
  it("same version is not newer", () => expect(compareVersions("1.1.0", "1.1")).toBe(0));
  it("strips trailing slash from service url", () => expect(normalizeServiceUrl("https://x.com/api/")).toBe("https://x.com/api"));
  it("rejects non-http url", () => expect(() => normalizeServiceUrl("ftp://x.com")).toThrow());
  it("uses the requested administration service", () => {
    expect(DEFAULT_SERVICE_URL).toBe("https://conversation-compass-customer-trailssjjs.lovable.app");
    vi.stubGlobal("localStorage", { getItem: () => null });
    expect(getServiceUrl()).toBe("https://conversation-compass-customer-trailssjjs.lovable.app");
  });
  it.each(["actes-crm.lovable.app", "conversation-compass-customer-trails.lovable.app"])("migrates saved service on %s", (host) => {
    const setItem = vi.fn();
    vi.stubGlobal("localStorage", { getItem: () => `https://${host}`, setItem });
    expect(getServiceUrl()).toBe("https://conversation-compass-customer-trailssjjs.lovable.app");
    expect(setItem).toHaveBeenCalledWith(SERVICE_URL_KEY, "https://conversation-compass-customer-trailssjjs.lovable.app");
  });
});
