# 小岛手记 · Astro + Markdown

保留现有纸色、手写标题、双栏布局与动效。内容来自 Markdown，首页、分类列表、数量、详情与目录在构建时自动生成。

## 启动

需要 Node.js 24 LTS（或满足 package.json 的版本）。在仓库根目录执行：

```powershell
npm ci
npm run dev
```

打开终端给出的地址，默认 http://localhost:4321/personal-blog/ 。保存内容后本地自动更新。不能再双击 HTML 预览。

```powershell
npm run build
npm run preview
```

## 修改个人信息

修改 `src/config.ts`：网站名、姓名、自我介绍、头像、便签与 GitHub 地址。修改 `astro.config.mjs` 可配置域名和部署子路径。

## 新增内容

```powershell
npm run new -- article my-first-note 我的第一篇笔记
npm run new -- project my-project 我的项目
npm run new -- image spring-photos 春天的照片
npm run new -- video my-demo 演示视频
```

命令创建草稿，完成后把 `draft: true` 改为 `draft: false`。也可直接复制已有 Markdown 文件，使用不同文件名。

| 类型 | 目录 |
| --- | --- |
| 文章 | `src/content/articles/` |
| 项目 | `src/content/projects/` |
| 图片集 | `src/content/images/` |
| 视频 | `src/content/videos/` |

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

`##` 和 `###` 自动生成右侧目录。列表按日期倒序；同分类可有任意多篇内容，无需手改链接、统计或目录。文件名决定网址，例如 `articles/my-first-note.md` → `/personal-blog/posts/article/my-first-note/`。同名文件可以出现在不同分类中。草稿不进入公开列表或生成详情页。

原有六条内容标记 `placeholder: true`，替换为自己的内容时删掉这行即可显示真实日期。

## 图片与视频

文件放入 `public/assets/images/` 或 `public/assets/videos/`。在详情 Markdown 中使用相对网址（向上三级，兼容 GitHub Pages 子路径）：

```markdown
![项目截图](../../../assets/images/demo.png)
```

```html
<video controls preload="metadata" src="../../../assets/videos/demo.mp4"></video>
```

视频较大时使用视频平台链接。新增命令只使用单层英文文件名，以上三级路径适用于该结构。素材网址使用正斜杠，不使用电脑磁盘路径。

## 发布 GitHub Pages

工作流 `.github/workflows/deploy.yml` 已配置：推送 `main` 后安装依赖、构建并部署 `dist/`。

首次需要在 GitHub 仓库 **Settings → Pages → Source** 选择 **GitHub Actions**；工作流成功后预计地址：
https://ksksks000.github.io/personal-blog/

```powershell
git add .
git commit -m "更新内容"
git push origin main
```

这里仅配置了工作流，不代表 GitHub 仓库的 Pages 设置已经启用。

## 维护入口

- `src/pages/index.astro`：首页模板。
- `src/pages/collections/[category].astro`：分类模板。
- `src/pages/posts/[category]/[...id].astro`：详情模板。
- `src/styles/`、`src/scripts/`：保留下来的配色与动效。
- `src/content.config.ts`：内容字段校验。

原来的 HTML 原型可在 Git 历史中查看，后续请只维护 `src/content/` 内的内容。
