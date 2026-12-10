<script setup lang="ts">
import LBotChat from "~/components/landins/LBotChat.vue";

// "My Progress" as the bot shows it, with the levels drawn as bars. The numbers are an example.
const { t } = useI18n()
const levels = [
  { name: 'A1', done: 60, total: 1076 },
  { name: 'A2', done: 44, total: 990 },
  { name: 'B1', done: 0, total: 902 },
  { name: 'B2', done: 0, total: 1571 },
  { name: 'C1', done: 0, total: 1404 },
].map((level) => ({ ...level, percent: (level.done / level.total) * 100 }))
</script>

<template>
  <LBotChat :label="t('progress_alt')">
    <p><b>{{ t('mock_p_title') }}</b></p>
    <p class="gap">{{ t('mock_p_streak') }}</p>
    <p>{{ t('mock_p_week') }}</p>
    <p class="gap">{{ t('mock_p_learned') }}</p>
    <p>{{ t('mock_p_progress') }}</p>
    <p>{{ t('mock_p_notstarted') }}</p>
    <p class="gap">{{ t('mock_p_bylevel') }}</p>
    <div class="levels">
      <div v-for="level in levels" :key="level.name" class="level">
        <span class="level-name">{{ level.name }}</span>
        <span class="level-bar"><span class="level-fill" :style="{ width: `${Math.max(level.percent, level.done ? 3 : 0)}%` }" /></span>
        <span class="level-count">{{ level.done }}/{{ level.total }}</span>
      </div>
    </div>
    <p class="gap">{{ t('mock_p_perday') }}</p>
    <p>{{ t('mock_p_days') }}</p>
    <p class="gap">{{ t('mock_p_missed') }}</p>
    <template #buttons>
      <div class="key">{{ t('mock_p_review') }}</div>
      <div class="key">{{ t('mock_p_new') }}</div>
      <div class="key key--wide">{{ t('mock_p_share') }}</div>
      <div class="key key--wide">{{ t('mock_menu') }}</div>
    </template>
  </LBotChat>
</template>

<style scoped>
.levels{display:flex;flex-direction:column;gap:6px;margin:8px 0 10px}
.level{display:grid;grid-template-columns:28px 1fr 78px;align-items:center;gap:10px;font-size:13px}
.level-name{font-weight:var(--font-weight-semibold)}
.level-bar{height:8px;border-radius:4px;background:var(--color-border);overflow:hidden}
.level-fill{display:block;height:100%;border-radius:4px;background:var(--color-chart-done)}
.level-count{text-align:right;color:var(--color-muted);font-variant-numeric:tabular-nums}
</style>
