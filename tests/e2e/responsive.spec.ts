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

          const isFrench = path.startsWith('/fr/')

          const alternateLanguage = isFrench
            ? 'English'
            : 'Français'

          const currentLanguage = isFrench
            ? 'Français'
            : 'English'

          const languageSelector = page.getByRole('navigation', {
            name: isFrench ? 'Langue' : 'Language',
            exact: true,
          })

          await expect(
            languageSelector.getByRole('link', {
              name: alternateLanguage,
              exact: true,
            }),
          ).toBeVisible()

          await expect(
            languageSelector.getByRole('link', {
              name: currentLanguage,
              exact: true,
            }),
          ).toHaveCount(0)

          await expect(
            languageSelector.getByRole('link'),
          ).toHaveCount(1)

          const navigation = page.getByRole('navigation', {
            name: isFrench
              ? 'Navigation principale'
              : 'Main navigation',
            exact: true,
          })

          await expect(navigation).toBeVisible()

          const navigationLinks = [
            isFrench ? 'Installation' : 'Install',
            'Documentation',
            'GitHub',
          ]

          for (const name of navigationLinks) {
            await expect(
              navigation.getByRole('link', {
                name,
                exact: true,
              }),
            ).toBeVisible()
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

test('keyboard shortcut reflows at 320px with double root text size', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 200 })
  for (const path of ['/', '/fr/']) {
    await page.goto(path)
    await page.addStyleTag({ content: 'html { font-size: 200% !important }' })
    expect(await page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(320)
    expect(await page.locator('.shortcut').evaluate(el => el.scrollWidth <= el.clientWidth))
      .toBe(true)
  }
})
