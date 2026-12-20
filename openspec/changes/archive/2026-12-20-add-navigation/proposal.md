# Proposal

## Why

个人品牌站目前只有首屏 Hero，没有全站导航：访客无法快速定位或跳转到页面各板块，主题切换按钮也孤立在 Hero 右上角（离开首屏后不可用）。需要一个固定在页面顶部的导航栏，提供品牌标识、页面锚点导航（首页 / 项目 / 联系我）、平滑滚动切换与毛玻璃背景，并承载主题切换按钮。

## What Changes

- 新增固定顶部导航栏：左侧显示个人名字（复用 `src/data/profile.ts` 的 `name`，项目暂无 logo 资源），右侧依次为导航链接「首页」「项目」「联系我」与主题切换按钮。
- 导航链接指向页面锚点 `#home`、`#projects`、`#contact`；点击链接平滑滚动到对应 section，目标 section 不被固定导航栏遮挡。
- 导航栏毛玻璃背景：页面处于顶部时导航栏透明无模糊；页面滚动或切换到其他 section 后，导航栏显示半透明背景 + 背景模糊（`backdrop-blur`）；回到顶部后恢复透明。
- 为 Hero 增加锚点 `id="home"`；将 Hero 内现有主题切换按钮移入导航栏右端（行为、可访问性不变），Hero 内不再单独渲染该按钮。
- 新增两个最小占位 section：`#projects`、`#contact`，位于 Hero 之后，仅包含标题等占位内容，供导航跳转；内容由后续变更填充。
- 更新 `theme-switching` 规范：「主题切换按钮」需求的位置由「Hero 右上角」改为「顶部导航栏右侧」。
- 无 **BREAKING** 变更。

## Capabilities

### New Capabilities

- `navigation`: 固定顶部导航栏的展示与交互行为：固定定位、左侧品牌名字、右侧导航链接（首页 / 项目 / 联系我）与主题切换按钮位置、点击链接平滑滚动到对应 section、滚动/切换后的毛玻璃背景、锚点目标 section（Hero 与两个占位 section）及窄屏与 reduce-motion 边界处理。

### Modified Capabilities

- `theme-switching`: 「主题切换按钮」需求的位置约束从「Hero 右上角」改为「顶部导航栏右侧（导航链接之后）」；按钮的语义、可访问名称、状态标记、触控尺寸与随主题变化的外观要求保持不变。

## Out of Scope（不做什么）

- 不做搜索（任何形式的站内搜索/搜索框）。
- 不做多级下拉菜单（包括子菜单、折叠菜单、移动端汉堡菜单/抽屉）。
- 不做用户登录与注册（任何账户、鉴权相关功能）。
- 不做滚动时导航项高亮（scrollSpy / active 状态）。
- 不做导航栏随滚动隐藏/显现、滚动进度条等额外动效。
- 不做跨页路由，导航仅为页内锚点跳转。
- 不新增 logo 图片资产，左侧品牌仅显示名字文本。
- 不填充「项目」「联系我」占位 section 的真实内容。
- 不配置 Vite `base` path 与 GitHub Pages 部署（`vite.config.ts` 保持现状）。
- 不删除模板遗留文件（`src/App.css`、`src/assets/*`、`public/icons.svg`）。
- 不新增第三方依赖。

## Impact

- 现有功能影响：
  - `theme-switching`：主题切换按钮从 Hero 右上角移到固定导航栏右端；点击/键盘切换、`aria-label`、`aria-pressed`、44×44 触控区、亮/暗外观与持久化等行为不变，且滚动离开首屏后仍可操作（原有体验改进）。
  - `hero-section`：Hero 新增 `id="home"` 锚点，不再渲染主题切换按钮；Hero 的居中布局、个人信息、渐变与静态粒子背景、粒子和文案对比度等行为不变。固定导航栏叠加在 Hero 顶部，Hero 仍为页面首个内容区域且高度占满视口。
- 代码：新增导航栏组件与占位 section（如 `src/components/Navigation.tsx`、占位 section 组件）；修改 `src/App.tsx`（页面结构：导航栏 + Hero + 占位 section，向导航栏传递 `theme`/`onToggle`）、`src/components/Hero.tsx`（加锚点、移除 `ThemeToggle`）、`src/components/ThemeToggle.tsx`（适配导航栏内布局）、`src/index.css`（导航栏与占位 section 的亮/暗配色变量等）；`src/hooks/useTheme.ts` 逻辑不变。
- 依赖与资源：不新增第三方依赖，不新增图片资源（品牌名为文字，无 lazy loading 涉及）。
- 兼容性：`prefers-reduced-motion: reduce` 时平滑滚动退化为直接跳转；不支持 `backdrop-filter` 的浏览器降级为半透明背景（仍可读）；窄屏下导航保持单行、不产生横向滚动。
- 部署：`vite.config.ts` 与现有 `public/` 资源路径不变；GitHub Pages base path 问题不在本次范围。
