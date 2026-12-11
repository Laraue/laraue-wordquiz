<script setup lang="ts">
import { computed } from 'vue'
import { useSchemaOrg } from '@unhead/schema-org/vue'
import LMainContent from '~/components/ui/LMainContent.vue'
import LSection from '~/components/landins/LSection.vue'
import LFaqSection from '~/components/landins/LFaqSection.vue'
import LCallToAction from '~/components/landins/LCallToAction.vue'
import LActionButton from '~/components/landins/LActionButton.vue'
import poolData from '~/data/vocabularyTest.json'
import { TEXTS } from '~/data/vocabularyTestTexts'
import { seededRandom } from '~/utils/quiz'
import {
  answerQuestion, buildLevelQuestions, LEVELS, parseResult, QUESTIONS_PER_LEVEL, resultOf, startTest,
  type PoolWord, type Result, type TestQuestion,
} from '~/utils/vocabularyTest'

// The vocabulary test (MIN-84, stage 1): five questions per CEFR level, from A1 up, stopping at the first level
// that is not passed. It runs in the browser from the word pool in data/vocabularyTest.json (built from the bot's
// own word list by scripts/build-vocabulary-test.mjs): no backend. The result goes into the share link (?r=B1).
// The page exists in Russian only; its texts are in data/vocabularyTestTexts.ts.
defineI18nRoute({ locales: ['ru'] })

const { locale } = useI18n()
const route = useRoute()
const { gtag } = useGtag()
const { siteUrl } = useRuntimeConfig().public
const { imagesBaseAddress } = useRuntimeConfig().public
const text = computed(() => TEXTS[locale.value] ?? TEXTS.ru!)
const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ''))

const pool = poolData.words as PoolWord[]
const localePath = useLocalePath()
// The page's own address in the visitor's language: /ru/vocabulary-test, and the same slug under other prefixes later.
const pagePath = computed(() => localePath('/vocabulary-test'))

// The prerendered page and the first client render use the same words; they are re-rolled once it is
// interactive, so each visit gets its own.
const state = ref(startTest())
const questions = ref<TestQuestion[]>(buildLevelQuestions(pool, 'A1', seededRandom(1)))
const index = ref(0)
const chosen = ref<number | null>(null)
const pending = ref(state.value)
const started = ref(false)
const finished = ref(false)
const copied = ref(false)

onMounted(() => {
  questions.value = buildLevelQuestions(pool, 'A1')
})

const question = computed(() => questions.value[Math.min(index.value, questions.value.length - 1)]!)
const answered = computed(() => chosen.value !== null)
const result = computed<Result>(() => resultOf(state.value.scores))
const shared = computed(() => (finished.value ? null : parseResult(route.query.r)))
const botLink = computed(() => useBotLink('ru', `vtest-${result.value.toLowerCase()}`))
const shareUrl = computed(() => `${siteUrl}${pagePath.value}?r=${result.value}`)
const telegramShare = computed(() =>
  `https://t.me/share/url?url=${encodeURIComponent(shareUrl.value)}&text=${encodeURIComponent(fill(text.value.shareText, { level: result.value }))}`)
const lastQuestion = computed(() => index.value === QUESTIONS_PER_LEVEL - 1)
const totalAsked = computed(() => state.value.scores.reduce((sum, score) => sum + score.total, 0))

function mark(i: number) {
  if (!answered.value) return ''
  if (i === question.value.correctIndex) return '✅ '
  return i === chosen.value ? '❌ ' : ''
}

function answer(i: number) {
  if (answered.value) return
  if (!started.value) {
    started.value = true
    gtag('event', 'vtest_start')
  }
  chosen.value = i
  pending.value = answerQuestion(state.value, i === question.value.correctIndex)
}

function next() {
  const before = state.value.level
  state.value = pending.value
  chosen.value = null
  if (state.value.finished) {
    finished.value = true
    gtag('event', 'vtest_finish', { level: result.value })
    return
  }
  if (state.value.level !== before) {
    questions.value = buildLevelQuestions(pool, state.value.level)
    index.value = 0
  } else {
    index.value++
  }
}

function restart() {
  state.value = startTest()
  pending.value = state.value
  questions.value = buildLevelQuestions(pool, 'A1')
  index.value = 0
  chosen.value = null
  started.value = false
  finished.value = false
  copied.value = false
}

async function copyLink() {
  try {
    await navigator.clipboard.writeText(shareUrl.value)
    copied.value = true
    gtag('event', 'vtest_share', { method: 'copy', level: result.value })
  } catch {
    // Clipboard access can be refused; the Telegram button still works.
  }
}

// The most frequent words of each level, as page content: the pool is ordered by frequency inside a level.
const WORDS_SHOWN = 60
const wordsByLevel = computed(() => LEVELS.map((level) => ({
  level,
  words: pool.filter((word) => word[2] === level).slice(0, WORDS_SHOWN),
})))

const faqItems = computed(() => text.value.faq)

useSeoMeta({
  title: computed(() => text.value.seoTitle),
  description: computed(() => text.value.seoDescription),
  ogTitle: computed(() => text.value.seoTitle),
  ogDescription: computed(() => text.value.seoDescription),
  ogImage: `${imagesBaseAddress}learn-language-bot-og-ru.png`,
  ogImageWidth: '1200',
  ogImageHeight: '630',
  ogImageType: 'image/png',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: computed(() => text.value.seoTitle),
  twitterDescription: computed(() => text.value.seoDescription),
})

useSchemaOrg([
  {
    '@type': 'FAQPage',
    // The same questions as the FAQ section: structured data must match what the page shows.
    mainEntity: text.value.faq.map(({ question, answer }) => ({
      '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  },
])
</script>

<template>
  <LMainContent>
    <!-- ══ THE TEST ══ -->
    <section class="vt-hero" aria-labelledby="vt-heading">
      <div class="vt-inner">
        <div class="vt-intro">
          <h1 id="vt-heading" class="vt-title">{{ text.title }}</h1>
          <p class="vt-sub">{{ text.sub }}</p>
          <p v-if="shared" class="vt-shared" role="status">
            {{ fill(text.sharedBy, { level: shared }) }} <b>{{ text.sharedCta }}</b>
          </p>
        </div>

        <div class="vt-stack">
          <div class="vt-panel" :class="{ 'vt-panel--hidden': finished }" :inert="finished" role="group" :aria-label="text.title">
            <p class="vt-step">{{ fill(text.questionOf, { level: question.level, n: index + 1, total: QUESTIONS_PER_LEVEL }) }}</p>
            <p class="vt-word">{{ question.word }}</p>
            <div class="vt-options">
              <button v-for="(option, i) in question.options" :key="option" type="button" class="vt-option"
                      :class="{ 'vt-option--right': answered && i === question.correctIndex, 'vt-option--wrong': answered && i === chosen && i !== question.correctIndex }"
                      :disabled="answered" @click="answer(i)">{{ mark(i) }}{{ option }}</button>
            </div>
            <button type="button" class="vt-action vt-action--primary" :disabled="!answered" @click="next">
              {{ pending.finished ? text.seeResult : text.next }}
            </button>
          </div>

          <div class="vt-panel" :class="{ 'vt-panel--hidden': !finished }" :inert="!finished" role="group" :aria-label="text.resultTitle">
            <p class="vt-result"><b>{{ fill(text.resultTitle, { level: result }) }}</b><template v-if="text.levelNames[result]"> · {{ text.levelNames[result] }}</template></p>
            <p class="vt-advice">{{ text.levelAdvice[result] }}</p>
            <ul class="vt-scores">
              <li v-for="score in state.scores" :key="score.level">{{ fill(text.scoreLine, score) }}</li>
            </ul>
            <p class="vt-note">{{ fill(text.resultNote, { total: totalAsked }) }}</p>
            <div class="vt-actions">
              <a :href="botLink" target="_blank" rel="noopener" class="vt-action vt-action--primary vt-action--wide"
                 @click="gtag('event', 'vtest_to_bot', { level: result })">{{ text.toBot }} ↗</a>
              <a :href="telegramShare" target="_blank" rel="noopener" class="vt-action"
                 @click="gtag('event', 'vtest_share', { method: 'telegram', level: result })">{{ text.share }}</a>
              <button type="button" class="vt-action" @click="copyLink">{{ copied ? text.copied : text.copyLink }}</button>
              <button type="button" class="vt-action vt-action--wide vt-action--text" @click="restart">{{ text.tryAgain }}</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══ HOW IT WORKS ══ -->
    <LSection type="cream" :title="text.howTitle" post-title="">
      <ol class="vt-how">
        <li v-for="item in text.how" :key="item">{{ item }}</li>
      </ol>
    </LSection>

    <!-- ══ WORDS BY LEVEL ══ -->
    <LSection type="light" :title="text.wordsTitle" :post-title="text.wordsSub">
      <div class="vt-levels">
        <details v-for="group in wordsByLevel" :key="group.level" class="vt-level">
          <summary>{{ fill(text.wordsOfLevel, { level: group.level }) }}</summary>
          <ul class="vt-words">
            <li v-for="word in group.words" :key="word[0]"><b>{{ word[0] }}</b> — {{ word[1] }}</li>
          </ul>
        </details>
      </div>
    </LSection>

    <LFaqSection type="cream" :items="faqItems" :pre-title="''" :title="text.faqTitle" />

    <LCallToAction :title="text.ctaTitle" :pre-title="text.ctaEyebrow" :post-title="text.ctaSub">
      <LActionButton :title="text.ctaButton" :link="useBotLink('ru', 'vtest')" type="telegram" />
    </LCallToAction>
  </LMainContent>
</template>

<style scoped>
.vt-hero{padding:56px 60px 72px;border-bottom:1px solid var(--color-divider)}
.vt-inner{max-width:1060px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:start}
.vt-title{font-family:var(--serif);font-size:clamp(30px,3.6vw,48px);font-weight:800;line-height:1.12;letter-spacing:-.02em;margin-bottom:18px;color:var(--color-text)}
.vt-sub{font-size:17px;color:var(--color-muted);line-height:1.7}
.vt-shared{margin-top:20px;padding:12px 16px;border-radius:12px;background:var(--color-accent-soft);color:var(--color-text);font-size:15px;line-height:1.55}
/* The question panel and the result panel share one cell and both stretch to it (the options grow to fill the
   question panel), so the block keeps its height whatever the question, the translations or the result are. One font family and four sizes: 28 (the word), 18 (the result), 15, 13. */
.vt-stack{display:grid}
.vt-panel{grid-area:1 / 1;display:flex;flex-direction:column;padding:24px;border-radius:var(--radius-card);background:var(--color-surface);border:1px solid var(--color-border);box-shadow:var(--shadow-popover);font-family:inherit;font-size:15px;line-height:1.5;color:var(--color-text)}
.vt-panel--hidden{visibility:hidden}
.vt-step{font-size:13px;font-weight:var(--font-weight-semibold);color:var(--color-muted)}
.vt-word{flex:1;display:flex;align-items:center;margin:0 0 8px;min-height:1.3em;font-size:28px;font-weight:700;line-height:1.2;overflow-wrap:anywhere}
.vt-options{display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:minmax(52px,1fr);gap:8px}
.vt-option,.vt-action{display:flex;align-items:center;justify-content:center;min-height:44px;padding:8px 10px;border:0;border-radius:12px;background:var(--color-accent-soft);color:var(--color-accent);font-family:inherit;font-size:15px;font-weight:var(--font-weight-medium);line-height:1.3;text-align:center;text-decoration:none;cursor:pointer;transition:background var(--duration-base),color var(--duration-base)}
.vt-option:hover:not(:disabled),.vt-action:hover:not(:disabled){background:var(--color-accent);color:#fff}
.vt-option:focus-visible,.vt-action:focus-visible{outline:2px solid var(--color-accent);outline-offset:2px}
.vt-option:disabled{cursor:default}
.vt-option--right{background:color-mix(in srgb, var(--color-success) 18%, transparent);color:var(--color-success)}
.vt-option--wrong{background:color-mix(in srgb, var(--color-danger) 16%, transparent);color:var(--color-danger)}
.vt-action--primary{background:var(--color-accent);color:#fff}
.vt-action--primary:hover:not(:disabled){filter:brightness(1.08)}
.vt-action:disabled{background:var(--color-soft);color:var(--color-muted);cursor:default}
.vt-panel > .vt-action{margin-top:auto}
.vt-options + .vt-action{margin-top:8px;flex:none}
.vt-result{font-size:18px}
.vt-advice{margin-top:10px;min-height:3em}
.vt-scores{list-style:none;margin:12px 0 0;padding:0;min-height:1.5em;display:flex;flex-wrap:wrap;gap:2px 14px;font-size:13px;color:var(--color-muted)}
.vt-note{margin-top:10px;font-size:13px;color:var(--color-muted)}
.vt-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:auto;padding-top:16px}
.vt-action--wide{grid-column:1 / -1}
.vt-action--text{min-height:36px;background:none}
.vt-how{max-width:820px;padding-inline-start:22px;display:grid;gap:12px;font-size:16px;line-height:1.7;color:var(--color-text)}
.vt-levels{display:grid;gap:12px;margin-top:8px}
.vt-level{border:1px solid var(--color-border);border-radius:12px;background:var(--color-surface);padding:4px 18px}
.vt-level summary{cursor:pointer;padding:14px 0;font-weight:var(--font-weight-semibold);font-size:17px;color:var(--color-text)}
.vt-words{list-style:none;margin:0;padding:0 0 16px;display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px 24px;font-size:15px;color:var(--color-text)}
.vt-words b{font-weight:var(--font-weight-semibold)}
@media(max-width:900px){
  .vt-inner{grid-template-columns:1fr;gap:36px}
}
@media(max-width:720px){
  .vt-hero{padding:36px 22px 56px}
  .vt-panel{padding:18px}
  .vt-word{min-height:0}
  .vt-options{grid-template-columns:1fr}
  .vt-advice{min-height:6em}
}
</style>
