# Proposal

## Why

站点已有 Hero、项目展示区与占位的联系区，但缺少介绍本人的「关于我」板块：访客无法了解主人是谁，也看不到品牌标识「赋范空间」。需要新增「关于我」区域，以个人照片 + 3 段个人简介 + 品牌标签的形式呈现个人形象与品牌信息。

## What Changes

- 新增「关于我」区域（`id="about"`，位于项目展示区 `#projects` 之后、联系我 `#contact` 之前）：
  - 宽屏下左右两栏：左侧个人照片（本地占位图，`<img loading="lazy">`），右侧 3 段个人简介；窄屏（<768px，含 320px）下纵向堆叠（照片在上、简介在下）
  - 照片与简介内容下方展示品牌标签「赋范空间」
  - 区域顶部提供二级标题「关于我」，至少占据一个可见视口高度并支持锚点定位不被固定导航栏遮挡
  - 内容集中在 `src/data/about.ts`（照片、3 段占位简介、品牌标签）；新增本地占位人像 SVG `src/assets/about/photo.svg`
- 更新规范：
  - 新增 capability `about-section`
  - `navigation`：「锚点目标 section」需求更新（锚点目标 section 由三个变为四个，新增 `#about`，位于 `#projects` 与 `#contact` 之间）
- 导航栏保持不变（不新增「关于」链接）。
- 无 **BREAKING** 变更。

## Capabilities

### New Capabilities

- `about-section`: 「关于我」区域的展示行为：位于项目展示区与联系我区之间的 `#about`、左侧个人照片（懒加载）与右侧 3 段简介的响应式布局、下方品牌标签「赋范空间」、主题适配与边界处理（窄屏、长文本、照片加载失败）。

### Modified Capabilities

- `navigation`: 「锚点目标 section」需求更新：锚点目标 section 由三个变为四个，`#about`（关于我）位于 `#projects` 与 `#contact` 之间，仍至少占据一个可见视口高度且锚点定位后顶部不被固定导航栏遮挡。

## Out of Scope（不做什么）

- 不做联系我的表单（任何输入框、提交按钮、表单校验或后端提交）。
- 不填充「联系我」占位 section 的真实内容（仍为占位，不含表单）。
- 不修改导航栏（不新增「关于」导航链接，导航仍为「首页 / 项目 / 联系我」三项 + 主题切换按钮）。
- 不使用真实照片与真实个人简介（仅本地占位人像与 3 段占位文案）。
- 不做任何动画或入场特效（仅静态展示）。
- 不修改 Hero、项目展示区、主题切换与粒子背景逻辑。
- 不配置 Vite `base` path 与 GitHub Pages 部署（`vite.config.ts` 保持现状）。
- 不删除模板遗留文件（`src/App.css`、`src/assets/*`、`public/icons.svg`）。
- 不新增第三方依赖。

## Impact

- 现有功能影响：
  - `navigation`：锚点目标 section 由 3 个变为 4 个（`#about` 插入 `#projects` 与 `#contact` 之间）；导航链接指向的 `#home` / `#projects` / `#contact` 平滑滚动、hash 更新、毛玻璃背景与窄屏布局等行为不变；`App.tsx` 现有的 `location.hash` 定位逻辑天然支持 `#about` 直达。
  - `projects-section`：`#projects` 仍紧接 Hero 之后（不变）；其下方依次为 `#about` 与 `#contact` 占位，「位于 `#contact` 之前」的约束仍成立。
  - 占位组件 `PlaceholderSection` 仅继续用于 `#contact`。
- 代码：新增 `src/components/AboutSection.tsx`、`src/data/about.ts`、`src/assets/about/photo.svg`；修改 `src/App.tsx`（在 `<ProjectsSection />` 与 `#contact` 占位之间插入 `<AboutSection />`）。
- 依赖与资源：不新增第三方依赖；新增 1 张本地占位人像 SVG（经 `src/assets` import 由 Vite 打包，后续替换真实照片即可）。
- 兼容性：照片 `loading="lazy"` 不阻塞首屏；320px 窄屏纵向堆叠且无横向滚动；亮/暗主题下文字与背景对比度满足 WCAG AA。
- 部署：`vite.config.ts` 与现有 `public/` 资源路径不变；GitHub Pages base path 问题不在本次范围。
