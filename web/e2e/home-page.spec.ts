import { test, expect } from '@playwright/test'

test.describe('Home Page', () => {
  test('should display welcome message and navigation buttons', async ({ page }) => {
    await page.goto('/')

    // Check page title
    await expect(page.locator('h1')).toContainText('Spanish Flashcards')

    // Check subtitle
    await expect(page.locator('.home__subtitle')).toContainText('Practice vocabulary')

    // Check navigation buttons exist
    await expect(page.getByRole('button', { name: 'Study Mode' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Quiz Mode' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Stats Page' })).toBeVisible()
  })

  test('should navigate to study categories when Study Mode is clicked', async ({ page }) => {
    await page.goto('/')

    await page.getByRole('button', { name: 'Study Mode' }).click()

    // Should navigate to category selection page for study
    await expect(page).toHaveURL('/study/categories')
    await expect(page.locator('h1')).toContainText('Choose a category to study')
  })

  test('should navigate to quiz categories when Quiz Mode is clicked', async ({ page }) => {
    await page.goto('/')

    await page.getByRole('button', { name: 'Quiz Mode' }).click()

    // Should navigate to category selection page for quiz
    await expect(page).toHaveURL('/quiz/categories')
    await expect(page.locator('h1')).toContainText('Choose a category to quiz')
  })

  test('should navigate to stats page when Stats Page is clicked', async ({ page }) => {
    await page.goto('/')

    await page.getByRole('button', { name: 'Stats Page' }).click()

    // Should navigate to stats page
    await expect(page).toHaveURL('/stats')
    await expect(page.locator('h1')).toContainText('Study Statistics')
  })
})
