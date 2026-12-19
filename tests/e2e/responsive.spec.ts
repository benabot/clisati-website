import { test, expect } from '@playwright/test'

const pages = [
  '/',
  '/fr/',
  '/privacy/',
  '/fr/confidentialite/',
]

const viewports = [
  {
    name: 'narrow mobile',
    width: 320,
    height: 844,
  },
  {
    name: 'standard mobile',
    width: 390,
    height: 844,
  },
  {
    name: 'desktop',
    width: 1280,
    height: 800,
  },
]

const themes = ['light', 'dark'] as const

for (const viewport of viewports) {
  for (const theme of themes) {
    test(`${viewport.name}: ${theme} theme`, async ({ page }) => {
      await page.setViewportSize({
        width: viewport.width,
        height: viewport.height,
      })

      await page.emulateMedia({
        colorScheme: theme,
      })

      for (const path of pages) {
        await test.step(path, async () => {
          await page.goto(path)

          await expect(page.getByRole('main'))
            .toBeVisible()

          await expect(page.getByRole('banner'))
            .toBeVisible()

          await expect(page.getByRole('contentinfo'))
            .toBeVisible()

          await expect(
            page.getByRole('heading', { level: 1 }),
          ).toBeVisible()

          await expect(
            page.locator('#theme-preference'),
          ).toBeVisible()

          for (const language of ['English', 'Français']) {
            const link = page.getByRole('link', {
              name: language,
              exact: true,
            })

            await expect(link).toBeVisible()
          }

          const dimensions = await page.evaluate(() => ({
            viewport: document.documentElement.clientWidth,
            document: document.documentElement.scrollWidth,
            body: document.body.scrollWidth,
          }))

          expect(
            dimensions.document,
            `${path}: document overflows horizontally`,
          ).toBeLessThanOrEqual(dimensions.viewport)

          expect(
            dimensions.body,
            `${path}: body overflows horizontally`,
          ).toBeLessThanOrEqual(dimensions.viewport)
        })
      }
    })
  }
}
