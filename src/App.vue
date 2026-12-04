<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { RouterLink, RouterView, useRoute } from 'vue-router';
import { trackPageView } from './lib/analytics';

const route = useRoute();
watch(() => route.fullPath, (path) => trackPageView(path), { immediate: true });

const scrolled = ref(false);
let frame = 0;

function onScroll(): void {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrolled.value = y > 12;
    document.documentElement.style.setProperty('--scroll-progress', max > 0 ? String(Math.min(1, y / max)) : '0');
    frame = 0;
  });
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll);
  if (frame) cancelAnimationFrame(frame);
});
</script>

<template>
  <header class="nav" :class="{ 'is-scrolled': scrolled }">
    <div class="container nav-inner">
      <RouterLink to="/" class="wordmark">
        <span class="wordmark-sigil">D</span>
        <span>DeskEnglish</span>
      </RouterLink>
      <nav class="nav-links">
        <RouterLink to="/features">功能</RouterLink>
        <RouterLink to="/changelog">更新日志</RouterLink>
        <RouterLink to="/feedback">反馈</RouterLink>
        <RouterLink to="/download" class="nav-action">下载</RouterLink>
      </nav>
    </div>
  </header>

  <main>
    <RouterView v-slot="{ Component }">
      <Transition name="page" mode="out-in">
        <component :is="Component" :key="route.path" />
      </Transition>
    </RouterView>
  </main>

  <footer class="closing">
    <div class="container">
      <div class="closing-mark">DeskEnglish</div>
      <div class="closing-links">
        <RouterLink to="/download">下载</RouterLink>
        <RouterLink to="/features">功能</RouterLink>
        <RouterLink to="/changelog">更新日志</RouterLink>
        <RouterLink to="/feedback">联系我们</RouterLink>
      </div>
      <div class="closing-legal">Windows 10 / 11 · 免费使用</div>
    </div>
  </footer>
</template>
