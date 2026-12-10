<script setup lang="ts">
import LBotChat from "~/components/landins/LBotChat.vue";

// The quiz question laid out as QuizMessages.AppendQuestion does it in the bot: "Question n/m", the word in
// bold with its part of speech and level under it, the options two in a row, then Skip, Finish quiz and Back,
// each in its own row.
const { t } = useI18n()
const options = [1, 2, 3, 4].map((n) => t(`mock_q_opt${n}`))
</script>

<template>
  <LBotChat :label="t('quiz_alt')">
    <p>{{ t('mock_q_title') }}</p>
    <p class="gap"><b>{{ t('mock_q_word') }}</b></p>
    <p>{{ t('mock_q_details') }}</p>
    <template #buttons>
      <div v-for="(option, i) in options" :key="i" class="key">{{ option }}</div>
      <div class="key key--wide">{{ t('mock_q_skip') }}</div>
      <div class="key key--wide">{{ t('mock_q_finish') }}</div>
      <div class="key key--wide">{{ t('mock_back') }}</div>
    </template>
  </LBotChat>
</template>
