import { test, expect } from '@playwright/test';

test.describe('Minesweeper E2E', () => {
    test.beforeEach(async ({ page }) => {
        // Assuming the server is running on localhost:8080
        await page.goto('http://localhost:8080');
    });

    test('should load the game', async ({ page }) => {
        await expect(page).toHaveTitle(/Démineur/);
        await expect(page.locator('h1')).toHaveText('Démineur');
        await expect(page.locator('#board')).toBeVisible();
    });

    test('should have 100 cells', async ({ page }) => {
        const cells = await page.locator('.cell');
        await expect(cells).toHaveCount(100);
    });

    test('restart button should be hidden initially', async ({ page }) => {
        await expect(page.locator('#restart')).toBeHidden();
    });

    // More complex interactions would require more robust logic to avoid clicking mines randomly
});
