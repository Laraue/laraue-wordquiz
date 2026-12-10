# Working rules

- Never run `pnpm install`, `pnpm i`, or `pnpm add`; the user installs dependencies.
- Don't run any commands to run checks until the user asks.
- This is the landing of Vocabulary Bot (`wordquiz.laraue.com`, MIN-78), a separate site from laraue.com. Don't
  import from or link to laraue.com pages that are meant to redirect here (`/learn-language-bot`,
  `/blog/projects/learn-language`).
- All page texts live in `i18n/locales/<code>.json`, one file per language with the same keys as `en.json`
  (`tests/locales.test.ts` checks it). Write each language natively, with the phrasing people search for, not as a
  translation of the English text.
- Adding a language: a locale in `nuxt.config.ts` (`i18n.locales`, with `dir: 'rtl'` for Arabic and Persian), its file
  in `i18n/locales`, a prerender route rule, and the texts in the components that carry their own `<i18n>` block
  (`LCookieConsent`, `LScrollTop`).
- Links into the bot carry `?start=source-wordquiz`; keep that label so the bot's funnel can tell this site apart.
