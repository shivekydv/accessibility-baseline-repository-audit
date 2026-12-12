import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('home page has no automatically detectable serious or critical axe violations', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter(v => ['serious', 'critical'].includes(v.impact));
  expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
});

test('keyboard focus is visible on the primary form control', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
});
