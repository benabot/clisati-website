import { test, expect } from '@playwright/test'

test.use({ javaScriptEnabled: false })

const pages = [
  { path: '/', lang: 'en' },
  { path: '/fr/', lang: 'fr' },
  { path: '/privacy/', lang: 'en' },
  { path: '/fr/confidentialite/', lang: 'fr' },
]

for (const { path, lang } of pages) {
  test(`${path}: content remains accessible without JavaScript`, async ({
    page,
  }) => {
    const response = await page.goto(path)

    expect(response?.status()).toBe(200)

    await expect(page.locator('html'))
      .toHaveAttribute('lang', lang)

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
      page.locator('[data-theme-selector]'),
    ).toBeHidden()
  })
}

test('language navigation works without JavaScript', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('link', {
    name: 'Français',
    exact: true,
  }).click()

  await expect(page).toHaveURL(/\/fr\/$/)

  await page.getByRole('link', {
    name: 'English',
    exact: true,
  }).click()

  await expect(page).toHaveURL(
    'http://127.0.0.1:4173/',
  )
})

test('privacy navigation works without JavaScript', async ({ page }) => {
  await page.goto('/')

  await page.locator('a[href="/privacy/"]')
    .first().click()

  await expect(page).toHaveURL(/\/privacy\/$/)

  await page.getByRole('link', {
    name: 'Français',
    exact: true,
  }).click()

  await expect(page).toHaveURL(
    /\/fr\/confidentialite\/$/,
  )

  await page.locator('a[href="/fr/"]')
    .first().click()

  await expect(page).toHaveURL(/\/fr\/$/)
})

test('skip link works without JavaScript', async ({
  page,
  browserName,
}) => {
  await page.goto('/')

  await page.keyboard.press(
    browserName === 'webkit' ? 'Alt+Tab' : 'Tab',
  )

  await expect(
    page.locator('a[href="#main-content"]'),
  ).toBeFocused()

  await page.keyboard.press('Enter')

  await expect(
    page.locator('#main-content'),
  ).toBeFocused()
})
