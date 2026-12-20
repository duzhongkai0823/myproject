# hero-section Specification

## Purpose

定义个人品牌站首屏 Hero 的展示行为：在全屏高度内居中展示名字、职业和一句话简介，以 CSS 渐变底层叠加静态 Canvas 粒子作为背景，并让背景配色随亮/暗主题变化。

## Requirements

### Requirement: 全屏居中的 Hero 区域

Hero MUST 作为页面首个内容区域，高度至少占满当前可见视口；名字、职业和一句话简介作为一组内容在 Hero 内水平与垂直居中。当内容高度超过视口时，Hero MUST 随内容撑高并保持页面可纵向滚动，内容不得被裁切或溢出。

#### Scenario: 桌面视口下居中展示
- **GIVEN** 视口高度足以容纳全部文案
- **WHEN** 用户打开首页
- **THEN** Hero 高度不小于可见视口高度，名字、职业和一句话简介作为整体在 Hero 内水平与垂直居中

#### Scenario: 矮视口或文字放大时不裁切内容
- **GIVEN** 视口高度小于文案所需高度（如横屏手机或浏览器放大到 200%）
- **WHEN** 用户打开首页
- **THEN** Hero 高度随内容撑开，全部文案完整可见，页面可纵向滚动，不出现内容被裁切

### Requirement: 个人信息展示

Hero MUST 按「名字、职业、一句话简介」的顺序展示三项内容；名字 MUST 是页面唯一的一级标题（`h1`），职业与简介为独立文本。文案超出容器宽度时 MUST 在内容区域内换行，不得产生横向滚动。

#### Scenario: 展示三项个人信息
- **GIVEN** 资料中包含名字、职业和一句话简介
- **WHEN** 用户打开首页
- **THEN** 页面按顺序显示名字（页面唯一的 `h1`）、职业、一句话简介

#### Scenario: 长文案在窄屏下的边界情况
- **GIVEN** 名字或简介包含超长连续文本且视口宽度为 320px
- **WHEN** 用户打开首页
- **THEN** 文本在内容区域内换行显示，不溢出 Hero，不产生横向滚动条

### Requirement: CSS 渐变与静态粒子背景

Hero 背景 MUST 由铺满 Hero 的 CSS 渐变底层与叠加其上的 Canvas 粒子层组成，粒子层绘制分散的粒子点及邻近粒子间的连线。粒子与连线 MUST 只绘制一次并保持静止，不随时间运动；渐变 MUST 为静态，不播放流动或位移动画。粒子层 MUST NOT 拦截鼠标、触摸事件或遮挡文案。

#### Scenario: 背景分层显示
- **GIVEN** 用户打开首页
- **WHEN** Hero 渲染完成
- **THEN** 渐变底层铺满整个 Hero，粒子点与连线叠加在渐变之上、文案之下可见

#### Scenario: 背景保持静止
- **GIVEN** 用户打开首页并停留在 Hero
- **WHEN** 经过任意时长
- **THEN** 粒子与连线的位置保持不变，渐变与粒子均无动画效果

#### Scenario: 背景不阻挡交互
- **GIVEN** 粒子层覆盖整个 Hero
- **WHEN** 用户在背景区域拖选文字或点击
- **THEN** 交互作用于文案层，粒子层不捕获鼠标或触摸事件

#### Scenario: 视口尺寸变化
- **GIVEN** 用户已打开首页
- **WHEN** 用户调整窗口大小或旋转设备
- **THEN** 粒子层按新的 Hero 尺寸重新绘制，粒子覆盖区域与 Hero 一致且线条清晰不模糊

### Requirement: 背景随主题变化

Hero 背景 MUST 在亮色与暗色主题下分别使用对应的渐变配色及粒子、连线颜色；主题切换后背景 MUST 立即更新且无需刷新页面。文案与背景的对比度 MUST 在两种主题下均满足 WCAG AA（正文不低于 4.5:1，大号标题不低于 3:1）。

#### Scenario: 亮色主题背景
- **GIVEN** 当前为亮色主题
- **WHEN** Hero 显示
- **THEN** 背景使用亮色渐变与粒子配色，文案对比度满足 WCAG AA

#### Scenario: 暗色主题背景
- **GIVEN** 当前为暗色主题
- **WHEN** Hero 显示
- **THEN** 背景使用暗色渐变与粒子配色，文案对比度满足 WCAG AA

#### Scenario: 运行时切换主题
- **GIVEN** Hero 正在显示
- **WHEN** 用户切换亮/暗主题
- **THEN** 渐变与粒子颜色立即更新为对应主题配色，Hero 文案位置不跳动

### Requirement: 首屏渲染与降级

Hero 文案与渐变背景 MUST 在页面加载后立即可见，不等待异步数据或图片加载，也不依赖粒子绘制完成。当浏览器不支持 Canvas 或粒子层初始化失败时，渐变背景与全部文案 MUST 仍正常显示。

#### Scenario: 首屏文案不等待粒子绘制
- **GIVEN** 页面正在加载
- **WHEN** 页面完成首次渲染
- **THEN** 文案与渐变背景已可见，粒子层在之后绘制完成且不阻塞文案显示

#### Scenario: Canvas 不可用时降级
- **GIVEN** 浏览器不支持 Canvas 或粒子层初始化失败
- **WHEN** 用户打开首页
- **THEN** CSS 渐变背景与全部文案正常显示，页面不出现报错中断

### Requirement: Hero CTA 按钮

Hero MUST 在一句话简介下方提供一个原生链接样式的 CTA 按钮，文案为「查看项目」，指向项目展示区锚点 `#projects`。CTA MUST 可被键盘聚焦并显示清晰可见的焦点样式，点击或按 Enter 激活后 MUST 平滑滚动到项目展示区并将 URL 片段更新为 `#projects`；启用 `prefers-reduced-motion: reduce` 时 MUST 直接跳转，不播放平滑滚动。CTA 文字与背景对比度 MUST 在亮/暗主题下均满足 WCAG AA；320px 窄屏下 CTA MUST 完整显示且不产生横向滚动。

#### Scenario: 点击 CTA 跳转到项目展示区
- **GIVEN** 用户位于页面顶部（Hero 可见）
- **WHEN** 用户点击 CTA 按钮「查看项目」
- **THEN** 页面平滑滚动到 `#projects` 项目展示区，滚动结束后项目区顶部位于固定导航栏下方并完整可见，URL 片段为 `#projects`

#### Scenario: 键盘聚焦并激活 CTA
- **GIVEN** 用户使用键盘操作
- **WHEN** 用户按 Tab 将焦点移至 CTA 按钮并按 Enter
- **THEN** CTA 显示清晰可见的焦点样式，页面平滑滚动到 `#projects`

#### Scenario: 启用减少动态效果时的边界处理
- **GIVEN** 系统启用 `prefers-reduced-motion: reduce`
- **WHEN** 用户点击 CTA 按钮「查看项目」
- **THEN** 页面直接跳转到 `#projects`，不播放平滑滚动动画
