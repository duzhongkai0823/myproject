# Tasks

> 每个 Phase 结束后必须停止并总结当前阶段的代码变更，等待主人 review 确认后再进入下一个 Phase。

## Phase 1：HTML 元信息与语言修正

- [x] 1.1 修改 `index.html`：`<html lang="en">` 改为 `<html lang="zh-CN">`；`<title>my-website</title>` 改为 `<title>你的名字｜个人品牌站</title>`；在 `<head>` 新增 `<meta name="description" content="用一句话介绍你自己，展示你的核心价值与专长。" />`、Open Graph 元标签（`og:type=website`、`og:locale=zh_CN`、`og:title`、`og:description`）与 Twitter Card 元标签（`twitter:card=summary`、`twitter:title`、`twitter:description`）；不添加 `og:image` / `twitter:image`；主题初始化内联脚本、favicon、viewport 原样保留。验证：`npm run build` 通过，`dist/index.html` 含全部上述标签且 `lang="zh-CN"`。

## Phase 2：robots.txt

- [x] 2.1 新增 `public/robots.txt`：内容为 `User-agent: *` 与 `Allow: /`（无 `Disallow`、无 `Sitemap:`）。验证：`npm run build` 后 `dist/robots.txt` 存在且内容与 `public/robots.txt` 一致；`npm run dev` 下请求 `/robots.txt` 返回 200 且内容一致。

## Phase 3：验证

- [x] 3.1 元信息验证：用 `curl` 获取 dev 与构建产物（或禁用 JS 的页面）原始 HTML，确认 `<title>`（不含 `my-website`）、`<meta name="description">`、`og:type`/`og:locale`/`og:title`/`og:description`、`twitter:card`/`twitter:title`/`twitter:description` 全部静态存在；title 与 `og:title`/`twitter:title` 一致，description 与 `og:description`/`twitter:description` 一致；`og:locale` 为 `zh_CN`、`twitter:card` 为 `summary`；不存在 `og:image` 与 `twitter:image`。验证：符合 `specs/seo/spec.md` 的「页面标题与描述」「社交分享元标签」Scenario。
- [x] 3.2 语义化审查与回归验证：`<html lang="zh-CN">`；页面存在唯一 `main`、`header` 内带可访问名称的 `nav`、唯一 `h1`，标题按 `h2`/`h3` 层级排列无跳级，项目网格为 `ul`/`li` + `article`，全部 `img` 带 `alt`，交互元素均为原生 `a`/`button`；无 JS 执行时主题初始化脚本仍在 `<head>`、首屏主题无闪烁；导航/项目区/关于区/主题切换功能无回归。验证：符合「文档语言与语义结构」Scenario 与既有相关规范无回归。

## Phase 4：最终检查

- [x] 4.1 最终检查：`npm run lint` 与 `npm run build` 退出码 0；改动文件与 `design.md` 一致（修改 `index.html`；新增 `public/robots.txt`）；未新增第三方依赖（`package.json` 未变）；未删除模板遗留文件（`src/App.css`、`src/assets/*`、`public/icons.svg`）；`vite.config.ts` 未改；无 `sitemap.xml`、JSON-LD、`og:image`、分析脚本等 out-of-scope 内容。

## Workflow follow-up

- 所有 Phase 完成并经主人确认后，归档本变更（`openspec archive add-seo`）。
