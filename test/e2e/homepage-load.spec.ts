import { test, expect } from '@playwright/test'

test('home page loads', async ({ page }) => {
  const response = await page.goto('/')

  // The server answered without error (status 200)
  expect(response?.status()).toBe(200)

})