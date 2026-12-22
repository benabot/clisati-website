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

  await page.unroute('**/clisati-learning-progress-short.gif')
  await play.press('Enter')
  await expect(demo.getByRole('status')).toBeEmpty()
  await expect(demo.locator('img[src$=".gif"]')).toBeVisible()
  await demo.locator('[data-demo-stop]').press('Enter')
  await expect(play).toBeFocused()
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('French calls to action reach the recordings and RC2 downloads', async ({ page }) => {
    await page.goto('/fr/')
    await page.getByRole('link', { name: 'Voir les démos' }).click()
    const demos = page.locator('#demos')
    await expect(demos).toBeInViewport()
    await expect(demos.getByRole('link', { name: /Ouvrir le GIF/ })).toHaveCount(3)
    const first = demos.locator('[data-demo="exercise"]')
    await expect(first.locator('[data-demo-play]')).toHaveAttribute('href', '/images/demos/clisati-demo.gif')
    await first.locator('summary').click()
    await expect(first.locator('details p')).toContainText('pwd')

    await page.getByRole('link', { name: 'Installer Clisati', exact: true }).click()
    const install = page.locator('#install')
    await expect(install).toBeInViewport()
    await expect(install.locator('a[href$=".tar.gz"]')).toHaveCount(4)
    await expect(install.locator('a[href$=".deb"]')).toHaveCount(2)
    await expect(install.locator('a[href$="/checksums.txt"]')).toHaveCount(1)
  })
})
