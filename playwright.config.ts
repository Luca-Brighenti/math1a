import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 30_000,
  expect: {
    timeout: 10_000
  },
  fullyParallel: false,
  use: {
    baseURL: "http://localhost:3001",
    trace: "retain-on-failure"
  },
  webServer: {
    command: "npm run dev -- -p 3001",
    reuseExistingServer: true,
    timeout: 120_000,
    url: "http://localhost:3001"
  },
  projects: [
    {
      name: "chromium-mobile",
      use: {
        ...devices["Pixel 5"],
        viewport: { width: 375, height: 900 }
      }
    }
  ]
});
