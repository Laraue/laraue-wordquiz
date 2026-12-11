// Builds app/data/vocabularyTest.json, the word pool of the vocabulary test, from the bot's own word list
// (translations.json in Laraue.Apps.LearnLanguage). The bot's file is 8 MB (10 languages, meanings, topics); the
// test needs four fields per word and the most frequent words of each level, about 40 KB.
//
//   node scripts/build-vocabulary-test.mjs <path-or-url-of-translations.json>
//
// The source is always passed explicitly: a local copy of the bot's file or a raw URL of it (for example
// https://raw.githubusercontent.com/Laraue/Laraue.Apps.LearnLanguage/<commit>/src/Laraue.Apps.LearnLanguage.DataAccess/translations.json).
//
// The generated app/data/vocabularyTest.json is the source of truth for the site and is committed: the site build
// and CI never run this script. Run it by hand when the bot's word list changes (or the filter in
// vocabularyPool.mjs does) and commit the result.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { buildPool } from './vocabularyPool.mjs'

const source = process.argv[2]
if (!source) {
  console.error('Usage: node scripts/build-vocabulary-test.mjs <path-or-url-of-translations.json>')
  process.exit(1)
}
const target = fileURLToPath(new URL('../app/data/vocabularyTest.json', import.meta.url))

async function load(from) {
  if (!/^https?:\/\//.test(from)) return readFileSync(from, 'utf8')
  const response = await fetch(from)
  if (!response.ok) throw new Error(`${from} answered ${response.status}`)
  return response.text()
}

let text
try {
  text = await load(source)
} catch (error) {
  console.error(`Could not read the bot's word list from ${source}: ${error.message}`)
  process.exit(1)
}

const pool = buildPool(JSON.parse(text))
writeFileSync(target, JSON.stringify(pool) + '\n')
console.log(`${pool.words.length} words (${pool.levels.map((l) => `${l} ${pool.words.filter((w) => w[2] === l).length}`).join(', ')}) from ${source}`)
