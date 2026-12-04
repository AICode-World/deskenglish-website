<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>

<template>
  <section class="hero hero-banner" data-enter>
    <div class="container">
      <h1>功能一览</h1>
      <p class="lede">每一项都为边工作边背单词这一件事服务。</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="rows">
        <div class="row">
          <h3>悬浮单词卡</h3>
          <p>置顶小窗不遮挡工作，可拖动、可隐藏到托盘。快捷键 Ctrl+Shift+D 随时唤出。</p>
        </div>
        <div class="row">
          <h3>四档复习评分</h3>
          <p>重来、困难、良好、简单，按掌握程度安排下一次出现时机。</p>
        </div>
        <div class="row">
          <h3>系统发音</h3>
          <p>调用系统语音朗读单词，边看边听。</p>
        </div>
        <div class="row">
          <h3>AI 释义</h3>
          <p>结合例句生成易理解的解释，解决查了字典仍不理解的情况。</p>
        </div>
        <div class="row">
          <h3>多设备同步</h3>
          <p>登录后复习进度在云端同步，家里和办公室接着背。</p>
        </div>
        <div class="row">
          <h3>内置词库</h3>
          <p>安装后即可使用，无需手动导入词表。</p>
        </div>
      </div>
      <div class="text-center" style="margin-top: var(--space-2xl)">
        <RouterLink to="/download" class="btn btn-primary btn-lg">下载试用</RouterLink>
      </div>
    </div>
  </section>
</template>
