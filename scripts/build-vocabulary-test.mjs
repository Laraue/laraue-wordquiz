// Builds app/data/vocabularyTest.json, the word pool of the vocabulary test, from the bot's own word list
// (translations.json in Laraue.Apps.LearnLanguage). The bot's file is 8 MB (10 languages, meanings, topics); the
// test needs four fields per word and the most frequent words of each level, about 40 KB.
//
//   node scripts/build-vocabulary-test.mjs [path/to/translations.json]
//
// Run it again when the bot's word list changes and commit the result.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { buildPool } from './vocabularyPool.mjs'

const source = process.argv[2]
  ?? fileURLToPath(new URL('../../Laraue.Apps.LearnLanguage/src/Laraue.Apps.LearnLanguage.DataAccess/translations.json', import.meta.url))
const target = fileURLToPath(new URL('../app/data/vocabularyTest.json', import.meta.url))

const pool = buildPool(JSON.parse(readFileSync(source, 'utf8')))
writeFileSync(target, JSON.stringify(pool) + '\n')
console.log(`${pool.words.length} words (${pool.levels.map((l) => `${l} ${pool.words.filter((w) => w[2] === l).length}`).join(', ')}) -> ${target}`)
