// The bot's link with the /start source label: users from this site show up as "wordquiz" in the bot's funnel.
// With a pair (the translation language, e.g. "ru") the bot also opens with that pair set.
export const useBotLink = (pair?: string) =>
  `https://t.me/learn_lang_bot?start=source-wordquiz${pair ? `_pair-${pair}` : ''}`
