# Design

## Context

- 当前页面结构（`src/App.tsx`）：调用 `useTheme` 后仅渲染 `<Hero theme={theme} onToggle={toggleTheme} />`；Hero 是一屏 `min-h-svh` 的 `<section>`，内部依次为渐变层、`ParticleBackground`、遮罩、内容层与 `<ThemeToggle>`。
- `ThemeToggle` 现为 `absolute top-4 right-4 z-20` 的 44×44 圆形按钮；把它移入固定导航栏后，导航栏与 Hero 右上角不再冲突。
- `src/data/profile.ts` 导出 `name`（占位「你的名字」）、`role`、`tagline`；项目无 logo 图片资源（需求确认：左侧显示名字文本）。
- `src/index.css` 已有 `@custom-variant dark`、`:root`/`.dark` 的 `color-scheme` 与 `--hero-*` CSS 变量；Tailwind v4 提供了 `backdrop-blur-*`、`scroll-mt-*` 等工具类。
- 需求确认（主人已拍板）：新增 `#projects`、`#contact` 两个最小占位 section；背景模糊指「导航栏毛玻璃」（页面在顶部透明、滚动/切换后半透明 + backdrop-blur）；主题切换按钮移入导航栏右端。
- 约束（见 `openspec/config.yaml` 与 `CLAUDE.md`）：只用 Tailwind 工具类（禁止内联 style）、函数式组件 TypeScript、文件 PascalCase、`dark:` 前缀、首屏 < 2 秒、不新增依赖。

## Goals / Non-Goals

**Goals:**
- 平滑滚动用原生锚点 + CSS `scroll-behavior` 实现：零 JS 滚动逻辑、原生链接语义与 hash 更新、天然支持键盘 Enter 与 `prefers-reduced-motion` 降级
- 导航栏毛玻璃只由单个滚动布尔状态（`scrollY > 0`）驱动，无动画循环
- 现有主题切换按钮的所有行为（aria-label/aria-pressed、44×44、焦点样式、外观随主题）保持不变，仅位置移到导航栏
- 三个锚点 section 依次排列、各至少一屏高，定位时顶部不被固定导航栏遮挡

**Non-Goals:**
- 不做 scrollSpy / 当前项高亮，不做导航栏随滚动隐藏/显现
- 不做移动端折叠菜单/抽屉
- 不引入路由库或新 CSS 变量体系
- 不为占位 section 填充真实内容

## Decisions

### 1. 页面结构与组件拆分

- `src/App.tsx`：`useTheme()` 仍在 App 持有；渲染 `<Navigation theme={theme} onToggle={toggleTheme} />` + `<main>` 内依次为 `<Hero theme={theme} />`、两个 `<PlaceholderSection>`（`#projects`「项目」、`#contact`「联系我」）。
- 新增 `src/components/Navigation.tsx`：props `{ theme: Theme; onToggle: () => void }`。结构为 `<header className="fixed inset-x-0 top-0 z-40">` 内嵌 `<nav aria-label="主导航">`；左侧 `<span>` 显示 `name`（纯文本，不做链接）；右侧为「首页 / 项目 / 联系我」三个原生 `<a href="#home|#projects|#contact">`，其后渲染 `<ThemeToggle theme={theme} onToggle={onToggle} />`。导航链接数组作为组件内常量 `NAV_LINKS`，不单独建数据文件。
- 新增 `src/components/PlaceholderSection.tsx`：props `{ id: string; title: string; description: string }`，渲染 `min-h-svh` 的 `<section id scroll-mt-16>`，居中显示 `<h2>` 标题与一句占位说明。两个占位 section 复用同一组件，避免重复代码；后续变更可直接替换为真实板块组件。
- `Hero.tsx`：props 由 `{ theme, onToggle }` 收敛为 `{ theme }`（`theme` 仍传给 `ParticleBackground` 以在主题切换时重绘）；移除 `ThemeToggle` 的引入与渲染；`<section>` 增加 `id="home"` 与 `scroll-mt-16`。
- 备选：拆成 `ProjectsSection` + `ContactSection` 两个组件 → 占位阶段无差异，一个参数化组件更简单，否决。

### 2. 平滑滚动：CSS `scroll-behavior` + `scroll-margin-top`

- 在 `src/index.css` 增加：
  ```css
  html {
    scroll-behavior: smooth;
  }
  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }
  }
  ```
- 原生 `<a href="#...">` 点击即平滑滚动并更新 URL 片段；`prefers-reduced-motion: reduce` 下退化为直接跳转；键盘 Enter 激活与焦点样式为浏览器原生行为。
- 固定导航栏高 `h-16`（4rem），每个锚点 section 加 `scroll-mt-16`（`scroll-margin-top: 4rem`），滚动定位后 section 顶部正好位于导航栏下方；直接访问带 `#contact` 的 URL 时浏览器锚点定位同样遵循 `scroll-margin-top`。`#home` 位于文档最顶部，滚到顶部即对齐。
- 备选：JS `onClick` + `preventDefault` + `scrollIntoView({ behavior })` + 手动更新 hash → 代码多、要自行处理 reduced-motion 与 hash，无额外收益，否决。
- SPA 初始加载补充：浏览器解析初始 HTML 时 React 尚未渲染出各锚点 section，原生片段定位无从生效；因此在 `App.tsx` 挂载后的 `useEffect` 中读取 `location.hash`，对对应元素执行 `scrollIntoView({ behavior: 'instant' })`（遵循 `scroll-margin-top` 不被导航栏遮挡；`instant` 不受 CSS `scroll-behavior: smooth` 影响，加载后直接定位）。备选：依赖浏览器原生片段定位 → SPA 下不生效，否决。

### 3. 导航栏毛玻璃：单个滚动布尔状态

- `Navigation` 内 `const [scrolled, setScrolled] = useState(false)`；`useEffect` 挂载时读取一次 `window.scrollY > 0`，并注册 `scroll` 被动监听（`{ passive: true }`），回调 `setScrolled(window.scrollY > 0)`，cleanup 移除监听。布尔值不变时 React 跳过重渲染；无 rAF 循环、无节流定时器。
- 类切换（全 Tailwind，无内联 style）：
  - 基础类：`fixed inset-x-0 top-0 z-40 h-16`；不做过渡动画，滚动状态直接切换类。
  - `scrolled === false`：`bg-transparent`（无 backdrop-blur、无边框）。
  - `scrolled === true`：`bg-white/70 backdrop-blur-md dark:bg-slate-900/70` + 底边分隔线 `border-b border-slate-200/60 dark:border-slate-700/60`。
- 平滑滚动期间 `scroll` 事件持续触发，`scrolled` 随 `scrollY > 0` 即时变为 true，满足「点击切换到其他 section 后出现毛玻璃」。
- 主题配色走既有 `dark:` 前缀方式（与 Hero 文字一致），不新增 CSS 变量。
- 降级：不支持 `backdrop-filter` 的浏览器忽略模糊，仍保留 `bg-white/70` / `dark:bg-slate-900/70` 半透明底，文字可读。
- 备选：IntersectionObserver 哨兵元素 → 对「scrollY > 0」这种简单阈值判断过重，且不直接对应「页面顶部」语义，否决。

### 4. 主题切换按钮迁移

- `ThemeToggle.tsx`：移除定位类 `absolute top-4 right-4 z-20`，成为普通 flex 子项；保留 `inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border ...`、动态 `aria-label`、`aria-pressed`、内联 SVG、`focus-visible` 轮廓与亮/暗外观类。
- `Hero.tsx` 不再渲染 `ThemeToggle`；`Navigation.tsx` 在导航链接之后渲染之。按钮在固定导航栏内，滚动到任意位置都可见可操作（`theme-switching` delta 新增该场景）。

### 5. 导航栏排版与窄屏（320px）

- 内层 `<nav>`：`flex h-full items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6`。
- 品牌名：`text-base font-semibold whitespace-nowrap text-slate-900 sm:text-lg dark:text-slate-50`。
- 链接组：`flex items-center gap-1 sm:gap-2`；每个链接 `inline-flex min-h-11 min-w-11 items-center justify-center rounded-md px-2 text-sm font-medium whitespace-nowrap text-slate-700 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 sm:px-3 sm:text-base dark:text-slate-300 dark:hover:text-slate-50 dark:focus-visible:outline-sky-300`（44×44 触控区、亮/暗对比度与焦点样式和 ThemeToggle 一致）。
- 320px 估算：左右内边距 32 + 品牌名约 64 + 链接组（44+44+58 + 间距 8）+ 间距 8 + 按钮 44 ≈ 302px < 320px，保持单行不换行、无横向滚动。

### 6. 占位 section 样式

- `PlaceholderSection`：`<section id={id} className="flex min-h-svh scroll-mt-16 flex-col items-center justify-center bg-slate-50 px-6 text-center dark:bg-slate-950">`，内部 `<h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50">{title}</h2>` 与 `<p className="mt-4 text-slate-700 dark:text-slate-300">{description}</p>`。
- 占位说明文案由 `App.tsx` 传入：`#projects` →「项目展示即将上线。」，`#contact` →「联系方式即将上线。」。
- 页面唯一 `<h1>` 仍为 Hero 名字，占位 section 用 `<h2>`。

## Risks / Trade-offs

- [固定导航栏遮挡锚点 section 顶部] → 所有锚点 section 加 `scroll-mt-16` 对齐导航栏 `h-16`；任务中验证点击导航与直接访问 `#contact`。
- [导航栏叠加在 Hero 顶部影响文案] → Hero 内容垂直居中且导航栏 `h-16` 较矮，320px 窄屏与矮视口下验证 Hero 文案不被遮挡。
- [半透明导航背景导致文字对比度不足] → 顶部时叠在 Hero 渐变（亮/暗）上，滚动后叠在半透明底上；选 slate-900/50 与 slate-700/300 组合，任务中按 WCAG AA 实测亮/暗 × 顶部/滚动 4 种状态。
- [不支持 `backdrop-filter` 的浏览器] → 仍有 70% 半透明底色，文字可读。
- [`html { scroll-behavior: smooth }` 全局影响] → 仅页内锚点跳转涉及；`prefers-reduced-motion: reduce` 下设为 `auto`；主题切换等不涉及滚动。
- [滚动监听频繁 setIsState] → 仅布尔变化触发重渲染（同值 bail out）；监听为 passive；无 rAF/定时器。
- [主题切换按钮位置变化可能影响既有行为] → 仅移除定位类，aria/触控/外观类全部保留；`theme-switching` delta 已更新「主题切换按钮」需求并新增「滚动后按钮仍可用」场景；任务中回归键盘、触控与持久化。
- [320px 窄屏拥挤或溢出] → 窄屏用较小字号/内边距并缩小间距；任务中在 320px 验证单行、不重叠、无横向滚动。

## Migration Plan

纯前端新增与调整。实施后运行 `npm run lint` 与 `npm run build` 验证；回滚方式为还原 `src/App.tsx`、`src/components/Hero.tsx`、`src/components/ThemeToggle.tsx`、`src/index.css` 并删除新增的 `src/components/Navigation.tsx`、`src/components/PlaceholderSection.tsx`。
