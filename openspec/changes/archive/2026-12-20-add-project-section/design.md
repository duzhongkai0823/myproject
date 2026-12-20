# Design

## Context

- 当前 `src/App.tsx`：`<Navigation>` + `<main>` 内 `<Hero theme={theme} />`、`<PlaceholderSection id="projects" …>`（`#projects` 占位）、`<PlaceholderSection id="contact" …>`。`PlaceholderSection` 为通用占位组件（`min-h-svh scroll-mt-16`）。
- `src/components/Hero.tsx`：`section#home` 内为居中内容层（`h1` 名字、`p` 职业、`p` 简介），无 CTA 元素；props 为 `{ theme }`。
- `src/index.css` 已有 `html { scroll-behavior: smooth }`（含 `prefers-reduced-motion: reduce` 降级）、`@custom-variant dark` 与 `--hero-*` 变量；全局平滑滚动与 hash 更新已就绪。
- `src/assets/` 目前仅有模板遗留图片；无项目截图资源。`src/data/profile.ts` 存放占位个人资料。
- 约束（`openspec/config.yaml` 与 `CLAUDE.md`）：只用 Tailwind 工具类（禁止内联 style）、函数式组件 TypeScript、文件 PascalCase、`dark:` 前缀、**所有图片使用 lazy loading**、首屏 < 2 秒、不新增依赖。
- 需求确认（主人已拍板）：Hero 无 CTA → **新增 CTA 按钮**（「查看项目」→ `#projects`）；「项目的见解」= **项目简介/描述**；截图用 **本地占位 SVG**；`#projects` 占位由真实项目展示区替换（`#contact` 保持占位）。

## Goals / Non-Goals

**Goals:**
- 纯静态数据渲染项目区：数据集中在 `src/data/projects.ts`，组件只负责展示
- 悬停微特效仅用 Tailwind（`group-hover` / `hover` + `transition`），并在 `prefers-reduced-motion: reduce` 下完全禁用位移、缩放与过渡
- 截图本地化：4 张手写 SVG 占位图经 `src/assets/projects/` 由 Vite 打包（哈希文件名，后续替换真实截图不影响代码结构），全部 `loading="lazy"`
- Hero CTA 复用既有全局平滑滚动：原生 `<a href="#projects">`，零 JS 滚动逻辑

**Non-Goals:**
- 不做项目详情页、搜索、筛选、分页
- 不做滚动入场/淡入动画（仅悬停微特效）
- 不改导航栏、主题切换、粒子/渐变背景逻辑
- 不填充 `#contact` 占位内容

## Decisions

### 1. 数据模型：`src/data/projects.ts`

- 导出 `Project` 类型与 `projects` 数组（4 条占位数据）：
  ```ts
  export type Project = {
    id: string
    name: string
    description: string
    image: string      // 由 Vite import 得到的图片 URL
    githubUrl: string
  }
  ```
- 占位内容：4 个示例项目（如「个人品牌站」「数据可视化面板」「任务管理应用」「开源工具库」），`description` 为一句项目简介；`githubUrl` 为占位地址（`https://github.com/your-name/<id>`）；截图通过 `import project1Image from '../assets/projects/project-1.svg'` 等引入，写法与现有 `src/assets` 资源一致。
- 备选：数据内联在组件中 → 数据与展示耦合、后续替换真实数据要改组件，否决。

### 2. 占位截图：`src/assets/projects/project-1.svg` ~ `project-4.svg`

- 每个文件手写一个 800×500（16:10）的 SVG「截图」占位图：模拟浏览器窗口（顶部窗口条 + 内容色块 + 项目名称文本），4 张使用不同的配色区分。
- 渲染时容器固定 `aspect-video`（16:9）并 `object-cover`，图片加载前后不产生布局跳动。

### 3. 组件拆分

- 新增 `src/components/ProjectsSection.tsx`：
  ```tsx
  <section id="projects" className="min-h-svh scroll-mt-16 bg-slate-50 px-6 py-24 dark:bg-slate-950">
    <div className="mx-auto w-full max-w-5xl">
      <h2 className="text-center text-3xl font-bold text-slate-900 dark:text-slate-50">项目</h2>
      <ul className="mt-12 grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <li key={project.id} className="min-w-0">
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </div>
  </section>
  ```
  - `id="projects"`、`min-h-svh`、`scroll-mt-16` 满足 `navigation` 规范的锚点目标要求；背景色与 `PlaceholderSection` 一致（`bg-slate-50 dark:bg-slate-950`）。
  - `<ul>/<li>` 列表语义；`sm:grid-cols-2` 在 ≥640px 为两列、以下单列；`min-w-0` 防止网格项被超长连续文本撑宽。
- 新增 `src/components/ProjectCard.tsx`（props `{ project: Project }`），渲染 `<article>`：
  - 卡片容器：`group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-200 ease-out hover:shadow-lg motion-safe:hover:-translate-y-1 motion-reduce:transition-none dark:border-slate-800 dark:bg-slate-900`
    - 悬停：轻微上浮（`-translate-y-1`）仅在 `motion-safe:` 下生效；阴影增强 `hover:shadow-lg`；`motion-reduce:transition-none` 在 reduce 下禁用过渡。位移仅垂直方向，不引起横向滚动。
  - 截图容器：`aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800`，内为 `<img src={project.image} alt={`${project.name} 项目截图`} loading="lazy" className="h-full w-full object-cover transition duration-200 ease-out motion-safe:group-hover:scale-105 motion-reduce:transition-none" />`。
    - 加载失败时容器保持 `aspect-video` 尺寸并显示 alt 文本，布局不塌陷。
  - 内容区：`flex flex-1 flex-col p-5`；`<h3 className="break-words text-lg font-semibold text-slate-900 dark:text-slate-50">{project.name}</h3>`；`<p className="mt-2 flex-1 break-words text-sm text-slate-700 dark:text-slate-300">{project.description}</p>`。
  - GitHub 链接：`<a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 self-start rounded-md px-3 text-sm font-medium text-sky-700 hover:text-sky-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:text-sky-300 dark:hover:text-sky-200 dark:focus-visible:outline-sky-300">GitHub<svg aria-hidden="true" …外链图标… /></a>`（44×44 触控区、亮/暗对比度 AA、内联 SVG 外链箭头，不引入图标库）。
  - 备选：卡片整体可点击 → 项目无详情页（out-of-scope），整卡不可点，仅 GitHub 链接可交互，否决整卡链接。

### 4. Hero CTA 按钮

- `Hero.tsx` 内容层在简介 `<p>` 之后新增原生链接：
  ```tsx
  <a
    href="#projects"
    className="mt-8 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-slate-900 px-6 text-sm font-medium text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 sm:text-base dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-200 dark:focus-visible:outline-sky-300"
  >
    查看项目
  </a>
  ```
- 位于居中内容组内（`text-center` 下 `inline-flex` 自动水平居中）；原生锚点复用全局 `scroll-behavior: smooth`、hash 更新与 reduced-motion 降级，零 JS。
- 白字 `slate-900` 底（亮色）/ 深字 `slate-50` 底（暗色），对比度与焦点轮廓均满足 AA。

### 5. `App.tsx` 接入

- 用 `<ProjectsSection />` 替换 `<PlaceholderSection id="projects" … />`；`#contact` 占位保持不变；`PlaceholderSection.tsx` 保留（继续用于 `#contact`）。

## Risks / Trade-offs

- [reduced-motion 下 hover 位移/缩放仍生效] → 位移与缩放仅挂在 `motion-safe:` 变体下，`motion-reduce:transition-none` 禁用过渡；任务中在模拟 `prefers-reduced-motion: reduce` 下验证计算样式（无 transform/scale/过渡）。
- [悬停位移引起横向滚动或布局抖动] → 仅垂直位移（`-translate-y-1`）；移动端单列；任务中验证无横向滚动且滚动条不抖动。
- [图片加载前布局跳动/加载失败] → `aspect-video` 固定占位 + `object-cover`；失败时保持尺寸显示 alt。
- [320px 窄屏长文本溢出卡片或撑破网格] → 网格项与卡片 `min-w-0`，名称/简介 `break-words`；任务中注入超长连续文本验证。
- [GitHub 链接对比度不足] → 采用 `sky-700`（亮）/ `sky-300`（暗）并实测对比度 ≥ 4.5:1。
- [Hero 增加 CTA 后矮视口内容溢出] → 现有 Hero 「内容超出时随内容撑高并可滚动」规则仍适用；任务中在 320px 与矮视口下验证 CTA 完整可见。
- [首屏 < 2 秒目标] → 项目区图片全部 `loading="lazy"`、组件无 JS 逻辑，不影响首屏（Hero 仍在最上方）。

## Migration Plan

纯前端新增与调整。实施后运行 `npm run lint` 与 `npm run build` 验证；回滚方式为还原 `src/App.tsx`、`src/components/Hero.tsx` 并删除 `src/components/ProjectsSection.tsx`、`src/components/ProjectCard.tsx`、`src/data/projects.ts` 与 `src/assets/projects/`。
