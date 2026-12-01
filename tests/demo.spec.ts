import { test, expect } from '@playwright/test';
test('catalogo, cidade, modal e FAQ', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('[data-plan-group=residencial]:visible')).toHaveCount(3);
  await page.locator('[data-filter=empresarial]').click();
  await expect(page.locator('[data-plan-group=empresarial]:visible')).toHaveCount(3);
  await page.locator('[data-city="Juru"]').click();
  await page.locator('#city-select').selectOption('Tavares');
  await page.locator('#city-confirm').click();
  await expect(page.locator('[data-city-label]').first()).toHaveText('Tavares');
  await page.locator('[data-plan-group=empresarial]:visible button').first().click();
  await expect(page.locator('#dialog-text')).toContainText('Tavares');
  await page.keyboard.press('Escape');
  await expect(page.locator('#info-dialog')).not.toBeVisible();
  await page.locator('summary').first().click();
  await expect(page.locator('details').first()).toHaveAttribute('open','');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
});
