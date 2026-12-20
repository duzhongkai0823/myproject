# navigation Specification

## Purpose

定义个人品牌站固定顶部导航栏的展示与交互行为：左侧显示品牌名字，右侧提供「首页」「项目」「联系我」锚点链接与主题切换按钮，点击链接平滑滚动到对应 section，并在滚动或切换后呈现毛玻璃背景。

## Requirements

### Requirement: 固定顶部导航栏

页面 MUST 在顶部显示一个固定定位的导航栏，横跨页面宽度；用户滚动页面时导航栏 MUST 始终停留在视口顶部可见，不随页面内容滚走。

#### Scenario: 导航栏位于视口顶部
- **GIVEN** 用户打开首页
- **WHEN** 页面渲染完成
- **THEN** 导航栏位于视口顶部并横跨整个页面宽度

#### Scenario: 滚动页面后导航栏仍可见
- **GIVEN** 页面内容高度超过视口
- **WHEN** 用户向下滚动页面到任意位置
- **THEN** 导航栏仍停留在视口顶部可见，不随内容滚出视口

### Requirement: 导航栏内容与布局

导航栏 MUST 在左侧显示个人资料中的名字作为品牌标识（纯文本）；右侧 MUST 依次提供「首页」「项目」「联系我」三个导航链接，以及唯一的主题切换按钮。三个导航链接分别指向页面锚点 `#home`、`#projects`、`#contact`，并使用原生链接语义。导航栏 MUST NOT 包含搜索框或下拉菜单入口。

#### Scenario: 展示品牌与导航内容
- **GIVEN** 个人资料包含名字
- **WHEN** 用户打开首页
- **THEN** 导航栏左侧显示名字，右侧依次显示「首页」「项目」「联系我」链接与主题切换按钮

#### Scenario: 导航链接指向对应锚点
- **GIVEN** 导航栏已渲染
- **WHEN** 用户查看各导航链接的目标地址
- **THEN** 「首页」指向 `#home`、「项目」指向 `#projects`、「联系我」指向 `#contact`

### Requirement: 锚点目标 section

页面 MUST 提供四个锚点目标 section：Hero 为 `#home`，其之后 MUST 依次存在 `#projects`（项目展示区）、`#about`（关于我）与 `#contact`（占位 section）。`#projects`、`#about` 与 `#contact` 均 MUST 至少占据一个可见视口高度；`#contact` MUST 显示标题占位内容。滚动定位到任一锚点 section 后，其顶部 MUST 完整可见且不被固定导航栏遮挡。

#### Scenario: 锚点 section 依次存在
- **GIVEN** 用户打开首页
- **WHEN** 用户查看页面内容顺序
- **THEN** 页面依次包含 `#home`（Hero）、`#projects`（项目展示区）、`#about`（关于我）、`#contact` 四个锚点 section，`#projects` 显示项目卡片，`#about` 显示关于我内容，`#contact` 仍显示标题占位文本

#### Scenario: 通过 URL 片段直接访问锚点
- **GIVEN** 用户直接打开带 `#contact` 片段的 URL
- **WHEN** 页面加载完成
- **THEN** 页面定位到 `#contact` section，且其顶部内容不被固定导航栏遮挡

#### Scenario: 通过 URL 片段直接访问项目区
- **GIVEN** 用户直接打开带 `#projects` 片段的 URL
- **WHEN** 页面加载完成
- **THEN** 页面定位到 `#projects` 项目展示区，且其顶部内容不被固定导航栏遮挡

#### Scenario: 通过 URL 片段直接访问关于我区
- **GIVEN** 用户直接打开带 `#about` 片段的 URL
- **WHEN** 页面加载完成
- **THEN** 页面定位到 `#about` 关于我区域，且其顶部内容不被固定导航栏遮挡

### Requirement: 平滑滚动切换

用户点击导航链接时，页面 MUST 平滑滚动到对应 section，并将 URL 片段更新为对应锚点；不点击链接时页面 MUST NOT 自动滚动。当系统启用 `prefers-reduced-motion: reduce` 时，导航 MUST 直接跳转到目标 section，不播放平滑滚动。

#### Scenario: 点击导航链接平滑滚动
- **GIVEN** 用户位于页面顶部
- **WHEN** 用户点击「项目」链接
- **THEN** 页面平滑滚动至 `#projects` section，滚动结束后该 section 顶部位于导航栏下方并完整可见，URL 片段为 `#projects`

#### Scenario: 点击「首页」返回顶部
- **GIVEN** 用户已滚动到页面下方
- **WHEN** 用户点击「首页」链接
- **THEN** 页面平滑滚动回 `#home`（页面顶部）

#### Scenario: 启用减少动态效果时的边界处理
- **GIVEN** 系统启用 `prefers-reduced-motion: reduce`
- **WHEN** 用户点击「联系我」链接
- **THEN** 页面直接跳转到 `#contact` section，不播放平滑滚动动画

### Requirement: 导航栏毛玻璃背景

页面滚动位置为 0（位于顶部）时，导航栏 MUST 为透明背景且不显示背景模糊；页面滚动位置大于 0 或通过锚点切换到其他 section 后，导航栏 MUST 呈现半透明背景与背景模糊（backdrop blur）效果，下方内容透出模糊；滚回顶部后 MUST 恢复透明无模糊。导航栏的配色 MUST 随亮/暗主题变化，文字与背景对比度 MUST 在两种主题下均满足 WCAG AA。浏览器不支持 `backdrop-filter` 时 MUST 降级为半透明背景且内容可读。

#### Scenario: 页面顶部时无模糊背景
- **GIVEN** 页面滚动位置为 0
- **WHEN** 导航栏显示
- **THEN** 导航栏背景透明，不显示背景模糊

#### Scenario: 滚动或切换后出现毛玻璃背景
- **GIVEN** 页面滚动位置为 0
- **WHEN** 用户向下滚动页面或点击导航链接切换到其他 section
- **THEN** 导航栏呈现半透明背景与背景模糊效果，下方内容透出模糊

#### Scenario: 回到顶部恢复透明
- **GIVEN** 页面已滚动到下方且导航栏显示毛玻璃背景
- **WHEN** 用户滚动回页面顶部
- **THEN** 导航栏恢复为透明、无模糊的背景

#### Scenario: 亮色与暗色主题下的外观与对比度
- **GIVEN** 当前为亮色或暗色主题
- **WHEN** 导航栏以顶部或滚动后的任一状态显示
- **THEN** 导航栏配色随主题变化，文字与背景对比度满足 WCAG AA

### Requirement: 导航可访问性

导航栏 MUST 使用 `nav` 语义元素并提供可访问名称；导航链接与主题切换按钮 MUST 为原生可聚焦元素，可被 Tab 键依次聚焦、按 Enter 激活，并显示清晰可见的焦点样式；每个可交互元素的可触控区域 MUST 不小于 44x44px。

#### Scenario: 键盘遍历与激活
- **GIVEN** 用户使用键盘操作
- **WHEN** 用户按 Tab 键在导航栏中依次移动焦点
- **THEN** 焦点依次经过「首页」「项目」「联系我」链接与主题切换按钮，每个元素显示清晰可见的焦点样式；焦点位于「项目」时按 Enter 平滑滚动到 `#projects`

#### Scenario: 触控目标尺寸
- **GIVEN** 用户在触屏设备上操作
- **WHEN** 用户点按任一导航链接或主题切换按钮
- **THEN** 可触控区域不小于 44x44px

### Requirement: 窄屏导航布局

在 320px 宽度等窄视口下，导航栏 MUST 保持单行并完整显示品牌名字、三个导航链接与主题切换按钮；各元素 MUST 互不重叠、不溢出视口，页面 MUST NOT 产生横向滚动。

#### Scenario: 320px 窄屏显示
- **GIVEN** 视口宽度为 320px
- **WHEN** 用户打开首页
- **THEN** 导航栏内品牌名字、三个导航链接与主题切换按钮均在视口内可见且互不重叠，页面不产生横向滚动
