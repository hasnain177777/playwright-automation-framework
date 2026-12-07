// @ts-check
import { test, expect } from '@playwright/test';
import { OrgPortalPage } from '../../pages/wotr/OrgPortalPage.js';
import { SubOrgsPage } from '../../pages/wotr/SubOrgsPage.js';

test.describe('ORG Portal - Sub-orgs (RRC) Functional Suite', () => {

  test('displays all 4 KPI summary cards and RRC network table', async ({ page }) => {
    const portal = new OrgPortalPage(page);
    const subOrgsPage = new SubOrgsPage(page);

    // Jump straight to authenticated console URL
    await page.goto(process.env.WOTR_URL || 'https://test.farmprecisefpo.org/login');
    await portal.subOrgsNav.click();

    // 1. Verify Header & Action Controls
    await expect(subOrgsPage.pageHeading).toBeVisible();
    await expect(subOrgsPage.newSubOrgButton).toBeEnabled();

    // 2. Verify all 4 KPI Cards render
    await expect(subOrgsPage.totalRrcsLabel).toBeVisible();
    await expect(subOrgsPage.activeRrcsLabel).toBeVisible();
    await expect(subOrgsPage.fposUnderRrcsLabel).toBeVisible();
    await expect(subOrgsPage.coordinatorsSetLabel).toBeVisible();

    // 3. Verify RRC Network list renders known centres
    await expect(subOrgsPage.networkHeading).toBeVisible();
    await expect(subOrgsPage.getRrcRow('Jalna RRC for FPO')).toBeVisible();
    await expect(subOrgsPage.getRrcRow('Dharashiv RRC for FPO')).toBeVisible();
  });

});