# Design

## Context

- 当前 `src/App.tsx`：`<Navigation>` + `<main>` 内依次 `<Hero theme={theme} />`、`<ProjectsSection />`、`<PlaceholderSection id="contact" …>`。`PlaceholderSection` 为通用占位组件（`min-h-svh scroll-mt-16 bg-slate-50 dark:bg-slate-950`）。
- `ProjectsSection` 为 `<section id="projects" className="min-h-svh scroll-mt-16 bg-slate-50 px-6 py-24 dark:bg-slate-950">`，内部 `mx-auto w-full max-w-5xl`、`<h2>` 标题、卡片网格。
- `App.tsx` 已有 `useEffect`：挂载后按 `location.hash` 对对应元素 `scrollIntoView({ behavior: 'instant' })`——对任意 `id` 生效，天然支持 `#about` 直达。
- `src/index.css` 已有全局 `html { scroll-behavior: smooth }`（含 reduced-motion 降级）与 `@custom-variant dark`。
- `src/assets/` 现有 `projects/project-1..4.svg` 占位截图（Vite 将 < 4KB 的 SVG 内联为 data URL）；无个人照片资源。
- 约束（`openspec/config.yaml` 与 `CLAUDE.md`）：只用 Tailwind 工具类（禁止内联 style）、函数式组件 TypeScript、文件 PascalCase、`dark:` 前缀、**所有图片使用 lazy loading**、首屏 < 2 秒、不新增依赖。
- 需求确认（主人已拍板）：位置为**项目之后、联系我之前**（`#home → #projects → #about → #contact`）；照片用**本地占位图**（后续替换真实照片）；**不新增导航链接**（导航保持三项）；out-of-scope：不做联系我的表单。

## Goals / Non-Goals

**Goals:**
- 纯静态展示：数据集中在 `src/data/about.ts`（照片、3 段简介、品牌标签），组件只负责布局
- 响应式两栏 → 窄屏纵向堆叠（`flex-col` 默认、`md:flex-row` 宽屏），全部用 Tailwind
- 不改现有平滑滚动 / 锚点 / 导航逻辑：`#about` 的直达定位由 `App.tsx` 现有 hash `useEffect` 自动覆盖

**Non-Goals:**
- 不做联系表单（任何输入/提交/校验）
- 不改导航栏（无「关于」链接）、不改 Hero / 项目区 / 主题逻辑
- 不做动画或入场特效
- 不使用真实照片与真实简介文案

## Decisions

### 1. 数据模型：`src/data/about.ts`

- 导出：
  ```ts
  import photoImage from '../assets/about/photo.svg'

  export const photo = photoImage   // 占位人像，由 Vite import 得到的图片 URL
  export const bio: string[] = [    // 3 段占位个人简介
    '第一段：介绍你的身份、专业方向与关注领域，用几句话让访客快速了解你。',
    '第二段：描述你的经历、擅长技能或代表性成果，展示你的专业能力与项目经验。',
    '第三段：分享你的工作理念、兴趣方向或未来目标，让访客感受到你的个性与热情。',
  ]
  export const brandTag = '赋范空间'
  ```
- 与 `profile.ts` 的「按字段导出常量」风格一致；后续替换真实照片与文案只改数据文件与图片文件。

### 2. 占位照片：`src/assets/about/photo.svg`

- 手写 400×400 的简洁矢量人像占位图：圆角方形渐变背景 + 头部圆形与肩部轮廓（抽象头像），整体干净，不依赖外部资源。
- 通过 `src/assets` import 打包；渲染用 `<img loading="lazy">` 与 `alt="个人照片"`。

### 3. 新增 `src/components/AboutSection.tsx`

```tsx
<section id="about" className="min-h-svh scroll-mt-16 bg-white px-6 py-24 dark:bg-slate-900">
  <div className="mx-auto w-full max-w-5xl">
    <h2 className="text-center text-3xl font-bold text-slate-900 dark:text-slate-50">关于我</h2>
    <div className="mt-12 flex flex-col items-center gap-10 md:flex-row md:items-start md:gap-12">
      <img
        src={photo}
        alt="个人照片"
        loading="lazy"
        className="aspect-square w-56 shrink-0 rounded-2xl border border-slate-200 object-cover shadow-sm dark:border-slate-700 md:w-72"
      />
      <div className="w-full min-w-0 flex-1 space-y-4">
        {bio.map((paragraph, index) => (
          <p key={index} className="break-words text-base leading-relaxed text-slate-700 dark:text-slate-300">
            {paragraph}
          </p>
        ))}
      </div>
    </div>
    <div className="mt-12 flex justify-center">
      <span className="inline-flex items-center rounded-full border border-slate-300 bg-slate-100 px-5 py-2 text-sm font-semibold tracking-wide text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
        {brandTag}
      </span>
    </div>
  </div>
</section>
```

- **位置与锚点**：`id="about"`、`min-h-svh`、`scroll-mt-16`，满足 `navigation` 规范锚点目标要求；背景 `bg-white dark:bg-slate-900` 与相邻项目区/联系区（`bg-slate-50 dark:bg-slate-950`）交替区分。
- **两栏布局**：`flex-col items-center`（默认纵向堆叠，照片在 DOM 中在前 → 窄屏照片在上）＋ `md:flex-row md:items-start`（≥768px 左右两栏：左照片定宽 `md:w-72`，右简介 `flex-1 min-w-0`）。
- **照片**：`aspect-square w-56 md:w-72 shrink-0 object-cover` 预留固定宽高比；加载失败时容器尺寸不变，alt 文本显示。
- **简介**：3 段 `<p>` 按序渲染；容器 `min-w-0` + 段落 `break-words` 防止超长连续文本溢出。
- **品牌标签**：内容下方居中胶囊标签（`rounded-full` + 边框 + 背景），文字来自 `brandTag`（「赋范空间」）；`<span>` 纯文本非交互。
- **头部层级**：页面唯一 `h1` 仍为 Hero 名字；本区使用 `h2`「关于我」。
- 备选：照片用 CSS 背景图或外链占位服务 → 无法 `loading="lazy"` / 依赖网络，否决。

### 4. `App.tsx` 接入

- 在 `<ProjectsSection />` 与 `<PlaceholderSection id="contact" … />` 之间插入 `<AboutSection />`；`#contact` 占位与其余结构不变。
- `#about` 锚点直达：现有 `useEffect` 按 `location.hash` 查找元素并 `scrollIntoView({ behavior: 'instant' })`，无需额外代码。

## Risks / Trade-offs

- [320px 窄屏下布局拥挤或长文本溢出] → 默认纵向堆叠、照片定宽 `w-56`（224px < 320px 内容宽）；简介容器 `min-w-0` + `break-words`；任务中在 320px 注入超长文本验证。
- [照片加载失败破坏布局] → `aspect-square` + 固定宽度保证占位；失败时显示 alt，简介与品牌标签不受影响。
- [品牌标签/简介对比度不足] → 采用与既有区块一致的 slate 系列配色（`text-slate-700 dark:text-slate-300`；标签 `text-slate-900 bg-slate-100 dark:text-slate-100 dark:bg-slate-800`），任务中实测 WCAG AA。
- [与相邻 section 边界不明显] → 背景色交替（white/slate-900 vs slate-50/slate-950）区分板块。
- [新增 section 影响既有锚点规范] → 本变更 `navigation` delta 已同步更新「锚点目标 section」需求；直接访问 `#about` 场景纳入任务验证。
- [首屏 < 2 秒目标] → 照片 `loading="lazy"`、组件无 JS 逻辑；图片体积小（SVG 占位），不影响首屏。

## Migration Plan

纯前端新增与调整。实施后运行 `npm run lint` 与 `npm run build` 验证；回滚方式为还原 `src/App.tsx` 并删除 `src/components/AboutSection.tsx`、`src/data/about.ts` 与 `src/assets/about/`。
