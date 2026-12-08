// pages/wotr/FpoLoginPage.js
// @ts-check
import { expect } from '@playwright/test';

export class FpoLoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.fpoOtpLoginTab = page.getByRole('button', { name: 'FPO OTP login' });
    this.phoneInput = page.getByRole('textbox', { name: 'Enter 10-digit mobile number' });
    this.sendOtpButton = page.getByRole('button', { name: 'Send OTP' });
    this.otpDigit1 = page.getByRole('textbox', { name: 'OTP digit 1' });
  }

  async goto() {
    await this.page.goto(process.env.WOTR_URL || 'https://test.farmprecisefpo.org/login');
    await this.fpoOtpLoginTab.click();
  }

  async requestOtp(phone) {
    await this.phoneInput.fill(phone);
    await expect(this.sendOtpButton).toBeEnabled({ timeout: 10000 });
    await this.sendOtpButton.click();
  }

  /**
   * Fills a 6-digit OTP across individual 'OTP digit 1' .. 'OTP digit 6' boxes
   * @param {string} otp
   */
  async fillOtp(otp) {
    await this.otpDigit1.waitFor({ state: 'visible', timeout: 10000 });
    for (let i = 0; i < otp.length; i++) {
      await this.page.getByRole('textbox', { name: `OTP digit ${i + 1}` }).fill(otp[i]);
    }
  }
}