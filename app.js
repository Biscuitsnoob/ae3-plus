'use strict';

// World-frame end-effector Z, rounded to millimetres. Index 0 precedes the first action.
const heights = {"bowl":[1185,1183,1179,1174,1172,1171,1170,1166,1157,1147,1137,1126,1115,1104,1092,1080,1068,1056,1044,1031,1018,1008,1001,997,995,991,986,980,974,968,962,956,950,944,938,933,931,930,931,931,931,931,931,931,934,942,950,959,967,974,977,984,995,1007,1017,1023,1026,1029,1031,1032,1033,1034,1035,1035,1035,1035,1035,1035,1035,1035,1035,1035,1040,1049,1060,1071,1081,1085,1083,1082,1081,1081,1082,1082,1082,1083,1083,1084,1084,1084,1084,1083,1079,1077,1085,1089,1084,1076,1075,1085,1090,1086,1080,1074,1075,1086,1092,1088,1082,1077,1072,1068,1064,1060,1055,1051,1046,1041,1036,1031,1026,1021,1016,1011,1006,1001,996,991,986,982,977,972,971,970,968],"soup":[261,260,259,257,256,255,254,253,253,252,252,252,252,252,251,251,251,250,249,247,246,244,243,241,240,239,239,239,239,235,225,214,203,193,183,173,163,152,141,131,123,120,117,116,115,114,114,113,113,110,104,98,92,85,78,71,65,58,54,52,53,53,54,54,53,54,57,64,72,81,89,95,100,105,112,120,128,136,143,151,159,167,174,182,190,197,205,212,220,226,228,227,225,226,226,226,227,227,228,229,230,231,232,233,233,234,235,236,236,237,237,237,238,238,238,238,238,238,238,238,238,238,239,239,244,253,258,254,250,245,236,230,225,219,212,205,198,191,184,178,174,174,174,174,174,174,178,188,198,208,216],"duo":[690,689,690,690,691,695,702,711,723,734,744,754,763,767,766,765,762,765,764,755,743,730,718,704,693,683,674,663,653,644,636,628,620,612,604,595,586,579,575,573,572,568,563,557,552,545,539,533,526,519,513,508,506,505,505,505,505,505,505,505,509,516,524,532,540,547,551,556,564,572,580,588,595,603,611,618,626,634,641,649,657,664,672,679,685,687,686,685,685,685,686,692,698,700,702,704,705,706,707,714,717,712,708,706,708,712,715,719,723,727,730,729,723,717,712,710,708,705,700,694,687,681,674,667,660,653,645,639,635,634,635,635,634,634,639,648,659,670,680,690,698,701,702,703,703,703,703,702,701,699,697,695,694,692,691,690,689,688,688,688,687,687,686,686,685,684,683,682,682,681,680,679,679,678,678,677,671,662,658,652,644,637,631,625,620,616,612,607,602,597,591,586,579,573,567,563,560,559,558,555,550,544,538,533,527,520,514,508,502,498,496,496,496,497,497,496,497,500,507,515,522,530,537,542,548,555,563,571,579,587,595,602,610,618,625,633,640,647,650,648,647,647,647,648,649,650,651,653,655,656,658,660,661,662,662,664,666,673,676,674,671,668,671,677,684,692,700,703,702,701,700,700,701,701,705,713,715,709,702,698,700,702,697,693,692,690,685,680,675,670,664,658,652,647,644,643,643,643,642,642,647,656,666,676,684]};
const tasks = {
  duo: {
    id: 3, score: '99.87',
    goal: ['把番茄酱罐和字母汤罐放进篮子', 'Place both the tomato sauce and soup cans in the basket'],
    events: [
      [0, '识别两个目标，规划抓放顺序', 'Plan the order of the two grasps'],
      [66, '试提，确认抓稳番茄酱罐', 'Test the grip on the sauce can'],
      [140, '放好第一罐，重新定位字母汤罐', 'Locate the soup can again'],
      [223, '确认抓稳第二罐', 'Verify the second grasp'],
      [304, '两件物品均已入篮', 'Both cans are in the basket']
    ]
  },
  soup: {
    id: 2, score: '100.00',
    goal: ['把字母汤罐放进篮子', 'Place the alphabet soup can in the basket'],
    events: [
      [0, '区分外形相似的罐子', 'Identify the soup can'],
      [59, '对准罐身，闭合夹爪', 'Close the gripper on the can'],
      [72, '试提，确认抓稳', 'Lift slightly to check the grip'],
      [141, '在篮口上方松开夹爪', 'Release the can over the basket'],
      [150, '字母汤罐已入篮', 'The soup can is in the basket']
    ]
  },
  bowl: {
    id: 1, score: '100.00',
    goal: ['把黑碗放到盘子上', 'Place the black bowl on the plate'],
    events: [
      [0, '定位黑碗和盘子', 'Locate the bowl and plate'],
      [37, '对准碗沿，闭合夹爪', 'Close the fingers on the rim'],
      [50, '试提，确认抓稳碗沿', 'Test the grip with a short lift'],
      [132, '在盘子上方松开夹爪', 'Release the bowl above the plate'],
      [134, '黑碗已放到盘子上', 'The bowl is on the plate']
    ]
  }
};
const byId = id => document.getElementById(id);
const all = selector => Array.from(document.querySelectorAll(selector));
const video = byId('video');
const player = byId('player');
const fps = 20;
const rates = [1, 0.5, 0.25, 2];
let rateIndex = 0;
let task = 'duo';
let english = new URLSearchParams(location.search).get('lang') === 'en';
let currentStep = 0;
let eventRows = [];
let curve = [];
let frameHandle;
const tr = (zh, en) => english ? en : zh;
const padded = n => String(n).padStart(3, '0');
const duration = t => '0:' + String(Math.floor(t)).padStart(2, '0');
const lastStep = () => heights[task].length - 1;

function drawPlot() {
  const z = heights[task];
  const min = Math.min(...z);
  const span = Math.max(...z) - min || 1;
  curve = z.map((mm, i) => [
    (i * 500 / lastStep()).toFixed(2), (61 - 54 * (mm - min) / span).toFixed(2)
  ]);
  const line = 'M' + curve.map(p => p.join(' ')).join('L');
  byId('line').setAttribute('d', line);
  byId('fill').setAttribute('d', line + 'L500 68H0Z');
}

function renderStep(step) {
  currentStep = Math.max(0, Math.min(lastStep(), step));
  byId('current').textContent = padded(currentStep);
  byId('now').textContent = duration(currentStep / fps);
  byId('height').textContent = heights[task][currentStep] + ' mm';
  byId('plot').value = byId('scrub').value = currentStep;
  byId('scrub').style.setProperty('--progress', currentStep * 100 / lastStep() + '%');
  const [x, y] = curve[currentStep];
  byId('point').setAttribute('cx', x);
  byId('point').setAttribute('cy', y);
  byId('hair').setAttribute('d', 'M' + x + ' 3V67');
  const events = tasks[task].events;
  eventRows.forEach((button, i) => {
    if (events[i][0] <= currentStep && (!events[i + 1] || currentStep < events[i + 1][0])) {
      button.setAttribute('aria-current', 'step');
    } else {
      button.removeAttribute('aria-current');
    }
  });
}

function updateLabels() {
  const name = video.paused ? tr('播放','Play') : tr('暂停','Pause');
  ['overlay','playback'].forEach(id => byId(id).setAttribute('aria-label', name));
  byId('playback').querySelector('use').setAttribute('href', video.paused ? '#play' : '#pause');
  player.classList.toggle('playing', !video.paused);
}

function seek(step) {
  video.pause();
  player.classList.add('cued');
  // Aim at the middle of a frame so floating point rounding cannot select its neighbour.
  video.currentTime = (step + 0.5) / fps;
  renderStep(step);
}

function describeTask() {
  const {id, score, goal, events} = tasks[task];
  byId('instruction').textContent = tr(...goal);
  const summary = tr('已完成 · ' + lastStep() + ' 步 · ' + score + ' 分',
                     'Completed · ' + lastStep() + ' steps · ' + score + ' / 100');
  byId('descriptor').textContent = summary;
  video.setAttribute('aria-label', tr(...goal) + ' · ' + summary);
  byId('clip-id').textContent = '045 · LIBERO-' + id + ' · 20 FPS';
  eventRows = events.map(([step, zh, en]) => {
    const row = document.createElement('button');
    row.className = 'event';
    row.innerHTML = '<span class="stamp"></span><span class="detail"></span><svg aria-hidden="true"><use href="#arrow"/></svg>';
    row.querySelector('.stamp').textContent = padded(step);
    row.querySelector('.detail').textContent = tr(zh, en);
    row.setAttribute('aria-label', tr('第 ' + step + ' 步，' + zh, 'Step ' + step + ', ' + en));
    row.addEventListener('click', () => seek(step));
    return row;
  });
  byId('events').replaceChildren(...eventRows);
  renderStep(currentStep);
  updateLabels();
}

function selectTask(key) {
  video.pause();
  task = key;
  const url = 'assets/' + key + '.mp4';
  video.poster = 'assets/' + key + '.webp';
  if (video.getAttribute('src') !== url) {
    video.src = url;
    video.load();
  } else {
    video.currentTime = 0;
  }
  video.playbackRate = rates[rateIndex];
  player.classList.remove('cued');
  byId('original').href = url;
  all('[data-task]').forEach(btn => btn.setAttribute('aria-pressed', btn.dataset.task === key));
  byId('count').textContent = lastStep();
  byId('total').textContent = duration((lastStep() + 1) / fps);
  byId('scrub').max = byId('plot').max = lastStep();
  currentStep = 0;
  drawPlot();
  describeTask();
}

function play() {
  if (currentStep === lastStep() || video.ended) video.currentTime = 0;
  video.play().catch(error => {
    if (error.name !== 'AbortError') {
      video.controls = true;
      player.classList.remove('enhanced');
    }
  });
}
function togglePlay() {
  if (video.paused) play();
  else video.pause();
}
function goToPlayer(key) {
  selectTask(key);
  if (location.hash !== '#demo') location.hash = 'demo';
  else byId('demo').scrollIntoView();
  play();
}

function trackFrame(_now, meta) {
  if (video.paused) return;
  const t = meta ? meta.mediaTime : video.currentTime;
  const step = Math.floor(t * fps + 0.0001);
  if (step !== currentStep) renderStep(step);
  frameHandle = video.requestVideoFrameCallback
    ? video.requestVideoFrameCallback(trackFrame) : requestAnimationFrame(trackFrame);
}
video.addEventListener('play', () => {
  player.classList.remove('cued');
  updateLabels();
  trackFrame();
});
video.addEventListener('pause', () => {
  if (video.cancelVideoFrameCallback) video.cancelVideoFrameCallback(frameHandle);
  else cancelAnimationFrame(frameHandle);
  if (video.currentTime > 0) player.classList.add('cued');
  updateLabels();
});
video.addEventListener('ended', () => {
  renderStep(lastStep());
  updateLabels();
});
video.addEventListener('seeked', () => {
  if (video.paused) renderStep(Math.floor(video.currentTime * fps + 0.0001));
});
video.addEventListener('loadedmetadata', () => { video.playbackRate = rates[rateIndex]; });
byId('scrub').addEventListener('input', e => seek(e.target.valueAsNumber));
byId('plot').addEventListener('input', e => seek(e.target.valueAsNumber));
byId('overlay').addEventListener('click', togglePlay);
byId('playback').addEventListener('click', togglePlay);
byId('speed').addEventListener('click', () => {
  rateIndex = (rateIndex + 1) % rates.length;
  video.playbackRate = rates[rateIndex];
  byId('speed').textContent = rates[rateIndex] + '×';
});
byId('fullscreen').addEventListener('click', () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else if (player.requestFullscreen && document.fullscreenEnabled) player.requestFullscreen();
  else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
});
all('[data-task]').forEach(btn => btn.addEventListener('click', () => {
  if (task !== btn.dataset.task) selectTask(btn.dataset.task);
}));
byId('watch').addEventListener('click', e => {
  e.preventDefault();
  goToPlayer('duo');
});
all('[data-replay]').forEach(link => link.addEventListener('click', e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  goToPlayer(link.dataset.replay);
}));
new IntersectionObserver(entries => {
  if (!entries[0].isIntersecting && !document.fullscreenElement && !video.webkitDisplayingFullscreen) video.pause();
}, {rootMargin:'80px'}).observe(player);

const links = all('nav a');
function markSection() {
  const visible = links.filter(link => byId(link.hash.slice(1)).getBoundingClientRect().top <= 110);
  const last = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  const active = last ? links[links.length - 1] : visible[visible.length - 1] || links[0];
  for (const link of links) {
    if (link === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

function showMenu(open) {
  byId('menu').setAttribute('aria-expanded', open);
  byId('nav').classList.toggle('open', open);
}
byId('menu').addEventListener('click', () => showMenu(!byId('nav').classList.contains('open')));
document.addEventListener('click', e => { if (!e.target.closest('#menu')) showMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') showMenu(false); });
addEventListener('scroll', markSection, {passive:true});
addEventListener('resize', markSection);

function setLanguage() {
  document.documentElement.lang = tr('zh-CN','en');
  document.title = 'AE³-Plus · ' + tr('视觉引导的机械臂智能体', 'Vision-guided robotic manipulation');
  for (const node of all('[data-en]')) {
    if (!node.dataset.zh) node.dataset.zh = node.textContent;
    node.textContent = tr(node.dataset.zh, node.dataset.en);
  }
  byId('language').querySelector('span').textContent = tr('EN','中');
  byId('language').setAttribute('aria-label', tr('Switch to English','切换到中文'));
  byId('menu').setAttribute('aria-label', tr('菜单','Menu'));
  byId('scrub').setAttribute('aria-label', tr('控制步','Control step'));
  byId('plot').setAttribute('aria-label', tr('按高度曲线定位控制步','Seek on the height plot'));
  byId('fullscreen').setAttribute('aria-label', tr('切换全屏','Toggle fullscreen'));
  byId('speed').setAttribute('aria-label', tr('切换播放速度','Change playback speed'));
  document.querySelector('.arm img').alt = tr('白色机械臂夹起蓝色罐子的概念示意图',
                                           'Concept illustration of a white robot arm lifting a blue can');
  all('[data-replay]').forEach(link => {
    const goal = tasks[link.dataset.replay].goal;
    link.setAttribute('aria-label', tr('播放回放，','Play replay, ') + tr(...goal));
  });
  describeTask();
  markSection();
}
byId('language').addEventListener('click', () => {
  english = !english;
  setLanguage();
  if (location.protocol.startsWith('http')) {
    const url = new URL(location.href);
    if (english) url.searchParams.set('lang','en');
    else url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
});

drawPlot();
setLanguage();
video.controls = false;
video.preload = 'auto';
player.classList.add('enhanced');

// Stable links let readers open an individual replay or inspect a specific step.
const params = new URLSearchParams(location.search);
const initial = params.get('task');
if (Object.hasOwn(tasks, initial) && initial !== task) selectTask(initial);
const initialStep = Number(params.get('step'));
if (Number.isInteger(initialStep) && initialStep > 0 && initialStep <= lastStep()) {
  if (video.readyState >= 1) seek(initialStep);
  else video.addEventListener('loadedmetadata', () => seek(initialStep), {once:true});
}
