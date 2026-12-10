<script setup lang="ts">

import {computed} from "vue";
import {
  defineOffer,
  defineSoftwareApp,
  defineVideo,
  useSchemaOrg
} from "@unhead/schema-org/vue";
import LMainContent from "~/components/ui/LMainContent.vue";
import LNavIcon from "~/components/ui/LNavIcon.vue";
import LActionButton from "~/components/landins/LActionButton.vue";
import LPlatformBadge from "~/components/landins/LPlatformBadge.vue";
import LLandingIntro from "~/components/landins/LLandingIntro.vue";
import LSteps from "~/components/landins/LSteps.vue";
import LFeaturesGrid from "~/components/landins/LFeaturesGrid.vue";
import LSection from "~/components/landins/LSection.vue";
import LCallToAction from "~/components/landins/LCallToAction.vue";
import LVideo from "~/components/landins/LVideo.vue";
import LZoomImage from "~/components/landins/LZoomImage.vue";
import LFaqSection from "~/components/landins/LFaqSection.vue";
// The bot's video on the Laraue YouTube channel, recorded in laraue-videos (MIN-55).
const videoId = "ItFpkDgZ3Kg";
// The poster and the screenshots are on the static images server (/static/images), which
// caches for a year: a changed image needs a new file name.
const { imagesBaseAddress } = useRuntimeConfig().public;
const image = (name: string) => `${imagesBaseAddress}${name}`;
const videoPosters = {
  640: image('vocabulary-bot-video-640.webp'),
  960: image('vocabulary-bot-video-960.webp'),
  1280: image('vocabulary-bot-video-1280.webp'),
};
// Telegram screenshots, 1200x1520 at their largest (recorded at 2x for zooming in).
const screenshot = (name: string) => ({
  src: image(`${name}-480.webp`),
  srcset: [480, 720, 1200].map((width) => `${image(`${name}-${width}.webp`)} ${width}w`).join(', '),
  zoomSrc: image(`${name}-1200.webp`),
});
const quizScreenshot = screenshot('vocabulary-bot-quiz-v2');
const progressScreenshot = screenshot('vocabulary-bot-progress-v2');

const { t, locale } = useI18n();
const supportedLanguages = ref([
  {
    name: t('l1'),
    value: "RU"
  },
  {
    name: t('l2'),
    value: "JA"
  },
  {
    name: t('l3'),
    value: "FR"
  },
  {
    name: t('l4'),
    value: "HI"
  },
  {
    name: t('l5'),
    value: "DE"
  },
  {
    name: t('l6'),
    value: "ZH"
  },
  {
    name: t('l7'),
    value: "ES"
  },
  {
    name: t('l8'),
    value: "UZ"
  },
  {
    name: t('l9'),
    value: "AR"
  },
  {
    name: t('l10'),
    value: "FA"
  }
])

// /start source label: users who come from this site show up as "wordquiz" in the bot's funnel.
const botLink = "https://t.me/learn_lang_bot?start=source-wordquiz";

// How the bot works inside: the article on laraue.com, in the visitor's language.
const blogUrl = computed(() => locale.value === 'ru'
  ? 'https://laraue.com/ru/blog/projects/learn-language'
  : 'https://laraue.com/blog/projects/learn-language');

const faqItems = computed(() => [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({
  question: t(`faq${n}q`),
  answer: t(`faq${n}a`),
})))

// The preview images are on the static images server, one per language (the Russian one has a -ru suffix).
const ogImageUrl = computed(() => `${imagesBaseAddress}learn-language-bot-og${locale.value === 'ru' ? '-ru' : ''}.png`);
useSeoMeta({
  title: computed(() => t('seoTitle')),
  description: computed(() => t('seoDescription')),
  ogTitle: computed(() => t('seoTitle')),
  ogDescription: computed(() => t('seoDescription')),
  ogImage: ogImageUrl,
  ogImageWidth: "1200",
  ogImageHeight: "630",
  ogImageType: "image/png",
  ogImageAlt: t('seoTitle'),
  ogType: "website",
  twitterCard: "summary_large_image",
  twitterTitle: computed(() => t('seoTitle')),
  twitterDescription: computed(() => t('seoDescription')),
  twitterImage: ogImageUrl,
  twitterImageAlt: t('seoTitle')
})

useSchemaOrg([
  defineSoftwareApp({
    name: t('seoTitle'),
    description: t('seoDescription'),
    applicationCategory: "EducationalApplication",
    operatingSystem: "Telegram",
    offers: [
      defineOffer({
        price: 0,
        priceCurrency: "USD",
        description: 'Unlimited Bot usage'
      })
    ],
  }),
  {
    '@type': 'FAQPage',
    // The same questions as the FAQ section: structured data must match what the page shows.
    mainEntity: faqItems.value.map(({ question, answer }) => ({
      '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  },
  defineVideo({
    name: t('video_title'),
    description: t('video_description'),
    thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
    uploadDate: '2026-11-14',
    duration: 'PT52S',
    embedUrl: `https://www.youtube.com/embed/${videoId}`,
    contentUrl: `https://www.youtube.com/watch?v=${videoId}`,
  }),
])
</script>

<template>
  <LMainContent>
    <LLandingIntro
        :pre-title="t('hero_eyebrow')"
        :title="t('hero_title')"
        :post-title="t('hero_sub')"
        :statistics="[
        {
          num: 10,
          label: t('stat_langs')
        },
        {
          num: 'A1-C1',
          label: t('stat_cefr')
        },
        {
          num: t('stat_free'),
          label: t('stat_free_label')
        }
      ]">
      <template #badges>
        <LPlatformBadge type="tg" title="Telegram Bot — Free" />
      </template>
      <template #actions>
        <LActionButton :title="t('hero_cta')" :link="botLink" type="telegram" />
        <LActionButton :title="t('view_blog')" :link="blogUrl" type="site" />
      </template>
      <template #visual>
        <LVideo
            :video-id="videoId"
            :title="t('video_title')"
            :play-label="t('video_play')"
            :posters="videoPosters"
            sizes="(max-width: 720px) calc(100vw - 44px), (max-width: 1180px) calc((100vw - 200px) / 2), 490px" />
      </template>
    </LLandingIntro>

    <!-- ══ HOW IT WORKS ══ -->
    <LSteps
        type="cream"
        :title="t('how_title')"
        :pre-title="t('how_label')"
        :post-title="t('how_sub')"
        :steps="[
        {
          title: t('step1t'),
          description: t('step1d'),
        },
        {
          title: t('step2t'),
          description: t('step2d'),
        },
        {
          title: t('step3t'),
          description: t('step3d'),
        }
      ]" />

    <!-- ══ FEATURES ══ -->
    <LFeaturesGrid
      :pre-title="t('feat_label')"
      :title="t('feat_title')"
      :post-title="t('feat_sub')"
      type="light"
      :features="[
        {
          title: t('f1t'),
          icon: 'question',
          description: t('f1d')
        },
        {
          title: t('f2t'),
          icon: 'book',
          description: t('f2d')
        },
        {
          title: t('f3t'),
          icon: 'chart',
          description: t('f3d')
        },
        {
          title: t('f4t'),
          icon: 'bell',
          description: t('f4d')
        },
        {
          title: t('f5t'),
          icon: 'trophy',
          description: t('f5d')
        },
        {
          title: t('f6t'),
          icon: 'phone',
          description: t('f6d')
        }
      ]" />

    <!-- ══ QUIZ MODE SCREENSHOT ══ -->
    <section class="screenshot" id="quiz">
      <div class="screenshot-inner">
        <div>
          <div class="section-label">{{ t('quiz_label') }}</div>
          <h2 class="section-title">{{ t('quiz_title') }}</h2>
          <p class="screenshot-desc">{{ t('quiz_desc') }}</p>
          <ul class="screenshot-feats">
            <li>{{ t('qf1') }}</li>
            <li>{{ t('qf2') }}</li>
            <li>{{ t('qf3') }}</li>
            <li>{{ t('qf4') }}</li>
            <li>{{ t('qf5') }}</li>
          </ul>
          <LActionButton :title="t('hero_cta')" type="telegram" :link="botLink" />
        </div>
        <div>
          <!-- Real screenshot if available, placeholder otherwise -->
          <div class="screenshot-img">
            <LZoomImage
                v-bind="quizScreenshot"
                sizes="(max-width: 860px) calc(100vw - 44px), 490px"
                :alt="t('quiz_alt')"
                :width="1200"
                :height="1520"
                :zoom-label="t('zoom_open')"
                :close-label="t('zoom_close')" />
          </div>
        </div>
      </div>
    </section>

    <!-- ══ MY PROGRESS SCREENSHOT ══ -->
    <section class="screenshot screenshot--reverse" id="progress">
      <div class="screenshot-inner">
        <div>
          <div class="section-label">{{ t('progress_label') }}</div>
          <h2 class="section-title">{{ t('progress_title') }}</h2>
          <p class="screenshot-desc">{{ t('progress_desc') }}</p>
          <ul class="screenshot-feats">
            <li>{{ t('pf1') }}</li>
            <li>{{ t('pf2') }}</li>
            <li>{{ t('pf3') }}</li>
            <li>{{ t('pf4') }}</li>
          </ul>
        </div>
        <div>
          <div class="screenshot-img">
            <LZoomImage
                v-bind="progressScreenshot"
                sizes="(max-width: 860px) calc(100vw - 44px), 490px"
                :alt="t('progress_alt')"
                :width="1200"
                :height="1520"
                :zoom-label="t('zoom_open')"
                :close-label="t('zoom_close')" />
          </div>
        </div>
      </div>
    </section>

    <LSection class="features" :pre-title="t('lang_label')" :postTitle="t('lang_sub')" :title="t('lang_title')" type="cream">
      <div class="languages-grid">
        <div v-for="language in supportedLanguages" class="lang-card">
          <div class="lang-flag">{{ language.value }}</div>
          <div class="lang-info">
            <div class="lang-pair">{{ language.name }}</div>
            <div class="lang-code">EN -> {{ language.value }}</div>
          </div>
        </div>
        <div class="lang-card" style="border-style:dashed;background:transparent;cursor:default;justify-content:center">
          <div style="text-align:center">
            <div class="lang-pair" style="font-size:13px;color:var(--muted)"> + {{ t('more_coming') }}</div>
          </div>
        </div>
      </div>
    </LSection>

    <!-- ══ FAQ ══ -->
    <LFaqSection :pre-title="t('faq_label')" :title="t('faq_title')" :items="faqItems" />

    <!-- ══ OPEN SOURCE ══ -->
    <section class="oss" id="oss">
      <div class="oss-inner">
        <div>
          <div class="section-label">{{ t('oss_label') }}</div>
          <h2 class="section-title">{{ t('oss_title') }}</h2>
          <p class="section-sub">{{ t('oss_sub') }}</p>
        </div>
        <div>
          <div class="oss-card">
            <div class="oss-icon"><LNavIcon name="code" /></div>
            <h3 class="oss-title">Laraue.Apps.LearnLanguage</h3>
            <p class="oss-desc" data-i18n="oss_card_desc">{{ t('oss_card_desc') }}</p>
            <LActionButton :title="t('view_github')" link="https://github.com/Laraue/Laraue.Apps.LearnLanguage" type="github"/>
          </div>
        </div>
      </div>
    </section>

    <!-- ══ CTA ══ -->
    <LCallToAction :title="t('cta_title')" :pre-title="t('cta_eyebrow')" :post-title="t('cta_sub')">
      <LActionButton :title="t('hero_cta')" :link="botLink" type="telegram" />
      <LActionButton :title="t('view_github')" link="https://github.com/Laraue/Laraue.Apps.LearnLanguage" type="github" />
    </LCallToAction>

  </LMainContent>
</template>

<style scoped>
/* ══ SCREENSHOT ══ */
.screenshot{padding:80px 60px;background:var(--color-workspace);border-top:1px solid var(--color-divider);border-bottom:1px solid var(--color-divider);position:relative;overflow:hidden}
.screenshot-inner{max-width:1060px;margin:0 auto;position:relative;z-index:1;display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center}
.screenshot .section-label{color:var(--color-accent)}
.screenshot .section-label::after{background:var(--color-accent)}
.screenshot .section-title{color:var(--color-text)}
.screenshot-desc{font-size:16px;color:var(--color-muted);line-height:1.7;margin-bottom:32px}
.screenshot-feats{list-style:none;display:flex;flex-direction:column;gap:12px;margin-bottom:36px}
.screenshot-feats li{display:flex;align-items:flex-start;gap:10px;font-size:14px;color:var(--color-text)}
.screenshot-feats li::before{content:'✓';font-weight:700;color:var(--color-success);flex-shrink:0;margin-top:1px}
.screenshot-img{border-radius:14px;overflow:hidden;border:1px solid var(--color-border);box-shadow:var(--shadow-popover)}
.screenshot-img-placeholder svg{width:40px;height:40px;stroke:currentColor;opacity:.4}
/* The second screenshot block: its image on the left, on the page's own background. */
.screenshot--reverse{background:transparent;border-top:none}
.screenshot--reverse .screenshot-inner>:first-child{order:2}

/* ══ LANGUAGES ══ */
.languages-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:48px}
.lang-card{
  background:var(--color-surface);border:1px solid var(--border);border-radius:12px;
  padding:20px 18px;display:flex;align-items:center;gap:14px;
  transition:box-shadow .15s,transform .15s,border-color .15s;
  cursor:default;
}
.lang-card:hover{box-shadow:0 4px 20px rgba(16,24,40,.08);transform:translateY(-2px);border-color:var(--accent)}
.lang-flag{font-size:26px;flex-shrink:0;line-height:1}
.lang-pair{font-weight:700;font-size:14px;color:var(--ink)}
.lang-code{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--accent);margin-top:2px}

/* ══ OPEN SOURCE ══ */
.oss{padding:80px 60px;border-bottom:1px solid var(--border)}
.oss-inner{max-width:1060px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:72px;align-items:center}
.oss-card{background:var(--color-surface);border:1px solid var(--border);border-radius:16px;padding:32px;box-shadow:0 4px 20px rgba(16,24,40,.06)}
.oss-icon{width:44px;height:44px;border-radius:11px;background:var(--accent-light);color:var(--accent);display:flex;align-items:center;justify-content:center;margin-bottom:16px}
.oss-icon :deep(.nav-icon-svg){width:22px;height:22px}
.oss-title{font-family:var(--serif);font-size:20px;font-weight:700;margin-bottom:10px;letter-spacing:-.2px}
.oss-desc{font-size:14px;color:var(--muted);line-height:1.65;margin-bottom:24px;font-weight:300}
.oss-link svg{width:15px;height:15px;fill:currentColor;flex-shrink:0}

/* ══ RESPONSIVE ══ */
@media(max-width:1100px){
  .languages-grid{grid-template-columns:repeat(3,1fr)}
}
@media(max-width:860px){
  .screenshot-inner,.oss-inner{grid-template-columns:1fr;gap:48px}
  .screenshot--reverse .screenshot-inner>:first-child{order:0}
  .languages-grid{grid-template-columns:repeat(2,1fr)}
}
@media(max-width:720px){
  .features,.screenshot,.oss{padding:60px 22px}
  .languages-grid{grid-template-columns:repeat(2,1fr);gap:10px}
}
@media(max-width:420px){
  .languages-grid{grid-template-columns:1fr}
}
</style>