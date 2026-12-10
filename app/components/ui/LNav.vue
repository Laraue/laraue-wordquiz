<script setup lang="ts">
const { t, locale, locales } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const localePath = useLocalePath()
</script>

<template>
  <header class="nav">
    <div class="nav-inner">
      <NuxtLink :to="localePath('/')" class="nav-brand">
        <img src="https://laraue.com/static/images/icons/laraue-android-chrome-black-192x192.png" alt="" width="28" height="28" class="nav-logo">
        <span>{{ t('nav_brand') }}</span>
      </NuxtLink>
      <nav class="nav-right" :aria-label="t('nav_lang_label')">
        <a
          v-for="item in locales"
          :key="item.code"
          :href="switchLocalePath(item.code)"
          :hreflang="item.language"
          :lang="item.language"
          class="nav-lang"
          :class="{ 'nav-lang--active': item.code === locale }"
        >{{ item.code.toUpperCase() }}</a>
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
.nav-lang{padding:6px 10px;border-radius:8px;font-size:13px;font-weight:600;text-decoration:none;color:var(--color-muted)}
.nav-lang:hover{color:var(--color-text)}
.nav-lang--active{color:var(--color-text);background:var(--color-divider)}
@media(max-width:720px){
  .nav-inner{padding:0 22px}
  .nav-brand span{display:none}
}
</style>
