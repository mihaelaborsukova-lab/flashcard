import { test, expect } from '@playwright/test'

test.describe('Stats Page', () => {
  test('should display stats page with placeholder content', async ({ page }) => {
    await page.goto('/stats')

    // Check page title
    await expect(page.locator('h1')).toContainText('Study Statistics')

    // Check placeholder message
    await expect(page.locator('.stats__placeholder')).toContainText('No statistics yet')

    // Check back to home link
    const backLink = page.getByRole('link', { name: /Back to Home/i })
    await expect(backLink).toBeVisible()

    await backLink.click()
    await expect(page).toHaveURL('/')
  })
})
