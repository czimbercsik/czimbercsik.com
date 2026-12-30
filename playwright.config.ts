import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://localhost:8788";

// Tests run against the real export in /out, so build first.
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  use: { baseURL, ...devices["Desktop Chrome"] },
  webServer: {
    command: "npm run preview",
    url: `${baseURL}/en`,
    reuseExistingServer: !process.env.CI,
  },
});
