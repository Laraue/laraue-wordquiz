<script setup lang="ts">
import { TEXTS } from '~/data/vocabularyTestTexts'

const { t, locale, locales } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const localePath = useLocalePath()

// Same /start source label as the page's buttons: users from this site show up as "wordquiz" in the bot's funnel.
const botLink = useBotLink()

// A page in the visitor's language that the header links to (the vocabulary test exists in Russian only for now).
const test = computed(() => TEXTS[locale.value])

// One button with the current language; the menu with every language stays in the page HTML (closed with CSS),
// so crawlers still follow the links to each language.
const open = ref(false)
const picker = ref<HTMLElement | null>(null)
const current = computed(() => locales.value.find((item) => item.code === locale.value))
const close = () => { open.value = false }
const closeOutside = (event: Event) => {
  if (open.value && picker.value && !picker.value.contains(event.target as Node)) close()
}
onMounted(() => document.addEventListener('click', closeOutside))
onBeforeUnmount(() => document.removeEventListener('click', closeOutside))
</script>

<template>
  <header class="nav">
    <div class="nav-inner">
      <NuxtLink :to="localePath('/')" class="nav-brand">
        <img src="https://laraue.com/static/images/icons/laraue-android-chrome-black-192x192.png" alt="" width="28" height="28" class="nav-logo">
        <span>{{ t('nav_brand') }}</span>
      </NuxtLink>
      <nav class="nav-right">
        <NuxtLink v-if="test" :to="localePath('/vocabulary-test')" class="nav-link" :aria-label="test.navLink">
          <span class="nav-link-full">{{ test.navLink }}</span><span class="nav-link-short">{{ test.navLinkShort }}</span>
        </NuxtLink>
        <div ref="picker" class="nav-picker" @keydown.esc="close">
          <button type="button" class="nav-lang" :aria-expanded="open" aria-haspopup="true" :aria-label="t('nav_lang_label')" @click="open = !open">
            <svg class="nav-globe" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
            </svg>
            {{ locale.toUpperCase() }} <span class="nav-caret" aria-hidden="true">▾</span>
          </button>
          <ul class="nav-menu" :class="{ 'nav-menu--open': open }">
            <li v-for="item in locales" :key="item.code">
              <a
                :href="switchLocalePath(item.code) || localePath('/', item.code)"
                :hreflang="item.language"
                :lang="item.language"
                class="nav-menu-item"
                :class="{ 'nav-menu-item--active': item.code === locale }"
                :aria-current="item.code === locale ? 'true' : undefined"
                @click="close"
              >{{ item.name }}</a>
            </li>
          </ul>
        </div>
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
.nav-link-short{display:none}
.nav-picker{position:relative}
.nav-lang{display:flex;align-items:center;gap:4px;padding:6px 10px;border:0;border-radius:8px;background:none;font-family:inherit;font-size:13px;font-weight:600;color:var(--color-text);cursor:pointer}
.nav-lang:hover,.nav-lang[aria-expanded='true']{background:var(--color-divider)}
.nav-globe{flex:none;color:var(--color-muted)}
.nav-caret{font-size:10px;color:var(--color-muted)}
.nav-menu{display:none;position:absolute;top:calc(100% + 6px);inset-inline-end:0;min-width:150px;margin:0;padding:6px;list-style:none;border:1px solid var(--color-border);border-radius:12px;background:var(--color-surface);box-shadow:var(--shadow-popover)}
.nav-menu--open{display:block}
.nav-menu-item{display:block;padding:8px 12px;border-radius:8px;font-size:14px;text-decoration:none;color:var(--color-text);white-space:nowrap}
.nav-menu-item:hover{background:var(--color-divider)}
.nav-menu-item--active{font-weight:600;background:var(--color-accent-soft);color:var(--color-accent)}
.nav-cta{margin-inline-start:8px;padding:8px 16px;border-radius:10px;font-size:14px;font-weight:600;text-decoration:none;background:var(--color-accent);color:#fff}
@media(max-width:720px){
  .nav-inner{padding:0 16px;gap:8px}
  .nav-brand span{display:none}
  .nav-right{gap:2px}
  .nav-link{margin-inline-end:4px;font-size:13px}
  .nav-link-full{display:none}
  .nav-link-short{display:inline}
  .nav-cta{margin-inline-start:4px;padding:8px 12px;white-space:nowrap}
}
</style>
