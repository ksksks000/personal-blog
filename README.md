# 小岛手记

一个手绘涂鸦风的个人博客，基于 [Astro](https://astro.build/) 构建，内容全部来自 Markdown 文件。

网站包含「小作品」「文字碎片」「镜头日记」「会动的画面」四个栏目。首页、分类列表、内容数量、详情页和右侧目录都在构建时自动生成，写一篇新的 Markdown 文件就能发布一篇新内容，不需要手动改链接、统计或导航。

- 线上地址：<https://ksksks000.github.io/personal-blog/>
- 仓库地址：<https://github.com/ksksks000/personal-blog>

## 功能特点

- **Markdown 内容管理**：每篇内容是一个 `.md` 文件，支持标题、日期、简介、标签、草稿等字段，构建时自动校验字段格式。
- **自动生成页面**：首页内容流、四个分类列表、详情页、右侧目录（由正文的 `##` 和 `###` 标题自动生成）以及各栏目的内容数量。
- **分类筛选**：首页可按栏目筛选内容，支持滚动显现动效和回到顶部按钮。
- **草稿模式**：`draft: true` 的内容不会出现在公开列表中，也不会生成详情页。
- **手绘风格界面**：纸色背景、手写标题、双栏布局，适配桌面和移动端。
- **自定义配置**：网站名、作者、自我介绍、头像、便签和 GitHub 地址集中在一个配置文件里。
- **自动部署**：推送到 `main` 分支后由 GitHub Actions 自动构建并发布到 GitHub Pages。

## 技术栈

- [Astro](https://astro.build/) 7（静态站点生成）
- Markdown 内容集合（`astro:content`）
- 原生 CSS 与 JavaScript，无前端框架
- GitHub Actions + GitHub Pages 自动部署

## 环境要求

- Node.js 24 LTS（`package.json` 要求 `>=22.23.4`，与部署环境保持一致建议使用 24）
- npm

## 快速开始

在仓库根目录执行：

```bash
npm ci
npm run dev
```

打开浏览器访问终端给出的地址，默认是 <http://localhost:4321/personal-blog/>。修改内容或样式后页面会自动更新。

> 现在内容是构建生成的，不能再像旧版那样直接双击 HTML 文件预览。

其他可用命令：

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动本地开发服务器，默认监听 `127.0.0.1` |
| `npm run build` | 构建生产版本，输出到 `dist/` |
| `npm run preview` | 在本地预览构建结果 |
| `npm run new -- <类型> <英文文件名> <标题>` | 创建一篇新的内容草稿 |

## 项目结构

```text
.
├─ .github/workflows/deploy.yml   # GitHub Pages 自动部署工作流
├─ public/
│  └─ assets/character.png        # 首页头像（public 下的文件按原路径访问）
├─ scripts/
│  └─ new-content.mjs             # 新增内容命令的实现
├─ src/
│  ├─ components/Header.astro     # 首页 / 详情页顶部导航
│  ├─ config.ts                   # 网站名、作者、简介、头像等个人信息
│  ├─ content.config.ts           # 内容集合与字段校验规则
│  ├─ content/                    # 所有内容（Markdown）
│  │  ├─ articles/                # 文字碎片
│  │  ├─ projects/                # 小作品
│  │  ├─ images/                  # 镜头日记
│  │  └─ videos/                  # 会动的画面
│  ├─ layouts/Layout.astro        # 页面公共外壳（head、样式引入）
│  ├─ lib/content.ts              # 栏目定义、内容查询与链接生成
│  ├─ pages/
│  │  ├─ index.astro              # 首页
│  │  ├─ collections/[category].astro        # 分类列表页
│  │  └─ posts/[category]/[...id].astro      # 详情页
│  ├─ scripts/                    # 前端交互（筛选、动效、目录）
│  └─ styles/                     # 样式文件
├─ astro.config.mjs               # 站点地址、部署子路径等 Astro 配置
└─ package.json
```

## 修改个人信息

编辑 `src/config.ts`：

```ts
export const siteConfig = {
  name: '小岛手记',
  author: '你的名字',
  bio: ['保持好奇，偶尔发呆。', '这里留给我的自我介绍，和那些想分享的故事。'],
  avatar: 'assets/character.png',
  avatarCaption: '一些想法，在这里生长。',
  note: '作品、文字、照片和视频，都是生活留下的小小脚印。',
  about: '一个收集想法和日常的个人角落。名字、介绍和联系方式，待补充。',
  github: 'https://github.com/ksksks000/personal-blog',
};
```

- `name`：网站名，显示在标题和导航中。
- `author`、`bio`、`avatarCaption`：首页展示的作者名、自我介绍和头像说明。
- `avatar`：头像路径，文件放在 `public/` 下（默认 `public/assets/character.png`）。
- `note`、`about`：首页侧栏的便签和「关于这座小岛」。
- `github`：侧栏 GitHub 链接。

## 新增内容

### 方式一：使用命令创建草稿

```bash
npm run new -- article my-first-note 我的第一篇笔记
npm run new -- project my-project 我的项目
npm run new -- image spring-photos 春天的照片
npm run new -- video my-demo 演示视频
```

参数依次为：内容类型、英文文件名（小写字母、数字和连字符）、标题。命令会在对应目录生成一个 `draft: true` 的 Markdown 文件。写完内容后把 `draft` 改为 `false`，内容就会出现在首页和分类列表中。

### 方式二：手动新建文件

直接复制一篇已有的 Markdown 文件，放到对应目录并改成不同的文件名即可。

| 内容类型 | 命令中的类型 | 存放目录 | 首页栏目名 |
| --- | --- | --- | --- |
| 文章 | `article` | `src/content/articles/` | 文字碎片 |
| 项目 | `project` | `src/content/projects/` | 小作品 |
| 图片集 | `image` | `src/content/images/` | 镜头日记 |
| 视频 | `video` | `src/content/videos/` | 会动的画面 |

### Markdown 格式

```markdown
---
title: 我的第一篇笔记
date: 2026-12-29
summary: 首页和列表中显示的简介
tags: [Python, 学习]
draft: false
---

## 写在前面

这里写正文。

### 一个小结

这里写更多内容。
```

字段说明：

| 字段 | 是否必填 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title` | 是 | — | 标题，显示在列表和详情页 |
| `date` | 是 | — | 发布日期，格式如 `2026-12-29`；列表按日期倒序排列 |
| `summary` | 否 | 空 | 简介，显示在首页和列表页 |
| `tags` | 否 | `[]` | 标签，显示在首页和详情页 |
| `draft` | 否 | `false` | 为 `true` 时不会出现在公开列表，也不会生成详情页 |
| `placeholder` | 否 | `false` | 为 `true` 时页面显示「内容占位 · 待补充」而不显示日期，用于示例内容 |

其他约定：

- 正文中的 `##` 和 `###` 标题会自动生成详情页右侧目录。
- 文件名决定网址，例如 `src/content/articles/my-first-note.md` 对应 `/personal-blog/posts/article/my-first-note/`。
- 不同分类中可以使用相同的文件名。
- 仓库中现有的 6 篇内容都是占位示例（`placeholder: true`），替换成自己的内容时删掉这一行即可显示真实日期。

## 图片与视频

把素材分别放到 `public/assets/images/` 和 `public/assets/videos/`。在 Markdown 中引用时，网址以站点的部署子路径 `/personal-blog/` 开头。

```markdown
![项目截图](/personal-blog/assets/images/demo.png)
```

```html
<video controls preload="metadata" src="/personal-blog/assets/videos/demo.mp4"></video>
```

- 路径使用正斜杠 `/`，不要写电脑上的磁盘路径。
- 上述相对路径适用于 `posts/<分类>/<文件名>/` 这种单层结构，请使用单层英文文件名命名内容。
- 视频文件较大时，建议改为嵌入视频平台的链接。

## 部署到 GitHub Pages

仓库已配置好自动部署（`.github/workflows/deploy.yml`）：每次推送到 `main` 分支，或手动触发工作流时，GitHub Actions 会安装依赖、执行 `npm run build` 并将 `dist/` 发布到 GitHub Pages。

发布新内容只需：

```bash
git add .
git commit -m "更新内容"
git push origin main
```

推送后可在仓库的 **Actions** 页面查看构建和部署进度。

GitHub 仓库的 **Settings → Pages → Source** 需选择 **GitHub Actions**（本项目已启用）。网站地址由 `astro.config.mjs` 决定：

```js
export default defineConfig({
  site: 'https://ksksks000.github.io',
  base: process.env.ASTRO_BASE || '/personal-blog',
  output: 'static',
  trailingSlash: 'always',
});
```

- 如果仓库名或用户名变化，请同步修改 `site` 和 `base`。
- 部署到自定义域名时，把 `base` 改为 `/`（或通过环境变量 `ASTRO_BASE` 覆盖）。
- 修改 `base` 后，正文中引用图片和视频的相对路径无需改动。

## 自定义样式与交互

- 页面模板：`src/pages/index.astro`（首页）、`src/pages/collections/[category].astro`（分类页）、`src/pages/posts/[category]/[...id].astro`（详情页）。
- 公共布局与导航：`src/layouts/Layout.astro`、`src/components/Header.astro`。
- 样式：`src/styles/` 下的 `editorial.css`（首页与整体风格）、`listing.css`（分类页）、`detail.css`（详情页与目录）、`markdown.css`（正文排版）。
- 交互脚本：`src/scripts/editorial.js`（首页筛选、滚动显现、阅读进度条、回到顶部）、`src/scripts/detail.js`（详情页目录高亮与回到页首）。
- 栏目定义（名称、描述、对应目录）：`src/lib/content.ts` 中的 `categories`。
- 内容字段校验规则：`src/content.config.ts`。

## 常见问题

**本地保存后页面没有变化？**
确认开发服务器（`npm run dev`）仍在运行，并访问的是终端输出的地址（默认 <http://localhost:4321/personal-blog/>）。如果内容的 `draft` 仍是 `true`，不会出现在页面上；改成 `false` 后刷新即可看到。

**构建时报内容字段错误？**
检查对应 Markdown 文件的 frontmatter 是否包含 `title` 和合法的 `date`，`tags` 是否为数组写法（如 `[Python, 学习]`），以及是否误用了中文标点。

**详情页图片或视频不显示？**
确认文件已放在 `public/assets/images/` 或 `public/assets/videos/` 下，且 Markdown 中使用 `/personal-blog/assets/...` 形式的网址。如果修改了部署子路径，也要更新素材网址的前缀。

**推送后网站没有更新？**
到仓库 **Actions** 页面查看最近一次工作流的运行结果；失败时点进日志查看具体步骤。

## 许可

个人项目，内容版权归作者所有。
