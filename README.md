# personal-blog

手绘涂鸦风个人网站，用于展示作品、文章、图片和视频。

当前版本使用纯 HTML、CSS 和 JavaScript，无框架、后端或构建依赖。内容暂为明确标注的占位示例。

## 本地预览

直接打开 `site/index.html`，或者在仓库根目录执行：

```powershell
python -m http.server 4173 --bind 127.0.0.1 --directory site
```

访问 http://127.0.0.1:4173 。

## 文件结构

```text
site/
  index.html   页面结构与手绘 SVG 插画
  styles.css   手绘风格和响应式布局
  script.js    分类筛选与预览弹窗
  scrapbook.css 剪贴簿纸张与涂鸦细节
  island.css   小岛地图与人物动效样式
  island.js    道路寻路、人物行走与主题弹窗
  README.md    预览版本说明
```

目前尚未配置 GitHub Pages 发布。后续发布时，网站内容目录为 `site/`。
