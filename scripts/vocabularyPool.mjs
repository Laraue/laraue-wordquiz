export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1']
export const WORDS_PER_LEVEL = 200
export const LOCALE = 'ru'

/** Similarity from which a word counts as the same word in both languages (see `soundsAlike`). */
export const SIMILARITY_LIMIT = 0.55

// Loanwords the check does not catch (the Russian word is the English one with another ending or a sound
// changed): checked by eye on the selected words. Add a word here when one slips into the test.
export const ALWAYS_SKIP = new Set([
  'college', 'orange', 'february', 'january', 'july', 'june', 'positive', 'maths', 'auto', 'billion', 'cinema',
  // Articles: the bot's translation is a note, not a word ("не используется").
  'the', 'a', 'an',
])

const distance = (a, b) => {
  let previous = Array.from({ length: b.length + 1 }, (_, j) => j)
  for (let i = 1; i <= a.length; i++) {
    const row = [i]
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(previous[j] + 1, row[j - 1] + 1, previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    }
    previous = row
  }
  return previous[b.length]
}
const ratio = (a, b) => (a.length || b.length ? 1 - distance(a, b) / Math.max(a.length, b.length) : 0)

/**
 * The consonants of a word, in a form that is the same for an English word and its Russian transliteration:
 * digraphs unified (sh, ch, kh, ts...), c/q as k, voiced consonants as voiceless ones, vowels and repeats dropped.
 * "computer" and "komp'yuter" both give "kmptr"; "football" and "futbol" both give "ftpl".
 */
const skeleton = (text, russian) => {
  let s = text.toLowerCase().replace(/['’`-]/g, '')
  s = russian
    ? s.replace(/shch/g, 's').replace(/kh/g, 'h').replace(/ts/g, 'c').replace(/sh/g, 's').replace(/ch/g, 'c').replace(/zh/g, 'z')
    : s.replace(/ph/g, 'f').replace(/ch/g, 'c').replace(/sh/g, 's').replace(/th/g, 't').replace(/ck/g, 'k')
  return s
    .replace(/c(?=[eiy])/g, 's').replace(/[cq]/g, 'k').replace(/x/g, 'ks').replace(/w/g, 'v').replace(/j/g, 'z').replace(/h/g, '')
    .replace(/[aeiouy]/g, '').replace(/b/g, 'p').replace(/d/g, 't').replace(/g/g, 'k').replace(/v/g, 'f').replace(/z/g, 's')
    .replace(/(.)\1+/g, '$1')
}
const isSubsequence = (short, long) => {
  let i = 0
  for (const letter of long) if (letter === short[i]) i++
  return i === short.length
}

/**
 * Whether the Russian translation sounds like the English word («computer» - «компьютер», «football» -
 * «футбол»). Such a word can be guessed without knowing it, so the test would be too easy. `transcription` is
 * the bot's Latin spelling of the Russian word. Too strict is harmless: the pool has far more words than it uses.
 */
export function soundsAlike(english, transcription) {
  const a = english.toLowerCase()
  const b = transcription.toLowerCase().replace(/['’`-]/g, '')
  const skeletonA = skeleton(english, false)
  const skeletonB = skeleton(transcription, true)
  if (Math.max(ratio(a, b), ratio(skeletonA, skeletonB)) >= SIMILARITY_LIMIT) return true
  // The same first three letters ("audience" - "auditoriya"), for words long enough not to match by chance.
  const beginning = (text) => text.replace(/ph/g, 'f').replace(/c(?=[eiy])/g, 's').replace(/[cq]/g, 'k').slice(0, 3)
  if (a.length >= 5 && b.length >= 5 && beginning(a) === beginning(b)) return true
  // The consonants of the shorter word, in order, inside the longer one's ("bus" - "avtobus").
  const [short, long] = skeletonA.length <= skeletonB.length ? [skeletonA, skeletonB] : [skeletonB, skeletonA]
  return short.length >= 2 && isSubsequence(short, long)
}

/**
 * The test's word pool: for each CEFR level the WORDS_PER_LEVEL most frequent single words that have a
 * translation in LOCALE. A word is [english, translation, level, partOfSpeech]. The bot's frequency is a coarse
 * 1-10 scale, so ties are broken by the bot's own id to keep the result the same on every run.
 *
 * Skipped: phrases and words with symbols, abbreviations, a second entry of the same spelling (homographs: "be" as
 * a verb and as an auxiliary; "have" at A1 and A2), words whose translation another word of the same level and part of speech
 * already has (the quiz would offer two right answers), and words that sound alike in English and Russian
 * (`soundsAlike`, `ALWAYS_SKIP`).
 */
export function buildPool(bot, locale = LOCALE) {
  const words = []
  // A spelling is used once, at its lowest level: "have" is both A1 and A2 in the bot (two parts of speech).
  const used = new Set()
  for (const level of LEVELS) {
    let count = 0
    const translations = new Set()
    const candidates = bot
      .filter((w) => w.cefrLevel === level && /^[A-Za-z]+$/.test(w.word))
      .sort((a, b) => (b.frequency ?? 0) - (a.frequency ?? 0) || a.id - b.id)
    for (const w of candidates) {
      const translation = w.translations?.find((t) => t.language === locale)
      const text = translation?.text?.trim()
      const key = w.word.toLowerCase()
      const pos = w.partOfSpeech
      // Only Russian has the check: it needs the bot's Latin spelling of the translation.
      const alike = locale === 'ru' && (ALWAYS_SKIP.has(key) || !translation?.transcription || soundsAlike(w.word, translation.transcription))
      // Words in capitals (AIDS, ID) are abbreviations, and a translation with punctuation ("Привет!") is a phrase.
      const unfit = w.word === w.word.toUpperCase() || /[^\p{L}\s-]/u.test(text ?? '')
      if (!text || !pos || alike || unfit || used.has(key) || translations.has(`${pos}|${text.toLowerCase()}`)) continue
      used.add(key)
      translations.add(`${pos}|${text.toLowerCase()}`)
      words.push([w.word, text, level, pos])
      if (++count === WORDS_PER_LEVEL) break
    }
  }
  return { locale, levels: LEVELS, words }
}
