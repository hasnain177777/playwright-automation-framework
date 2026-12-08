// @ts-check
import { test, expect } from '@playwright/test';

test.describe('RRC Console - Dashboard, FPOs & Defect Tracking Suite', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(process.env.WOTR_URL || 'https://test.farmprecisefpo.org/login');
  });

 test('TC_RRC_007 & TC_RRC_010: Regional Dashboard KPI cards and FPOs in this RRC table render', async ({ page }) => {
    // 1. Verify top KPI cards (case-insensitive to ignore CSS uppercase styling)
    await expect(page.getByText(/^FPOs$/i).first()).toBeVisible();
    await expect(page.getByText(/^Members$/i).first()).toBeVisible();
    await expect(page.getByText(/^Field staff$/i).first()).toBeVisible();
    await expect(page.getByText(/Procured \(season\)/i)).toBeVisible();

    // 2. Verify "FPOs in this RRC" summary table section
    await expect(page.getByText(/FPOs in this RRC/i)).toBeVisible();
  });

  test('TC_RRC_045 [DEF_RRC_024]: Dashboard Reset button stays hidden until a filter changes', async ({ page }) => {
    test.fail(true, 'Known defect DEF_RRC_024: Reset button renders prematurely on default RRC Dashboard');

    // 1. Wait for the filter bar to actually finish rendering on the page
    await expect(page.getByText(/Period: Last 6 months/i)).toBeVisible();

    // 2. Now assert that the Reset button is hidden (fails as expected because Reset is visible!)
    await expect(page.getByRole('button', { name: 'Reset', exact: true })).toBeHidden();
  });

  // --- Dec 8, 2026 Additions: RRC Table Alignment & Responsive Charts ---

  test('TC_RRC_047 [DEF_RRC_026]: FPOs in this RRC table columns 2-6 are centrally aligned', async ({ page }) => {
    test.fail(true, 'Known defect DEF_RRC_026: Columns 2-6 headers/cells are misaligned on RRC Dashboard');

    const talukaHeader = page.getByRole('columnheader', { name: /Taluka/i });
    await expect(talukaHeader).toBeVisible();
    await expect(talukaHeader).toHaveCSS('text-align', 'center');
  });

  test('TC_RRC_050 & TC_RRC_051: RRC Dashboard charts render cleanly across desktop and tablet viewports', async ({ page }) => {
    const charts = page.locator('.recharts-wrapper');
    await expect(charts.first()).toBeVisible({ timeout: 10000 });

    // Verify tablet responsive viewport (768x1024) has no horizontal page overflow
    await page.setViewportSize({ width: 768, height: 1024 });
    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(hasHorizontalOverflow).toBe(false);
  });

});