import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import ruPool from '../app/data/vocabularyTest.ru.json'
import uzPool from '../app/data/vocabularyTest.uz.json'
import { seededRandom } from '../app/utils/quiz'
import {
  answerQuestion, buildLevelQuestions, LEVELS, OPTIONS, PASS_SCORE, QUESTIONS_PER_LEVEL,
  resultOf, startTest, type PoolWord, type TestState,
} from '../app/utils/vocabularyTest'

const words = ruPool.words as PoolWord[]

// English words whose translation sounds almost the same in the language: too easy to guess, so not in the pool.
const COMMON_LOOKALIKES = [
  'computer', 'football', 'internet', 'taxi', 'video', 'virus', 'bank', 'film', 'park', 'sport', 'menu', 'pizza',
  'bus', 'billion', 'maths', 'auto', 'cinema', 'museum', 'chocolate', 'college', 'orange',
]
const LOOKALIKES: Record<string, string[]> = {
  ru: [...COMMON_LOOKALIKES, 'audience'],
  uz: COMMON_LOOKALIKES,
}

describe.each([['ru', ruPool], ['uz', uzPool]] as const)('word pool %s', (language, pool) => {
  const poolWords = pool.words as PoolWord[]

  it('has 200 words for each level', () => {
    expect(pool.levels).toEqual(LEVELS)
    for (const level of LEVELS) {
      expect(poolWords.filter((word) => word[2] === level)).toHaveLength(200)
    }
    expect(readFileSync(new URL(`../app/data/vocabularyTest.${language}.json`, import.meta.url), 'utf8').length).toBeLessThan(60_000)
  })

  it('has no repeated spelling, and no repeated translation within a level and part of speech', () => {
    expect(new Set(poolWords.map((word) => word[0].toLowerCase())).size).toBe(poolWords.length)
    for (const level of LEVELS) {
      const inLevel = poolWords.filter((word) => word[2] === level)
      expect(new Set(inLevel.map((word) => `${word[3]}|${word[1].toLowerCase()}`)).size).toBe(inLevel.length)
    }
  })

  it('has no abbreviations, notes, phrases with punctuation or articles', () => {
    for (const [english, translation] of poolWords) {
      expect(english, english).not.toBe(english.toUpperCase())
      expect(translation, translation).toMatch(/^[\p{L}\s\-ʻʼ]+$/u)
    }
    for (const article of ['the', 'a', 'an']) expect(poolWords.some((word) => word[0].toLowerCase() === article)).toBe(false)
  })

  it('has no word that sounds the same in English and the language', () => {
    const inPool = new Set(poolWords.map((word) => word[0].toLowerCase()))
    expect(LOOKALIKES[language]!.filter((word) => inPool.has(word))).toEqual([])
  })
})

describe('Uzbek spelling', () => {
  it('uses one apostrophe form: ʻ after o and g, ʼ elsewhere', () => {
    for (const [, translation] of uzPool.words) {
      expect(translation, translation).not.toMatch(/['’`]/)
      expect(translation, translation).not.toMatch(/[^oOgG]ʻ/)
    }
  })
})

describe('buildLevelQuestions', () => {
  it('asks five different words of the level with four different options, one of them right', () => {
    for (const level of LEVELS) {
      const questions = buildLevelQuestions(words, level, seededRandom(3))
      expect(questions).toHaveLength(QUESTIONS_PER_LEVEL)
      expect(new Set(questions.map((question) => question.word)).size).toBe(QUESTIONS_PER_LEVEL)
      for (const question of questions) {
        expect(question.level).toBe(level)
        expect(question.options).toHaveLength(OPTIONS)
        expect(new Set(question.options).size).toBe(OPTIONS)
        const source = words.find((word) => word[0] === question.word && word[2] === level)!
        expect(question.options[question.correctIndex]).toBe(source[1])
      }
    }
  })

  it('offers translations of the same part of speech where the pool has enough', () => {
    const questions = buildLevelQuestions(words, 'B1', seededRandom(11), 40)
    const nouns = questions.filter((question) => question.pos === 'noun')
    expect(nouns.length).toBeGreaterThan(5)
    for (const question of nouns) {
      for (const option of question.options) {
        expect(words.some((word) => word[1] === option && word[3] === 'noun')).toBe(true)
      }
    }
  })

  it('still has four options for a part of speech with few words', () => {
    const questions = buildLevelQuestions(words, 'A1', seededRandom(5), 200)
    expect(questions.every((question) => new Set(question.options).size === OPTIONS)).toBe(true)
  })
})

describe('the test', () => {
  const play = (rightPerLevel: number[]): TestState => {
    let state = startTest()
    for (const right of rightPerLevel) {
      for (let i = 0; i < QUESTIONS_PER_LEVEL; i++) state = answerQuestion(state, i < right)
    }
    return state
  }

  it('starts at A1 and moves up one level after five answers', () => {
    let state = startTest()
    expect(state.level).toBe('A1')
    for (let i = 0; i < QUESTIONS_PER_LEVEL - 1; i++) state = answerQuestion(state, true)
    expect(state.level).toBe('A1')
    state = answerQuestion(state, true)
    expect(state.level).toBe('A2')
    expect(state.answers).toEqual([])
    expect(state.scores).toEqual([{ level: 'A1', correct: 5, total: 5 }])
  })

  it('stops at the first level that is not passed, and the result is the level before it', () => {
    const state = play([5, 4, 3])
    expect(state.finished).toBe(true)
    expect(state.scores.map((score) => score.level)).toEqual(['A1', 'A2', 'B1'])
    expect(resultOf(state.scores)).toBe('A2')
  })

  it('passes a level with the pass score and not with one less', () => {
    expect(PASS_SCORE).toBe(4)
    expect(resultOf(play([4]).scores)).toBe('A1')
    expect(resultOf(play([3]).scores)).toBe('A0')
  })

  it('ends after C1 with C1, and ignores answers after the end', () => {
    const state = play([5, 5, 5, 5, 5])
    expect(state.finished).toBe(true)
    expect(resultOf(state.scores)).toBe('C1')
    expect(answerQuestion(state, true)).toBe(state)
  })

  it('has A0 when A1 is failed', () => {
    const state = play([0])
    expect(state.finished).toBe(true)
    expect(resultOf(state.scores)).toBe('A0')
  })
})
