import {
  dictionaries,
  routes,
  siteUrl,
} from '~/data/locales'

import type {
  Locale,
  PageKey,
} from '~/data/locales/types'

export function usePageSeo(locale: Locale, page: PageKey) {
  const metadata = dictionaries[locale][page]
  const image = `${siteUrl}/images/social/clisati-social-dark.png`
  const imageAlt = dictionaries[locale].socialAlt
  const pageRoutes = routes[page]

  const canonical = `${siteUrl}${pageRoutes[locale]}`

  useHead({
    htmlAttrs: {
      lang: locale,
    },

    link: [
      {
        rel: 'canonical',
        href: canonical,
      },
      {
        rel: 'alternate',
        hreflang: 'en',
        href: `${siteUrl}${pageRoutes.en}`,
      },
      {
        rel: 'alternate',
        hreflang: 'fr',
        href: `${siteUrl}${pageRoutes.fr}`,
      },
      {
        rel: 'alternate',
        hreflang: 'x-default',
        href: `${siteUrl}${pageRoutes.en}`,
      },
    ],
  })

  useSeoMeta({
    title: metadata.title,
    description: metadata.description,

    ogImage: image,
    ogImageAlt: imageAlt,
    ogImageWidth: 1280,
    ogImageHeight: 640,
    ogImageType: 'image/png',
    twitterCard: 'summary_large_image',
    twitterImage: image,
    twitterImageAlt: imageAlt,
    twitterTitle: metadata.title,
    twitterDescription: metadata.description,
    ogTitle: metadata.title,
    ogDescription: metadata.description,
    ogUrl: canonical,
    ogSiteName: 'Clisati',
    ogType: 'website',
    ogLocale: locale === 'en' ? 'en_US' : 'fr_FR',
  })
}
