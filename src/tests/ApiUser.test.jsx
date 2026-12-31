import { describe, it, expect, afterEach, vi } from "vitest";

async function loadApi() {
    vi.resetModules();
    return (await import("../services/ApiUser")).default;
}

describe("API base URL", () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it("uses VITE_API_URL when it is set", async () => {
        vi.stubEnv("VITE_API_URL", "https://api.hubmigrante.example");

        const api = await loadApi();

        expect(api.defaults.baseURL).toBe("https://api.hubmigrante.example");
    });

    it("falls back to the local backend when VITE_API_URL is not set", async () => {
        vi.stubEnv("VITE_API_URL", "");

        const api = await loadApi();

        expect(api.defaults.baseURL).toBe("http://localhost:8080/");
    });
});
