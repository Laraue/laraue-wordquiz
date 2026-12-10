import { readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { QUIZ_WORDS } from '../app/data/quizWords'
import { buildQuiz, QUIZ_LENGTH, QUIZ_OPTIONS, seededRandom } from '../app/utils/quiz'

const siteLocales = readdirSync(new URL('../i18n/locales/', import.meta.url))
  .filter((file) => file.endsWith('.json'))
  .map((file) => file.replace('.json', ''))

describe('quiz words', () => {
  it('has 50 distinct words', () => {
    expect(QUIZ_WORDS).toHaveLength(50)
    expect(new Set(QUIZ_WORDS.map((word) => word.word)).size).toBe(50)
  })

  it('has no repeated translation within a part of speech, per language', () => {
    const locales = new Set(QUIZ_WORDS.flatMap((word) => Object.keys(word.translations)))
    for (const locale of locales) {
      for (const pos of ['noun', 'verb', 'adjective']) {
        const texts = QUIZ_WORDS.filter((word) => word.pos === pos).map((word) => word.translations[locale])
        expect(new Set(texts).size, `${locale} ${pos}`).toBe(texts.length)
      }
    }
  })

  it('translates every word into each language it has, and only into site languages', () => {
    for (const word of QUIZ_WORDS) {
      for (const locale of Object.keys(word.translations)) {
        expect(siteLocales).toContain(locale)
        expect(word.translations[locale]!.trim()).not.toBe('')
      }
    }
  })
})

describe('buildQuiz', () => {
  it('asks five different words with four options of the same part of speech', () => {
    const questions = buildQuiz(QUIZ_WORDS, 'ru', seededRandom(7))
    expect(questions).toHaveLength(QUIZ_LENGTH)
    expect(new Set(questions.map((question) => question.word)).size).toBe(QUIZ_LENGTH)
    for (const question of questions) {
      expect(question.options).toHaveLength(QUIZ_OPTIONS)
      expect(new Set(question.options).size).toBe(QUIZ_OPTIONS)
      const source = QUIZ_WORDS.find((word) => word.word === question.word)!
      expect(question.options[question.correctIndex]).toBe(source.translations.ru)
      for (const option of question.options) {
        expect(QUIZ_WORDS.find((word) => word.translations.ru === option)!.pos).toBe(question.pos)
      }
    }
  })

  it('is the same for the same seed and different for another', () => {
    expect(buildQuiz(QUIZ_WORDS, 'ru', seededRandom(1))).toEqual(buildQuiz(QUIZ_WORDS, 'ru', seededRandom(1)))
    expect(buildQuiz(QUIZ_WORDS, 'ru', seededRandom(1))).not.toEqual(buildQuiz(QUIZ_WORDS, 'ru', seededRandom(2)))
  })

  it('has nothing to ask in a language without translations', () => {
    expect(buildQuiz(QUIZ_WORDS, 'en')).toEqual([])
  })
})
