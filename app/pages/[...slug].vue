<script setup lang="ts">
// Every path the site has no page for (bots probing /.git/config, /wp-login.php and the like). Without a
// page that matches them, Vue Router logs a "No match found" warning for each one. Here they get a plain
// 404 response and no log line: the status is set directly instead of throwing an error, because a thrown
// one is logged with its stack. Same idea as the catch-all docs page of the Boards frontend, which also
// keeps 4xx out of the log. The only text is the product name, so no language needs a new string.
const { t } = useI18n()
const localePath = useLocalePath()

if (import.meta.server) {
  setResponseStatus(useRequestEvent()!, 404)
}

useSeoMeta({ title: '404', robots: 'noindex' })
</script>

<template>
  <main class="not-found">
    <h1>404</h1>
    <NuxtLink :to="localePath('/')">{{ t('nav_brand') }}</NuxtLink>
  </main>
</template>

<style scoped>
.not-found{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center}
.not-found h1{font-family:var(--serif);font-size:64px;font-weight:800;line-height:1;color:var(--color-text)}
.not-found a{color:var(--color-accent);font-weight:600;text-decoration:none}
</style>
