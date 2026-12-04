<script setup lang="ts">
import { ref } from 'vue';
import { submitFeedback } from '../lib/feedback';
import { track } from '../lib/analytics';

const category = ref<'bug' | 'suggestion' | 'other'>('suggestion');
const contact = ref('');
const content = ref('');
const submitting = ref(false);
const status = ref('');
const isError = ref(false);

async function onSubmit(): Promise<void> {
  if (content.value.trim().length < 10) {
    status.value = '请至少写 10 个字，方便我们定位问题';
    isError.value = true;
    return;
  }
  submitting.value = true;
  status.value = '';
  try {
    await submitFeedback({
      category: category.value,
      content: content.value.trim(),
      contact: contact.value.trim() || undefined,
    });
    track('feedback_submit');
    status.value = '已收到你的反馈，感谢。';
    isError.value = false;
    contact.value = '';
    content.value = '';
  } catch (err) {
    status.value = `提交失败：${err instanceof Error ? err.message : String(err)}`;
    isError.value = true;
  } finally {
    submitting.value = false;
  }
}

async function onSubscribe(): Promise<void> {
  if (!/^\S+@\S+\.\S+$/.test(contact.value.trim())) {
    status.value = '订阅请填写有效的邮箱地址';
    isError.value = true;
    return;
  }
  submitting.value = true;
  try {
    await submitFeedback({
      category: 'other',
      content: `订阅产品更新通知：${contact.value.trim()}`,
      contact: contact.value.trim(),
    });
    track('newsletter_submit');
    status.value = '订阅成功，有新版本会通知你。';
    isError.value = false;
  } catch (err) {
    status.value = `订阅失败：${err instanceof Error ? err.message : String(err)}`;
    isError.value = true;
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <section class="hero hero-banner" data-enter>
    <div class="container">
      <h1>反馈与订阅</h1>
      <p class="lede">你的建议会影响下一个版本。</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="form-grid">
        <form class="form-card" @submit.prevent="onSubmit">
          <label for="category">反馈类型</label>
          <select id="category" v-model="category" class="field">
            <option value="suggestion">功能建议</option>
            <option value="bug">问题反馈</option>
            <option value="other">其他</option>
          </select>

          <label for="contact">联系方式（邮箱，选填）</label>
          <input id="contact" v-model="contact" class="field" type="email" placeholder="you@example.com" />

          <label for="content">想说的话（至少 10 字）</label>
          <textarea id="content" v-model="content" class="field" rows="5" placeholder="遇到的 bug、想要的功能、任何建议"></textarea>

          <div style="display: flex; gap: var(--space-md); flex-wrap: wrap">
            <button class="btn btn-primary" :disabled="submitting" type="submit">提交反馈</button>
            <button class="btn btn-secondary" :disabled="submitting" type="button" @click="onSubscribe">仅订阅更新</button>
          </div>
          <div v-if="status" class="form-status" :class="{ error: isError }">{{ status }}</div>
        </form>

        <div class="form-facts">
          <div class="fact">联系方式仅用于回复反馈或发送产品更新。</div>
          <div class="fact">问题反馈建议写明系统版本与复现步骤。</div>
          <div class="fact">订阅后，有新版本会发送通知。</div>
        </div>
      </div>
    </div>
  </section>
</template>
