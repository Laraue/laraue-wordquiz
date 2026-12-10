<script setup lang="ts">
import LBotChat from "~/components/landins/LBotChat.vue";

// The message the bot sends when a quiz of ten questions is finished, laid out as QuizMessages.AppendResults does
// it: the title, a line per question (✅ ❌ ⏭ and the word with its translation), a divider, "This session" with
// the counts and the learned / in-progress lines, then the buttons. The numbers are an example that adds up:
// seven correct answers, five words learned and two started. The bot's "Overall progress" block is left out.
const { t } = useI18n()
const rows = Array.from({ length: 10 }, (_, i) => t(`mock_r_row${i + 1}`))
const divider = '─────────────────'
</script>

<template>
  <LBotChat :label="t('results_alt')">
    <p><b>{{ t('mock_r_title') }}</b></p>
    <p v-for="(row, i) in rows" :key="i" :class="{ gap: i === 0 }">{{ row }}</p>
    <p class="gap divider">{{ divider }}</p>
    <p>{{ t('mock_r_session') }}</p>
    <p>{{ t('mock_r_correct') }}</p>
    <p>{{ t('mock_r_incorrect') }}</p>
    <p>{{ t('mock_r_skipped') }}</p>
    <p>{{ t('mock_r_learned') }}</p>
    <p>{{ t('mock_r_progress') }}</p>
    <template #buttons>
      <div class="key key--wide">{{ t('mock_r_repeat') }}</div>
      <div class="key key--wide">{{ t('mock_menu') }}</div>
    </template>
  </LBotChat>
</template>

<style scoped>
.divider{color:var(--color-muted);overflow:hidden;white-space:nowrap}
</style>
