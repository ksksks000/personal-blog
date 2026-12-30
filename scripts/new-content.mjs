import { mkdir, writeFile, access } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
const folders = { article: 'articles', project: 'projects', image: 'images', video: 'videos' };
const [kind, slug, ...titleParts] = process.argv.slice(2);
if (!folders[kind] || !slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  console.error('用法: npm run new -- article|project|image|video english-slug 你的标题');
  process.exit(1);
}
const file = resolve(`src/content/${folders[kind]}/${slug}.md`);
try { await access(file); console.error('文件已存在，不会覆盖:', file); process.exit(1); }
catch (error) { if (error.code !== 'ENOENT') throw error; }
const title = titleParts.join(' ') || slug;
const text = `---\ntitle: ${JSON.stringify(title)}\ndate: ${new Date().toISOString().slice(0,10)}\nsummary: "在这里写一句简介"\ntags: []\ndraft: true\n---\n\n## 写在前面\n\n在这里写正文。\n\n## 更多内容\n\n继续记录。\n`;
await mkdir(dirname(file), { recursive: true });
await writeFile(file, text, { flag: 'wx' });
console.log(`已创建草稿: ${file}\n完成后设置 draft: false，即会出现在首页和分类列表。`);
