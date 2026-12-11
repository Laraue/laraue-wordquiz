import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import pool from '../app/data/vocabularyTest.json'
import { buildPool, LEVELS as POOL_LEVELS, WORDS_PER_LEVEL } from '../scripts/vocabularyPool.mjs'
import { seededRandom } from '../app/utils/quiz'
import {
  answerQuestion, buildLevelQuestions, LEVELS, OPTIONS, parseResult, PASS_SCORE, QUESTIONS_PER_LEVEL,
  resultOf, startTest, type PoolWord, type TestState,
} from '../app/utils/vocabularyTest'

const words = pool.words as PoolWord[]

describe('pool script', () => {
  const bot = [
    { id: 1, word: 'car', cefrLevel: 'A1', partOfSpeech: 'noun', frequency: 10, translations: [{ language: 'ru', text: 'машина' }] },
    { id: 2, word: 'day', cefrLevel: 'A1', partOfSpeech: 'noun', frequency: 9, translations: [{ language: 'ru', text: 'день' }] },
    // Not a single word, a homograph of "car", no translation, a translation another word already has.
    { id: 3, word: 'ice cream', cefrLevel: 'A1', partOfSpeech: 'noun', frequency: 10, translations: [{ language: 'ru', text: 'мороженое' }] },
    { id: 4, word: 'Car', cefrLevel: 'A1', partOfSpeech: 'noun', frequency: 10, translations: [{ language: 'ru', text: 'авто' }] },
    { id: 5, word: 'cat', cefrLevel: 'A1', partOfSpeech: 'noun', frequency: 10, translations: [{ language: 'fr', text: 'chat' }] },
    { id: 6, word: 'auto', cefrLevel: 'A1', partOfSpeech: 'noun', frequency: 10, translations: [{ language: 'ru', text: 'Машина' }] },
    { id: 7, word: 'run', cefrLevel: 'A2', partOfSpeech: 'verb', frequency: 5, translations: [{ language: 'ru', text: 'бежать' }] },
  ]

  it('keeps single words with a translation, most frequent first, without repeats', () => {
    const result = buildPool(bot)
    expect(result.words).toEqual([
      ['car', 'машина', 'A1', 'noun'],
      ['day', 'день', 'A1', 'noun'],
      ['run', 'бежать', 'A2', 'verb'],
    ])
    expect(buildPool(bot)).toEqual(result)
  })

  it('is what is checked in', () => {
    expect(pool.levels).toEqual(POOL_LEVELS)
    for (const level of LEVELS) {
      expect(words.filter((word) => word[2] === level)).toHaveLength(WORDS_PER_LEVEL)
    }
    expect(readFileSync(new URL('../app/data/vocabularyTest.json', import.meta.url), 'utf8').length).toBeLessThan(60_000)
  })

  it('has no repeated spelling and no repeated translation within a level and part of speech', () => {
    for (const level of LEVELS) {
      const inLevel = words.filter((word) => word[2] === level)
      expect(new Set(inLevel.map((word) => word[0].toLowerCase())).size).toBe(inLevel.length)
      expect(new Set(inLevel.map((word) => `${word[3]}|${word[1].toLowerCase()}`)).size).toBe(inLevel.length)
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

describe('parseResult', () => {
  it('accepts a level in any case and nothing else', () => {
    expect(parseResult('b1')).toBe('B1')
    expect(parseResult('A0')).toBe('A0')
    expect(parseResult(['C1', 'x'])).toBe('C1')
    for (const bad of ['C2', '', 'B1 ', undefined, null, 5, '<script>']) expect(parseResult(bad)).toBeNull()
  })
})
