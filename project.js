const cases = {
  'group-buy-detail': {
    number: '01', short: '团购交易', title: '团购交易链路优惠感知升级', category: '本地生活 · 交易体验', pdf: 'assets/portfolio-1230/group-buy-detail/group-buy-detail.pdf', cover: 'assets/portfolio-1230/group-buy-detail/cover.jpg',
    description: '从门店页到商品详情页，再到提交订单，让用户在每一步都能看清优惠和实付价格。',
    facts: [['业务场景', '快手 · 本地生活团购'], ['设计重点', '门店货架 / 商详 / 提单'], ['项目成果', '大盘 GMV +2.35%']],
    pageTitles: ['团购交易链路优惠感知升级', '优惠策略与转化问题', '下单链路拆解', '设计策略', '门店页优惠关联', '商品货架营销信息', '商详问题拆解', '重组信息层级', '优惠信息与购买决策', '优惠样式定义', '营销配置', '提单页优惠提示', '交易转化结果'],
    chapters: [
      { title: '优惠为什么没带来更多下单？', text: '平台调整了优惠券发放策略，但下单转化没有明显提升。沿着购买路径，逐步排查用户在哪一步看不到优惠。', start: 2, end: 4 },
      { title: '门店页的优惠与商品货架', text: '把领券信息与用户看过的商品关联起来，在货架上展示每款商品能享受的优惠。', start: 5, end: 6 },
      { title: '商详页的价格与优惠层级', text: '调整价格、补贴和限量信息的阅读顺序，为不同优惠力度设计对应样式，并接入线上配置。', start: 7, end: 11 },
      { title: '提交订单前的优惠提示', text: '在提单页展示优惠金额、使用条件和剩余时间，方便用户确认最终价格。', start: 12, end: 12 },
      { title: '交易转化结果', text: '进入商详后的下单 CTR 提升 1.12%，提单页支付转化提升 0.68%，大盘 GMV 提升 2.35%。', start: 13, end: 13 },
    ],
  },
  'fentiao-managed-ads': {
    number: '02', short: '粉条托管投放', title: '快手粉条托管投放形态', category: '商业化 · 投放体验', pdf: 'assets/portfolio-1230/fentiao-managed-ads/fentiao-managed-ads.pdf', cover: 'assets/portfolio-1230/fentiao-managed-ads/cover.jpg',
    description: '简化中小商家的首次投放设置，通过效果反馈和投放保障，让商家更放心地持续投放。',
    facts: [['业务场景', '快手粉条 · 中小商家'], ['设计重点', '首次引导 / 投放反馈 / 复购'], ['项目成果', '持续投一周留存 61% · 双周留存 48%']],
    pageTitles: ['快手粉条托管投放形态', '托管投放需求', '投放界面现状', '持续投切换引导', '首次学习引导', '减少下单干扰', '聚焦核心操作', '投放安全保障', '复购激励与发明专利', '持续投与灵活投留存对比'],
    chapters: [
      { title: '商家的投放需求', text: '梳理多账号投放、预算管理和效果跟踪等需求，找出旧界面增加操作负担的地方。', start: 2, end: 3 },
      { title: '第一次使用持续投', text: '在切换入口说明持续投的收益和使用方式，帮助新用户完成首次设置。', start: 4, end: 5 },
      { title: '投放时关注哪些信息', text: '把当前需要确认的设置放在前面，减少无关信息对下单和查看效果的干扰。', start: 6, end: 7 },
      { title: '投放保障与复购', text: '通过平台保障、投放状态反馈和复购活动，回应商家对持续消耗预算的顾虑。', start: 8, end: 9 },
      { title: '持续投与灵活投的留存对比', text: '持续投的一周和双周留存率分别为 61% 和 48%，灵活投同期为 43% 和 26%。', start: 10, end: 10 },
    ],
  },
  'sst-merchant-platform': {
    number: '03', short: 'SST 智品推', title: 'AI 辅助设计产出 · SST 智品推平台改版', category: '广告投放 · AI 辅助设计', pdf: 'assets/portfolio-1230/sst-merchant-platform/sst-merchant-platform.pdf', cover: 'assets/portfolio-1230/sst-merchant-platform/cover.jpg',
    description: '用 AI 探索核心页面方案，把人工校准后的视觉规范和组件复用于二级页面，14 天完成设计产出。',
    video: { src: 'sst-promo.mp4', title: 'SST 智品推宣传片', duration: '01:34' },
    facts: [['业务场景', '本地生活商家 · 广告投放'], ['设计重点', '视觉焕新 / 信息聚焦 / AI 工作流'], ['项目成果', '满意度 4.2 · 活跃用户 +16.5%']],
    pageTitles: ['SST 智品推平台改版', '页面概览', '平台重构背景', 'AI 辅助设计工作流', '关键设计动作', '核心页面重构', '视觉风格推导', 'AI 加速设计探索', '人工优化细节', '图标规范升级', '信息聚焦', '设计规范文档', '组件复用与二级页面', '团队设计资产', '上线数据'],
    chapters: [
      { title: '改版后的投放平台', text: '先看商家在桌面端和移动端使用的核心页面。', start: 2, end: 2 },
      { title: '平台重构与设计节奏', text: '从商家的投放需求出发，安排视觉探索、方案判断和组件复用各阶段的工作。', start: 3, end: 5 },
      { title: 'AI 探索与人工校准', text: '以核心页面为起点，用 AI 比较多种视觉方向，再逐项调整图表、图标和界面细节。', start: 6, end: 10 },
      { title: '投放决策需要哪些信息', text: '重新组织密集的表单和数据，突出商家当前需要判断的内容。', start: 11, end: 11 },
      { title: '从核心页面到组件复用', text: '把确认后的设计规则整理成文档和组件，让 AI 生成的二级页面沿用同一套规范。', start: 12, end: 14 },
      { title: '上线后的变化', text: '用户体验满意度为 4.2 分，活跃用户数提升 16.5%。', start: 15, end: 15 },
    ],
  },
  'visual-collection': {
    number: '04', short: '视觉设计合集', title: '视觉项目', category: '大会视觉 · 数据可视化 · 营销活动', pdf: 'assets/portfolio-1230/visual-collection/visual-collection.pdf', cover: 'assets/portfolio-1230/visual-collection/cover.jpg',
    description: '让视觉表达，发生在不同的业务现场。从商业大会到直播运营，再到营销活动，收录三组不同场景下的设计实践。',
    facts: [['项目组成', '商业私信大会 / 直播大屏 / 营销 H5'], ['设计方向', '品牌延展 / 数据表达 / 活动视觉'], ['阅读内容', '三个项目，完整展示']],
    pageTitles: ['视觉项目展示', '快手商业私信大会概览', '商业私信大会视觉方案', '大会视觉延展', '大会会场落地效果', '直播数据大屏视觉升级', '直播数据大屏界面', '直播数据大屏展示', '粉条营销 H5 活动与模块化产出'],
    chapters: [
      { title: '快手商业私信大会', text: '从大会的主视觉出发，延展宣传物料、现场屏幕与会场视觉，让线上传播和线下体验形成整体。', start: 2, end: 5 },
      { title: '直播数据大屏视觉升级', text: '围绕直播运营场景组织数据阅读顺序，让关键指标、状态和内容信息在大屏中清楚呈现。', start: 6, end: 8 },
      { title: '粉条营销 H5 活动', text: '针对不同营销主题组织活动视觉，用模块化搭建的方式适配页面内容，提高活动产出效率。', start: 9, end: 9 },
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
const selectedCase = Object.prototype.hasOwnProperty.call(cases, caseId) ? cases[caseId] : null;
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
  // On Retina displays, map each source pixel to one display pixel when zooming in.
  const nativeWidth = artworkImage.naturalWidth / (window.devicePixelRatio || 1);
  const useNativeWidth = zoomed && nativeWidth > artworkImage.clientWidth;
  artworkImage.style.width = useNativeWidth ? `${nativeWidth}px` : '';
  artworkScroll.classList.toggle('is-zoomed', zoomed);
  zoomButton.setAttribute('aria-pressed', String(zoomed));
  zoomButton.textContent = zoomed ? '适应屏幕' : '查看原尺寸';
}
function openArtwork(image, button) {
  openedArtwork = button;
  artworkImage.src = image.currentSrc || image.src;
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
  const caseLayout = document.querySelector('#case-layout');
  caseLayout.hidden = false;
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
  if (selectedCase.video) {
    const videoEntry = createElement('section', 'case-video-entry');
    videoEntry.setAttribute('aria-labelledby', 'case-video-title');
    const videoButton = createElement('button', 'case-video-trigger');
    videoButton.type = 'button';
    videoButton.setAttribute('aria-expanded', 'false');
    const playIcon = createElement('span', 'case-video-play', '▶');
    playIcon.setAttribute('aria-hidden', 'true');
    const copy = createElement('span', 'case-video-copy');
    copy.id = 'case-video-title';
    copy.append(createElement('strong', '', selectedCase.video.title), createElement('small', '', '项目宣传片 · 点击观看'));
    const duration = createElement('span', 'case-video-duration', selectedCase.video.duration);
    videoButton.append(playIcon, copy, duration);
    const videoPanel = createElement('div', 'case-video-panel');
    videoPanel.hidden = true;
    const video = createElement('video', 'case-video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'none';
    video.poster = selectedCase.cover;
    video.setAttribute('aria-label', selectedCase.video.title);
    const source = document.createElement('source');
    source.src = selectedCase.video.src;
    source.type = 'video/mp4';
    video.append(source);
    const videoFallback = createElement('p', 'case-video-fallback');
    videoFallback.hidden = true;
    videoFallback.append(document.createTextNode('视频暂时无法加载，'), createElement('a', '', '直接打开视频文件'));
    videoFallback.querySelector('a').href = selectedCase.video.src;
    videoFallback.querySelector('a').target = '_blank';
    videoFallback.querySelector('a').rel = 'noopener';
    video.addEventListener('error', () => { videoFallback.hidden = false; });
    videoPanel.append(video, videoFallback);
    videoButton.addEventListener('click', () => {
      const expanded = videoButton.getAttribute('aria-expanded') === 'true';
      videoButton.setAttribute('aria-expanded', String(!expanded));
      videoPanel.hidden = expanded;
      copy.querySelector('small').textContent = expanded ? '点击观看' : '收起视频';
      videoEntry.classList.toggle('is-open', !expanded);
      if (expanded) video.pause();
      else { video.play().catch(() => {}); }
    });
    videoEntry.append(videoButton, videoPanel);
    document.querySelector('#case-facts').after(videoEntry);
  }
  function createArtwork(page) {
    const portrait = caseId === 'visual-collection' && page === 9;
    const sheet = createElement('figure', `case-sheet${portrait ? ' is-portrait' : ''}`);
    const button = createElement('button', 'artwork-open');
    button.type = 'button';
    const title = selectedCase.pageTitles[page - 1];
    const openLabel = `放大查看：${title}`;
    button.setAttribute('aria-label', openLabel);
    button.setAttribute('aria-haspopup', 'dialog');
    const image = createElement('img');
    const path = `assets/portfolio-1230/${caseId}/page-${String(page).padStart(2, '0')}`;
    const source = `${path}.webp`;
    image.alt = `${selectedCase.short} · ${title}（${page}/${selectedCase.pageTitles.length}）`;
    image.width = portrait ? 2174 : 3200;
    image.height = portrait ? 4096 : 1800;
    image.decoding = 'async';
    if (page === 1) image.fetchPriority = 'high';
    else image.loading = 'lazy';
    const hint = createElement('span', 'artwork-hint', '放大查看 ↗');
    hint.setAttribute('aria-hidden', 'true');
    const fallback = createElement('span', 'artwork-retry');
    fallback.hidden = true;
    fallback.setAttribute('aria-hidden', 'true');
    let usingFallback = false;
    let failed = false;
    function retry(useJpeg = false) {
      usingFallback = useJpeg;
      failed = false;
      fallback.textContent = '正在重新加载图片…';
      button.setAttribute('aria-label', `正在重新加载：${title}`);
      button.removeAttribute('aria-haspopup');
      image.loading = 'eager';
      image.src = useJpeg ? `${path}.jpg` : `${source}?retry=${Date.now()}`;
    }
    image.addEventListener('error', () => {
      fallback.hidden = false;
      if (!usingFallback) {
        retry(true);
        return;
      }
      failed = true;
      fallback.textContent = '图片加载失败，点此重试';
      button.setAttribute('aria-label', `重新加载图片：${title}`);
      button.removeAttribute('aria-haspopup');
    });
    image.addEventListener('load', () => {
      fallback.hidden = true;
      button.setAttribute('aria-label', openLabel);
      button.setAttribute('aria-haspopup', 'dialog');
    });
    button.append(image, hint, fallback);
    button.addEventListener('click', () => {
      if (failed) retry();
      else if (image.naturalWidth) openArtwork(image, button);
    });
    sheet.append(button);
    // Pinch zoom does not reliably reselect srcset candidates. Lazy-load the full sheet.
    image.src = source;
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
  const header = document.querySelector('.case-header');
  const sidebar = document.querySelector('#case-sidebar');
  const outlineToggle = document.querySelector('#case-outline-toggle');
  const outlineToggleText = outlineToggle.querySelector('span');
  const compactLayout = window.matchMedia('(max-width:820px)');
  function readingEdge() {
    return header.getBoundingClientRect().height + (compactLayout.matches ? sidebar.offsetHeight : 0);
  }
  function alignActiveOutlineLink() {
    const link = outlineLinks[activeSection];
    const desiredScroll = link.offsetLeft - (outline.clientWidth - link.offsetWidth) / 2;
    outline.scrollTo({ left: desiredScroll, behavior: 'instant' });
  }
  outlineToggle.hidden = false;
  outlineToggle.addEventListener('click', () => {
    const expanded = outlineToggle.getAttribute('aria-expanded') === 'true';
    const edge = readingEdge();
    // Keep the same part of the current artwork visible when its width changes.
    const anchor = [...caseLayout.querySelectorAll('.case-intro-top, #case-title, .case-description, .case-facts, .case-cover, .case-intro-bottom, .case-chapter-heading, .case-sheet, .case-next, .case-footer')]
      .find((element) => {
        const rect = element.getBoundingClientRect();
        return rect.bottom > edge && rect.top < window.innerHeight;
      });
    const before = anchor?.getBoundingClientRect();
    caseLayout.classList.toggle('is-outline-collapsed', expanded);
    outlineToggle.setAttribute('aria-expanded', String(!expanded));
    outlineToggleText.textContent = expanded ? '展开目录' : '收起目录';
    if (before && window.scrollY > 0) {
      const after = anchor.getBoundingClientRect();
      const position = compactLayout.matches ? 0 : Math.min(before.height, Math.max(0, edge - before.top));
      const scaledPosition = before.height > 0 ? position * after.height / before.height : position;
      window.scrollBy({ top: after.top + scaledPosition - before.top - position, behavior: 'instant' });
    }
    if (!expanded && compactLayout.matches) alignActiveOutlineLink();
    queuePositionUpdate();
  });
  function updateReadingPosition() {
    scrollFrame = 0;
    const offset = readingEdge() + (compactLayout.matches ? 24 : 35);
    let current = 0;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= offset) current = index;
    });
    if (current !== activeSection) {
      outlineLinks[activeSection].removeAttribute('aria-current');
      outlineLinks[current].setAttribute('aria-current', 'location');
      activeSection = current;
      if (compactLayout.matches && sidebar.offsetHeight) alignActiveOutlineLink();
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

// Reveal case chapters in reading order so long image pages do not arrive as one heavy block.
const caseMotionPreference = window.matchMedia('(prefers-reduced-motion: no-preference)');
if (selectedCase && caseMotionPreference.matches && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('case-motion');
  const caseRevealTargets = document.querySelectorAll('.case-chapter-heading, .case-sheet, .case-next');
  caseRevealTargets.forEach((element, index) => {
    element.style.setProperty('--case-reveal-delay', `${Math.min(index % 4, 3) * 55}ms`);
  });
  const caseObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      caseObserver.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.06 });
  caseRevealTargets.forEach((element) => caseObserver.observe(element));
} else {
  document.querySelectorAll('.case-chapter-heading, .case-sheet, .case-next').forEach((element) => element.classList.add('is-visible'));
}
