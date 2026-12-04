/**
 * 反馈提交：复用已有 apps/server 的 POST /api/feedback。
 * 契约对齐 packages/shared/contracts.ts 的 feedbackSchema：
 *   category: 'bug' | 'suggestion' | 'other'
 *   content: 至少 10 字
 *   contact: 可选
 */

export interface FeedbackInput {
  category: 'bug' | 'suggestion' | 'other';
  content: string;
  contact?: string;
}

export async function submitFeedback(input: FeedbackInput): Promise<void> {
  const res = await fetch('/api/feedback', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      category: input.category,
      content: input.content,
      contact: input.contact,
    }),
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => null)) as { message?: string } | null;
    throw new Error(data?.message ?? `提交失败（${res.status}）`);
  }
}
