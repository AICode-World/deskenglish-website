<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { fetchLatestRelease, formatSize, type ReleaseInfo } from '../lib/releases';
import { githubLatestUrl } from '../lib/download-config';
import { track } from '../lib/analytics';

const release = ref<ReleaseInfo | null>(null);
const loading = ref(true);

onMounted(async () => {
  release.value = await fetchLatestRelease();
  loading.value = false;
});

function onDownload(): void {
  track('download_click', '/download', {
    version: release.value?.version ?? 'unknown',
    source: release.value?.source ?? 'unknown',
  });
}
</script>

<template>
  <section class="hero hero-banner" data-enter>
    <div class="container">
      <h1>下载 DeskEnglish</h1>
      <p class="lede">免费使用，安装包由官方渠道提供。</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="download-panel">
        <div v-if="loading" class="hint">正在获取最新版本…</div>
        <template v-else-if="release?.installer">
          <div class="version">最新版本 {{ release.version }}</div>
          <a
            :href="release.installer.browserDownloadUrl"
            class="btn btn-primary btn-lg"
            @click="onDownload"
          >
            下载安装包 {{ formatSize(release.installer.size) }}
          </a>
          <div class="hint">.exe 安装包，下载后双击安装即可。</div>
          <div v-if="release.installer.sha256" class="hint sha">
            SHA-256 {{ release.installer.sha256 }}
          </div>
          <div>
            <a :href="githubLatestUrl()" target="_blank" rel="noopener" class="link">备用下载：发布页</a>
          </div>
        </template>
        <template v-else>
          <div class="hint">暂时无法获取版本信息，可以直接前往发布页下载。</div>
          <a :href="githubLatestUrl()" target="_blank" rel="noopener" class="btn btn-primary btn-lg" style="margin-top: var(--space-lg)">
            打开发布页
          </a>
        </template>
      </div>
    </div>
  </section>
</template>
