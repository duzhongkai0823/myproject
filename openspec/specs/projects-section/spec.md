# projects-section Specification

## Purpose

定义个人品牌站项目展示区的展示与交互行为：位于 Hero 下方，以卡片网格展示至少 4 个项目，每张卡片包含项目截图、名称、简介与 GitHub 链接，并在鼠标悬停时呈现微特效。

## Requirements

### Requirement: 项目展示区位置与布局

页面 MUST 在 Hero（`#home`）之后提供 `id="projects"` 的项目展示区，位于「联系我」（`#contact`）section 之前。项目展示区 MUST 至少占据一个可见视口高度，内部以卡片网格排列项目卡片：宽屏下为多列网格，窄屏（320px）下为单列且不产生横向滚动。滚动定位到该项目区后，其顶部 MUST 不被固定导航栏遮挡。

#### Scenario: 项目区位于 Hero 下方
- **GIVEN** 用户打开首页
- **WHEN** 用户查看页面内容顺序
- **THEN** `#projects` 项目展示区紧接在 Hero（`#home`）之后、「联系我」（`#contact`）之前

#### Scenario: 卡片网格随视口宽度调整
- **GIVEN** 项目展示区已渲染
- **WHEN** 用户在桌面宽屏与 320px 窄屏之间切换视口宽度
- **THEN** 宽屏下项目卡片以多列网格排列，320px 下为单列排列，各卡片完整可见且页面不产生横向滚动

#### Scenario: 通过锚点定位项目区不被遮挡
- **GIVEN** 用户点击导航「项目」链接或 Hero 的「查看项目」CTA
- **WHEN** 页面定位到 `#projects`
- **THEN** 项目展示区顶部完整可见且位于固定导航栏下方

### Requirement: 项目卡片内容

项目展示区 MUST 展示不少于 4 张项目卡片。每张卡片 MUST 包含：项目截图（`<img>` 元素）、项目名称、项目简介与 GitHub 链接；项目名称 MUST 作为卡片标题（`h3` 级别或以下），GitHub 链接 MUST 指向该项目对应的 GitHub 地址并在新窗口打开。卡片 MUST 展示完整内容，不因长文案溢出或产生横向滚动。

#### Scenario: 展示四张项目卡片
- **GIVEN** 站点包含 4 个项目的数据
- **WHEN** 用户查看项目展示区
- **THEN** 页面显示 4 张项目卡片，每张卡片均包含项目截图、项目名称、项目简介与 GitHub 链接

#### Scenario: 点击 GitHub 链接在新窗口打开
- **GIVEN** 项目卡片包含 GitHub 链接
- **WHEN** 用户点击某张卡片的 GitHub 链接
- **THEN** 该项目 GitHub 地址在新窗口（新标签页）打开，原页面保持不变

#### Scenario: 长文案在窄屏下的边界情况
- **GIVEN** 项目名称或简介包含超长连续文本且视口宽度为 320px
- **WHEN** 用户打开首页并查看项目展示区
- **THEN** 文本在卡片内换行显示，不溢出卡片，不产生横向滚动

### Requirement: 项目截图懒加载

项目卡片中的截图 MUST 使用 `loading="lazy"` 延迟加载，MUST NOT 阻塞首屏渲染；每张截图 MUST 提供描述性的替代文本（`alt`）。截图区域 MUST 预留固定宽高比；当截图加载失败时，卡片 MUST 仍显示替代文本与名称、简介、GitHub 链接，且布局不被破坏。

#### Scenario: 截图不阻塞首屏加载
- **GIVEN** 用户打开首页并停留在 Hero
- **WHEN** 页面完成首屏渲染
- **THEN** 项目截图以 `loading="lazy"` 延迟加载，首屏文案与背景不等待项目截图加载

#### Scenario: 截图加载失败时的边界处理
- **GIVEN** 某张项目截图资源加载失败
- **WHEN** 用户滚动到该卡片
- **THEN** 卡片仍显示替代文本与项目名称、简介、GitHub 链接，卡片布局不被破坏

### Requirement: 卡片悬停微特效

在支持悬停的设备上，鼠标悬停于项目卡片时 MUST 呈现细微动效反馈（卡片轻微上浮、阴影增强、截图轻微缩放，并带平滑过渡）；鼠标移开后 MUST 恢复初始状态。当系统启用 `prefers-reduced-motion: reduce` 时 MUST 禁用位移、缩放与过渡效果。微特效 MUST NOT 引起页面布局抖动或产生横向滚动。

#### Scenario: 悬停时出现微特效
- **GIVEN** 用户在支持鼠标悬停的设备上
- **WHEN** 鼠标移入某张项目卡片
- **THEN** 卡片呈现轻微上浮、阴影增强与截图轻微缩放，动效平滑过渡，页面布局不抖动

#### Scenario: 移开后恢复初始状态
- **GIVEN** 鼠标正悬停在某张项目卡片上
- **WHEN** 鼠标移出该卡片
- **THEN** 卡片恢复初始位置、阴影与截图缩放

#### Scenario: 启用减少动态效果时的边界处理
- **GIVEN** 系统启用 `prefers-reduced-motion: reduce`
- **WHEN** 鼠标悬停在项目卡片上
- **THEN** 不播放位移、缩放或过渡动效，卡片内容保持可读

### Requirement: 卡片可访问性与主题适配

项目展示区的配色 MUST 随亮/暗主题变化，卡片文字与背景的对比度 MUST 在两种主题下均满足 WCAG AA（正文不低于 4.5:1）。每张卡片的 GitHub 链接 MUST 为原生可聚焦元素，可被 Tab 键聚焦并按 Enter 激活，MUST 显示清晰可见的焦点样式，且可触控区域 MUST 不小于 44x44px。

#### Scenario: 亮色与暗色主题下的对比度
- **GIVEN** 当前为亮色或暗色主题
- **WHEN** 用户查看项目展示区
- **THEN** 卡片文字与背景对比度满足 WCAG AA，卡片配色随主题变化

#### Scenario: 键盘操作 GitHub 链接
- **GIVEN** 用户使用键盘操作
- **WHEN** 用户按 Tab 键将焦点移动到某张卡片的 GitHub 链接
- **THEN** 链接显示清晰可见的焦点样式，按 Enter 在新窗口打开该项目 GitHub 地址

#### Scenario: 触控目标尺寸
- **GIVEN** 用户在触屏设备上操作
- **WHEN** 用户点按某张卡片的 GitHub 链接
- **THEN** 该链接的可触控区域不小于 44x44px
