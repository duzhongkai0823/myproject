# Spec Delta

## MODIFIED Requirements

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
