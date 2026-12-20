# Proposal

## Why

个人品牌站目前的 `index.html` 仍是 Vite 模板默认值（`<title>my-website</title>`、无 description、`<html lang="en">`），也没有 robots.txt 与社交分享元标签：搜索引擎与社交平台无法正确理解站点主题与语言。需要补齐基础 SEO 元信息、社交分享元标签（Open Graph / Twitter Card）与爬虫索引配置，并完成一次语义化 HTML 审查。

## What Changes

- `index.html` 元信息：
  - `<html lang="en">` → `<html lang="zh-CN">`（页面内容为简体中文）
  - `<title>` 由 `my-website` 改为「你的名字｜个人品牌站」（与 `src/data/profile.ts` 占位名字一致）
  - 新增 `<meta name="description">`（内容为 `profile.ts` 的一句话简介占位文案）
  - 新增 Open Graph 元标签：`og:type=website`、`og:locale=zh_CN`、`og:title`、`og:description`
  - 新增 Twitter Card 元标签：`twitter:card=summary`、`twitter:title`、`twitter:description`
  - 不输出 `og:image` / `twitter:image`（无分享图素材）；保留现有主题初始化内联脚本、favicon 与 viewport
- 新增 `public/robots.txt`：允许所有爬虫（含 Googlebot）索引全站（`User-agent: *` + `Allow: /`，无 `Disallow`）
- 语义化 HTML 审查：核查 `header`/`nav`/`main`/`section`/`article`/`ul`/`li`/标题层级（唯一 `h1` → `h2` → `h3`）/`img alt`/原生 `a`/`button`；审查发现的问题仅 `<html lang="en">` 一项，随上项一并修正
- 无 **BREAKING** 变更。

## Capabilities

### New Capabilities

- `seo`: 站点基础 SEO 与社交分享元信息行为：`<title>` 与 description、文档语言与语义化 HTML 结构、Open Graph / Twitter Card 元标签、`robots.txt` 允许爬虫索引。

### Modified Capabilities

- 无（不修改 hero-section / navigation / projects-section / about-section / theme-switching 的任何需求）。

## Out of Scope（不做什么）

- 不做社交分享图素材（不新增 `og:image` / `twitter:image` 图片，不输出空的 image 元标签）。
- 不做 JSON-LD / schema.org 结构化数据（主人选择 Open Graph + Twitter Card）。
- 不做 `sitemap.xml`、`canonical` 链接或 `og:url` 绝对地址（站点 GitHub Pages base path 未配置）。
- 不做多语言 / `hreflang` 支持。
- 不接入统计分析脚本（如 Google Analytics）。
- 不修改任何页面视觉内容、组件结构、主题切换、导航、粒子背景、项目区与关于区逻辑。
- 不使用真实个人资料文案（title / description 使用与 `profile.ts` 一致的占位文案）。
- 不配置 Vite `base` path 与 GitHub Pages 部署（`vite.config.ts` 保持现状）；robots.txt 仅置于构建产物根目录（`public/` 复制）。
- 不删除模板遗留文件（`src/App.css`、`src/assets/*`、`public/icons.svg`）。
- 不新增第三方依赖。

## Impact

- 现有功能影响：
  - `index.html`：`lang` 由 `en` 改为 `zh-CN`、`<title>` 变更、新增 meta 标签；主题初始化内联脚本（首屏无闪烁）、favicon、viewport 与 `#root`/入口脚本保持不变，不影响首屏渲染与主题切换。
  - 页面各组件（Hero、导航、项目区、关于区、联系占位）与其规范不受影响。
- 代码：修改 `index.html`；新增 `public/robots.txt`。
- 依赖与资源：不新增第三方依赖，不新增图片资源。
- 兼容性：全部元信息为静态 HTML（禁用 JavaScript 时对爬虫仍有效）；`robots.txt` 为纯文本，开发服务器与构建产物根目录均可访问。
- 部署：`vite.config.ts` 与现有 `public/` 资源路径不变；GitHub Pages base path 问题不在本次范围。
