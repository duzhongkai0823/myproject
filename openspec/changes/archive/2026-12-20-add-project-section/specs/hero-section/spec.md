# Spec Delta

## ADDED Requirements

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
