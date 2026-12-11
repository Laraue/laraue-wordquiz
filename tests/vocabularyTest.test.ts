import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import pool from '../app/data/vocabularyTest.json'
import { ALWAYS_SKIP, buildPool, LEVELS as POOL_LEVELS, soundsAlike, WORDS_PER_LEVEL } from '../scripts/vocabularyPool.mjs'
import { seededRandom } from '../app/utils/quiz'
import {
  answerQuestion, buildLevelQuestions, LEVELS, OPTIONS, parseResult, PASS_SCORE, QUESTIONS_PER_LEVEL,
  resultOf, startTest, type PoolWord, type TestState,
} from '../app/utils/vocabularyTest'

const words = pool.words as PoolWord[]

describe('pool script', () => {
  const entry = (id: number, word: string, level: string, pos: string, frequency: number, text?: string, transcription?: string) => ({
    id, word, cefrLevel: level, partOfSpeech: pos, frequency,
    translations: text ? [{ language: 'ru', text, transcription }] : [{ language: 'fr', text: 'chat', transcription: 'sha' }],
  })
  const bot = [
    entry(1, 'car', 'A1', 'noun', 10, 'машина', 'mashina'),
    entry(2, 'day', 'A1', 'noun', 9, 'день', "den'"),
    // Not a single word, a homograph of "car", no Russian translation, a translation another word already has.
    entry(3, 'ice cream', 'A1', 'noun', 10, 'мороженое', 'morozhenoye'),
    entry(4, 'Car', 'A1', 'noun', 10, 'авто', 'avto'),
    entry(5, 'cat', 'A1', 'noun', 10),
    entry(6, 'lorry', 'A1', 'noun', 10, 'Машина', 'mashina'),
    // Sounds like the English word, an abbreviation, a phrase with punctuation, an article, no transcription.
    entry(7, 'computer', 'A1', 'noun', 10, 'компьютер', "komp'yuter"),
    entry(8, 'ID', 'A1', 'noun', 10, 'удостоверение', 'udostoverenie'),
    entry(9, 'hello', 'A1', 'noun', 10, 'Привет!', 'privet'),
    entry(10, 'the', 'A1', 'determiner', 10, 'не используется', 'ne ispol\'zuyetsya'),
    entry(11, 'ball', 'A1', 'noun', 10, 'мяч'),
    entry(12, 'run', 'A2', 'verb', 5, 'бежать', "bezhat'"),
    // The same spelling at A2: only the lower level has it.
    entry(13, 'day', 'A2', 'noun', 9, 'сутки', 'sutki'),
  ]

  it('keeps single words with a translation, most frequent first, without repeats or lookalikes', () => {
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

  it('has no repeated spelling, and no repeated translation within a level and part of speech', () => {
    expect(new Set(words.map((word) => word[0].toLowerCase())).size).toBe(words.length)
    for (const level of LEVELS) {
      const inLevel = words.filter((word) => word[2] === level)
      expect(new Set(inLevel.map((word) => `${word[3]}|${word[1].toLowerCase()}`)).size).toBe(inLevel.length)
    }
  })

  it('has no abbreviations, notes or phrases with punctuation', () => {
    for (const [english, translation] of words) {
      expect(english, english).not.toBe(english.toUpperCase())
      expect(translation, translation).toMatch(/^[\p{L}\s-]+$/u)
    }
    expect(words.some((word) => ALWAYS_SKIP.has(word[0].toLowerCase()))).toBe(false)
  })

  it('has no word that sounds the same in English and Russian', () => {
    const known = [
      'computer', 'football', 'internet', 'taxi', 'hotel', 'video', 'virus', 'bank', 'film', 'park', 'sport', 'menu',
      'pizza', 'bus', 'audience', 'billion', 'maths', 'auto', 'cinema', 'college', 'orange', 'museum', 'chocolate',
    ]
    const inPool = new Set(words.map((word) => word[0].toLowerCase()))
    expect(known.filter((word) => inPool.has(word))).toEqual([])
  })
})

describe('soundsAlike', () => {
  it('finds a Russian word that is the English one', () => {
    const alike: [string, string][] = [
      ['computer', "komp'yuter"], ['football', 'futbol'], ['internet', 'internet'], ['taxi', 'taksi'],
      ['hotel', "otel'"], ['video', 'video'], ['bus', 'avtobus'], ['audience', 'auditoriya'], ['museum', 'muzey'],
      ['chocolate', 'shokolad'], ['exam', 'ekzamen'], ['doctor', 'doktor'],
    ]
    for (const [english, transcription] of alike) expect(soundsAlike(english, transcription), english).toBe(true)
  })

  it('leaves words that have to be known', () => {
    const different: [string, string][] = [
      ['car', 'mashina'], ['day', "den'"], ['money', "den'gi"], ['book', 'kniga'], ['cat', 'koshka'],
      ['house', 'dom'], ['friend', 'drug'], ['eat', "yest'"], ['big', "bol'shoy"], ['today', 'segodnya'],
    ]
    for (const [english, transcription] of different) expect(soundsAlike(english, transcription), english).toBe(false)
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
