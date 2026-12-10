<script setup lang="ts">
import LBotChat from "~/components/landins/LBotChat.vue";
import LActionButton from "~/components/landins/LActionButton.vue";
import { QUIZ_WORDS } from "~/data/quizWords";

// A five-question taste of the bot's quiz in the bot's own look: a question, four translations to choose from,
// then the score and a button into the bot with the translation language in the link. No backend; the
// words are the hardcoded pool in data/quizWords.ts.
const props = defineProps<{
  /** The translation language, e.g. "ru": also the pair in the bot's /start link. */
  pair: string,
}>()

const { t } = useI18n()
const { gtag } = useGtag()

// The prerendered page and the first client render use the same words; they are re-rolled once the page is
// interactive (and when the visitor tries again), so each visit gets its own five.
const questions = ref(buildQuiz(QUIZ_WORDS, props.pair, seededRandom(1)))
const current = ref(0)
const chosen = ref<number | null>(null)
const score = ref(0)
const started = ref(false)

onMounted(() => {
  questions.value = buildQuiz(QUIZ_WORDS, props.pair)
})

// After the last question the question card stays in the layout (hidden), so the block keeps one height.
const question = computed(() => questions.value[Math.min(current.value, questions.value.length - 1)])
const finished = computed(() => current.value >= questions.value.length)
const answered = computed(() => chosen.value !== null)
const isLast = computed(() => current.value === questions.value.length - 1)
const botLink = computed(() => useBotLink(props.pair))

function mark(index: number) {
  if (!answered.value) return ''
  if (index === question.value!.correctIndex) return '✅ '
  return index === chosen.value ? '❌ ' : ''
}

function answer(index: number) {
  if (answered.value) return
  if (!started.value) {
    started.value = true
    gtag('event', 'quiz_start', { pair: props.pair })
  }
  chosen.value = index
  if (index === question.value!.correctIndex) score.value++
}

function next() {
  chosen.value = null
  current.value++
  if (finished.value) gtag('event', 'quiz_finish', { pair: props.pair, score: score.value, total: questions.value.length })
}

function restart() {
  questions.value = buildQuiz(QUIZ_WORDS, props.pair)
  current.value = 0
  chosen.value = null
  score.value = 0
  started.value = false
}
</script>

<template>
  <div class="try">
    <div class="try-stack">
    <LBotChat v-if="question" class="try-card" :class="{ 'try-card--hidden': finished }" :inert="finished" :label="t('try_alt')" interactive>
      <p>{{ t('try_question', { n: current + 1, total: questions.length }) }}</p>
      <p class="gap"><b>{{ question.word }}</b></p>
      <p>{{ t(`try_pos_${question.pos}`) }} · A1</p>
      <template #buttons>
        <button v-for="(option, i) in question.options" :key="option" type="button" class="key"
                :class="{ 'key--right': answered && i === question.correctIndex, 'key--wrong': answered && i === chosen && i !== question.correctIndex }"
                :disabled="answered" @click="answer(i)">{{ mark(i) }}{{ option }}</button>
        <!-- Always in the layout, hidden until an answer is given, so the card does not change its height. -->
        <button type="button" class="key key--wide key--next" :class="{ 'key--hidden': !answered }"
                :disabled="!answered" :tabindex="answered ? 0 : -1" :aria-hidden="!answered" @click="next">
          {{ isLast ? t('try_result') : t('try_next') }}
        </button>
      </template>
    </LBotChat>

    <LBotChat class="try-card" :class="{ 'try-card--hidden': !finished }" :inert="!finished" :label="t('try_alt')" interactive>
      <p><b>{{ t('try_score', { score, total: questions.length }) }}</b></p>
      <p class="gap">{{ t('try_note') }}</p>
      <template #buttons>
        <button type="button" class="key key--wide" @click="restart">{{ t('try_again') }}</button>
      </template>
    </LBotChat>

    </div>

    <div class="try-cta" :class="{ 'try-cta--hidden': !finished }" :inert="!finished">
      <LActionButton :title="t('try_to_bot')" :link="botLink" type="telegram"
                     @click="gtag('event', 'quiz_to_bot', { pair: pair, score: score })" />
    </div>
  </div>
</template>

<style scoped>
/* The question card and the result card share one cell, so the block is as tall as the taller one. */
.try-stack{display:grid}
.try-card{grid-area:1 / 1;align-self:start}
.try-card--hidden{visibility:hidden}
.try-cta{display:flex;justify-content:center;margin-top:20px}
.try-cta--hidden{visibility:hidden}
</style>
