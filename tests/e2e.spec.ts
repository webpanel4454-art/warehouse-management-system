import { test, expect } from '@playwright/test';

test.describe('Warehouse Management System E2E', () => {
  test.beforeEach(async ({ page }) => {
    // Assuming the app runs on localhost:5173 (Vite default)
    await page.goto('http://localhost:5173');
  });

  test('should load the main dashboard', async ({ page }) => {
    // Check if the main title or dashboard is visible
    await expect(page.locator('h1').or(page.locator('text=Управление складом'))).toBeVisible();
  });

  test('should navigate to goods section', async ({ page }) => {
    // Click on goods navigation
    await page.click('text=Товары');
    // Check if goods table is visible
    await expect(page.locator('text=Управление товарами')).toBeVisible();
  });

  test('should display goods list', async ({ page }) => {
    await page.click('text=Товары');
    // Check if table headers are present
    await expect(page.locator('th').filter({ hasText: 'Название' })).toBeVisible();
    await expect(page.locator('th').filter({ hasText: 'Артикул' })).toBeVisible();
  });

  test('should open add good modal', async ({ page }) => {
    await page.click('text=Товары');
    await page.click('text=Добавить товар');
    // Check if modal is open (assuming modal has a class or text)
    await expect(page.locator('.modal.active').or(page.locator('text=Добавить товар'))).toBeVisible();
  });

  test('should filter goods by search', async ({ page }) => {
    await page.click('text=Товары');
    const searchInput = page.locator('input[placeholder*="Поиск"]');
    await searchInput.fill('Ноутбук');
    // Check if filtered results appear
    await expect(page.locator('text=Ноутбук HP ProBook')).toBeVisible();
    // Check that other goods are not visible
    await expect(page.locator('text=Мышь беспроводная')).not.toBeVisible();
  });

  test('should navigate to locations section', async ({ page }) => {
    await page.click('text=Локации');
    await expect(page.locator('text=Управление локациями')).toBeVisible();
  });

  test('should navigate to operations section', async ({ page }) => {
    await page.click('text=Операции');
    await expect(page.locator('text=Управление операциями')).toBeVisible();
  });

  test('should navigate to reports section', async ({ page }) => {
    await page.click('text=Отчеты');
    await expect(page.locator('text=Отчеты и аналитика')).toBeVisible();
  });
});