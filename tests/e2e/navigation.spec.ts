import { test, expect } from '@playwright/test'

const pages = [
  { path: '/', lang: 'en' },
  { path: '/fr/', lang: 'fr' },
  { path: '/privacy/', lang: 'en' },
  { path: '/fr/confidentialite/', lang: 'fr' },
]

for (const { path, lang } of pages) {
  test(`${path}: page loads successfully`, async ({ page }) => {
    const response = await page.goto(path)

    expect(response?.status()).toBe(200)

    await expect(page.locator('html'))
      .toHaveAttribute('lang', lang)

    await expect(page.getByRole('main')).toBeVisible()

    await expect(
      page.getByRole('heading', { level: 1 }),
    ).toHaveCount(1)
  })
}

test('English homepage links to French homepage', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('link', {
    name: 'Français',
    exact: true,
  }).click()

  await expect(page).toHaveURL(/\/fr\/$/)

  await expect(page.locator('html'))
    .toHaveAttribute('lang', 'fr')
})

test('French homepage links to English homepage', async ({ page }) => {
  await page.goto('/fr/')

  await page.getByRole('link', {
    name: 'English',
    exact: true,
  }).click()

  await expect(page).toHaveURL(
    'http://127.0.0.1:4173/',
  )

  await expect(page.locator('html'))
    .toHaveAttribute('lang', 'en')
})

test('language switching preserves the privacy page', async ({ page }) => {
  await page.goto('/privacy/')

  await page.getByRole('link', {
    name: 'Français',
    exact: true,
  }).click()

  await expect(page).toHaveURL(
    /\/fr\/confidentialite\/$/,
  )

  await page.getByRole('link', {
    name: 'English',
    exact: true,
  }).click()

  await expect(page).toHaveURL(/\/privacy\/$/)
})

test('switching home language preserves a shared anchor', async ({ page }) => {
  await page.goto('/#install')
  await page.getByRole('link', { name: 'Français', exact: true }).click()
  await expect(page).toHaveURL(/\/fr\/#install$/)

  await page.getByRole('link', { name: 'Voir les démos' }).click()
  await page.getByRole('link', { name: 'English', exact: true }).click()
  await expect(page).toHaveURL(/\/#demos$/)
})

test('skip link moves focus to main content', async ({
  page,
  browserName,
}) => {
  await page.goto('/')

  const skipLink = page.locator(
    'a[href="#main-content"]',
  )

  await page.keyboard.press(
    browserName === 'webkit' ? 'Alt+Tab' : 'Tab',
  )

  await expect(skipLink).toBeFocused()
  await page.keyboard.press('Enter')

  await expect(
    page.locator('#main-content'),
  ).toBeFocused()
})
