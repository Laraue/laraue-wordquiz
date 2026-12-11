import { shuffle } from './quiz'

/** A word of the test's pool: [english, translation, CEFR level, part of speech]. */
export type PoolWord = [string, string, string, string]

export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'] as const
export type Level = (typeof LEVELS)[number]
/** Below A1: the visitor did not pass the first level. */
export type Result = 'A0' | Level
export const RESULTS: Result[] = ['A0', ...LEVELS]

/** Questions asked at each level, and how many of them must be right to pass it (4 of 5: guessing passes about 1.6%). */
export const QUESTIONS_PER_LEVEL = 5
export const PASS_SCORE = 4
export const OPTIONS = 4

export interface TestQuestion {
  word: string
  level: Level
  pos: string
  /** The translations to choose from, in the order they are shown. */
  options: string[]
  correctIndex: number
}

export interface LevelScore {
  level: Level
  correct: number
  total: number
}

/**
 * Five questions of one level. Distractors are translations of the same part of speech, from the same level
 * first, then from the others, so the grammar does not give the answer away; a part of speech with too few
 * words (conjunctions) falls back to any word.
 */
export function buildLevelQuestions(
  pool: PoolWord[],
  level: Level,
  random: () => number = Math.random,
  count = QUESTIONS_PER_LEVEL,
): TestQuestion[] {
  const levelWords = pool.filter((word) => word[2] === level)
  return shuffle(levelWords, random).slice(0, count).map((word) => {
    const [english, correct, , pos] = word
    const others = (words: PoolWord[]) => shuffle(words.filter((other) => other[1] !== correct), random)
    const distractors = [
      ...others(levelWords.filter((other) => other[3] === pos)),
      ...others(pool.filter((other) => other[2] !== level && other[3] === pos)),
      ...others(pool),
    ].map((other) => other[1])
    const options = shuffle([correct, ...[...new Set(distractors)].slice(0, OPTIONS - 1)], random)
    return { word: english, level, pos, options, correctIndex: options.indexOf(correct) }
  })
}

/** The test: one level after another, from A1. It stops at the first level that is not passed. */
export interface TestState {
  /** The level being asked. */
  level: Level
  /** Answers given at this level, right or wrong. */
  answers: boolean[]
  /** The finished levels. */
  scores: LevelScore[]
  finished: boolean
}

export const startTest = (): TestState => ({ level: LEVELS[0], answers: [], scores: [], finished: false })

/** The state after one more answer: moves to the next level when five are given, and finishes the test. */
export function answerQuestion(state: TestState, correct: boolean): TestState {
  if (state.finished) return state
  const answers = [...state.answers, correct]
  if (answers.length < QUESTIONS_PER_LEVEL) return { ...state, answers }

  const score: LevelScore = { level: state.level, correct: answers.filter(Boolean).length, total: answers.length }
  const scores = [...state.scores, score]
  const next = LEVELS[LEVELS.indexOf(state.level) + 1]
  if (score.correct < PASS_SCORE || next === undefined) return { ...state, answers: [], scores, finished: true }
  return { level: next, answers: [], scores, finished: false }
}

/** The highest level passed; A0 when A1 was not. Levels are asked in order, so passed ones are a prefix. */
export function resultOf(scores: LevelScore[]): Result {
  const passed = scores.filter((score) => score.correct >= PASS_SCORE)
  return passed.length === 0 ? 'A0' : passed[passed.length - 1]!.level
}

/** The result from the link's ?r= value, or null for anything else. */
export function parseResult(value: unknown): Result | null {
  const text = Array.isArray(value) ? value[0] : value
  return typeof text === 'string' && (RESULTS as string[]).includes(text.toUpperCase()) ? (text.toUpperCase() as Result) : null
}
