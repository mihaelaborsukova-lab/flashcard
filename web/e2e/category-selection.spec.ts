import { test, expect } from '@playwright/test'

test.describe('Category Selection Page', () => {
  test('should display all three categories for study mode', async ({ page }) => {
    await page.goto('/study/categories')

    // Check page title
    await expect(page.locator('h1')).toContainText('Choose a category to study')

    // Check all three categories are displayed
    await expect(page.getByRole('button', { name: 'Animals' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Food' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Verbs' })).toBeVisible()
  })

  test('should display all three categories for quiz mode', async ({ page }) => {
    await page.goto('/quiz/categories')

    // Check page title
    await expect(page.locator('h1')).toContainText('Choose a category to quiz')

    // Check all three categories are displayed
    await expect(page.getByRole('button', { name: 'Animals' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Food' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Verbs' })).toBeVisible()
  })

  test('should navigate to study page when Animals category is clicked', async ({ page }) => {
    await page.goto('/study/categories')

    await page.getByRole('button', { name: 'Animals' }).click()

    // Should navigate to study page for animals category
    await expect(page).toHaveURL('/study/animals')
    await expect(page.locator('h1')).toContainText('Animals')
  })

  test('should navigate to study page when Food category is clicked', async ({ page }) => {
    await page.goto('/study/categories')

    await page.getByRole('button', { name: 'Food' }).click()

    // Should navigate to study page for food category
    await expect(page).toHaveURL('/study/food')
    await expect(page.locator('h1')).toContainText('Food')
  })

  test('should navigate to study page when Verbs category is clicked', async ({ page }) => {
    await page.goto('/study/categories')

    await page.getByRole('button', { name: 'Verbs' }).click()

    // Should navigate to study page for verbs category
    await expect(page).toHaveURL('/study/verbs')
    await expect(page.locator('h1')).toContainText('Verbs')
  })

  test('should have back to home link', async ({ page }) => {
    await page.goto('/study/categories')

    const backLink = page.getByRole('link', { name: /Back to Home/i })
    await expect(backLink).toBeVisible()

    await backLink.click()
    await expect(page).toHaveURL('/')
  })
})
