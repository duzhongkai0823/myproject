# Tasks

> 每个 Phase 结束后必须停止并总结当前阶段的代码变更，等待主人 review 确认后再进入下一个 Phase。

## Phase 1：主题基础设施

- [x] 1.1 在 `src/index.css` 中添加 `@custom-variant dark (&:where(.dark, .dark *));`、`:root` 与 `.dark` 的 `color-scheme` 设置及主题 CSS 变量（文字、渐变、遮罩、粒子、连线颜色）。验证：`npm run build` 通过，产物 CSS 中同时存在亮色与 `.dark` 选择器规则。
- [x] 1.2 新增 `src/hooks/useTheme.ts`：实现 `Theme = 'light' | 'dark'`、初始值推导（`localStorage['theme']` → `matchMedia('(prefers-color-scheme: dark)')`）、切换时同步 `html.dark` class 与 `localStorage`（`try/catch` 包裹）、未手动选择时监听系统偏好变化并在 cleanup 中移除监听。验证：`npm run lint` 与 `npm run build` 通过，无类型错误。
- [x] 1.3 在 `index.html` 的 `<head>` 中添加同步内联主题初始化脚本（判定顺序与 `useTheme` 一致：存储优先、其次 `matchMedia`，读写包 `try/catch`）。验证：`npm run dev` 后在控制台执行 `localStorage.setItem('theme','dark')` 并刷新，查看 `<html>` 在首屏绘制前即带有 `dark` class，页面不出现亮色闪烁。

## Phase 2：Hero 内容与布局

- [x] 2.1 新增 `src/data/profile.ts`，导出名字、职业、一句话简介的占位文案（`name`、`role`、`tagline`）。验证：`npm run build` 通过，三项文案集中在该文件、未散落在组件中。
- [x] 2.2 新增 `src/components/Hero.tsx`：`<section>` 使用 `relative flex min-h-svh items-center justify-center overflow-hidden`，内容层 `max-w-2xl px-6 text-center`，按顺序渲染 `<h1>` 名字、职业、简介，使用 `text-balance`、`break-words` 与 `dark:` 文字颜色。验证：`npm run dev` 页面全屏居中显示三项文案且只有一个 `h1`；320px 宽度与横屏矮视口下无横向滚动、内容不被裁切。
- [x] 2.3 修改 `src/App.tsx`：引入并渲染 `Hero`，移除 Vite 模板内容及 `App.css`、模板图片的引用（遗留文件不删除）。验证：`npm run lint` 与 `npm run build` 通过，页面只剩 Hero，模板计数器与文档/社区链接消失。

## Phase 3：渐变与静态粒子背景

- [x] 3.1 完善 `src/index.css` 中亮/暗两套 Hero 渐变与遮罩变量，并在 `Hero.tsx` 底层应用 CSS 渐变背景。验证：在 DevTools 中分别给 `<html>` 加/去掉 `dark` class 查看，页面呈现对应主题的渐变配色。
- [x] 3.2 新增 `src/components/ParticleBackground.tsx`：按视口面积生成有上限的粒子（桌面 ≤ 80、窄屏 ≤ 40）并按距离阈值连线；像素尺寸按 `min(devicePixelRatio, 2)` 计算，CSS 尺寸用 Tailwind 类；用 `ResizeObserver` 监听容器尺寸变化重绘；`getContext('2d')` 返回 `null` 时跳过绘制；effect 返回清理函数。验证：`npm run dev` 中粒子点与连线可见并保持静止（静置观察位置不变），缩放窗口后粒子铺满新尺寸且线条清晰，StrictMode 下无重复绘制或报错。
- [x] 3.3 在 `Hero.tsx` 中接入 `ParticleBackground`（`absolute inset-0 pointer-events-none aria-hidden="true"`，位于渐变之上、文案之下），加入静态遮罩层，并把 `theme` 作为 prop 传入以在主题变化时重新读取 CSS 变量重绘。验证：拖选文字与点击不被背景层拦截；刷新加载亮/暗主题时粒子、连线与渐变色匹配，文字对比度满足 WCAG AA（DevTools 取色计算）。

## Phase 4：主题切换按钮与集成验证

- [x] 4.1 新增 `src/components/ThemeToggle.tsx`：`<button type="button">` 位于 `absolute top-4 right-4 z-20`，带动态 `aria-label`（「切换到暗色模式」/「切换到亮色模式」）、`aria-pressed`、`min-h-11 min-w-11` 触控区与内联 SVG 图标，并在 `Hero.tsx` 接入 `theme` 与 `onToggle` props。验证：`npm run lint` 与 `npm run build` 通过；Tab 可聚焦按钮，Enter/Space 可切换主题，按钮名称与状态随主题更新。
- [x] 4.2 在 `src/App.tsx` 中调用 `useTheme`，把 `theme`、`toggleTheme` 传给 `Hero` 并接入 `ParticleBackground` 的 `theme` prop。验证：点击切换按钮后 `<html>` 的 `dark` class、页面配色、渐变与粒子颜色立即更新且文案不跳动；刷新页面后保持上次选择。
- [x] 4.3 主题边界与降级验证：清除 `localStorage['theme']` 后首次访问跟随系统偏好；模拟系统偏好变化；写入非法值或模拟 `localStorage` 异常时回退系统偏好且不报错；暗色用户刷新无亮色闪烁；临时让 `getContext('2d')` 返回 `null` 时渐变与文案仍正常显示。验证：逐项结果符合 `specs/theme-switching/spec.md` 与 `specs/hero-section/spec.md` 中对应 Scenario。
- [x] 4.4 响应式与可访问性验证：检查 320px 窄屏、横屏矮视口、200% 缩放下的换行与滚动；静置观察确认粒子、渐变无任何动画；确认页面只有一个 `h1` 且切换按钮可键盘操作。验证：逐项符合 `specs/hero-section/spec.md` 的布局与背景 Scenario、以及 `specs/theme-switching/spec.md` 的按钮 Scenario。
- [x] 4.5 最终检查：运行 `npm run lint` 与 `npm run build`，核对改动文件与 `design.md` 一致、未新增第三方依赖、未删除模板遗留文件（`src/App.css`、`src/assets/*`、`public/icons.svg`）。验证：两条命令退出码均为 0，改动清单与设计一致。

## Workflow follow-up

- 所有 Phase 完成并经主人确认后，归档本变更（`openspec archive add-hero-section`）。
