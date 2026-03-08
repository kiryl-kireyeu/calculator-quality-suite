import { test, expect } from '@playwright/test';


test.describe('Navigation and Calculator Smoke Tests', () => {
     test.beforeAll(async () => {
        console.log('Suite started');
    });

    test.afterAll(async () => {
        console.log('Suite finished');
    });

    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });
    test('navigation to Standard', async ({ page }) => {
        await expect(page).toHaveURL(/\/$/);
        await expect(page.getByLabel('iphone calculator')).toBeVisible();
    });
    test('navigation to Currency', async ({ page }) => {
        await page.getByRole('link', { name: 'Currency' }).click();
        await expect(page).toHaveURL(/\/currency$/);
        await expect(page.getByRole('heading', { name: 'Currency Exchange Calculator' })).toBeVisible();
    });
    test('navigation to Crypto', async ({ page }) => {
        await page.getByRole('link', { name: 'Crypto' }).click();
        await expect(page).toHaveURL(/\/crypto$/);
        await expect(page.getByRole('heading', { name: 'Crypto Exchange Calculator' })).toBeVisible();
    });
});

test('calculator smoke test', async ({ page }) => {
    await page.goto('/');
    
    await expect(page.getByRole('heading' , { name: 'Calculator Suite' })).toBeVisible();
    await expect(page.getByLabel('iphone calculator')).toBeVisible();

    await page.getByRole('button', { name: '7' }).click();
    await page.getByRole('button', { name: '+', exact: true }).click();
    await page.getByRole('button', { name: '5' }).click();
    await page.getByRole('button', { name: '=' }).click();

    await expect(page.getByLabel('calculator-display')).toHaveText('12');
});
