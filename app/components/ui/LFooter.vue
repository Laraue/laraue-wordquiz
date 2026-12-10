<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <footer>
    <div class="footer-inner">
      <div class="footer-top">
        <a href="https://laraue.com" class="footer-logo" :aria-label="t('footer_site')">
          <img src="https://laraue.com/static/images/icons/laraue-android-chrome-black-192x192.png" alt="" width="30" height="30" style="border-radius:8px">
          <span>{{ t('footer_by') }}</span>
        </a>
        <ul class="footer-links">
          <li><a href="https://laraue.com">{{ t('footer_site') }}</a></li>
          <li><a rel="noopener" target="_blank" href="https://github.com/Laraue/Laraue.Apps.LearnLanguage">{{ t('footer_github') }}</a></li>
          <li><a rel="noopener" target="_blank" href="https://t.me/win7user10">{{ t('footer_contact') }}</a></li>
          <li><a href="https://laraue.com/privacy">{{ t('footer_privacy') }}</a></li>
        </ul>
      </div>
      <div class="footer-bottom">
        <span>{{ t('footer_seller') }}</span>
        <a class="footer-link" href="mailto:info@laraue.com">info@laraue.com</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
footer{background:var(--color-workspace);border-top:1px solid var(--color-divider);color:var(--color-muted);padding:48px 48px 32px}
.footer-inner{max-width:1160px;margin:0 auto}
.footer-top{display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap;margin-bottom:32px}
.footer-logo{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--color-text);font-family:var(--serif);font-size:16px;font-weight:700}
.footer-links{list-style:none;display:flex;gap:24px;flex-wrap:wrap;padding:0}
.footer-links a,.footer-link{text-decoration:none;font-size:14px;color:var(--color-muted);transition:color .2s}
.footer-links a:hover,.footer-link:hover{color:var(--color-text)}
.footer-bottom{border-top:1px solid var(--color-divider);padding-top:24px;display:flex;justify-content:space-between;align-items:center;font-size:12px;flex-wrap:wrap;gap:12px}
@media(max-width:720px){footer{padding:40px 22px}}
</style>
