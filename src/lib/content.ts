import { getCollection } from 'astro:content';
export const categories = [
  { key: 'project', label: '小作品', folder: 'projects', description: '一些认真折腾过的想法。' },
  { key: 'article', label: '文字碎片', folder: 'articles', description: '写下来，就不会走丢。' },
  { key: 'image', label: '镜头日记', folder: 'images', description: '收集一点好天气。' },
  { key: 'video', label: '会动的画面', folder: 'videos', description: '给日常按下播放键。' },
] as const;
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
export async function publishedContent() {
  const groups = await Promise.all(categories.map(async category => {
    const entries = await getCollection(category.key, ({ data }) => !data.draft);
    return entries.map(entry => ({ ...entry, category: category.key, label: category.label }));
  }));
  return groups.flat().sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id));
}
export const postUrl = (entry: { category: string; id: string }) => url(`posts/${entry.category}/${entry.id}/`);
