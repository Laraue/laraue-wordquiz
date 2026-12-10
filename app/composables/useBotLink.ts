// The bot's link with the /start source label: users from this site show up as "wordquiz" in the bot's funnel.
// With a pair (the translation language, e.g. "ru") the bot also opens with that pair set. Without one, the
// page's own language is the pair (the English page has none: English speakers choose the pair themselves).
export const useBotLink = (pair?: string) => {
  let language = pair
  if (language === undefined) {
    const { locale } = useI18n()
    language = locale.value === 'en' ? undefined : locale.value
  }
  return `https://t.me/learn_lang_bot?start=source-wordquiz${language ? `_pair-${language}` : ''}`
}
