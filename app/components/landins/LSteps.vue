<script setup lang="ts">
import LSection from "~/components/landins/LSection.vue";
import LLinkedText from "~/components/landins/LLinkedText.vue";

export interface Step {
  title: string,
  description: string,
}

withDefaults(defineProps<{
  preTitle?: string,
  title?: string,
  postTitle?: string,
  steps: Step[],
  /** The section's background, so a page can alternate its sections. */
  type?: 'light' | 'cream' | 'dark',
}>(), { type: 'light' })
</script>

<template>
  <LSection class="how" :pre-title="preTitle" :title="title" :post-title="postTitle" :type="type">
    <ol class="how-steps" :style="{ '--steps-count': steps.length }">
      <li v-for="(step, i) in steps" :key="i" class="how-step">
        <span class="how-step-num" aria-hidden="true">{{ i + 1 }}</span>
        <h3 class="how-step-title">{{ step.title }}</h3>
        <p class="how-step-desc"><LLinkedText :text="step.description" /></p>
      </li>
    </ol>
  </LSection>
</template>

<style scoped>
/* ══ HOW IT WORKS ══ */
.how{padding:88px 60px;border-bottom:1px solid var(--color-divider)}
.how-steps{list-style:none;margin:48px auto 0;padding:0;max-width:1060px;display:grid;grid-template-columns:repeat(var(--steps-count, 3),1fr);gap:20px}
.how-step{padding:26px 24px;background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-card);box-shadow:var(--shadow-card)}
.how-step-num{width:40px;height:40px;border-radius:50%;background:var(--color-accent);color:#fff;font-size:18px;font-weight:700;display:flex;align-items:center;justify-content:center;margin-bottom:16px}
.how-step-title{font-weight:700;font-size:17px;line-height:1.3;margin:0 0 8px;color:var(--color-text);letter-spacing:-.2px}
.how-step-desc{font-size:15px;line-height:1.6;color:var(--color-muted);margin:0}

@media(max-width:900px){
  .how-steps{grid-template-columns:1fr}
}
@media(max-width:720px){
  .how{padding:60px 22px}
  .how-step{padding:22px 20px}
}
</style>
