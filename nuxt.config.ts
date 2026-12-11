// https://nuxt.com/docs/api/configuration/nuxt-config
// Laraue brand icons and the landing's images live on the shared CDN, not in this repo.
const iconsBaseUrl = 'https://laraue.com/static/images/icons/laraue-'

export default defineNuxtConfig({
  compatibilityDate: '2026-06-21',
  devtools: { enabled: true },
  modules: ['nuxt-gtag', '@nuxtjs/i18n', '@nuxtjs/sitemap'],
  site: {
    url: 'https://wordquiz.laraue.com',
  },
  gtag: {
    enabled: process.env.NODE_ENV === 'production',
    // The same measurement id as laraue.com: one Analytics property, told apart by host name.
    id: 'G-RGM3JHLBGL',
    // The Google tag script is only added once analytics is allowed for the visitor (see
    // plugins/consent-init.client.ts and LCookieConsent) - never for visitors from countries
    // where Google Analytics can't be used (see utils/gdprCountries.ts).
    initMode: 'manual',
    initCommands: [
      ['consent', 'default', {
        analytics_storage: 'denied',
      }],
    ],
  },
  css: [
    '~/assets/css/tokens.css',
    '~/assets/css/main.css',
  ],
  routeRules: {
    // Every page is prerendered: a new language is a new entry here and in i18n.locales.
    '/': { prerender: true },
    '/ru': { prerender: true },
    '/uz': { prerender: true },
    '/ar': { prerender: true },
    '/fa': { prerender: true },
    '/ru/vocabulary-test': { prerender: true },
    '/uz/vocabulary-test': { prerender: true },
  },
  app: {
    head: {
      viewport: 'width=device-width, initial-scale=1.0',
      link: [
        // Browser tab icon follows the OS/browser theme: the transparent mark on dark tabs, the
        // standard dark-square one on light tabs. The light links come last on purpose - browsers
        // that ignore `media` fall back to the last declared icon, i.e. the standard one.
        { rel: 'icon', type: 'image/png', href: `${iconsBaseUrl}favicon-transparent.png`, media: '(prefers-color-scheme: dark)' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: `${iconsBaseUrl}favicon-32x32-transparent.png`, media: '(prefers-color-scheme: dark)' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: `${iconsBaseUrl}favicon-16x16-transparent.png`, media: '(prefers-color-scheme: dark)' },
        { rel: 'icon', type: 'image/png', href: `${iconsBaseUrl}favicon-black.png`, media: '(prefers-color-scheme: light)' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: `${iconsBaseUrl}favicon-32x32-black.png`, media: '(prefers-color-scheme: light)' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: `${iconsBaseUrl}favicon-16x16-black.png`, media: '(prefers-color-scheme: light)' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: `${iconsBaseUrl}apple-touch-icon-black.png` },
        { rel: 'manifest', href: '/site.webmanifest' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&subset=latin,cyrillic&display=swap'
        }
      ],
    },
  },
  i18n: {
    // English at the root, every other language under its own prefix: /ru/, later /uz/, /ar/, /fa/.
    // To add a language: a locale here, a file in i18n/locales, a route rule above and the texts
    // in the components that carry their own (LCookieConsent, LScrollTop).
    strategy: 'prefix_except_default',
    locales: [
      { code: 'en', name: 'English', language: 'en', dir: 'ltr', file: 'en.json' },
      { code: 'ru', name: 'Русский', language: 'ru', dir: 'ltr', file: 'ru.json' },
      { code: 'uz', name: 'Oʻzbekcha', language: 'uz-Latn', dir: 'ltr', file: 'uz.json' },
      { code: 'ar', name: 'العربية', language: 'ar', dir: 'rtl', file: 'ar.json' },
      { code: 'fa', name: 'فارسی', language: 'fa', dir: 'rtl', file: 'fa.json' },
    ],
    defaultLocale: 'en',
    baseUrl: 'https://wordquiz.laraue.com',
    // Crawlers must see every language at its own address: no redirect by the browser's language.
    detectBrowserLanguage: false,
  },
  runtimeConfig: {
    public: {
      siteUrl: 'https://wordquiz.laraue.com',
      imagesBaseAddress: 'https://laraue.com/static/images/'
    },
  }
})
