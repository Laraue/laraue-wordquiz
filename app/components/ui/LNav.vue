<script setup lang="ts">
import { TEXTS } from '~/data/vocabularyTestTexts'

const { t, locale, locales } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const localePath = useLocalePath()

// Same /start source label as the page's buttons: users from this site show up as "wordquiz" in the bot's funnel.
const botLink = useBotLink()

// A page in the visitor's language that the header links to (the vocabulary test exists in Russian only for now).
const test = computed(() => TEXTS[locale.value])
</script>

<template>
  <header class="nav">
    <div class="nav-inner">
      <NuxtLink :to="localePath('/')" class="nav-brand">
        <img src="https://laraue.com/static/images/icons/laraue-android-chrome-black-192x192.png" alt="" width="28" height="28" class="nav-logo">
        <span>{{ t('nav_brand') }}</span>
      </NuxtLink>
      <nav class="nav-right" :aria-label="t('nav_lang_label')">
        <NuxtLink v-if="test" :to="localePath('/vocabulary-test')" class="nav-link">{{ test.navLink }}</NuxtLink>
        <a
          v-for="item in locales"
          :key="item.code"
          :href="switchLocalePath(item.code) || localePath('/', item.code)"
          :hreflang="item.language"
          :lang="item.language"
          class="nav-lang"
          :class="{ 'nav-lang--active': item.code === locale }"
        >{{ item.code.toUpperCase() }}</a>
        <a :href="botLink" target="_blank" rel="noopener" class="nav-cta">{{ t('nav_start') }}</a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.nav{position:fixed;top:0;left:0;right:0;height:var(--nav-h);z-index:50;background:var(--color-workspace);border-bottom:1px solid var(--color-divider)}
.nav-inner{max-width:1160px;height:100%;margin:0 auto;padding:0 48px;display:flex;align-items:center;justify-content:space-between;gap:16px}
.nav-brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--color-text);font-family:var(--serif);font-size:16px;font-weight:700}
.nav-logo{border-radius:8px}
.nav-right{display:flex;align-items:center;gap:6px}
.nav-link{margin-inline-end:10px;font-size:14px;font-weight:600;text-decoration:none;color:var(--color-muted);white-space:nowrap}
.nav-link:hover,.nav-link.router-link-active{color:var(--color-text)}
.nav-lang{padding:6px 10px;border-radius:8px;font-size:13px;font-weight:600;text-decoration:none;color:var(--color-muted)}
.nav-lang:hover{color:var(--color-text)}
.nav-lang--active{color:var(--color-text);background:var(--color-divider)}
.nav-cta{margin-inline-start:8px;padding:8px 16px;border-radius:10px;font-size:14px;font-weight:600;text-decoration:none;background:var(--color-accent);color:#fff}
@media(max-width:720px){
  .nav-inner{padding:0 16px;gap:8px}
  .nav-brand span{display:none}
  /* five languages and the button must fit one line on a phone */
  .nav-right{gap:2px}
  .nav-lang{padding:6px}
  .nav-link{margin-inline-end:4px;font-size:13px}
  .nav-cta{margin-inline-start:4px;padding:8px 12px;white-space:nowrap}
}
/* The language links and the button already fill a phone's width; the landing has its own link to the test. */
@media(max-width:560px){
  .nav-link{display:none}
}
</style>
