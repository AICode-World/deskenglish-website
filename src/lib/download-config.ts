/**
 * 下载源配置。
 *
 * 主源：阿里云 OSS（可绑定自定义域名 / CDN），由 VITE_OSS_BASE_URL 提供。
 * 兜底：GitHub Releases，OSS 清单读取失败时自动降级。
 *
 * 变量全部可选：未配置 OSS 时行为与纯 GitHub 一致，站点始终可用。
 */

const stripTrailingSlash = (value: string): string => value.replace(/\/+$/, '');

export const downloadConfig = {
  /** OSS 外网访问根地址。例：https://deskenglish.oss-cn-hangzhou.aliyuncs.com */
  ossBaseUrl: stripTrailingSlash((import.meta.env.VITE_OSS_BASE_URL as string | undefined) ?? ''),
  /** 版本清单相对 OSS 根地址的路径，默认 releases.json */
  manifestPath: ((import.meta.env.VITE_OSS_MANIFEST_PATH as string | undefined) ?? 'releases.json').replace(/^\/+/, ''),
  /** GitHub 仓库，用于兜底 */
  githubRepo: (import.meta.env.VITE_GITHUB_REPO as string | undefined) ?? 'deskenglish/deskenglish',
} as const;

export function isOssConfigured(): boolean {
  return downloadConfig.ossBaseUrl.length > 0;
}

export function githubReleasesUrl(): string {
  return `https://github.com/${downloadConfig.githubRepo}/releases`;
}

export function githubLatestUrl(): string {
  return `${githubReleasesUrl()}/latest`;
}
