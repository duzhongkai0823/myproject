# Tasks

> 每个 Phase 结束后必须停止并总结当前阶段的代码变更，等待主人 review 确认后再进入下一个 Phase。

## Phase 1：项目数据与占位截图资源

- [x] 1.1 新增 4 张本地占位 SVG 截图：`src/assets/projects/project-1.svg` ~ `project-4.svg`（800×500 viewBox，模拟浏览器窗口：顶部窗口条 + 内容色块 + 项目名称文本，4 张配色各异）。验证：4 个文件存在且为合法 SVG，`npm run build` 直接打包通过。
- [x] 1.2 新增 `src/data/projects.ts`：导出 `Project` 类型（`id`、`name`、`description`、`image`、`githubUrl`）与 `projects` 数组（4 条占位数据，名称如「个人品牌站」「数据可视化面板」「任务管理应用」「开源工具库」，`description` 为一句简介，`image` 通过 `import` 引入 4 张占位 SVG，`githubUrl` 为占位地址 `https://github.com/your-name/<id>`）。验证：`npm run build` 通过，4 条数据齐全且字段完整。

## Phase 2：项目展示区组件与接入

- [x] 2.1 新增 `src/components/ProjectCard.tsx`：props `{ project: Project }`；`<article>` 卡片容器 `group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-200 ease-out hover:shadow-lg motion-safe:hover:-translate-y-1 motion-reduce:transition-none dark:border-slate-800 dark:bg-slate-900`；`aspect-video` 截图容器内 `<img src={project.image} alt={`${project.name} 项目截图`} loading="lazy" className="h-full w-full object-cover transition duration-200 ease-out motion-safe:group-hover:scale-105 motion-reduce:transition-none" />`；`<h3>` 名称（`break-words`）、`<p>` 简介（`break-words`）；GitHub 链接 `<a href={project.githubUrl} target="_blank" rel="noopener noreferrer">`（`min-h-11 min-w-11`、`focus-visible` 轮廓、`text-sky-700 dark:text-sky-300` 配色、内联外链 SVG 图标 `aria-hidden="true"`）。验证：`npm run lint` 与 `npm run build` 通过。
- [x] 2.2 新增 `src/components/ProjectsSection.tsx`：`<section id="projects" className="min-h-svh scroll-mt-16 bg-slate-50 px-6 py-24 dark:bg-slate-950">`，内部 `mx-auto w-full max-w-5xl` 容器、`<h2>项目</h2>`、`<ul className="mt-12 grid gap-6 sm:grid-cols-2">` 渲染 4 个 `<ProjectCard project={project} />`（外层 `<li className="min-w-0">`）。验证：`npm run lint` 与 `npm run build` 通过。
- [x] 2.3 修改 `src/App.tsx`：用 `<ProjectsSection />` 替换 `<PlaceholderSection id="projects" … />`，保留 `#contact` 占位。验证：`npm run dev` 中 Hero 下方依次显示项目展示区（4 张卡片，各含截图、名称、简介、GitHub 链接）与联系我占位；section 顺序为 `#home` → `#projects` → `#contact`；页面唯一 `h1` 仍为 Hero 名字、卡片名称为 `h3`；无 console error / pageerror。

## Phase 3：Hero CTA 按钮

- [x] 3.1 修改 `src/components/Hero.tsx`：在简介 `<p>` 之后新增原生链接 `<a href="#projects">查看项目</a>`（`mt-8 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-slate-900 px-6 text-sm font-medium text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 sm:text-base dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-200 dark:focus-visible:outline-sky-300`）。验证：`npm run lint` 与 `npm run build` 通过；`npm run dev` 中 CTA 位于简介下方居中显示；点击后平滑滚动到 `#projects`（顶部位于导航栏下方）、URL hash 为 `#projects`；键盘 Tab 可聚焦并显示焦点样式、Enter 触发滚动；模拟 `prefers-reduced-motion: reduce` 时直接跳转无平滑动画。

## Phase 4：响应式、可访问性与最终检查

- [x] 4.1 卡片悬停微特效验证：悬停某张卡片时卡片产生垂直位移（约 -4px）、阴影增强、截图轻微缩放，移开后恢复；模拟 `prefers-reduced-motion: reduce` 时悬停无位移、无缩放、无过渡；悬停不引起横向滚动或布局抖动。验证：符合 `specs/projects-section/spec.md` 的「卡片悬停微特效」Scenario。
- [x] 4.2 懒加载、对比度与可访问性验证：4 张截图均带 `loading="lazy"`，滚动到项目区后全部加载成功（`naturalWidth > 0`）；卡片名称、简介与 GitHub 链接在亮/暗主题下对比度满足 WCAG AA（正文 ≥ 4.5:1）；Tab 可聚焦 GitHub 链接并显示可见焦点样式，链接带 `target="_blank"` 与 `rel="noopener noreferrer"`，可触控区域 ≥ 44×44px。验证：符合「项目截图懒加载」「卡片可访问性与主题适配」Scenario。
- [x] 4.3 响应式与边界验证：320px 下项目区卡片单列、无横向滚动；注入超长连续项目名/简介在 320px 下于卡片内换行不溢出；640px 及以上为两列网格；`#projects` 高度 ≥ 视口高度；直接访问 `/#projects` 定位到项目区且不被导航栏遮挡；截图加载失败（临时将图片请求置为失败）时卡片布局不塌陷、alt 文本可读。验证：符合「项目展示区位置与布局」「项目卡片内容」Scenario 与 `navigation` 的「锚点目标 section」Scenario。
- [x] 4.4 最终检查：`npm run lint` 与 `npm run build` 退出码 0；改动文件与 `design.md` 一致（新增 `ProjectsSection.tsx`、`ProjectCard.tsx`、`src/data/projects.ts`、`src/assets/projects/*.svg`；修改 `App.tsx`、`Hero.tsx`）；未新增第三方依赖（`package.json` 未变）；未删除模板遗留文件（`src/App.css`、`src/assets/*`、`public/icons.svg`）；`vite.config.ts` 未改。

## Workflow follow-up

- 所有 Phase 完成并经主人确认后，归档本变更（`openspec archive add-project-section`）。
