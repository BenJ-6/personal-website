# 个人网站（Astro 静态站点）

以「项目」与「Demo」为核心的个人作品站，使用 Astro 构建为纯静态站点。默认主题为暗色霓虹（深色底、细网格与粒子背景、青紫渐变高亮、玻璃拟态卡片、hover 发光），可一键切换到命令行终端主题并持久化。

- 技术栈：Astro 7（静态输出）+ Tailwind CSS v4 + Astro Content Collections（JSON + Zod）+ TypeScript
- 无博客 / 笔记栏目、无访问统计、无追踪脚本
- 响应式布局，移动端可用（命令行主题在移动端会提示「建议桌面体验」）

## 快速开始

环境要求：Node.js ≥ 22.23.4（Astro 7 的最低要求，开发时使用 Node 24）。包管理器使用 pnpm，`package.json` 的 `packageManager` 字段已锁定 `pnpm@12.4.2`。

```bash
pnpm install      # 安装依赖
pnpm dev          # 启动本地开发服务器（默认 http://localhost:4321）
pnpm build        # 构建静态站点，输出到 dist/
pnpm preview      # 本地预览构建产物
pnpm check        # 可选：Astro + TypeScript 类型检查
```

`dist/` 即完整可部署的静态文件，可直接托管到任意静态托管平台（GitHub Pages、Cloudflare Pages、Vercel、Netlify、对象存储等）。

## 部署前需要替换的内容

1. `astro.config.mjs` 中的 `site`：改成你的正式域名（影响 canonical、Open Graph、sitemap 与 robots.txt）。
2. `src/config/site.ts`：站点名称、简介、邮箱、社交链接、关于页文案。终端主题的 `cat about`、`contact` 与 `about` 页共用这份配置。
3. 占位素材（全部在 `public/` 下，直接替换同名文件即可）：
   - `public/images/avatar.svg`：头像 / 标识
   - `public/images/og.png`：默认 Open Graph 封面（1200×630）
   - `public/images/projects/*.svg`、`public/images/demos/*.svg`：项目与 Demo 封面
   - `public/media/terminal-typing.gif`：示例 GIF（替换为真实录屏或 `.mp4` / `.webm`）
   - `public/embeds/particle-field/`、`public/embeds/color-lab/`：两个本地可运行的 iframe 示例 Demo
4. 示例数据里的 GitHub 链接与外部 Demo 链接目前为占位地址（`https://github.com/yourname/...`、`https://example.com/...`），请按需修改。

## 页面与路由

| 路由 | 说明 |
| --- | --- |
| `/` | 首页：Hero（定位、头像、社交链接）、4 个项目卡片、6 个 Demo 卡片、联系入口 |
| `/projects` | 项目列表 |
| `/projects/[slug]` | 项目详情（封面、简介、功能点、技术栈、平台、GitHub） |
| `/demos` | Demo 列表 |
| `/demos/[slug]` | Demo 详情页，按形态渲染 iframe / 外链 / GIF 或视频 / GitHub |
| `/about` | 简介 + 联系方式（无技能标签、无经历时间线） |
| `/404` | 自定义 404 页 |
| `/sitemap-index.xml`、`/robots.txt` | 由 `@astrojs/sitemap` 与 `src/pages/robots.txt.ts` 自动生成 |

每个页面在 `BaseLayout` 中统一输出 `title`、`description`、`canonical`、Open Graph 与 Twitter Card 元信息。

## 数据驱动：如何新增内容

项目和 Demo 是两条独立的内容线，均由 Astro Content Collections 管理，数据文件位于 `src/content/` 下，每个条目一个 JSON 文件。文件名（不含 `.json`）就是 URL 中的 `slug` 与终端里的项目 ID。新增条目无需修改任何页面代码，构建时会由 Zod schema 自动校验字段。

### 新增项目

在 `src/content/projects/` 下新建 `<slug>.json`，例如 `my-tool.json`：

```json
{
  "name": "MyTool",
  "tagline": "一句话简介",
  "description": "详情页的较长介绍段落。",
  "cover": "/images/projects/my-tool.svg",
  "platform": "web-demo",
  "features": ["功能点一", "功能点二"],
  "techStack": ["Astro", "TypeScript"],
  "github": "https://github.com/yourname/my-tool",
  "order": 5
}
```

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `name` | 是 | 项目名称 |
| `tagline` | 是 | 一句话简介（卡片与详情页展示） |
| `description` | 是 | 详情页介绍 |
| `cover` | 是 | 封面路径，建议放在 `public/images/projects/` |
| `platform` | 是 | `web-demo`（Web Demo）/ `desktop`（桌面工具）/ `mobile`（移动端 App） |
| `features` | 是 | 功能点列表（至少 1 项） |
| `techStack` | 是 | 技术栈（至少 1 项） |
| `github` | 是 | GitHub 仓库链接（完整 URL） |
| `order` | 否 | 排序值，越小越靠前，默认 99 |

保存后项目会自动出现在首页、`/projects`、详情页，以及终端主题的 `ls projects` 与 `open <序号|slug|名称>` 中。

### 新增 Demo

在 `src/content/demos/` 下新建 `<slug>.json`，例如 `my-demo.json`：

```json
{
  "name": "My Demo",
  "description": "一句话说明",
  "cover": "/images/demos/my-demo.svg",
  "type": "iframe",
  "url": "/embeds/my-demo/index.html",
  "tags": ["Canvas", "交互"],
  "order": 7
}
```

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `name` | 是 | Demo 名称 |
| `description` | 是 | 一句话说明 |
| `cover` | 是 | 封面路径，建议放在 `public/images/demos/` |
| `type` | 是 | Demo 形态：`iframe` / `external` / `media` / `github` |
| `url` | 是 | 入口链接，含义随 `type` 变化，见下表 |
| `tags` | 否 | 技术标签，默认 `[]` |
| `order` | 否 | 排序值（同时决定终端 `demo <n>` 的编号 `n`），越小越靠前，默认 99 |
| `poster` | 否 | `media` 为视频时的封面图路径 |

| `type` | 详情页渲染方式 | `url` 填写 |
| --- | --- | --- |
| `iframe` | 16:9 响应式 iframe 内嵌 | 可被嵌入的地址。本地 Demo 放在 `public/embeds/<name>/index.html`，填 `/embeds/<name>/index.html`（不要放在 `public/demos/`，会与 `/demos/[slug]` 路由冲突） |
| `external` | 预览卡片 + 新标签页跳转按钮 | 外部站点完整 URL |
| `media` | 按扩展名渲染：`.mp4` / `.webm` / `.mov` / `.ogv` 用 `<video>`，其余用 `<img>`（GIF 等） | 本地媒体路径（如 `/media/demo.gif`）或完整 URL |
| `github` | GitHub 仓库卡片 + 跳转按钮 | 仓库完整 URL |

保存后 Demo 会自动出现在首页、`/demos`、详情页，以及终端主题的 `ls demos`、`demo <n>`、`open demo <n>` 中。`demo <n>` 的 `n` 是按 `order` 升序排列后的序号（从 1 开始）。

## 主题系统

- 默认主题：**暗色霓虹**（`data-theme="neon"`）。
- 可切换主题：**命令行终端**（`data-theme="terminal"`）。
- 选择保存在 `localStorage['pf-theme']`，页面加载时由 `<head>` 内联脚本在渲染前应用，避免闪烁；支持跨标签页同步（`storage` 事件）。
- 切换入口：顶部导航的「终端主题」按钮、终端顶栏的「霓虹主题」按钮，或终端命令 `theme`。
- 未实现亮色模式（需求中为可选项）。

### 命令行主题命令集

| 命令 | 作用 |
| --- | --- |
| `help` | 列出全部命令 |
| `ls` | 查看内容分类（projects/ 与 demos/） |
| `ls projects` | 列出全部项目（序号、slug、名称、平台、简介） |
| `ls demos` | 列出全部 Demo（序号、名称、形态、说明） |
| `open <project>` | 打开项目详情，支持序号、slug 或名称，例如 `open 1`、`open neon-board`；也支持 `open projects` / `open demos` / `open about` / `open home` |
| `demo <n>` | 打开第 n 个 Demo 详情 |
| `open demo <n>` | 等价于 `demo <n>` |
| `cat about` | 输出关于我 |
| `contact` | 输出联系方式（可点击链接） |
| `theme` | 在霓虹 / 终端主题间切换；也支持 `theme neon`、`theme terminal` |
| `clear` | 清屏（同时清空当前标签页的终端日志） |
| `home` | 返回首页 |

额外体验：`↑` / `↓` 翻阅历史命令、`Ctrl + L` 清屏、命令日志通过 `sessionStorage['pf-term-log']` 跨页面保留。在命令行主题下，项目与 Demo 详情页仍为真实路由（`/projects/[slug]`、`/demos/[slug]`），内容以终端风格渲染，iframe / GIF / 视频等形态正常工作。

移动端（视口宽度 ≤ 767px）进入命令行主题时会弹出「建议桌面体验」提示，可选择「返回霓虹主题」或「仍要继续」；选择继续后本次会话内不再重复弹出。

## 目录结构

```text
.
├─ astro.config.mjs            # Astro 配置（site、sitemap、Tailwind Vite 插件、cssTarget）
├─ package.json                # 依赖与脚本（packageManager 锁定 pnpm）
├─ pnpm-lock.yaml              # pnpm 锁文件
├─ pnpm-workspace.yaml         # pnpm 配置（允许 esbuild / sharp 构建脚本）
├─ public/
│  ├─ embeds/                  # 本地 iframe Demo 静态页面
│  ├─ images/                  # 头像、OG 图、项目/Demo 封面
│  ├─ media/                   # GIF / 视频占位素材
│  └─ favicon.svg
├─ src/
│  ├─ components/              # Header、Footer、ThemeToggle、ProjectCard、DemoCard、
│  │                           # DemoEmbed、ContactSection、Terminal、BackgroundFX
│  ├─ config/site.ts           # 站点信息、社交链接、关于页文案
│  ├─ content/
│  │  ├─ projects/*.json       # 4 个项目数据
│  │  └─ demos/*.json          # 6 个 Demo 数据
│  ├─ content.config.ts        # Content Collections schema（Zod）
│  ├─ layouts/BaseLayout.astro # HTML 骨架、SEO/OG、主题初始化脚本
│  ├─ lib/content.ts           # 排序、平台/形态标签、路径与类型辅助函数
│  ├─ pages/                   # 路由页面
│  └─ styles/global.css        # Tailwind 入口、双主题变量与组件样式
└─ README.md
```

## 说明

- 构建命令 `pnpm build` 产出 15 个页面（首页、项目列表、4 个项目详情、Demo 列表、6 个 Demo 详情、关于、404）以及 `robots.txt` 与 `sitemap-index.xml`。
- 项目已从 npm 切换到 pnpm：不再保留 `package-lock.json`，依赖版本以 `pnpm-lock.yaml` 为准。
- Astro 7 使用 Vite 8 / Lightning CSS 压缩生产 CSS，`astro.config.mjs` 中已显式设置 `vite.build.cssTarget`，以保留 `-webkit-backdrop-filter` 等旧浏览器所需前缀。
- 字体（Space Grotesk、JetBrains Mono）通过 `@fontsource-variable` 本地打包，不依赖外部 CDN，离线可用。
- 图标均为内联 SVG，无第三方图标库。
- 页面中未接入任何访问统计、分析脚本或追踪代码。
