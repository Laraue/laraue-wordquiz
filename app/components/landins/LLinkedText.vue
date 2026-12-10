<script setup lang="ts">
// A text in which the bot's name, @learn_lang_bot, is a link to the bot. The text stays one string in the
// language files, so a sentence is translated as a whole.
const props = defineProps<{ text: string }>()

const botName = '@learn_lang_bot'
const botLink = useBotLink()
const parts = computed(() => props.text.split(botName).flatMap((part, i, all) =>
  i < all.length - 1 ? [{ text: part, link: false }, { text: botName, link: true }] : [{ text: part, link: false }]))
</script>

<template>
  <template v-for="(part, i) in parts" :key="i">
    <a v-if="part.link" :href="botLink" target="_blank" rel="noopener" class="bot-link">{{ part.text }}</a>
    <template v-else>{{ part.text }}</template>
  </template>
</template>

<style scoped>
.bot-link{color:var(--color-accent);text-decoration:underline;text-underline-offset:2px}
.bot-link:hover{text-decoration-thickness:2px}
</style>
