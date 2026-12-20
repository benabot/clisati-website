import { test, expect } from '@playwright/test'
import type { Page } from '@playwright/test'

const STORAGE_KEY = 'clisati-theme'
const SELECTOR = '#theme-preference'

async function expectTheme(
  page: Page,
  theme: 'light' | 'dark',
) {
  await expect(page.locator('html'))
    .toHaveCSS('color-scheme', theme)
}

async function storedTheme(page: Page) {
  return page.evaluate(
    key => localStorage.getItem(key),
    STORAGE_KEY,
  )
}

async function selectTheme(
  page: Page,
  theme: 'system' | 'light' | 'dark',
) {
  await page.locator(SELECTOR).selectOption(theme)
}

test('light system preference is respected', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')

  await expectTheme(page, 'light')

  await expect(page.locator(SELECTOR))
    .toHaveValue('system')

  await expect(page.locator('html'))
    .not.toHaveAttribute('data-theme')

  expect(await storedTheme(page)).toBeNull()
})

test('dark system preference is respected', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/')

  await expectTheme(page, 'dark')

  await expect(page.locator(SELECTOR))
    .toHaveValue('system')

  await expect(page.locator('html'))
    .not.toHaveAttribute('data-theme')

  expect(await storedTheme(page)).toBeNull()
})

test('manual theme selection applies immediately', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')

  await selectTheme(page, 'dark')

  await expectTheme(page, 'dark')

  await expect(page.locator('html'))
    .toHaveAttribute('data-theme', 'dark')

  expect(await storedTheme(page)).toBe('dark')

  await selectTheme(page, 'light')

  await expectTheme(page, 'light')

  await expect(page.locator('html'))
    .toHaveAttribute('data-theme', 'light')

  expect(await storedTheme(page)).toBe('light')
})

test('explicit theme survives a reload', async ({ page }) => {
  await page.goto('/')
  await selectTheme(page, 'dark')
  await page.reload()

  await expectTheme(page, 'dark')

  await expect(page.locator(SELECTOR))
    .toHaveValue('dark')

  expect(await storedTheme(page)).toBe('dark')
})

test('explicit theme survives page navigation', async ({ page }) => {
  await page.goto('/')
  await selectTheme(page, 'dark')

  await page.locator('a[href="/privacy/"]').first().click()

  await expect(page).toHaveURL(/\/privacy\/$/)
  await expectTheme(page, 'dark')

  await expect(page.locator(SELECTOR))
    .toHaveValue('dark')
})

test('standalone 404 uses the persisted and system themes', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/404.html')
  await expectTheme(page, 'dark')
  await page.getByRole('link', { name: 'Accueil de Clisati' }).click()
  await expect(page).toHaveURL(/\/fr\/$/)
  await selectTheme(page, 'light')
  await page.goto('/404.html')
  await expectTheme(page, 'light')
  await page.getByRole('link', { name: 'Clisati home' }).click()
  await expect(page).toHaveURL('http://127.0.0.1:4173/')
})

test('explicit theme survives language switching', async ({ page }) => {
  await page.goto('/')
  await selectTheme(page, 'dark')

  await page.getByRole('link', {
    name: 'Français',
    exact: true,
  }).click()

  await expect(page).toHaveURL(/\/fr\/$/)
  await expectTheme(page, 'dark')

  await expect(page.locator(SELECTOR))
    .toHaveValue('dark')

  expect(await storedTheme(page)).toBe('dark')
})

test('returning to system removes the stored preference', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')

  await selectTheme(page, 'dark')
  await selectTheme(page, 'system')

  await expectTheme(page, 'light')

  await expect(page.locator('html'))
    .not.toHaveAttribute('data-theme')

  expect(await storedTheme(page)).toBeNull()

  await page.reload()

  await expectTheme(page, 'light')

  await expect(page.locator(SELECTOR))
    .toHaveValue('system')
})

test('system theme changes are applied automatically', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')

  await expectTheme(page, 'light')

  await page.emulateMedia({ colorScheme: 'dark' })

  await expectTheme(page, 'dark')

  await page.emulateMedia({ colorScheme: 'light' })

  await expectTheme(page, 'light')

  expect(await storedTheme(page)).toBeNull()
})

test('explicit theme overrides system changes', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')

  await selectTheme(page, 'light')

  await page.emulateMedia({ colorScheme: 'dark' })

  await expectTheme(page, 'light')

  await expect(page.locator(SELECTOR))
    .toHaveValue('light')

  expect(await storedTheme(page)).toBe('light')
})

test('theme changes synchronize across tabs', async ({
  page,
  context,
}) => {
  await page.goto('/')

  const secondPage = await context.newPage()
  await secondPage.goto('/fr/')

  await selectTheme(page, 'dark')

  await expectTheme(secondPage, 'dark')

  await expect(secondPage.locator(SELECTOR))
    .toHaveValue('dark')

  await selectTheme(page, 'system')

  await expect(secondPage.locator(SELECTOR))
    .toHaveValue('system')

  await expect(secondPage.locator('html'))
    .not.toHaveAttribute('data-theme')

  await secondPage.close()
})

test('invalid stored preference falls back to system', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })

  await page.addInitScript(key => {
    localStorage.setItem(key, 'invalid-theme')
  }, STORAGE_KEY)

  await page.goto('/')

  await expectTheme(page, 'light')

  await expect(page.locator(SELECTOR))
    .toHaveValue('system')

  await expect(page.locator('html'))
    .not.toHaveAttribute('data-theme')
})

test('theme selection works when storage is unavailable', async ({ page }) => {
  const errors: string[] = []

  page.on('pageerror', error => {
    errors.push(error.message)
  })

  await page.emulateMedia({ colorScheme: 'light' })

  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException(
          'Storage unavailable',
          'SecurityError',
        )
      },
    })
  })

  await page.goto('/')

  await expectTheme(page, 'light')

  await expect(page.locator(SELECTOR))
    .toBeVisible()

  await selectTheme(page, 'dark')

  await expectTheme(page, 'dark')

  await selectTheme(page, 'system')

  await expectTheme(page, 'light')

  expect(errors).toEqual([])
})

test.describe('theme without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  for (const theme of ['light', 'dark'] as const) {
    test(`system ${theme} theme remains functional`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme })
      await page.goto('/')

      await expectTheme(page, theme)

      await expect(page.locator('[data-theme-selector]'))
        .toBeHidden()

      await expect(page.locator('html'))
        .not.toHaveAttribute('data-theme')

      await expect(page.getByRole('main'))
        .toBeVisible()
    })
  }
})
