# Spec Delta

## Purpose

定义个人品牌站的基础 SEO 与社交分享元信息行为：设置页面 title 与 description、文档语言与语义化 HTML 结构、Open Graph / Twitter Card 社交分享元标签，并提供 robots.txt 允许搜索引擎索引。

## ADDED Requirements

### Requirement: 页面标题与描述

首页 `<head>` MUST 包含与站点内容一致的 `<title>` 与 `<meta name="description">`，两者 MUST 静态存在于初始 HTML 中、不依赖 JavaScript 执行。`<title>` MUST 标识个人名字与站点类型（如「你的名字｜个人品牌站」），不得保留模板默认值 `my-website`；description MUST 为个人简介文案，非空且不超过 160 字符。

#### Scenario: 页面包含 title 与 description
- **GIVEN** 爬虫或浏览器获取首页 HTML
- **WHEN** 解析 `<head>`
- **THEN** `<title>` 为「你的名字｜个人品牌站」，并存在 `<meta name="description">` 且内容为非空的一句话简介（不超过 160 字符）

#### Scenario: 元信息不依赖 JavaScript 的边界情况
- **GIVEN** 禁用 JavaScript 的爬虫抓取首页
- **WHEN** 检查返回的原始 HTML
- **THEN** `<title>` 与 `<meta name="description">` 已存在于 `<head>` 中

### Requirement: 文档语言与语义结构

`<html>` MUST 声明与页面内容一致的语言（简体中文为 `zh-CN`，不得为 `en`）。页面 MUST 具备语义化结构：带可访问名称的 `nav` 位于 `header` 中、唯一 `main`、内容 `section` 与正确层级的标题（唯一 `h1`，其下为 `h2` / `h3`）、列表使用 `ul`/`li`、项目卡片使用 `article`、图片带 `alt`、交互元素使用原生 `a` / `button`。

#### Scenario: 文档语言声明为简体中文
- **GIVEN** 浏览器或爬虫解析首页
- **WHEN** 检查 `<html>` 元素
- **THEN** `lang` 属性值为 `zh-CN`

#### Scenario: 语义地标与标题层级完整
- **GIVEN** 页面渲染完成
- **WHEN** 检查文档结构
- **THEN** 页面存在唯一 `main`、`header` 内带可访问名称的 `nav`、唯一 `h1`，其余标题按 `h2`、`h3` 层级排列且无跳级，列表与卡片使用 `ul`/`li`/`article`，图片均有 `alt`

### Requirement: 社交分享元标签

首页 `<head>` MUST 包含 Open Graph 元标签（`og:type` 为 `website`、`og:locale` 为 `zh_CN`、`og:title`、`og:description`）与 Twitter Card 元标签（`twitter:card` 为 `summary`、`twitter:title`、`twitter:description`），且全部静态存在于初始 HTML 中。`og:title` 与 `twitter:title` MUST 等于 `<title>`；`og:description` 与 `twitter:description` MUST 等于 `<meta name="description">`。站点没有分享图素材时 MUST NOT 输出空的 `og:image` / `twitter:image` 标签。

#### Scenario: 社交分享元标签齐全且内容一致
- **GIVEN** 社交平台抓取首页 HTML
- **WHEN** 解析 Open Graph 与 Twitter Card 元标签
- **THEN** `og:type=website`、`og:locale=zh_CN`、`og:title`、`og:description`、`twitter:card=summary`、`twitter:title`、`twitter:description` 均存在，且 title / description 内容与 `<title>`、`<meta name="description">` 一致

#### Scenario: 无分享图素材时的边界处理
- **GIVEN** 站点当前没有社交分享图资源
- **WHEN** 检查 `<head>` 中的图片相关元标签
- **THEN** 不存在 `og:image` 与 `twitter:image` 标签（不输出空值），`twitter:card` 为 `summary`

### Requirement: robots.txt

站点 MUST 在根路径提供 `robots.txt`，内容 MUST 允许所有爬虫（含 Googlebot）索引整个站点：包含 `User-agent: *` 与 `Allow: /`，且 MUST NOT 包含任何 `Disallow` 规则。`robots.txt` 在开发服务器与构建产物根目录 MUST 可直接访问（HTTP 200）且内容一致。

#### Scenario: robots.txt 允许 Google 爬虫索引
- **GIVEN** 爬虫请求站点根路径的 `/robots.txt`
- **WHEN** 获取文件内容
- **THEN** 返回 200，内容包含 `User-agent: *` 与 `Allow: /`，且不包含 `Disallow` 规则

#### Scenario: 构建产物包含 robots.txt
- **GIVEN** 执行 `npm run build`
- **WHEN** 检查构建产物目录
- **THEN** 产物根目录存在 `robots.txt`，内容与 `public/robots.txt` 一致
