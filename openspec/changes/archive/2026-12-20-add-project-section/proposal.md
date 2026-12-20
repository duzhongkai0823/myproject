# Proposal

## Why

站点目前只有 Hero 首屏与导航，`#projects` 仍是占位 section：访客看不到作品展示，Hero 也没有引导访客浏览项目的入口。需要把项目区做成真正的卡片式展示区，并在 Hero 增加指向项目区的 CTA 按钮。

## What Changes

- 新增项目展示区（`#projects`，位于 Hero 下方，替换现有占位 `PlaceholderSection id="projects"`）：
  - 响应式卡片网格布局，展示 4 个项目（满足「最少 4 个」）
  - 每个项目卡片包含：项目截图（`<img loading="lazy">`）、项目名称、项目简介、GitHub 链接（新窗口打开）
  - 卡片悬停微特效（轻微上浮 + 阴影增强 + 截图微缩放，`prefers-reduced-motion: reduce` 下禁用）
  - 项目数据集中在 `src/data/projects.ts`（4 条占位数据：名称、简介、占位截图、占位 GitHub 链接）
  - 新增 4 张本地占位 SVG 截图（`src/assets/projects/`，后续可替换为真实截图）
- Hero 新增 CTA 按钮：文案「查看项目」，原生链接 `<a href="#projects">`，位于一句话简介下方（复用现有全局平滑滚动、hash 更新与 reduced-motion 降级）。
- 更新规范：
  - 新增 capability `projects-section`
  - `hero-section`：新增「Hero CTA 按钮」需求
  - `navigation`：「锚点目标 section」需求更新（`#projects` 由占位改为项目展示区，`#contact` 仍为占位）
- 无 **BREAKING** 变更。

## Capabilities

### New Capabilities

- `projects-section`: 项目展示区的展示与交互行为：位于 Hero 下方的 `#projects`、至少 4 张项目卡片、每张卡片的内容（截图、名称、简介、GitHub 链接）、截图 lazy loading、卡片悬停微特效及 reduce-motion 边界、窄屏布局与可访问性。

### Modified Capabilities

- `hero-section`: 新增「Hero CTA 按钮」需求（位于简介下方，文案「查看项目」，指向 `#projects`，点击平滑滚动到项目展示区并更新 URL 片段）。
- `navigation`: 「锚点目标 section」需求更新：`#projects` 由占位 section 改为项目展示区（仍至少一屏高、锚点定位后顶部不被固定导航栏遮挡），`#contact` 保持占位 section。

## Out of Scope（不做什么）

- 不做项目的详情页（任何独立路由、弹窗或展开详情）。
- 不做项目搜索功能。
- 不做项目筛选/分类标签、分页或「加载更多」。
- 不做滚动入场/淡入动画（仅做卡片悬停微特效）。
- 不提供真实项目数据与真实截图（仅占位数据与占位 SVG 截图）。
- 不填充「联系我」占位 section 的真实内容。
- 不修改导航栏结构与链接（「项目」链接已指向 `#projects`）；不改主题切换与 Hero 粒子/渐变背景逻辑。
- 不配置 Vite `base` path 与 GitHub Pages 部署（`vite.config.ts` 保持现状）。
- 不删除模板遗留文件（`src/App.css`、`src/assets/*`、`public/icons.svg`）。
- 不新增第三方依赖。

## Impact

- 现有功能影响：
  - `navigation`：`#projects` 锚点目标由占位 section 变为项目展示区（保留 `id="projects"`、至少一屏高与 `scroll-mt-16`）；导航「项目」链接的平滑滚动、hash 更新与防遮挡行为不变。
  - `hero-section`：Hero 新增 CTA 按钮（简介下方）；Hero 的居中布局、唯一 `h1`、渐变/静态粒子背景、对比度等行为不变。
  - 占位组件 `PlaceholderSection` 仅不再用于 `#projects`（`#contact` 继续使用），组件保留。
- 代码：新增 `src/components/ProjectsSection.tsx`、`src/components/ProjectCard.tsx`、`src/data/projects.ts` 与 4 张占位截图 `src/assets/projects/*.svg`；修改 `src/components/Hero.tsx`（新增 CTA 链接）、`src/App.tsx`（用 `ProjectsSection` 替换 `#projects` 占位）。
- 依赖与资源：不新增第三方依赖；新增 4 张本地 SVG 占位截图（经 `src/assets` import 由 Vite 打包，后续替换为真实截图即可）。
- 兼容性：`prefers-reduced-motion: reduce` 下悬停微特效禁用（无位移、缩放与过渡）；320px 窄屏卡片单列且无横向滚动；图片 `loading="lazy"` 不阻塞首屏（首屏加载 < 2 秒目标不受影响）。
- 部署：`vite.config.ts` 与现有 `public/` 资源路径不变；GitHub Pages base path 问题不在本次范围。
