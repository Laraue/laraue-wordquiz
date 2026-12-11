// Builds app/data/vocabularyTest.json, the word pool of the vocabulary test, from the bot's own word list
// (translations.json in Laraue.Apps.LearnLanguage). The bot's file is 8 MB (10 languages, meanings, topics); the
// test needs four fields per word and the most frequent words of each level, about 40 KB.
//
//   node scripts/build-vocabulary-test.mjs [path/to/translations.json]
//
// The path can also be set with BOT_TRANSLATIONS. Without either, the script looks for the bot's repository
// checked out next to this one (../Laraue.Apps.LearnLanguage).
//
// The generated file is committed: the site build and CI never run this script and need no copy of the bot's
// repository. Run it again when the bot's word list changes (or the filter in vocabularyPool.mjs does) and commit
// the result.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { buildPool } from './vocabularyPool.mjs'

const source = process.argv[2] ?? process.env.BOT_TRANSLATIONS
  ?? fileURLToPath(new URL('../../Laraue.Apps.LearnLanguage/src/Laraue.Apps.LearnLanguage.DataAccess/translations.json', import.meta.url))
if (!existsSync(source)) {
  console.error(`The bot's word list is not at ${source}\nPass its path as an argument or in BOT_TRANSLATIONS (translations.json in Laraue.Apps.LearnLanguage, project DataAccess).`)
  process.exit(1)
}
const target = fileURLToPath(new URL('../app/data/vocabularyTest.json', import.meta.url))

const pool = buildPool(JSON.parse(readFileSync(source, 'utf8')))
writeFileSync(target, JSON.stringify(pool) + '\n')
console.log(`${pool.words.length} words (${pool.levels.map((l) => `${l} ${pool.words.filter((w) => w[2] === l).length}`).join(', ')}) -> ${target}`)
