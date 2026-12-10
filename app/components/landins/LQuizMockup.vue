<script setup lang="ts">
import LBotChat from "~/components/landins/LBotChat.vue";

// The quiz question as the bot asks it: a word and four translations of the same part of speech.
// The right one is marked the way the bot shows an answer.
const { t } = useI18n()
const options = [1, 2, 3, 4].map((n) => t(`mock_q_opt${n}`))
const right = 2
</script>

<template>
  <LBotChat :label="t('quiz_alt')">
    <p><b>{{ t('mock_q_title') }}</b></p>
    <p class="gap">{{ t('mock_q_prompt') }} <b>{{ t('mock_q_word') }}</b></p>
    <template #buttons>
      <div v-for="(option, i) in options" :key="i" class="key" :class="{ 'key--right': i === right }">
        {{ i === right ? '✅ ' : '' }}{{ option }}
      </div>
      <div class="key">{{ t('mock_q_skip') }}</div>
      <div class="key">{{ t('mock_q_finish') }}</div>
    </template>
  </LBotChat>
</template>
