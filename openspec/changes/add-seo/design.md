# Design

## Context

- 当前 `index.html`：`<html lang="en">`、`<title>my-website</title>`，无 `description` 与任何社交分享元标签；`<head>` 内含 favicon、viewport 与主题初始化同步内联脚本（首屏无闪烁，需原样保留）；`<body>` 为 `#root` 与 `/src/main.tsx` 入口脚本。
- `src/data/profile.ts` 占位资料：`name = '你的名字'`、`role = '你的职业'`、`tagline = '用一句话介绍你自己，展示你的核心价值与专长。'`。
- `public/` 现有 `favicon.svg`、`icons.svg`；**没有** `robots.txt`。Vite 会将 `public/` 内容原样复制到构建产物根目录，开发服务器直接服务 `public/` 下的文件（如 `/favicon.svg` → `public/favicon.svg`）。
- 语义化 HTML 现状（审查结论）：
  - 已符合：`<header>` 内 `<nav aria-label="主导航">`、`<main>`、4 个 `<section id>`（`home` / `projects` / `about` / `contact`）均带标题；标题层级唯一 `h1`（Hero 名字）→ `h2`（项目 / 关于我 / 联系我）→ `h3`（4 张项目卡片）；项目网格 `<ul>/<li>` + `<article>`；全部 `<img>` 带 `alt`（项目截图、个人照片）；交互元素均为原生 `<a>`/`<button>` 并带 `focus-visible` 轮廓；装饰层 `aria-hidden="true"`。
  - **发现问题 1 项**：`<html lang="en">` 与简体中文内容不符 → 本次修正为 `zh-CN`。其余结构无需修改。
- 约束（`openspec/config.yaml` 与 `CLAUDE.md`）：样式只用 Tailwind、不新增依赖、首屏 < 2 秒、所有图片 lazy loading、语言为简体中文。
- 需求确认（主人已拍板）：「社交身份支持」= **Open Graph + Twitter Card**（不含分享图素材）；不输出 `og:image` / `twitter:image`。

## Goals / Non-Goals

**Goals:**
- 全部元信息静态写入 `index.html`（不依赖 JS 执行，禁用 JS 的爬虫也能读取）
- 标题/描述文案与 `profile.ts` 占位资料保持一致，后续换真实资料时可预期地同步修改
- `robots.txt` 通过 Vite `public/` 机制同时覆盖 dev 与构建产物根目录
- 完成语义化审查并修正唯一发现项（`lang`）

**Non-Goals:**
- 不做 `og:image` / `twitter:image` 素材、`sitemap.xml`、`canonical`、`og:url`、`hreflang`
- 不做 JSON-LD 结构化数据、分析统计脚本
- 不改任何组件、样式、主题或导航逻辑

## Decisions

### 1. `index.html` `<head>` 元信息（静态 HTML）

最终 `<head>` 顺序（保留原有 charset / favicon / viewport / 主题内联脚本）：

```html
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>你的名字｜个人品牌站</title>
    <meta name="description" content="用一句话介绍你自己，展示你的核心价值与专长。" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="zh_CN" />
    <meta property="og:title" content="你的名字｜个人品牌站" />
    <meta property="og:description" content="用一句话介绍你自己，展示你的核心价值与专长。" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="你的名字｜个人品牌站" />
    <meta name="twitter:description" content="用一句话介绍你自己，展示你的核心价值与专长。" />
    <script>/* 现有主题初始化内联脚本，原样保留 */</script>
  </head>
```

- 取值来源：`title` = `${profile.name}｜个人品牌站`；`description` = `profile.tagline`（占位「用一句话介绍你自己，展示你的核心价值与专长。」，32 字符 ≤ 160）。
- `og:title` / `twitter:title` 与 `<title>` 完全相同；`og:description` / `twitter:description` 与 `description` 完全相同。
- **不输出** `og:image` / `twitter:image` / `og:url` / `canonical`（无素材、无绝对站点地址）。
- 备选：通过 React `useEffect` 动态写 `document.title`/meta → 依赖 JS 执行、爬虫首屏 HTML 不可见，否决。

### 2. `public/robots.txt`

```text
User-agent: *
Allow: /
```

- 允许所有爬虫（含 Googlebot）抓取全站；不写 `Disallow`；不写 `Sitemap:`（无 sitemap，属 out-of-scope）。
- 备选：在 Vite 插件/构建脚本中生成 → 简单文本文件放在 `public/` 即可被原样复制到 `dist/` 根目录，零配置，否决多余方案。

### 3. 语义化 HTML 审查结论与修正

- 仅修改 `<html lang="en">` → `<html lang="zh-CN">`；其余地标、标题层级、列表/文章、图片 `alt`、原生交互元素审查通过，不做结构调整。
- 页面视觉与组件保持不变。

### 4. 后续真实资料替换的同步点

- `index.html` 中的 `title` / `description` / `og:*` / `twitter:*` 与 `src/data/profile.ts` 的 `name` / `tagline` 为同一份占位文案；替换真实个人资料时需同步修改两处（设计记录，不引入额外构建复杂度）。

## Risks / Trade-offs

- [`index.html` 文案与 `profile.ts` 重复，替换真实资料时可能不同步] → 已在设计记录同步点；任务验证中核对 `title` 含 `profile.name`、`description` 等于 `profile.tagline`。
- [无 `og:image` 分享卡片无图] → 使用 `twitter:card=summary` 纯文本卡片并省略 image 标签，不输出空值；后续有素材另立变更。
- [`robots.txt` 位于产物根目录；GitHub Pages 项目页的子路径根不受其控制] → base path 部署沿用既有 out-of-scope；本变更只保证 dev 与构建产物根目录可访问。
- [`lang` 变更影响渲染或既有行为] → CSS 未使用 `:lang` 选择器，主题/布局无影响；对中文读屏发音更准确。任务中回归验证主题初始化脚本仍在 `<head>` 且首屏无闪烁。
- [元标签写错导致抓取异常] → 全部为静态标准 `<meta>`，任务中用 `curl` / Playwright 直接校验原始 HTML 与属性值。

## Migration Plan

纯静态调整。实施后运行 `npm run lint` 与 `npm run build` 验证；回滚方式为还原 `index.html` 并删除 `public/robots.txt`。
