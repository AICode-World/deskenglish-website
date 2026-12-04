# DeskEnglish 安装包下载源（阿里云 OSS）部署说明

## 架构

```
用户点「下载」
  → 官网读 OSS 上的 releases.json（国内直连）
  → 拿到 installer.filename，拼接 OSS 域名下载 .exe
  → OSS 清单读不到时，自动降级到 GitHub Releases API
```

官网代码里没有写死 OSS 域名，全部通过环境变量注入。GitHub 链接只作为兜底和「发布页」入口保留，不再承担主下载链路。

## 一、OSS 侧一次性配置

1. 创建 Bucket，地域选**靠近目标用户的华东/华北**（如 `oss-cn-hangzhou`），读写权限选**公共读**（安装包和清单都要匿名可下载）。
2. 建议绑定自定义域名并使用 HTTPS，例如 `download.deskenglish.com`；若暂时没有域名，直接用 OSS 默认外网域名也可以，只是 URL 不好看。
3. 开启跨域 CORS（官网在 `deskenglish.com`，读取 OSS 清单属于跨域）：
   - 来源：`https://deskenglish.com`、`http://localhost:5174`（本地调试）
   - 方法：`GET`
   - Header：`*`
4. 建议开启 CDN 加速并配置缓存：`releases.json` 缓存 5 分钟以内（保证发版后能快速生效），`.exe` 安装包长期缓存。

> 域名备案：自定义域名指向 OSS 时，如果走阿里云 CDN，需按阿里云要求完成域名备案；仅用 OSS 默认域名则无此问题。

## 二、每次发版要做的两步

把安装包上传到 Bucket 根目录，例如：

```
DeskEnglish_0.1.0_x64-setup.exe
```

然后上传/覆盖 `releases.json`（可用 `public/releases.example.json` 改）：

```json
{
  "version": "0.1.0",
  "publishedAt": "2026-12-03",
  "notes": "本次更新说明，会显示在更新日志页",
  "installer": {
    "filename": "DeskEnglish_0.1.0_x64-setup.exe",
    "size": 12345678,
    "sha256": "可选，填了会在下载页展示校验值"
  }
}
```

`size` 填字节数，`sha256` 可选但建议填（用 `certutil -hashfile <文件> SHA256` 生成）。前端 `version`、`installer.filename` 为必填，缺任一字段即视为清单无效并降级 GitHub。

## 三、官网侧配置

复制 `.env.example` 为 `.env.local`，填入：

```env
VITE_OSS_BASE_URL=https://你的-bucket.oss-cn-地域.aliyuncs.com
VITE_OSS_MANIFEST_PATH=releases.json
VITE_GITHUB_REPO=deskenglish/deskenglish
```

重新构建：`npm run build`。

## 四、验证

1. 浏览器打开 `https://<OSS域名>/releases.json`，确认能匿名访问且返回 JSON。
2. 官网 `/download` 页面：版本号、大小、按钮链接应指向 OSS 域名。
3. 把 `VITE_OSS_BASE_URL` 临时清空后重建，`/download` 应自动退回 GitHub Releases 数据——兜底链路可用。
4. 打开浏览器控制台确认无 CORS 报错。

## 五、待办（需服务端支持，暂未实现）

- `POST /api/track`：下载转化埋点，当前静默降级
- `POST /api/newsletter`：邮件订阅，当前复用 feedback 接口
- 可选 `GET /api/releases`：服务端缓存 GitHub 数据，进一步降低对 GitHub API 的依赖
