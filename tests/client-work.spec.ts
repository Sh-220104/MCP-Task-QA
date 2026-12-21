import { test, expect } from '@playwright/test';

test('navigate from Services to Client Work', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  // Select Services from the header.
  await page.getByRole('link', { name: 'Services', exact: true }).click();
  await expect(page).toHaveURL(/\/services\/?$/);

  // Open the client work page.
  await page
    .getByRole('link', { name: 'Explore Our Client Work', exact: true })
    .click();

  // Verify the Client Work heading is visible.
  await expect(
    page.getByRole('heading', { name: 'Client Work', exact: true }),
  ).toBeVisible();
});
