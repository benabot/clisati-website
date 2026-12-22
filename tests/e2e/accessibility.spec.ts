import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const pages = [
  { path: '/' },
  { path: '/fr/' },
  { path: '/privacy/' },
  { path: '/fr/confidentialite/' },
  { path: '/404.html' },
  { path: '/', demo: 'shortcut' },
  { path: '/fr/', demo: 'progress' },
]

const themes = ['light', 'dark'] as const

const viewports = [
  {
    name: 'mobile',
    width: 390,
    height: 844,
  },
  {
    name: 'desktop',
    width: 1280,
    height: 800,
  },
]

const wcagTags = [
  'wcag2a',
  'wcag2aa',
  'wcag21a',
  'wcag21aa',
  'wcag22a',
  'wcag22aa',
]

for (const viewport of viewports) {
  for (const theme of themes) {
    for (const { path, demo } of pages) {
      test(
        `@a11y ${path} ${demo ?? 'idle'}: ${viewport.name}, ${theme} theme`,
        async ({ page }, testInfo) => {
          await page.setViewportSize({
            width: viewport.width,
            height: viewport.height,
          })

          await page.emulateMedia({
            colorScheme: theme,
          })

          await page.goto(path)

          if (path !== '/404.html') {
            await expect(page.locator('#theme-preference')).toBeVisible()
          }

          if (demo) {
            await page.locator(`[data-demo-play="${demo}"]`).press('Enter')
            await expect(page.locator(`[data-demo-stop="${demo}"]`)).toBeFocused()
            await page.locator('.app-button--secondary').hover()
          }

          const results = await new AxeBuilder({ page })
            .withTags(wcagTags)
            .analyze()

          if (
            results.violations.length > 0 ||
            results.incomplete.length > 0
          ) {
            await testInfo.attach('axe-results', {
              body: JSON.stringify(results, null, 2),
              contentType: 'application/json',
            })
          }

          expect(
            results.violations,
            JSON.stringify(
              results.violations.map(violation => ({
                id: violation.id,
                impact: violation.impact,
                description: violation.description,
                help: violation.help,
                nodes: violation.nodes.map(node => ({
                  target: node.target,
                  summary: node.failureSummary,
                })),
              })),
              null,
              2,
            ),
          ).toEqual([])
        },
      )
    }
  }
}
