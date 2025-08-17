import { test, expect } from '@playwright/test'

test.describe('Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should navigate to home page', async ({ page }) => {
    await expect(page).toHaveTitle(/Complete Website Template/)
    await expect(page.locator('h1')).toBeVisible()
  })

  test('should navigate to about page', async ({ page }) => {
    await page.click('text=About')
    await expect(page).toHaveURL(/.*about/)
    await expect(page.locator('h1')).toContainText('About')
  })

  test('should navigate to contact page', async ({ page }) => {
    await page.click('text=Contact')
    await expect(page).toHaveURL(/.*contact/)
    await expect(page.locator('h1')).toContainText('Contact')
  })

  test('should have working mobile navigation', async ({ page }) => {
    // Set viewport to mobile
    await page.setViewportSize({ width: 375, height: 667 })

    // Open mobile menu
    await page.click('[data-testid="mobile-menu-button"]')

    // Check if menu is visible
    await expect(page.locator('[data-testid="mobile-menu"]')).toBeVisible()

    // Navigate using mobile menu
    await page.click('[data-testid="mobile-menu"] text=About')
    await expect(page).toHaveURL(/.*about/)
  })
})
