import type { QuizPos, QuizWord } from '~/data/quizWords'

export interface QuizQuestion {
  word: string
  pos: QuizPos
  /** The translations to choose from, in the order they are shown. */
  options: string[]
  correctIndex: number
}

export const QUIZ_LENGTH = 5
export const QUIZ_OPTIONS = 4

export function shuffle<T>(items: T[], random: () => number): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[result[i], result[j]] = [result[j]!, result[i]!]
  }
  return result
}

/** A small seeded generator: the prerendered page and the first client render must pick the same words. */
export function seededRandom(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Picks `length` words and, for each, the right translation plus distractors of the same part of speech
 * (as the bot does), so the grammar does not give the answer away. Words without a translation in
 * `locale` are skipped.
 */
export function buildQuiz(words: QuizWord[], locale: string, random: () => number = Math.random, length = QUIZ_LENGTH): QuizQuestion[] {
  const available = words.filter((word) => word.translations[locale])
  return shuffle(available, random).slice(0, length).map((word) => {
    const correct = word.translations[locale]!
    const distractors = shuffle(
      available.filter((other) => other.pos === word.pos && other.translations[locale] !== correct),
      random,
    ).slice(0, QUIZ_OPTIONS - 1).map((other) => other.translations[locale]!)
    const options = shuffle([correct, ...distractors], random)
    return { word: word.word, pos: word.pos, options, correctIndex: options.indexOf(correct) }
  })
}
