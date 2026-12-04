/**
 * 轻量下载转化埋点。
 * 默认把事件发到同源 /api/track（由已有 apps/server 承载，与桌面端 API 同域名），
 * 服务端不可用时静默降级，不影响用户下载。
 */

export type AnalyticsEvent =
  | 'page_view'
  | 'download_click'
  | 'download_started'
  | 'login_click'
  | 'feedback_submit'
  | 'newsletter_submit';

interface TrackPayload {
  event: AnalyticsEvent;
  path: string;
  referrer: string;
  timestamp: number;
  meta?: Record<string, string>;
}

const ENDPOINT = '/api/track';
const seen = new Set<string>();

/** 同一会话内的 page_view 去重（同一路径只记一次） */
export function trackPageView(path: string): void {
  const key = `pv:${path}`;
  if (seen.has(key)) return;
  seen.add(key);
  track('page_view', path);
}

export function track(event: AnalyticsEvent, path = location.pathname, meta?: Record<string, string>): void {
  const payload: TrackPayload = {
    event,
    path,
    referrer: document.referrer,
    timestamp: Date.now(),
    meta,
  };
  try {
    void fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {
      // 埋点失败不得影响主流程
    });
  } catch {
    // 忽略
  }
}
