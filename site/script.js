const filters = [...document.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('.content-card')];
const filterStatus = document.querySelector('#filter-status');
const dialog = document.querySelector('.preview-dialog');
const dialogTitle = document.querySelector('#dialog-title');
const dialogLabel = document.querySelector('.dialog-label');
const dialogArt = document.querySelector('.dialog-art');
const dialogText = document.querySelector('.dialog-text');
let previousFocus;

function selectCategory(category) {
  document.querySelector('.card-grid').classList.toggle('is-filtered', category !== 'all');
  for (const button of filters) {
    const active = button.dataset.filter === category;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  }
  let visibleCount = 0;
  for (const card of cards) {
    card.hidden = category !== 'all' && card.dataset.category !== category;
    if (!card.hidden) visibleCount++;
  }
  const label = filters.find(button => button.dataset.filter === category)?.firstChild.textContent.trim();
  filterStatus.textContent = `显示${label}，共 ${visibleCount} 项内容`;
}

for (const button of filters) {
  button.addEventListener('click', () => selectCategory(button.dataset.filter));
}
for (const link of document.querySelectorAll('[data-nav-filter]')) {
  link.addEventListener('click', () => selectCategory(link.dataset.navFilter));
}

const previews = {
  'project-one': {
    type: '作品预览 · 占位内容', title: '给灵感一个落脚点',
    paragraphs: ['这里将展示你的真实项目。可以介绍你为什么做它、解决了什么问题，以及最有意思的制作过程。', '建议准备：一张项目封面、一段简短介绍、几张截图，以及源码或在线体验链接。'],
    placeholder: '项目截图与真实链接，待补充。',
  },
  'project-two': {
    type: '作品预览 · 占位内容', title: '还在生长的小实验',
    paragraphs: ['小工具、课程作业、交互实验，或者一个尚未完成的想法，都可以放在这里。', '这个卡片目前只是展示样式，没有对应的真实项目。之后可以替换成你的作品和制作笔记。'],
    placeholder: '这里预留项目介绍、演示与技术记录。',
  },
  'article-one': {
    type: '文章预览 · 占位内容', title: '先开始，再慢慢变好',
    paragraphs: ['这是一个文章展示位置，标题和封面都是为了预览版式而准备的示意内容。', '你的学习笔记、生活心得、阅读记录，可以在这里拥有完整的正文。真实文章加入后，我们再完善目录、日期与阅读排版。'],
    placeholder: '等你写下第一段正文。',
  },
  'article-two': {
    type: '文章预览 · 占位内容', title: '那些值得记下来的一瞬间',
    paragraphs: ['这里为你的第二篇文章预留了位置。可以是一份技术总结，也可以只是今天想记住的一句话。', '目前没有真实文章数据，页面不会把示例内容伪装成已经发布的笔记。'],
    placeholder: '文章正文，待补充。',
  },
  'photo-one': {
    type: '图片预览 · 手绘占位图', title: '收集一场好天气',
    paragraphs: ['你看到的是本地 SVG 手绘示意图，并非真实摄影作品。', '之后可以替换成你自己的照片、插画或设计稿，也可以扩展成一组能够逐张浏览的相册。'],
    placeholder: '原图、拍摄地点和图片说明，待补充。',
  },
  'video-one': {
    type: '视频预览 · 暂未添加视频', title: '一些会动的生活切片',
    paragraphs: ['这里还没有真实视频，因此不会自动播放任何内容。', '后续可以放入项目演示、短片或日常记录。短视频可直接使用本地文件，较大的视频可嵌入视频平台播放器。'],
    placeholder: '视频文件或视频平台链接，待补充。',
  },
};

function openPreview(data, art) {
  previousFocus = document.activeElement;
  dialogLabel.textContent = data.type;
  dialogTitle.textContent = data.title;
  dialogArt.replaceChildren();
  if (art) {
    const clone = art.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    dialogArt.append(clone);
  }
  dialogText.replaceChildren();
  for (const text of data.paragraphs) {
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    dialogText.append(paragraph);
  }
  if (data.placeholder) {
    const placeholder = document.createElement('p');
    placeholder.className = 'placeholder-box';
    placeholder.textContent = data.placeholder;
    dialogText.append(placeholder);
  }
  dialog.showModal();
  document.body.style.overflow = 'hidden';
  dialog.scrollTop = 0;
}

for (const button of document.querySelectorAll('[data-preview]')) {
  button.addEventListener('click', () => {
    openPreview(previews[button.dataset.preview], button.querySelector('.card-art'));
  });
}
for (const button of document.querySelectorAll('[data-about]')) {
  button.addEventListener('click', () => openPreview({
    type: '关于这座小岛', title: '嗨，很高兴认识你！',
    paragraphs: ['这里是个人介绍的预留位置。名字、头像、一段关于你的小故事，以及你想公开的联系方式，都可以放在这里。', '这一版先让你感受手绘涂鸦的页面风格。文章、作品和影像都是明确标注的占位内容；筛选、导航与预览已经可以使用。'],
    placeholder: '你的名字 / 一句话介绍 / 公开联系方式',
  }));
}
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  document.body.style.overflow = document.querySelector('dialog[open]') ? 'hidden' : '';
  previousFocus?.focus({ preventScroll: true });
});
document.querySelector('.back-top').addEventListener('click', event => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  document.querySelector('.brand').focus({ preventScroll: true });
});
