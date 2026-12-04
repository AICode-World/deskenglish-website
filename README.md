# DeskEnglish 官网

DeskEnglish 是常驻桌面的背单词工具，这个仓库是它的官方网站：介绍功能、展示更新日志、提供安装包下载，并收集用户反馈。

## 页面

| 路径 | 页面 | 说明 |
| --- | --- | --- |
| `/` | 首页 | 产品介绍、功能亮点、桌面卡片交互示意 |
| `/features` | 功能一览 | 悬浮卡片、四档复习、系统发音、AI 释义、多设备同步、内置词库 |
| `/changelog` | 更新日志 | 最新版本说明，链接到发布页查看历史版本 |
| `/download` | 下载 | 自动获取最新版本与安装包，含备用发布页入口 |
| `/feedback` | 反馈与订阅 | 提交反馈、填写邮箱订阅更新通知 |

## 技术栈

- Vue 3（`<script setup lang="ts">`）+ Vite 6 + vue-router 4
- TypeScript
- 原生 CSS 分层：`tokens.css`（设计变量）、`base.css`（基础层）、`style.css`（页面样式）
- 单页应用（SPA）：只有一个 `index.html`，路由切换由 Vue Router 在客户端完成

## 本地开发

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # 类型检查 + 生产构建，输出 dist/
npm run preview    # 预览构建产物
```

## 环境变量

仓库约定 `.env` **随代码提交**，`.env.local` 等本地覆盖文件不提交。变量名均以 `VITE_` 开头，会在构建时注入前端。

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `VITE_OSS_BASE_URL` | 空 | 阿里云 OSS 外网访问根地址，结尾不带斜杠。留空则直接使用 GitHub Releases 兜底 |
| `VITE_OSS_MANIFEST_PATH` | `releases.json` | OSS 版本清单文件，相对上面的根地址 |
| `VITE_GITHUB_REPO` | `deskenglish/deskenglish` | GitHub 仓库，用于兜底下载和发布页链接 |

模板见 `.env.example`。OSS 侧配置与每次发版要上传的文件，见 [OSS-DEPLOY.md](./OSS-DEPLOY.md)。

## 下载链路

```
用户点「下载」
  → 官网读取 OSS 上的 releases.json（国内直连，主源）
  → 取 installer.filename 拼接 OSS 地址下载 .exe
  → OSS 未配置或读取失败时，自动降级到 GitHub Releases API
```

两种来源在 `src/lib/releases.ts` 里统一收敛成 `ReleaseInfo`，下载页不关心当前用的是哪一个。清单契约和示例见 `public/releases.example.json`。

## 后端接口依赖

站点是纯前端，但依赖两个同源接口：

- `POST /api/track`：下载转化与页面浏览埋点，失败静默降级，不影响主流程
- `POST /api/feedback`：反馈提交与订阅，需要服务端实现；当前仓库不含服务端代码

## 目录结构

```
src/
  App.vue              # 共享导航、页脚、路由出口
  main.ts              # 应用入口
  router.ts            # 路由表与滚动行为
  views/               # 五个页面组件
  lib/                 # 下载源、埋点、反馈
  tokens.css / base.css / style.css
public/                # favicon、版本清单示例
OSS-DEPLOY.md          # OSS 下载源部署说明
```

## 部署

`npm run build` 生成静态文件到 `dist/`，可直接托管到任意静态站点服务。因为使用 History 模式路由，服务器需要把未知路径回退到 `index.html`，否则直接访问 `/download` 等深链会 404。

## 仓库约定

- `.env` 提交，`.env.local`、`.env.*.local` 忽略
- `node_modules/`、`dist/`、`.preview/`（本地验证截图）、`.workbuddy/` 忽略
- 提交前先跑 `npm run build`，确保类型检查和构建通过
