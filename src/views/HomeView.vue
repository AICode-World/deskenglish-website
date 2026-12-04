<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { RouterLink } from 'vue-router';

const activeStep = ref(0);
const steps = [
  {
    tag: '01 / 展示',
    word: 'abandon',
    phonetic: '/əˈbændən/',
    line: '单词卡停在桌面角落，工作时瞥一眼就能复习。',
  },
  {
    tag: '02 / 释义',
    word: 'v. 放弃',
    phonetic: 'The crew had to abandon the ship.',
    line: '点击卡片展开释义与例句，不用切换应用查字典。',
  },
  {
    tag: '03 / 评分',
    word: '1 2 3 4',
    phonetic: '重来 · 困难 · 良好 · 简单',
    line: '四档评分决定下次出现时机，把时间留给没记住的词。',
  },
];

let observer: IntersectionObserver | null = null;

onMounted(() => {
  const nodes = document.querySelectorAll<HTMLElement>('[data-step]');
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          activeStep.value = Number((entry.target as HTMLElement).dataset.step);
        }
      }
    },
    { rootMargin: '-40% 0px -40% 0px' }
  );
  nodes.forEach((n) => observer?.observe(n));
});

onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <section class="hero hero--home" data-enter>
    <div class="container hero-grid">
      <div>
        <h1>背单词，<span class="live-word">就在手边</span></h1>
        <p class="hero-lede">DeskEnglish 在桌面角落保持一张单词卡。碎片时间瞥一眼，不必切换应用，也不必专门坐下来学习。</p>
        <div class="hero-actions">
          <RouterLink to="/download" class="btn btn-primary btn-lg">下载 Windows 版</RouterLink>
          <RouterLink to="/features" class="btn btn-secondary btn-lg">了解功能</RouterLink>
        </div>
        <div class="hero-facts">
          <span>免费使用</span>
          <span>无需注册</span>
          <span>Windows 10 / 11</span>
        </div>
      </div>

      <div class="product-stage">
        <div class="product-slot" data-slot="wordcard" data-kind="product">
          <div class="board">
            <div class="board-head">
              <span>今日单词</span>
              <span class="board-live">01 / 20</span>
            </div>
            <div class="board-word">
              <div class="term">abandon</div>
              <div class="phonetic">/əˈbændən/</div>
            </div>
            <div class="board-meaning">v. 放弃，抛弃。例句：The crew had to abandon the sinking ship.</div>
            <div class="board-grades">
              <span><b>1</b>重来</span>
              <span><b>2</b>困难</span>
              <span><b>3</b>良好</span>
              <span><b>4</b>简单</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section paper">
    <div class="container">
      <div class="paper-head">
        <h2>为长期使用而做</h2>
        <p class="lead">常驻桌面的工具需要安静、克制，并且在需要的时候刚好出现。</p>
      </div>
      <div class="feature-grid">
        <div class="feature">
          <div class="feature-num">01</div>
          <h3>悬浮卡片</h3>
          <p>停在屏幕角落，可拖动、可隐藏到托盘。不抢注意力。</p>
        </div>
        <div class="feature">
          <div class="feature-num">02</div>
          <h3>四档复习</h3>
          <p>按掌握程度安排下一次出现时机，把时间留给没记住的词。</p>
        </div>
        <div class="feature">
          <div class="feature-num">03</div>
          <h3>AI 释义</h3>
          <p>遇到查了字典仍不懂的句子，一键生成贴合语境的解释。</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section moment-section" data-moment>
    <div class="container moment-grid">
      <div class="moment-copy">
        <h2>一次复习是怎么发生的</h2>
        <p>从瞥见单词到完成评分，全程停留在桌面。</p>
        <div class="moment-steps">
          <div
            v-for="(s, i) in steps"
            :key="s.tag"
            class="moment-step"
            :class="{ 'is-active': activeStep === i }"
            :data-step="i"
          >
            {{ s.tag }}　{{ s.line }}
          </div>
        </div>
      </div>
      <div class="moment-visual">
        <div class="state-card">
          <Transition name="swap" mode="out-in">
            <div :key="activeStep" class="state-swap">
              <div>
                <div class="step-tag mono">{{ steps[activeStep].tag }}</div>
                <div class="big-word">{{ steps[activeStep].word }}</div>
                <div class="state-phonetic">{{ steps[activeStep].phonetic }}</div>
              </div>
              <div class="state-line">{{ steps[activeStep].line }}</div>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </section>

  <section class="section download-panel" data-enter>
    <div class="container">
      <h2>现在开始</h2>
      <p class="lead">下载安装，背第一个单词。</p>
      <div>
        <RouterLink to="/download" class="btn btn-primary btn-lg">前往下载</RouterLink>
      </div>
    </div>
  </section>
</template>
