# Tasks

> 每个 Phase 结束后必须停止并总结当前阶段的代码变更，等待主人 review 确认后再进入下一个 Phase。

## Phase 1：导航栏组件与页面骨架

- [x] 1.1 新增 `src/components/Navigation.tsx`：`<header>` 用固定定位类（`fixed inset-x-0 top-0 z-40 h-16`），内嵌 `<nav aria-label="主导航">`；左侧 `<span>` 显示 `name`（来自 `src/data/profile.ts`），右侧为组件内常量 `NAV_LINKS` 渲染的「首页 / 项目 / 联系我」三个原生 `<a href="#home|#projects|#contact">` 链接（`min-h-11 min-w-11`、`focus-visible` 轮廓、`dark:` 配色）与 `<ThemeToggle theme={theme} onToggle={onToggle} />`；props 为 `{ theme: Theme; onToggle: () => void }`；本阶段背景保持透明（毛玻璃在 Phase 3）。验证：`npm run lint` 与 `npm run build` 通过。
- [x] 1.2 修改 `src/components/ThemeToggle.tsx`：移除定位类 `absolute top-4 right-4 z-20`，保留其余触控区（`min-h-11 min-w-11`）、`aria-label`、`aria-pressed`、内联 SVG、焦点样式与亮/暗外观类。验证：`npm run lint` 与 `npm run build` 通过。
- [x] 1.3 修改 `src/components/Hero.tsx`：移除 `ThemeToggle` 的引入与渲染，props 收敛为 `{ theme: Theme }`（`theme` 仍传给 `ParticleBackground`），`<section>` 增加 `id="home"` 与 `scroll-mt-16`。验证：`npm run lint` 与 `npm run build` 通过。
- [x] 1.4 新增 `src/components/PlaceholderSection.tsx`：props `{ id: string; title: string; description: string }`；`<section id>` 使用 `flex min-h-svh scroll-mt-16 flex-col items-center justify-center` 与亮/暗背景、文字颜色；内部 `<h2>` 标题与 `<p>` 占位说明。验证：`npm run lint` 与 `npm run build` 通过。
- [x] 1.5 修改 `src/App.tsx`：调用 `useTheme()`，渲染 `<Navigation theme={theme} onToggle={toggleTheme} />` 与 `<main>` 内依次 `<Hero theme={theme} />`、`<PlaceholderSection id="projects" title="项目" description="项目展示即将上线。" />`、`<PlaceholderSection id="contact" title="联系我" description="联系方式即将上线。" />`。验证：`npm run dev` 中导航栏固定在顶部、左名字右三链接 + 主题按钮；页面依次为 Hero、项目、联系我；页面唯一 `h1` 仍为 Hero 名字；主题切换在导航栏按钮上正常工作。

## Phase 2：平滑滚动与锚点定位

- [x] 2.1 在 `src/index.css` 增加 `html { scroll-behavior: smooth; }` 与 `@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }`。验证：`npm run dev` 中点击「项目」/「联系我」平滑滚动到对应 section 且 URL hash 更新；点击「首页」平滑回到顶部；滚动结束后目标 section 顶部位于导航栏下方不被遮挡；在浏览器模拟 `prefers-reduced-motion: reduce` 时点击链接直接跳转无平滑动画；直接打开带 `#contact` 的 URL 时定位到该 section 且不被导航栏遮挡。

## Phase 3：毛玻璃背景与主题适配

- [x] 3.1 在 `Navigation.tsx` 增加滚动状态：`useState(false)` + `useEffect` 挂载时读取 `window.scrollY > 0` 并注册 `scroll` 被动监听（cleanup 移除）；`scrolled` 为 false 时 `bg-transparent`，为 true 时切换为 `bg-white/70 backdrop-blur-md dark:bg-slate-900/70 border-b border-slate-200/60 dark:border-slate-700/60`，无过渡动画。验证：`npm run dev` 中页面顶部导航栏透明无模糊；向下滚动或点击导航链接切换到其他 section 后呈现半透明 + 背景模糊；滚回顶部恢复透明；静置无动画与报错。
- [x] 3.2 主题与对比度验证：在亮/暗两种主题 × 顶部/滚动两种状态下，导航栏品牌名与三个链接的文字对背景的实际对比度均满足 WCAG AA（正文 ≥ 4.5:1）；点击主题按钮后导航栏毛玻璃底色与文字颜色随主题切换；临时让 `backdrop-filter` 不生效（如 DevTools 删除该属性）时半透明底仍可读。验证：逐项符合 `specs/navigation/spec.md` 的「导航栏毛玻璃背景」Scenario。

## Phase 4：响应式、可访问性与最终检查

- [x] 4.1 窄屏与遮挡验证：320px 宽度下导航栏保持单行，品牌名、三个链接与主题按钮完整可见、互不重叠、无横向滚动；链接与主题按钮触控区均不小于 44×44px；320px、横屏矮视口与 200% 缩放下 Hero 文案不被固定导航栏遮挡。验证：逐项符合 `specs/navigation/spec.md` 的「窄屏导航布局」等 Scenario。
- [x] 4.2 可访问性与主题回归验证：页面存在带可访问名称的 `nav` 元素；按 Tab 焦点依次经过「首页」「项目」「联系我」链接与主题切换按钮并显示可见焦点样式；焦点在链接上按 Enter 平滑滚动到对应 section；主题切换的点击、键盘（Enter/Space）、`aria-label`/`aria-pressed`、44×44 触控区、持久化、系统偏好跟随、首屏无闪烁、Canvas 降级均与归档前的 `theme-switching` 行为一致，且滚动离开首屏后按钮仍可见可操作。验证：逐项符合 `specs/theme-switching/spec.md` 与 `specs/navigation/spec.md` 对应 Scenario。
- [x] 4.3 最终检查：运行 `npm run lint` 与 `npm run build`（退出码均为 0）；核对改动文件与 `design.md` 一致（新增 `Navigation.tsx`、`PlaceholderSection.tsx`；修改 `App.tsx`、`Hero.tsx`、`ThemeToggle.tsx`、`index.css`）；未新增第三方依赖（`package.json` 未变）；未删除模板遗留文件（`src/App.css`、`src/assets/*`、`public/icons.svg`）；`vite.config.ts` 未改。

## Workflow follow-up

- 所有 Phase 完成并经主人确认后，归档本变更（`openspec archive add-navigation`）。
