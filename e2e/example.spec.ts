import { test, expect } from '@playwright/test';

test.describe('首页', () => {
  test('应该显示标题和导航', async ({ page }) => {
    await page.goto('/');

    // 检查标题
    await expect(page.getByRole('heading', { name: /NoteMind/i })).toBeVisible();

    // 检查导航链接
    await expect(page.getByRole('link', { name: /编辑器/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /块系统/i })).toBeVisible();
  });

  test('应该能够导航到编辑器页面', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /体验编辑器/i }).click();
    await expect(page).toHaveURL(/.*editor/);
  });
});

test.describe('编辑器页面', () => {
  test('应该显示编辑器界面', async ({ page }) => {
    await page.goto('/editor');

    // 检查编辑器是否存在
    const editor = page.locator('[data-testid="editor"]').or(
      page.locator('.editor').or(page.locator('[contenteditable="true"]'))
    );
    await expect(editor.first()).toBeVisible();
  });

  test('应该能够输入文本', async ({ page }) => {
    await page.goto('/editor');

    const editor = page
      .locator('[contenteditable="true"]')
      .or(page.locator('textarea'))
      .first();

    await editor.fill('测试内容');
    await expect(editor).toContainText('测试内容');
  });
});
