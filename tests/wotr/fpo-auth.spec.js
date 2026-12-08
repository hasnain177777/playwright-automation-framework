// tests/wotr/fpo-auth.spec.js
// @ts-check
import { test, expect } from '@playwright/test';
import { FpoLoginPage } from '../../pages/wotr/FpoLoginPage.js';

test.describe('FPO Console - Authentication & Validation', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('TC_FPO_003: Rejects malformed (<10 digits / invalid prefix) phone numbers', async ({ page }) => {
    const fpoLogin = new FpoLoginPage(page);
    await fpoLogin.goto();

    // 1. Less than 10 digits keeps Send OTP disabled
    await fpoLogin.phoneInput.fill('12345');
    await expect(fpoLogin.sendOtpButton).toBeDisabled();

    // 2. Invalid Indian starting digit (0-5) keeps Send OTP disabled
    await fpoLogin.phoneInput.fill('0000000000');
    await expect(fpoLogin.sendOtpButton).toBeDisabled();
  });

  test('TC_FPO_006: Blocks Farmer-only phone number (9823110001) from reaching FPO workspace', async ({ page }) => {
    const fpoLogin = new FpoLoginPage(page);
    await fpoLogin.goto();

    await fpoLogin.requestOtp('9823110001');
    await expect(page).toHaveURL(/\/login/i);
  });

  test('TC_FPO_004: Rejects incorrect 6-digit OTP on registered FPO phone (8765676545)', async ({ page }) => {
    const fpoLogin = new FpoLoginPage(page);
    await fpoLogin.goto();

    await fpoLogin.requestOtp('8765676545');
    await fpoLogin.fillOtp('000000');

    const verifyBtn = page.getByRole('button', { name: /verify|submit|sign in/i });
    if (await verifyBtn.isVisible().catch(() => false)) {
      await verifyBtn.click();
    }

    await expect(page).toHaveURL(/\/login/i);
    await expect(page.locator('[role="alert"], .text-red-500, .text-red-600, [data-sonner-toast]').first()).toBeVisible({ timeout: 10000 });
  });
});