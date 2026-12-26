import { expect, test } from '@playwright/test'

test('keyboard playback replaces the previous GIF and restores the poster and focus', async ({ page }) => {
  await page.goto('/')
  const exercise = page.locator('[data-demo="exercise"]')
  const shortcut = page.locator('[data-demo="shortcut"]')
  const play = shortcut.locator('[data-demo-play]')
  const stop = shortcut.locator('[data-demo-stop]')
  const animations = page.locator('[data-demo-media] img[src$=".gif"]')

  await exercise.locator('[data-demo-play]').press('Enter')
  await expect(exercise.locator('[data-demo-stop]')).toBeFocused()
  await expect(exercise.locator('.demo-card__poster')).toBeHidden()

  await play.press('Enter')
  await expect(animations).toHaveCount(1)
  await expect(animations).toHaveAttribute('src',
    new URL('/images/demos/clisati-keyboard-shortcuts.gif', page.url()).href,
  )
  await expect(exercise.locator('.demo-card__poster')).toBeVisible()
  await expect(stop).toBeFocused()
  await page.keyboard.press('Space')
  await expect(animations).toHaveCount(0)
  await expect(shortcut.locator('.demo-card__poster')).toBeVisible()
  await expect(play).toBeFocused()
})

test('a failed recording restores its poster and offers the text walkthrough', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 320, height: 200 })
  await page.route('**/clisati-learning-progress-short.gif', route => route.abort())
  await page.goto('/fr/')

  const demo = page.locator('[data-demo="progress"]')
  const play = demo.locator('[data-demo-play]')
  await expect(demo.locator('details + .demo-card__actions')).toBeVisible()
  await play.press('Enter')

  await expect(demo.getByRole('status')).toContainText('Impossible de charger')
  await expect(demo.locator('.demo-card__poster')).toBeVisible()
  await expect(demo.locator('img[src$=".gif"]')).toHaveCount(0)
  await expect(demo.locator('details')).toHaveAttribute('open', '')
  await expect(play).toBeFocused()

  await expect(play).toBeInViewport()

  await page.unroute('**/clisati-learning-progress-short.gif')
  await play.press('Enter')
  await expect(demo.getByRole('status')).toBeEmpty()
  await expect(demo.locator('img[src$=".gif"]')).toBeVisible()
  await demo.locator('[data-demo-stop]').press('Enter')
  await expect(play).toBeFocused()
})

test('a late GIF error leaves focus on the next control', async ({ page }) => {
  const failure = Promise.withResolvers<void>()
  await page.route('**/*.gif', async route => {
    await failure.promise
    await route.abort()
  })
  await page.goto('/')
  const demo = page.locator('[data-demo="exercise"]')
  await demo.locator('[data-demo-play]').press('Enter')
  const summary = demo.locator('summary')
  await summary.focus()
  failure.resolve()
  await expect(demo.getByRole('status')).not.toBeEmpty()
  await expect(summary).toBeFocused()
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('French calls to action reach the recordings and stable downloads', async ({ page }) => {
    await page.goto('/fr/')
    await page.getByRole('link', { name: 'Voir les démos' }).click()
    const demos = page.locator('#demos')
    await expect(demos).toBeInViewport()
    await expect(demos.getByRole('link', { name: /Ouvrir le GIF/ })).toHaveCount(3)
    const first = demos.locator('[data-demo="exercise"]')
    await expect(first.locator('[data-demo-play]')).toHaveAttribute('href', '/images/demos/clisati-demo.gif')
    await expect(first.locator('details + .demo-card__actions')).toBeVisible()
    await first.locator('summary').click()
    await expect(first.locator('details p')).toContainText('pwd')

    await page.getByRole('link', { name: 'Installer Clisati', exact: true }).click()
    const install = page.locator('#install')
    await expect(install).toBeInViewport()
    await expect(install.locator('a[href$=".tar.gz"]')).toHaveCount(4)
    await expect(install.locator('#pkg a')).toHaveAttribute('href',
      'https://github.com/benabot/clisati/releases/download/v1.0.0/clisati_v1.0.0_darwin_universal.pkg',
    )
    await expect(install.locator('a[href$=".deb"]')).toHaveCount(2)
    await expect(install.locator('a[href$="/checksums.txt"]')).toHaveCount(1)
  })
})

for (const path of ['/', '/fr/']) {
  test(`${path} screenshot dialog loads on demand and returns keyboard focus`, async ({ page }) => {
    const french = path === '/fr/'
    await page.emulateMedia({ colorScheme: french ? 'dark' : 'light' })
    if (french) await page.setViewportSize({ width: 320, height: 480 })
    const extra: string[] = []
    page.on('request', request => {
      if (/clisati-(quiz|chapters|preferences)\.webp$/.test(request.url())) extra.push(request.url())
    })
    await page.goto(path)
    expect(extra).toEqual([])
    const dialog = page.getByRole('dialog', { name: french ? 'Capture d’écran' : 'Screenshot' })
    const close = dialog.getByRole('button', { name: french ? 'Fermer' : 'Close' })
    const links = page.locator('a[aria-haspopup="dialog"]')
    await expect(links).toHaveCount(7)
    for (const summary of await page.locator('.demo-card summary').all()) await summary.press('Enter')
    for (const [index, link] of (await links.all()).entries()) {
      await link.press('Enter')
      await expect(close).toBeFocused()
      const image = dialog.getByRole('img')
      await expect(image).toHaveAttribute('src', new URL((await link.getAttribute('href'))!, page.url()).href)
      await expect(image).toHaveJSProperty('naturalWidth', 1120)
      await expect(image).toHaveJSProperty('naturalHeight', 742)
      await expect(image).toHaveAccessibleName(/.+/)
      expect(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true)
      await page.keyboard.press(index % 2 ? 'Escape' : 'Enter')
      await expect(dialog).toBeHidden()
      await expect(link).toBeFocused()
    }
    expect(new Set(extra).size).toBe(3)
  })
}

test('screenshot links still open the WebP without scripts', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL })
  try {
    await page.goto('/fr/')
    await expect(page.locator('a[href^="/images/screenshots/"]')).toHaveCount(7)
    await page.locator('a[href$="clisati-quiz.webp"]').press('Enter')
    await expect(page).toHaveURL(/clisati-quiz\.webp$/)
  } finally {
    await page.close()
  }
})

for (const path of ['/', '/fr/']) {
  test(`${path} enlarging moves the only GIF and closing stops playback`, async ({ page }) => {
    const requests: string[] = []
    page.on('request', request => {
      if (request.url().endsWith('.gif')) requests.push(request.url())
    })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(path)
    const dialog = page.getByRole('dialog')
    const gifs = page.locator('img[src$=".gif"]')
    const cards = page.locator('[data-demo]')
    await expect(cards).toHaveCount(3)
    expect(requests).toHaveLength(0)
    for (const [index, card] of (await cards.all()).entries()) {
      const play = card.locator('[data-demo-play]')
      await play.press('Enter')
      await expect(gifs).toHaveJSProperty('naturalWidth', 1120)
      const enlarge = card.getByRole('button', { name: path === '/' ? /Enlarge demo/ : /Agrandir la démo/ })
      await enlarge.press('Enter')
      await expect(dialog.getByRole('button')).toBeFocused()
      await expect(dialog.getByRole('img')).toBeVisible()
      await expect(gifs).toHaveCount(1)
      await expect(card.locator('.demo-card__poster')).toBeVisible()
      await page.keyboard.press(index === 1 ? 'Enter' : 'Escape')
      await expect(play).toBeFocused()
      await expect(gifs).toHaveCount(0)
      await expect(enlarge).toBeHidden()
      expect(requests).toHaveLength(index + 1)
    }
  })
}
