# Proposal

## Why

个人品牌站目前只有 Vite + React 的默认模板页面，没有展示个人身份的首屏。需要一个全屏 Hero 作为访客进入站点的第一屏，用名字、职业和一句话简介建立第一印象，并以 CSS 渐变 + Canvas 静态粒子背景和亮/暗主题切换体现科技感。

## What Changes

- 新增全屏 Hero 区域：高度至少占满视口（`min-h-svh`），名字（`<h1>`）、职业、一句话简介水平垂直居中展示。
- 新增背景层：CSS 渐变底色 + Canvas 静态粒子叠加（粒子与连线只绘制一次，无动画循环）；亮/暗两套配色通过 CSS 变量切换。
- 新增亮/暗主题切换：提供切换按钮，切换 `<html>` 上的 `dark` class；Tailwind v4 启用基于 class 的 `dark` 变体；主题选择持久化到 `localStorage`，首次访问跟随系统偏好；在首屏渲染前应用主题，避免闪烁。
- 用 Hero 替换 `src/App.tsx` 中的 Vite 默认模板内容（计数器、文档与社区链接）。
- Hero 文案（名字、职业、简介）暂用占位内容，集中定义在一个数据文件中，便于后续替换为真实信息。

## Capabilities

### New Capabilities

- `hero-section`: Hero 首屏的展示行为：全屏高度、居中排版名字/职业/一句话简介、CSS 渐变 + Canvas 静态粒子背景，以及背景随主题变化。
- `theme-switching`: 亮/暗主题切换：切换按钮、`dark` class 与 Tailwind `dark:` 样式、选择持久化、首次访问跟随系统偏好、首屏无主题闪烁。

### Modified Capabilities

- 无（项目当前没有任何已定义的 spec）。

## Out of Scope（不做什么）

- 不做任何动画效果：Canvas 粒子与连线为静态绘制，不做粒子运动、渐变动画、入场/过渡动画。
- 不做导航栏。
- 不做后端 API，所有内容为前端静态数据。
- 不做 CTA 按钮与项目区（`#projects`）。
- 不新增 Hero 以外的页面板块（作品、关于、联系等）。
- 不配置 Vite `base` path 与 GitHub Pages 部署（`vite.config.ts` 保持现状，另行处理）。
- 不删除模板遗留的 `src/App.css`、`src/assets/*`、`public/icons.svg` 等未被引用的文件，只解除 `App.tsx` 中的引用。

## Impact

- 现有功能影响：`src/App.tsx` 当前是 Vite 默认演示页（计数器、文档/社区链接），无业务功能、无既有 spec；本变更将整页替换为 Hero，演示页功能随之移除。
- 代码：新增 Hero 相关组件、主题 hook 与文案数据文件；修改 `src/App.tsx`、`src/index.css`（Tailwind `dark` 变体与主题 CSS 变量）、`index.html`（首屏主题初始化内联脚本）。
- 依赖与资源：不新增第三方依赖，不新增图片资源（Hero 不含图片，不涉及图片 lazy loading 改动）。
- 兼容性：`localStorage` 不可用或值非法时回退到系统偏好，不阻塞页面渲染。
- 部署：`vite.config.ts` 与现有 `public/` 资源路径不变；GitHub Pages base path 问题不在本次范围。
