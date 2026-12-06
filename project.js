const cases = {
  'group-buy-detail': {
    number: '01', short: '团购商详', title: '团购商详营销感知效率提升', category: '本地生活 · 交易体验', pdf: 'assets/01-group-buy-detail.pdf', cover: 'assets/covers/01-group-buy-detail.jpg',
    description: '让优惠更容易被看见，也更容易被理解。围绕团购详情页的营销表达，重新梳理优惠信息、视觉层级与下单引导。',
    facts: [['业务场景', '快手 · 生活服务'], ['设计重点', '信息架构 / 营销表达 / 交易路径'], ['项目成果', '商详支付 GMV +2.35%']],
    pageTitles: ['项目概览', '优惠感知的核心问题', '线上问题与下单决策', '营销信息架构', '腰封信息分层', '优惠信息的视觉分层', '腰封视觉规范', '不同优惠力度的视觉表达', '多触点下单引导', '数据结果'],
    chapters: [
      { title: '问题与机会', text: '用户对优惠力度的感知不足。先从当前页面与下单链路出发，定位信息表达和决策引导中的问题。', start: 2, end: 3 },
      { title: '重构信息架构', text: '对齐业务目标与设计目标，围绕营销信息的关注度和下单转化，建立更清晰的信息层级。', start: 4, end: 4 },
      { title: '让价格优势被看见', text: '从腰封定义、优惠分层到视觉规范，建立适应不同优惠力度的表达方式，并把引导延伸至下单触点。', start: 5, end: 9 },
      { title: '结果与验证', text: '作品集记录了改版后的商详下单 CTR、提单页支付与商详支付 GMV 变化。', start: 10, end: 10 },
    ],
  },
  'fentiao-managed-ads': {
    number: '02', short: '粉条托管投放', title: '粉条托管投放形态 0–1', category: '商业化 · 投放体验', pdf: 'assets/02-fentiao-managed-ads.pdf', cover: 'assets/covers/02-fentiao-managed-ads.jpg',
    description: '从第一次投放，到持续复购。围绕「好上手、投放感知、用户粘性」，构建更容易理解、操作与持续使用的托管投放体验。',
    facts: [['业务场景', '快手 · 商业化'], ['设计重点', '新手引导 / 操作流程 / 复购体验'], ['项目成果', '持续投一周留存率 61%']],
    pageTitles: ['项目概览', '需求背景与设计策略', '投放能力与页面重构', '新用户切换引导', '功能介绍与学习教育', '投放流程与操作引导', '视觉负荷与核心操作', '投放前中后的信任感', '复购激励与新形态', '持续投放留存结果'],
    chapters: [
      { title: '背景与投放能力', text: '以托管投放能力为基础，拆解业务目标和设计策略，并重新组织页面信息。', start: 2, end: 3 },
      { title: '降低首次使用门槛', text: '通过切换引导、利益点提示与功能教育，让新用户理解托管投放的价值和使用方式。', start: 4, end: 5 },
      { title: '聚焦核心操作', text: '沿用户投放动线梳理信息，减少干扰和视觉负担，让关键状态、投放配置与效果反馈更易识别。', start: 6, end: 7 },
      { title: '建立信任与持续复购', text: '从投放前、投放中到投放后建立连贯的安全感，并以激励机制支持持续投放与复购。', start: 8, end: 10 },
    ],
  },
  'sst-merchant-platform': {
    number: '03', short: '商家经营平台', title: '团购商家经营平台升级', category: 'B 端平台 · 设计系统', pdf: 'assets/03-sst-merchant-platform.pdf', cover: 'assets/covers/03-sst-merchant-platform.jpg',
    description: '让复杂经营，回到清晰决策。围绕 SST 智品推的平台升级，把视觉风格、信息聚焦和双端体验组织成一套可延续的设计体系。',
    facts: [['业务场景', 'SST 智品推 · 商家经营'], ['设计重点', '视觉体系 / 信息聚焦 / 双端体验'], ['项目成果', '体验满意度 4.2 · 活跃用户 +16.5%']],
    pageTitles: ['项目概览', '业务升级与平台重构', '项目节奏与设计工作', '视觉焕新与设计策略', '核心页面风格重构', '视觉关键词与方向', '核心页面视觉升级', '图标与平台调性', '投放决策信息聚焦', '信息过载与决策效率', '双端设计方案', 'AI 辅助组件库沉淀', '移动端适配', '项目数据结果'],
    chapters: [
      { title: '业务背景与重构目标', text: '在平台升级的背景下，结合用户体验和业务诉求，明确设计工作的推进节奏与重构范围。', start: 2, end: 3 },
      { title: '确定设计方向', text: '以视觉焕新、信息聚焦和可复用体系为方向，从核心页面到视觉关键词建立设计共识。', start: 4, end: 6 },
      { title: '建立统一视觉体系', text: '用核心界面与图标规范统一平台调性，让业务组件与品牌表达协同工作。', start: 7, end: 8 },
      { title: '让决策信息更聚焦', text: '将投放操作作为核心决策任务，梳理页面重点，减轻信息过载带来的阅读与判断负担。', start: 9, end: 10 },
      { title: '双端协作与高效产出', text: '从双端设计方案到移动端适配，结合 AI 辅助和组件库沉淀，支持后续设计产出。', start: 11, end: 13 },
      { title: '结果与持续迭代', text: '平台短期收益尚不显著，用户体验与平台经营仍在持续优化。作品集中记录了体验满意度和活跃用户的变化。', start: 14, end: 14 },
    ],
  },
  'visual-collection': {
    number: '04', short: '视觉设计合集', title: '视觉与运营设计合集', category: '大会视觉 · 数据可视化 · 营销活动', pdf: 'assets/04-visual-design-collection.pdf', cover: 'assets/covers/04-private-message-conference.jpg',
    description: '让视觉表达，发生在不同的业务现场。从商业大会到直播运营，再到营销活动，收录三组不同场景下的设计实践。',
    facts: [['项目组成', '商业私信大会 / 直播大屏 / 营销 H5'], ['设计方向', '品牌延展 / 数据表达 / 活动视觉'], ['阅读内容', '三个项目，完整展示']],
    pageTitles: ['快手商业私信大会概览', '商业私信大会视觉方案', '大会视觉延展', '大会会场落地效果', '直播数据大屏视觉升级', '直播数据大屏界面', '直播数据大屏展示', '粉条营销 H5 活动与模块化产出'],
    chapters: [
      { title: '快手商业私信大会', text: '从大会的主视觉出发，延展宣传物料、现场屏幕与会场视觉，让线上传播和线下体验形成整体。', start: 2, end: 4 },
      { title: '直播数据大屏视觉升级', text: '围绕直播运营场景组织数据阅读顺序，让关键指标、状态和内容信息在大屏中清楚呈现。', start: 5, end: 7 },
      { title: '粉条营销 H5 活动', text: '针对不同营销主题组织活动视觉，用模块化搭建的方式适配页面内容，提高活动产出效率。', start: 8, end: 8 },
    ],
  },
};

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

const caseId = new URLSearchParams(window.location.search).get('case');
const selectedCase = Object.hasOwn(cases, caseId) ? cases[caseId] : null;
const caseIds = Object.keys(cases);
const switcher = document.querySelector('#case-switcher');
for (const id of caseIds) {
  const item = cases[id];
  const link = createElement('a');
  link.href = `project.html?case=${id}`;
  link.append(createElement('span', '', item.number), document.createTextNode(item.short));
  if (id === caseId) link.setAttribute('aria-current', 'page');
  switcher.append(link);
}

const artworkDialog = document.querySelector('#artwork-dialog');
const artworkImage = document.querySelector('#artwork-image');
const artworkScroll = document.querySelector('#artwork-scroll');
const zoomButton = document.querySelector('#artwork-zoom');
let openedArtwork = null;
function setZoom(zoomed) {
  artworkScroll.classList.toggle('is-zoomed', zoomed);
  zoomButton.setAttribute('aria-pressed', String(zoomed));
  zoomButton.textContent = zoomed ? '适应屏幕' : '查看原尺寸';
}
function openArtwork(image, button) {
  openedArtwork = button;
  artworkImage.src = image.src;
  artworkImage.alt = image.alt;
  document.querySelector('#artwork-caption').textContent = image.alt;
  setZoom(false);
  artworkDialog.showModal();
  document.documentElement.classList.add('artwork-is-open');
  artworkScroll.scrollTop = artworkScroll.scrollLeft = 0;
}
zoomButton.addEventListener('click', () => setZoom(zoomButton.getAttribute('aria-pressed') !== 'true'));
artworkImage.addEventListener('click', () => setZoom(zoomButton.getAttribute('aria-pressed') !== 'true'));
document.querySelector('#artwork-close').addEventListener('click', () => artworkDialog.close());
artworkDialog.addEventListener('close', () => {
  document.documentElement.classList.remove('artwork-is-open');
  artworkImage.removeAttribute('src');
  if (openedArtwork) openedArtwork.focus({ preventScroll: true });
});

if (selectedCase) {
  document.querySelector('#case-layout').hidden = false;
  document.title = `${selectedCase.title} — 唐龙`;
  document.querySelector('#case-short-title').textContent = selectedCase.short;
  document.querySelector('#case-number').textContent = `${selectedCase.number} / 04`;
  document.querySelector('#case-category').textContent = selectedCase.category;
  document.querySelector('#case-title').textContent = selectedCase.title;
  document.querySelector('#case-description').textContent = selectedCase.description;
  const download = document.querySelector('#case-download');
  download.href = selectedCase.pdf;
  download.download = selectedCase.pdf.split('/').pop();
  document.querySelector('#case-download-footer').href = selectedCase.pdf;
  document.querySelector('#case-download-footer').download = download.download;
  for (const [label, value] of selectedCase.facts) {
    const item = createElement('div');
    item.append(createElement('dt', '', label), createElement('dd', '', value));
    document.querySelector('#case-facts').append(item);
  }
  function createArtwork(page) {
    const portrait = caseId === 'visual-collection' && page === 8;
    const sheet = createElement('figure', `case-sheet${portrait ? ' is-portrait' : ''}`);
    const button = createElement('button', 'artwork-open');
    button.type = 'button';
    button.setAttribute('aria-label', `放大查看：${selectedCase.pageTitles[page - 1]}`);
    button.setAttribute('aria-haspopup', 'dialog');
    const image = createElement('img');
    image.src = portrait
      ? 'assets/pages/visual-collection/page-08-hd.webp'
      : `assets/pages/${caseId}/page-${String(page).padStart(2, '0')}.jpg`;
    image.alt = `${selectedCase.short} · ${selectedCase.pageTitles[page - 1]}（${page}/${selectedCase.pageTitles.length}）`;
    image.width = portrait ? 3200 : 2200;
    image.height = portrait ? 6028 : 1238;
    image.decoding = 'async';
    if (page === 1) image.fetchPriority = 'high';
    else image.loading = 'lazy';
    const hint = createElement('span', 'artwork-hint', '放大查看 ↗');
    hint.setAttribute('aria-hidden', 'true');
    button.append(image, hint);
    button.addEventListener('click', () => openArtwork(image, button));
    sheet.append(button);
    return sheet;
  }
  document.querySelector('#case-cover').append(createArtwork(1));
  const outline = document.querySelector('#case-outline');
  const outlineLinks = [];
  const sections = [document.querySelector('#overview')];
  const overviewLink = createElement('a');
  overviewLink.href = '#overview';
  overviewLink.append(createElement('span', '', '—'), document.createTextNode('项目概览'));
  overviewLink.setAttribute('aria-current', 'location');
  outline.append(overviewLink);
  outlineLinks.push(overviewLink);
  selectedCase.chapters.forEach((chapter, index) => {
    const chapterId = `chapter-${index + 1}`;
    const section = createElement('section', 'case-chapter');
    section.id = chapterId;
    section.setAttribute('aria-labelledby', `${chapterId}-title`);
    const heading = createElement('div', 'case-chapter-heading');
    const title = createElement('h2');
    title.id = `${chapterId}-title`;
    title.append(createElement('span', '', String(index + 1).padStart(2, '0')), document.createTextNode(chapter.title));
    heading.append(title, createElement('p', '', chapter.text));
    const artworks = createElement('div', 'case-chapter-artworks');
    for (let page = chapter.start; page <= chapter.end; page++) artworks.append(createArtwork(page));
    section.append(heading, artworks);
    document.querySelector('#case-pages').append(section);
    sections.push(section);
    const link = createElement('a');
    link.href = `#${chapterId}`;
    link.append(createElement('span', '', String(index + 1).padStart(2, '0')), document.createTextNode(chapter.title));
    outline.append(link);
    outlineLinks.push(link);
  });

  const nextId = caseIds[(caseIds.indexOf(caseId) + 1) % caseIds.length];
  const nextCase = cases[nextId];
  document.querySelector('#case-next-link').href = `project.html?case=${nextId}`;
  document.querySelector('#next-title').textContent = nextCase.title;
  document.querySelector('#next-category').textContent = nextCase.category;
  document.querySelector('#next-cover').src = nextCase.cover;

  let activeSection = 0;
  let scrollFrame = 0;
  const progress = document.querySelector('.case-progress');
  const progressFill = document.querySelector('#case-progress-fill');
  function updateReadingPosition() {
    scrollFrame = 0;
    const header = document.querySelector('.case-header');
    const compact = window.matchMedia('(max-width:820px)').matches;
    const offset = header.getBoundingClientRect().height + (compact ? 70 : 35);
    let current = 0;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= offset) current = index;
    });
    if (current !== activeSection) {
      outlineLinks[activeSection].removeAttribute('aria-current');
      outlineLinks[current].setAttribute('aria-current', 'location');
      activeSection = current;
      if (compact) {
        const link = outlineLinks[current];
        const desiredScroll = link.offsetLeft - (outline.clientWidth - link.offsetWidth) / 2;
        outline.scrollTo({ left: desiredScroll, behavior: 'auto' });
      }
    }
    const start = sections[0].getBoundingClientRect().top + window.scrollY;
    const end = document.querySelector('#case-next').getBoundingClientRect().top + window.scrollY;
    const percent = Math.round(Math.min(1, Math.max(0, (window.scrollY + offset - start) / Math.max(1, end - start))) * 100);
    progress.setAttribute('aria-valuenow', String(percent));
    progressFill.style.transform = `scaleX(${percent / 100})`;
    document.querySelector('#case-position').textContent = `${current === 0 ? '项目概览' : selectedCase.chapters[current - 1].title} · ${percent}%`;
  }
  function queuePositionUpdate() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateReadingPosition);
  }
  window.addEventListener('scroll', queuePositionUpdate, { passive: true });
  window.addEventListener('resize', queuePositionUpdate, { passive: true });
  window.addEventListener('pageshow', queuePositionUpdate);
  updateReadingPosition();
  // Sections are built synchronously; honor shared chapter URLs after layout exists.
  if (window.location.hash) {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target && sections.includes(target)) requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant', block: 'start' }));
  }
} else {
  document.title = '未找到案例 — 唐龙';
  document.querySelector('#case-error').hidden = false;
}
