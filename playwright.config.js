// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
 use: {
    baseURL: process.env.BASE_URL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  /* Configure projects for major browsers */
 projects: [

  // 3. WOTR RRC Console Projects
    {
      name: 'rrc-setup',
      testMatch: /rrc\.setup\.js/,
    },
    {
      name: 'rrc-chromium',
      testMatch: /tests\/wotr\/rrc-.*\.spec\.js/,
      use: {
        ...devices['Desktop Chrome'],
        storageState: '.auth/wotr-rrc.json',
      },
      dependencies: ['rrc-setup'],
    },
    // 4. WOTR FPO Console Project (Uses captured DB-OTP storageState)
    {
      name: 'fpo-chromium',
      testMatch: /tests\/wotr\/fpo-.*\.spec\.js/,
      use: {
        ...devices['Desktop Chrome'],
        storageState: '.auth/wotr-fpo.json',
      },
    },
    // 1. SauceDemo Projects
    {
      name: 'setup',
      testMatch: /auth\.setup\.js/,
    },
    {
      name: 'chromium',
      testIgnore: /.*wotr.*/,
      use: {
        ...devices['Desktop Chrome'],
        storageState: '.auth/user.json',
      },
      dependencies: ['setup'],
    },

    // 2. WOTR Staging Projects
    {
      name: 'wotr-setup',
      testMatch: /wotr\.setup\.js/,
    },
    {
      name: 'wotr-chromium',
      testMatch: /tests\/wotr\/.*\.spec\.js/,
      use: {
        ...devices['Desktop Chrome'],
        storageState: '.auth/wotr-org.json',
      },
      dependencies: ['wotr-setup'],
    },
  ],
});