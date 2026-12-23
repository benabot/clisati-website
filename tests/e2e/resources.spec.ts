import { test, expect } from '@playwright/test'
import { budgets } from '../budgets.mjs'

const pages = [
  { path: '/', home: true },
  { path: '/fr/', home: true },
  { path: '/privacy/', home: false },
  { path: '/fr/confidentialite/', home: false },
]

for (const { path, home } of pages) {
  test(`${path}: initial resource budgets`, async ({
    page,
    baseURL,
  }) => {
    const origin = new URL(baseURL!).origin

    const allowedScripts = [
      '/scripts/theme-init.js',
      '/scripts/theme.js',
      '/scripts/analytics.js',
    ]

    if (home) {
      allowedScripts.push('/scripts/demos.js')
    }

    const requests: {
      url: string
      type: string
    }[] = []

    const errors: string[] = []
    const httpErrors: string[] = []

    page.on('request', request => {
      requests.push({
        url: request.url(),
        type: request.resourceType(),
      })
    })

    page.on('pageerror', error => {
      errors.push(error.message)
    })

    page.on('response', response => {
      if (response.status() >= 400) {
        httpErrors.push(
          `${response.status()} ${response.url()}`,
        )
      }
    })

    await page.goto(path, {
      waitUntil: 'load',
    })

    await expect(
      page.locator('#theme-preference'),
    ).toBeVisible()

    const thirdPartyRequests = requests.filter(
      request => new URL(request.url).origin !== origin,
    )

    const gifRequests = requests.filter(
      request =>
        new URL(request.url).pathname
          .toLowerCase().endsWith('.gif'),
    )

    const fontRequests = requests.filter(
      request => request.type === 'font',
    )

    const scriptRequests = requests
      .filter(request => request.type === 'script')
      .map(request => new URL(request.url).pathname)
      .sort()

    const domElements = await page.locator('*').count()

    expect(
      requests.length,
      'Initial request budget',
    ).toBeLessThanOrEqual(budgets.initialRequests)

    expect(
      thirdPartyRequests,
      'Unexpected third-party requests',
    ).toHaveLength(budgets.thirdPartyRequests)

    expect(
      gifRequests,
      'Unexpected initial GIF downloads',
    ).toHaveLength(budgets.initialGifRequests)

    expect(
      fontRequests,
      'Unexpected font downloads',
    ).toHaveLength(0)

    expect(
      scriptRequests,
      'Unexpected JavaScript resources',
    ).toEqual([...allowedScripts].sort())

    expect(
      domElements,
      'DOM element budget',
    ).toBeLessThanOrEqual(budgets.domElements)

    expect(errors).toEqual([])
    expect(httpErrors).toEqual([])
  })
}
