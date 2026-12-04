<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { fetchLatestRelease, type ReleaseInfo } from '../lib/releases';
import { githubReleasesUrl } from '../lib/download-config';

const release = ref<ReleaseInfo | null>(null);
const loading = ref(true);

onMounted(async () => {
  release.value = await fetchLatestRelease();
  loading.value = false;
});

function formatDate(iso: string): string {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('zh-CN');
  } catch {
    return iso;
  }
}
</script>

<template>
  <section class="hero hero-banner" data-enter>
    <div class="container">
      <h1>更新日志</h1>
      <p class="lede">每个版本改了什么，都公开说明。</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div v-if="loading" class="release">正在加载版本信息…</div>

      <div v-else-if="release" class="release">
        <div>
          <div class="release-version">{{ release.version }}</div>
          <div v-if="release.publishedAt" class="release-date">发布于 {{ formatDate(release.publishedAt) }}</div>
        </div>
        <div>
          <div class="release-body">{{ release.body || '本次发布暂无详细说明。' }}</div>
          <div style="margin-top: var(--space-lg)">
            <a :href="githubReleasesUrl()" target="_blank" rel="noopener" class="link" style="font-size: var(--text-sm)">查看全部历史版本</a>
          </div>
        </div>
      </div>

      <div v-else class="release">
        <div>
          <div class="release-body">暂未能加载更新日志。</div>
          <div style="margin-top: var(--space-lg)">
            <a :href="githubReleasesUrl()" target="_blank" rel="noopener" class="link" style="font-size: var(--text-sm)">打开发布页</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-soft">
    <div class="container">
      <div class="rows">
        <div class="row">
          <h3>版本号规则</h3>
          <p>主版本号变化表示重大更新，次版本号变化表示新增功能，修订号变化表示问题修复。</p>
        </div>
        <div class="row">
          <h3>完整历史</h3>
          <p>所有历史版本均可在发布页查看，安装包由官方渠道提供，可随时下载旧版本。</p>
        </div>
        <div class="row">
          <h3>更新通知</h3>
          <p>在反馈页留下邮箱，有新版本时会收到通知。</p>
        </div>
      </div>
    </div>
  </section>
</template>
