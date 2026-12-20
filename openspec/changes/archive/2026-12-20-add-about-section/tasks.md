# Tasks

> 每个 Phase 结束后必须停止并总结当前阶段的代码变更，等待主人 review 确认后再进入下一个 Phase。

## Phase 1：占位照片与数据

- [x] 1.1 新增本地占位人像 `src/assets/about/photo.svg`（400×400 viewBox 的简洁矢量头像占位图：圆角方形渐变背景 + 头部与肩部轮廓）。验证：文件存在且为合法 SVG，`npm run build` 通过。
- [x] 1.2 新增 `src/data/about.ts`：导出 `photo`（`import` 占位 SVG）、`bio`（3 段占位简介字符串数组）、`brandTag`（`'赋范空间'`）。验证：`npm run build` 通过，三项数据齐全。

## Phase 2：关于我组件与页面接入

- [x] 2.1 新增 `src/components/AboutSection.tsx`：`<section id="about" className="min-h-svh scroll-mt-16 bg-white px-6 py-24 dark:bg-slate-900">`，内含 `mx-auto w-full max-w-5xl`、`<h2>关于我</h2>`、两栏容器 `mt-12 flex flex-col items-center gap-10 md:flex-row md:items-start md:gap-12`（左侧 `<img src={photo} alt="个人照片" loading="lazy">` 带 `aspect-square w-56 shrink-0 rounded-2xl border ... object-cover md:w-72`；右侧简介容器 `w-full min-w-0 flex-1 space-y-4` 渲染 3 段 `<p>` 带 `break-words`），以及内容下方居中的品牌标签胶囊 `<span>`（`rounded-full border ... bg-slate-100 dark:bg-slate-800`）显示 `brandTag`。验证：`npm run lint` 与 `npm run build` 通过。
- [x] 2.2 修改 `src/App.tsx`：在 `<ProjectsSection />` 与 `<PlaceholderSection id="contact" … />` 之间插入 `<AboutSection />`。验证：`npm run dev` 中 `main > section` 顺序为 `#home` → `#projects` → `#about` → `#contact`；`#about` 显示 `h2`「关于我」、照片、3 段简介与品牌标签；无 console error / pageerror。

## Phase 3：布局、照片、内容与主题验证

- [x] 3.1 布局与照片验证：1280px 宽屏下照片在左、简介在右并列；320px 下纵向堆叠（照片在上、简介在下）、无横向滚动；照片带 `loading="lazy"` 与 `alt`，滚动到关于我区后加载成功（`naturalWidth > 0`）；将照片地址置为无效模拟加载失败时，照片占位尺寸保持（`aspect-square`）、`alt` 可读，简介与品牌标签正常、布局不塌陷。验证：符合 `specs/about-section/spec.md` 的「关于我区域位置与布局」「个人照片」Scenario。
- [x] 3.2 内容与主题验证：右侧按顺序显示 3 段独立简介；内容下方显示品牌标签「赋范空间」且 320px 下完整可见；320px 注入超长连续文本时简介换行不溢出；亮/暗主题下简介文字与品牌标签对比度满足 WCAG AA（≥ 4.5:1）；直接访问 `/#about` 定位到关于我区且顶部不被导航栏遮挡；导航栏仍为三项链接（无「关于」链接）。验证：符合「个人简介」「品牌标签」Scenario 与 `navigation` 的「锚点目标 section」Scenario。

## Phase 4：最终检查

- [x] 4.1 最终检查：`npm run lint` 与 `npm run build` 退出码 0；改动文件与 `design.md` 一致（新增 `AboutSection.tsx`、`src/data/about.ts`、`src/assets/about/photo.svg`；修改 `App.tsx`）；`PlaceholderSection` 仍用于 `#contact`；未新增第三方依赖（`package.json` 未变）；未删除模板遗留文件（`src/App.css`、`src/assets/*`、`public/icons.svg`）；`vite.config.ts` 未改；未实现联系表单（out-of-scope）。

## Workflow follow-up

- 所有 Phase 完成并经主人确认后，归档本变更（`openspec archive add-about-section`）。
