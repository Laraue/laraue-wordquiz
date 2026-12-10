<script setup lang="ts">
import LFooter from "~/components/ui/LFooter.vue";
import LNav from "~/components/ui/LNav.vue";
import LCookieConsent from "~/components/ui/LCookieConsent.vue";
import LScrollTop from "~/components/ui/LScrollTop.vue";

// The language, direction and the alternate-language links (hreflang) of every page.
const head = useLocaleHead()
</script>

<template>
  <Html :lang="head.htmlAttrs?.lang" :dir="head.htmlAttrs?.dir">
    <Head>
      <template v-for="link in head.link" :key="link.key">
        <Link :id="link.key" :rel="link.rel" :href="link.href" :hreflang="link.hreflang" />
      </template>
      <template v-for="meta in head.meta" :key="meta.key">
        <Meta :id="meta.key" :property="meta.property" :content="meta.content" />
      </template>
    </Head>
    <Body>
      <LNav />
      <div class="page-layout">
        <NuxtPage />
      </div>
      <LFooter />
      <LCookieConsent />
      <LScrollTop />
    </Body>
  </Html>
</template>

<style scoped>
.page-layout {
  display: flex;
  padding-top: var(--nav-h);
  min-height: 100vh;
}
</style>
