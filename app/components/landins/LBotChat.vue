<script setup lang="ts">
// A mockup of the bot's chat for the landing: a header, one message and the inline buttons under it,
// drawn in the site's own styles instead of a screenshot of Telegram. The text is real, so it is
// translated and indexed; for screen readers the whole card is one picture with a label.
defineProps<{
  /** What the card shows, for screen readers. */
  label: string,
  /** The buttons are real ones the visitor can press: the card is then not read as one picture. */
  interactive?: boolean,
}>()
</script>

<template>
  <div class="chat" :role="interactive ? 'group' : 'img'" :aria-label="label">
    <div class="chat-body" :aria-hidden="interactive ? undefined : true">
      <div class="chat-head">
        <span class="chat-avatar">VB</span>
        <span class="chat-name">Vocabulary Bot<small>bot</small></span>
      </div>
      <div class="chat-message">
        <slot />
      </div>
      <div class="chat-keys">
        <slot name="buttons" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.chat{width:100%;max-width:440px;margin:0 auto;border-radius:var(--radius-card);background:var(--color-surface);border:1px solid var(--color-border);box-shadow:var(--shadow-popover);overflow:hidden}
.chat-head{display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid var(--color-divider)}
.chat-avatar{width:36px;height:36px;border-radius:50%;background:var(--color-accent);color:#fff;font-size:13px;font-weight:var(--font-weight-bold);display:flex;align-items:center;justify-content:center}
.chat-name{display:flex;flex-direction:column;font-weight:var(--font-weight-semibold);font-size:15px;color:var(--color-text);line-height:1.25}
.chat-name small{font-weight:400;font-size:12px;color:var(--color-muted)}
.chat-message{margin:16px 16px 0;padding:14px 16px;border-radius:4px 16px 16px 16px;background:var(--color-soft);color:var(--color-text);font-size:15px;line-height:1.6}
.chat-message :deep(p){margin:0}
.chat-message :deep(p + p){margin-top:0}
.chat-message :deep(.gap){margin-top:12px}
.chat-keys{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:8px 16px 16px}
.chat-keys :deep(.key){padding:10px 8px;border-radius:10px;background:var(--color-accent-soft);color:var(--color-accent);font-size:14px;font-weight:var(--font-weight-medium);text-align:center;line-height:1.3}
.chat-keys :deep(.key--wide){grid-column:1 / -1}
.chat-keys :deep(a.key){display:block;text-decoration:none;cursor:pointer;transition:background var(--duration-base),color var(--duration-base)}
.chat-keys :deep(a.key:hover){background:var(--color-accent-hover, var(--color-accent));filter:brightness(1.08)}
.chat-keys :deep(a.key:focus-visible){outline:2px solid var(--color-accent);outline-offset:2px}
.chat-keys :deep(button.key){border:0;font-family:inherit;cursor:pointer;transition:background var(--duration-base),color var(--duration-base)}
.chat-keys :deep(button.key:hover:not(:disabled)){background:var(--color-accent);color:#fff}
.chat-keys :deep(button.key:focus-visible){outline:2px solid var(--color-accent);outline-offset:2px}
.chat-keys :deep(button.key:disabled){cursor:default}
.chat-keys :deep(.key--right){background:color-mix(in srgb, var(--color-success) 18%, transparent);color:var(--color-success)}
.chat-keys :deep(.key--wrong){background:color-mix(in srgb, var(--color-danger) 16%, transparent);color:var(--color-danger)}
.chat-keys :deep(.key--next){background:var(--color-accent);color:#fff}
.chat-keys :deep(.key--hidden){visibility:hidden}
</style>
