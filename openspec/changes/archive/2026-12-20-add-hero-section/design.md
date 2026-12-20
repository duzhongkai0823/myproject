# Design

## Context

- 当前项目是 Vite + React 默认模板：`src/App.tsx` 演示计数器与文档/社区链接，`src/App.css` 为模板样式；无既有 spec。
- `src/index.css` 仅包含 `@import "tailwindcss";`，通过 `@tailwindcss/vite` 插件接入 Tailwind CSS v4；v4 的 `dark:` 默认由 `prefers-color-scheme` 媒体查询驱动，不支持手动切换。
- `index.html` 尚无任何主题初始化逻辑，`<html lang="en">`。
- 约束（见 `openspec/config.yaml` 与 `CLAUDE.md`）：样式只用 Tailwind CSS、禁止内联 style；组件为 TypeScript 函数式组件、文件名为 PascalCase；亮/暗样式使用 `dark:` 前缀；不做任何动画；首屏加载 < 2 秒。
- `vite.config.ts` 未配置 `base`，不在本次范围（见 `proposal.md`）。

## Goals / Non-Goals

**Goals:**
- 零新增依赖，用最小代码实现静态粒子背景与亮/暗主题切换
- 主题在首屏首次绘制前生效（无 FOUC），Canvas 配色随主题联动
- 粒子层适配 DPR 与容器尺寸变化，在 Canvas 不可用时优雅降级

**Non-Goals:**
- 粒子运动、渐变动画、入场/过渡动画
- 跨标签页主题同步（`storage` 事件）
- 主题切换按钮固定在页面上（本次仅在 Hero 内）
- 修改 `lang`、`title`、meta description 等站点元信息

## Decisions

### 1. 背景：CSS 渐变底层 + Canvas 2D 静态粒子层

- 渐变底层由 CSS 实现（`radial-gradient` 等），颜色通过 `src/index.css` 中的亮/暗 CSS 变量定义；不依赖 JS，首屏立即可见。
- 上层 `ParticleBackground` 组件渲染 `<canvas>`，在 `useEffect` 中**绘制一次**：按视口面积生成随机粒子点（设上限，如桌面最多 80、窄屏 40），对距离小于阈值的粒子对绘制连线。不创建 `requestAnimationFrame` 动画循环。
- 尺寸与 DPR：`canvas.width = cssWidth * Math.min(devicePixelRatio, 2)`（高度同理），CSS 尺寸由 Tailwind 类 `absolute inset-0 h-full w-full` 控制，不写内联 style。
- 尺寸变化：用 `ResizeObserver` 监听 Hero 容器，尺寸变化时清空并重绘；effect 清理函数中断开监听。
- 颜色：粒子与连线颜色来自 CSS 变量（如 `--hero-particle`、`--hero-line`），在 `:root` 与 `.dark` 下取不同值；以 `theme` 作为依赖重新读取 `getComputedStyle` 并重绘，主题切换即时生效。
- 交互与可访问性：`aria-hidden="true"` + `pointer-events-none`，层级低于文案层；文案层加静态遮罩以保证 WCAG AA 对比度。
- 降级：`canvas.getContext('2d')` 返回 `null` 时直接跳过绘制，保留 CSS 渐变和文案。
- 备选：粒子库（如 tsparticles）体积大且自带动画，与「不做动画」「首屏 < 2 秒」冲突，否决；纯 CSS 光点无法绘制连线，不采用。

### 2. 主题：`html.dark` class + Tailwind v4 自定义 `dark` 变体

- 在 `src/index.css` 增加 `@custom-variant dark (&:where(.dark, .dark *));`，让 `dark:` 前缀改为由 `html` 上的 `dark` class 驱动（Tailwind v4 手动切换的官方做法）。
- 状态模型：`Theme = 'light' | 'dark'`。`useTheme` hook 管理主题状态，由 `App.tsx` 持有并向下传递（后续板块可复用同一状态）。
- 初始值推导（内联脚本与 hook 共用同一顺序）：
  1. 读取 `localStorage['theme']`，值为 `'light'` 或 `'dark'` 则采用；
  2. 否则读取 `matchMedia('(prefers-color-scheme: dark)')`；
  3. 读取/写入 `localStorage` 一律包在 `try/catch` 中，失败时仅当前会话生效。
- 切换：更新 state，同时 `document.documentElement.classList.toggle('dark', theme === 'dark')`；`useTheme` 初次挂载时以 DOM 上已有的 `dark` class 为准同步 state，避免与首屏内联脚本不一致。
- 跟随系统：仅当存储中没有有效选择（用户未手动选过）时监听 `matchMedia` 的 `change` 事件实时更新；用户手动切换写入存储后不再跟随。
- `color-scheme`：在 `src/index.css` 中为 `:root` 设置 `color-scheme: light`、为 `.dark` 设置 `color-scheme: dark`，让滚动条和原生控件随主题变化。
- 防闪烁（FOUC）：在 `index.html` 的 `<head>` 放一段同步内联脚本，在样式与 React 加载前按上述顺序给 `<html>` 加上 `dark` class。
- 备选：三态（light/dark/system）切换 → 需求只要亮/暗切换，两态 + 首次跟随系统已满足，避免多余 UI。

### 3. 布局与组件结构

- `src/App.tsx`：调用 `useTheme`，渲染 `Hero`；移除模板内容及 `App.css`、模板图片的引用。
- `src/components/Hero.tsx`：`<section>` 容器使用 `relative flex min-h-svh items-center justify-center overflow-hidden`；内部依次为渐变背景、`ParticleBackground`、遮罩、内容层（`z-10` 以上）、`ThemeToggle`。
- `src/components/ParticleBackground.tsx`：Canvas 静态粒子绘制。
- `src/components/ThemeToggle.tsx`：`absolute top-4 right-4 z-20` 的 `<button type="button">`，带动态 `aria-label`（「切换到暗色模式」/「切换到亮色模式」）与 `aria-pressed`，触控区 `min-h-11 min-w-11`（44px），图标用内联 SVG，不引入图标库。
- `src/hooks/useTheme.ts`：主题状态、DOM class 同步、持久化与系统偏好监听。
- `src/data/profile.ts`：导出 `name`、`role`、`tagline` 占位文案。
- 内容排版：`<h1>` 放名字，`<p>` 放职业与简介；容器 `max-w-2xl px-6 text-center`，标题 `text-balance`，正文 `break-words`；文字颜色通过 Tailwind 类 + `dark:` 实现。
- 高度选 `min-h-svh` 而非 `h-screen`/`min-h-dvh`：移动端地址栏收起时 `dvh` 变化会反复触发 Canvas 重绘，`svh` 稳定；`min-h-*` 允许内容超出时撑高并可滚动。

## Risks / Trade-offs

- [Tailwind v4 默认 `dark:` 不识别 class，漏配自定义变体导致主题切换无效] → 在 `src/index.css` 顶部显式声明 `@custom-variant dark`；任务中安排亮/暗两态的手动验证。
- [首屏内联脚本与 React 状态不同步，导致闪烁或按钮状态错误] → 统一 `theme` 存储 key、`dark` class 名与判定顺序；`useTheme` 初始值从 DOM/存储推导。
- [高 DPR 屏或窗口缩放时 Canvas 模糊/错位] → 按 `min(devicePixelRatio, 2)` 设置像素尺寸，用 `ResizeObserver` 监听容器重绘。
- [React 19 StrictMode 开发模式双执行 effect 导致重复绘制或监听泄漏] → effect 返回清理函数，断开 `ResizeObserver` 与 `matchMedia` 监听。
- [粒子层拦截点击或影响文字选择] → `pointer-events-none` + `aria-hidden="true"`，层级低于内容层。
- [静态粒子削弱「动态科技感」] → 按需求「不做动画效果」接受；通过渐变层次、粒子密度与连线表现科技感，后续如需动画另立变更。
- [矮屏/窄屏下全屏 Hero 内容溢出] → `min-h-svh` 允许撑高，页面可纵向滚动；文案限制宽度并允许换行。
- [不新增图片，lazy loading 规则无涉及] → 无风险。

## Migration Plan

纯前端新增，无数据迁移。实施后运行 `npm run lint` 与 `npm run build` 验证；回滚方式为还原 `src/App.tsx`、`src/index.css`、`index.html` 并删除新增的组件、hook 与数据文件。
