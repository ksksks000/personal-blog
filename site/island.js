// All roads and walking routes share these SVG curves: the visitor never cuts across grass.
const islandNodes = {
  dock: [500, 570], south: [500, 475], square: [500, 370], west: [365, 350],
  north: [565, 280], project: [250, 285], article: [735, 258],
  about: [465, 212], video: [255, 495], image: [770, 488],
};
const islandRoads = [
  { a: 'dock', b: 'south', d: 'M500 570 C505 540 492 512 500 475' },
  { a: 'south', b: 'square', d: 'M500 475 C516 435 475 413 500 370' },
  { a: 'square', b: 'west', d: 'M500 370 C455 378 415 333 365 350' },
  { a: 'west', b: 'project', d: 'M365 350 C314 369 288 314 250 285' },
  { a: 'square', b: 'north', d: 'M500 370 C513 334 546 323 565 280' },
  { a: 'north', b: 'article', d: 'M565 280 C613 254 673 303 735 258' },
  { a: 'north', b: 'about', d: 'M565 280 C556 245 506 257 465 212' },
  { a: 'south', b: 'video', d: 'M500 475 C445 459 433 524 368 512 S295 514 255 495' },
  { a: 'south', b: 'image', d: 'M500 475 C562 460 589 500 651 476 S725 510 770 488' },
];
const islandThemes = {
  project: { title: '作品工坊', arrival: '叩叩，工坊开门啦！', description: '把好奇心变成小作品，把天马行空变成能摸到的东西。' },
  article: { title: '文字书屋', arrival: '推开门，闻到一点纸张的味道。', description: '学习笔记、生活心得，和那些想要留住的念头。' },
  image: { title: '照片温室', arrival: '今天的阳光，刚刚好。', description: '让照片和画面，在这间小小温室里慢慢生长。' },
  video: { title: '放映小屋', arrival: '请坐，给日常按下播放键。', description: '项目演示、生活切片，还有一些会动的回忆。' },
  about: { title: '岛主小屋', arrival: '你来啦，进来坐坐！', description: '这里住着一个爱折腾、爱记录，也偶尔发呆的人。' },
};

const mapWorld = document.querySelector('.map-world');
const mapCanvas = document.querySelector('.map-canvas');
const mapAvatar = document.querySelector('#map-avatar');
const mapBubble = document.querySelector('#avatar-bubble');
const journeyStatus = document.querySelector('#journey-status');
const skipWalk = document.querySelector('#skip-walk');
const themeDialog = document.querySelector('.theme-dialog');
const themeItems = document.querySelector('.theme-items');
const themeAbout = document.querySelector('.theme-about');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const mapBuildings = [...document.querySelectorAll('.map-building')];
const svgNamespace = 'http://www.w3.org/2000/svg';
let currentNode = 'dock';
let desiredStop = null;
let isTravelling = false;
let skipRemainingWalk = false;
let journeyFocus = null;

for (const road of islandRoads) {
  const group = document.createElementNS(svgNamespace, 'g');
  group.classList.add('island-road');
  for (const layer of ['road-edge', 'road-sand', 'road-pencil']) {
    const path = document.createElementNS(svgNamespace, 'path');
    path.setAttribute('d', road.d);
    path.classList.add(layer);
    group.append(path);
    if (layer === 'road-sand') road.path = path;
  }
  document.querySelector('#map-roads').append(group);
  road.group = group;
}

// Breadth-first search is sufficient for this small connected road network.
function islandRoute(start, goal) {
  const queue = [{ node: start, steps: [] }];
  const seen = new Set([start]);
  while (queue.length) {
    const current = queue.shift();
    if (current.node === goal) return current.steps;
    for (const road of islandRoads) {
      const next = road.a === current.node ? road.b : road.b === current.node ? road.a : null;
      if (!next || seen.has(next)) continue;
      seen.add(next);
      queue.push({ node: next, steps: [...current.steps, { road, reverse: road.b === current.node, next }] });
    }
  }
  throw new Error('No connected island path');
}

function moveAlongRoad(step) {
  return new Promise(resolve => {
    const length = step.road.path.getTotalLength();
    const duration = Math.max(240, length / 195 * 1000);
    const from = step.road.path.getPointAtLength(step.reverse ? length : 0);
    const to = step.road.path.getPointAtLength(step.reverse ? 0 : length);
    mapAvatar.style.setProperty('--face', to.x < from.x ? '-1' : '1');
    step.road.group.classList.add('is-active');
    const start = performance.now();
    function frame(now) {
      const progress = motionPreference.matches || skipRemainingWalk ? 1 : Math.min((now - start) / duration, 1);
      const distance = (step.reverse ? 1 - progress : progress) * length;
      const point = step.road.path.getPointAtLength(distance);
      mapAvatar.setAttribute('transform', `translate(${point.x.toFixed(2)} ${point.y.toFixed(2)})`);
      if (mapWorld.clientWidth > mapCanvas.clientWidth + 1) {
        mapCanvas.scrollLeft = point.x / 1000 * mapWorld.clientWidth - mapCanvas.clientWidth / 2;
      }
      if (progress < 1) requestAnimationFrame(frame);
      else {
        step.road.group.classList.remove('is-active');
        resolve();
      }
    }
    requestAnimationFrame(frame);
  });
}

function openIslandTheme(stop) {
  const theme = islandThemes[stop];
  document.querySelector('.theme-arrival').textContent = theme.arrival;
  document.querySelector('#theme-title').textContent = theme.title;
  document.querySelector('.theme-description').textContent = theme.description;
  themeItems.replaceChildren();
  themeAbout.replaceChildren();
  themeAbout.hidden = stop !== 'about';
  themeItems.hidden = stop === 'about';
  themeDialog.dataset.theme = stop;
  if (stop === 'about') {
    for (const text of ['嗨，我是这座小岛的主人。', '这里先为你的名字、头像和个人介绍留一个位置。你的作品、文字和影像，会慢慢把这座小岛填满。', '公开联系方式 / 社交主页，待补充。']) {
      const paragraph = document.createElement('p');
      paragraph.textContent = text;
      themeAbout.append(paragraph);
    }
  } else {
    for (const original of document.querySelectorAll(`#collection .content-card[data-category="${stop}"]`)) {
      const clone = original.cloneNode(true);
      clone.hidden = false;
      const previewButton = clone.querySelector('[data-preview]');
      previewButton.addEventListener('click', () => {
        openPreview(previews[previewButton.dataset.preview], previewButton.querySelector('.card-art'));
      });
      themeItems.append(clone);
    }
  }
  themeDialog.showModal();
  document.body.style.overflow = 'hidden';
  themeDialog.scrollTop = 0;
}

async function travelIsland() {
  if (isTravelling) return;
  isTravelling = true;
  skipRemainingWalk = false;
  mapWorld.dataset.state = 'walking';
  mapAvatar.classList.add('is-walking');
  mapBubble.classList.add('bubble-hidden');
  skipWalk.hidden = motionPreference.matches;
  try {
    while (desiredStop) {
      const target = desiredStop;
      const route = islandRoute(currentNode, target);
      for (const step of route) {
        await moveAlongRoad(step);
        currentNode = step.next;
        mapWorld.dataset.location = currentNode;
        // A new click takes effect at the next junction, without teleporting off the road.
        if (desiredStop !== target) break;
      }
      if (desiredStop !== target) continue;
      desiredStop = null;
      if (target === 'dock') {
        journeyStatus.textContent = '回到码头啦。歇一会儿，再去下一站。';
        mapBubble.classList.remove('bubble-hidden');
        for (const building of mapBuildings) building.classList.remove('is-here', 'is-destination');
      } else {
        journeyStatus.textContent = `到达${islandThemes[target].title}，欢迎进来坐坐。`;
        for (const building of mapBuildings) {
          const arrived = building.dataset.stop === target;
          building.classList.toggle('is-here', arrived);
          if (arrived) building.classList.add('is-visited');
        }
        openIslandTheme(target);
      }
    }
  } catch (error) {
    journeyStatus.textContent = '这段小路暂时走不通，请刷新页面后再试。';
    console.error(error);
    desiredStop = null;
  } finally {
    isTravelling = false;
    mapWorld.dataset.state = 'idle';
    mapAvatar.classList.remove('is-walking');
    skipWalk.hidden = true;
  }
}

function chooseIslandStop(stop, trigger) {
  if (!(stop in islandNodes) || (!islandThemes[stop] && stop !== 'dock')) return;
  desiredStop = stop;
  journeyFocus = trigger;
  journeyStatus.textContent = stop === 'dock' ? '慢悠悠地走回码头…' : `正在前往${islandThemes[stop].title}，沿着小路走一走…`;
  for (const building of mapBuildings) building.classList.toggle('is-destination', building.dataset.stop === stop);
  travelIsland();
}

for (const building of mapBuildings) {
  building.addEventListener('click', () => chooseIslandStop(building.dataset.stop, building));
  building.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    chooseIslandStop(building.dataset.stop, building);
  });
}
for (const button of document.querySelectorAll('[data-map-go]')) {
  button.addEventListener('click', () => {
    document.querySelector('#island-map').scrollIntoView({ behavior: motionPreference.matches ? 'instant' : 'smooth', block: 'start' });
    chooseIslandStop(button.dataset.mapGo, button);
  });
}
skipWalk.addEventListener('click', () => { skipRemainingWalk = true; });
document.querySelector('#back-dock').addEventListener('click', event => chooseIslandStop('dock', event.currentTarget));
for (const button of document.querySelectorAll('.theme-close, .theme-back')) {
  button.addEventListener('click', () => themeDialog.close());
}
themeDialog.addEventListener('click', event => {
  if (event.target !== themeDialog) return;
  const box = themeDialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) themeDialog.close();
});
themeDialog.addEventListener('close', () => {
  document.body.style.overflow = document.querySelector('dialog[open]') ? 'hidden' : '';
  journeyFocus?.focus({ preventScroll: true });
});

mapWorld.dataset.state = 'idle';
mapWorld.dataset.location = 'dock';
// On small screens, start with the dock and central junction in view.
mapCanvas.scrollLeft = Math.max(0, (mapCanvas.scrollWidth - mapCanvas.clientWidth) / 2);
