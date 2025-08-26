import { test, expect } from '@playwright/test'

test('homepage loads', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/GitGlance/)
  await expect(page.getByLabel('Search repositories')).toBeVisible()
})

test('search works (if token provided)', async ({ page }) => {
  if (!process.env.VITE_GITHUB_TOKEN) test.skip()
  await page.goto('/explore')
  await page.getByLabel('Search repositories').fill('react')
  await page.keyboard.press('Enter')
  await page.waitForTimeout(1000)
  // At least one result card should appear
  const cards = page.locator('a:has-text("react")')
  await expect(cards.first()).toBeVisible({ timeout: 10000 })
})
