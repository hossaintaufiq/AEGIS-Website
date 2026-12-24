import { defineConfig } from "@playwright/test";

/** Runs against a production build: `npm run build` first, then `npm run test:e2e`. */
export default defineConfig({
  testDir: "e2e",
  timeout: 60_000,
  workers: 1,
  reporter: [["list"]],
  use: { baseURL: "http://localhost:3102", viewport: { width: 1440, height: 900 }, channel: "chrome", trace: "retain-on-failure" },
  webServer: { command: "npx next start -p 3102", url: "http://localhost:3102", reuseExistingServer: false, timeout: 60_000 },
});
