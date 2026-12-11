export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1']
export const WORDS_PER_LEVEL = 200
export const LOCALE = 'ru'

/**
 * The test's word pool: for each CEFR level the WORDS_PER_LEVEL most frequent single words that have a
 * translation in LOCALE. A word is [english, translation, level, partOfSpeech]. The bot's frequency is a coarse
 * 1-10 scale, so ties are broken by the bot's own id to keep the result the same on every run.
 *
 * Skipped: phrases and words with symbols, a second entry of the same spelling in a level (homographs: "be" as a
 * verb and as an auxiliary), and words whose translation another word of the same level and part of speech
 * already has (the quiz would offer two right answers).
 */
export function buildPool(bot, locale = LOCALE) {
  const words = []
  for (const level of LEVELS) {
    const seen = new Set()
    const translations = new Set()
    const candidates = bot
      .filter((w) => w.cefrLevel === level && /^[A-Za-z]+$/.test(w.word))
      .sort((a, b) => (b.frequency ?? 0) - (a.frequency ?? 0) || a.id - b.id)
    for (const w of candidates) {
      const text = w.translations?.find((t) => t.language === locale)?.text?.trim()
      const key = w.word.toLowerCase()
      const pos = w.partOfSpeech
      if (!text || !pos || seen.has(key) || translations.has(`${pos}|${text.toLowerCase()}`)) continue
      seen.add(key)
      translations.add(`${pos}|${text.toLowerCase()}`)
      words.push([w.word, text, level, pos])
      if (seen.size === WORDS_PER_LEVEL) break
    }
  }
  return { locale, levels: LEVELS, words }
}
