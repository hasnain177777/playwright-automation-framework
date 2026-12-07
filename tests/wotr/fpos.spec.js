// @ts-check
import { test, expect } from '@playwright/test';
import { OrgPortalPage } from '../../pages/wotr/OrgPortalPage.js';
import { FposPage } from '../../pages/wotr/FposPage.js';

test.describe('ORG Portal - FPO Directory & Onboarding Modals', () => {

  test.beforeEach(async ({ page }) => {
    const portal = new OrgPortalPage(page);
    await page.goto(process.env.WOTR_URL || 'https://test.farmprecisefpo.org/login');
    await portal.fposNav.click();
  });

  test('searches and clears FPO directory results and views FPO details', async ({ page }) => {
    const fposPage = new FposPage(page);

    // 1. Search and clear filter
    await fposPage.searchFpo('Bhoom');
    await expect(fposPage.getViewFpoButton('Bhoom FPO')).toBeVisible();

    await fposPage.clearSearch();
    await expect(fposPage.searchInput).toHaveValue('');

    // 2. Open and close FPO details dialog
    await fposPage.getViewFpoButton('Bhoom FPO').click();
    const detailsDialog = fposPage.getFpoDetailsDialog('Bhoom FPO');
    await expect(detailsDialog).toBeVisible();

    await detailsDialog.getByLabel('Close FPO details').click();
    await expect(detailsDialog).toBeHidden();
  });

  test('opens and closes New FPO and Add Field Executive modals', async ({ page }) => {
    const fposPage = new FposPage(page);

    // 1. Verify New FPO modal opens and closes
    await fposPage.newFpoButton.click();
    await expect(fposPage.closeNewFpoButton).toBeVisible();
    await fposPage.closeNewFpoButton.click();
    await expect(fposPage.closeNewFpoButton).toBeHidden();

    // 2. Verify Onboard Field Executive modal opens and closes
    await fposPage.addFieldExecutiveButton.click();
    await expect(fposPage.fieldExecDialog).toBeVisible();
    await fposPage.closeFieldExecButton.click();
    await expect(fposPage.fieldExecDialog).toBeHidden();
  });

});