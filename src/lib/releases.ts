/**
 * 版本信息 + 安装包地址。
 *
 * 下载源优先级：
 *   1. 阿里云 OSS 上的 releases.json 清单（国内直连，主源）
 *   2. GitHub Releases API（兜底，OSS 未配置或读取失败时）
 *
 * 两种来源统一收敛成 ReleaseInfo，页面无需关心当前用的是哪一个。
 */

import { downloadConfig, githubLatestUrl, isOssConfigured } from './download-config';

export type DownloadSource = 'oss' | 'github';

export interface ReleaseAsset {
  name: string;
  browserDownloadUrl: string;
  size: number;
  downloadCount: number;
  sha256?: string;
}

export interface ReleaseInfo {
  version: string;
  publishedAt: string;
  body: string;
  htmlUrl: string;
  installer: ReleaseAsset | null;
  /** 实际生效的下载源，用于埋点区分 */
  source: DownloadSource;
}

/** OSS 上 releases.json 的契约 */
interface OssManifest {
  version: string;
  publishedAt?: string;
  notes?: string;
  installer?: {
    filename: string;
    size?: number;
    sha256?: string;
  };
}

const API_LATEST = `https://api.github.com/repos/${downloadConfig.githubRepo}/releases/latest`;

/** 只认 .exe / .msi 安装包，忽略签名文件等辅助资源 */
function pickInstaller(assets: ReleaseAsset[]): ReleaseAsset | null {
  return (
    assets.find((a) => /\.exe$/i.test(a.name)) ??
    assets.find((a) => /\.msi$/i.test(a.name)) ??
    null
  );
}

/**
 * 主源：读取 OSS 上的 releases.json。
 * 任一字段缺失或请求失败都返回 null，交由 GitHub 兜底。
 */
async function fetchFromOss(): Promise<ReleaseInfo | null> {
  if (!isOssConfigured()) return null;
  try {
    const manifestUrl = `${downloadConfig.ossBaseUrl}/${downloadConfig.manifestPath}`;
    const res = await fetch(manifestUrl, { cache: 'no-store' });
    if (!res.ok) return null;

    const data = (await res.json()) as OssManifest;
    if (!data.version || !data.installer?.filename) return null;

    const filename = data.installer.filename;
    return {
      version: data.version.replace(/^v/i, ''),
      publishedAt: data.publishedAt ?? '',
      body: data.notes ?? '',
      htmlUrl: githubLatestUrl(),
      installer: {
        name: filename,
        browserDownloadUrl: `${downloadConfig.ossBaseUrl}/${filename}`,
        size: data.installer.size ?? 0,
        downloadCount: 0,
        sha256: data.installer.sha256,
      },
      source: 'oss',
    };
  } catch {
    return null;
  }
}

/** 兜底源：GitHub Releases 公开 API */
async function fetchFromGithub(): Promise<ReleaseInfo | null> {
  try {
    const res = await fetch(API_LATEST, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      tag_name: string;
      published_at: string;
      body: string;
      html_url: string;
      assets: Array<{
        name: string;
        browser_download_url: string;
        size: number;
        download_count: number;
      }>;
    };
    const assets: ReleaseAsset[] = data.assets.map((a) => ({
      name: a.name,
      browserDownloadUrl: a.browser_download_url,
      size: a.size,
      downloadCount: a.download_count,
    }));
    return {
      version: data.tag_name.replace(/^v/i, ''),
      publishedAt: data.published_at,
      body: data.body ?? '',
      htmlUrl: data.html_url,
      installer: pickInstaller(assets),
      source: 'github',
    };
  } catch {
    return null;
  }
}

/** 对外统一入口：OSS 优先，失败自动降级 GitHub */
export async function fetchLatestRelease(): Promise<ReleaseInfo | null> {
  return (await fetchFromOss()) ?? (await fetchFromGithub());
}

export function formatSize(bytes: number): string {
  if (bytes <= 0) return '';
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
