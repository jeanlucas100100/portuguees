import { speak } from './tts.js';

// ---- DOM -------------------------------------------------------------------

export function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'value') el.value = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (v === true) el.setAttribute(k, '');
    else el.setAttribute(k, v);
  }
  for (const kid of kids.flat(Infinity)) {
    if (kid == null || kid === false) continue;
    el.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  }
  return el;
}

const clean = (kids) => kids.flat(Infinity).filter((k) => k != null && k !== false);

// append / replaceChildren that skip null and false (the DOM would print "null").
export const add = (el, ...kids) => el.append(...clean(kids));
export const fill = (el, ...kids) => el.replaceChildren(...clean(kids));

const ICONS = {
  speaker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  forward: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
};

export function icon(name) {
  const s = document.createElement('span');
  s.className = 'icon';
  s.setAttribute('aria-hidden', 'true');
  s.innerHTML = ICONS[name] || '';
  return s;
}

export function speakBtn(text, { label = 'Listen', slow = false } = {}) {
  return h('button', {
    type: 'button',
    class: 'icon-btn',
    'aria-label': label,
    onclick: (e) => {
      e.stopPropagation();
      speak(text, { slow });
    },
  }, icon('speaker'));
}

// The Portuguese word, shown like a Lisbon street-name tile. Tap to hear it.
export function plaque(text, { small = false, say } = {}) {
  return h('button', {
    type: 'button',
    class: small ? 'plaque small' : 'plaque',
    lang: 'pt-PT',
    'aria-label': `${text}. Tap to listen.`,
    onclick: () => speak(say || text),
  }, h('span', { class: 'plaque-text' }, text), h('span', { class: 'plaque-icon' }, icon('speaker')));
}

export function lessonBar(title, onClose) {
  const titleEl = h('span', { class: 'lesson-title' }, title);
  const stepEl = h('span', { class: 'lesson-step', 'aria-live': 'polite' });
  const el = h('div', { class: 'lesson-bar' },
    h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Close', onclick: onClose }, icon('close')),
    titleEl,
    stepEl,
  );
  return {
    el,
    set(t, s) {
      if (t != null) titleEl.textContent = t;
      stepEl.textContent = s || '';
    },
  };
}

export function itemRows(items) {
  return h('ul', { class: 'rows' }, items.map((it) =>
    h('li', { class: 'row' },
      speakBtn(it.pt),
      h('div', {},
        h('div', { class: 'row-pt', lang: 'pt-PT' }, it.pt),
        h('div', { class: 'row-en' }, it.en),
      ),
    ),
  ));
}

export function doneScreen({ title = 'Work complete', text, items = [], actions = [] }) {
  return h('section', { class: 'done' },
    h('h2', { class: 'done-title' }, title),
    text ? h('p', { class: 'done-text' }, text) : null,
    items.length ? itemRows(items) : null,
    h('div', { class: 'actions' }, actions),
  );
}

// ---- Text ------------------------------------------------------------------

const PUNCT = /[.,!?¿¡;:"“”«»()]/g;
const strip = (s) => String(s).replace(/…|\.\.\./g, '');

function base(s) {
  return strip(s).toLowerCase().replace(/[-–—]/g, ' ').replace(PUNCT, '').replace(/[’']/g, '').replace(/\s+/g, ' ').trim();
}
export const exact = (s) => base(String(s).normalize('NFC'));
export const loose = (s) => exact(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const ARTICLES = new Set(['o', 'a', 'os', 'as', 'um', 'uma', 'uns', 'umas']);
function dropArticle(s) {
  const parts = s.split(' ');
  return parts.length > 1 && ARTICLES.has(parts[0]) ? parts.slice(1).join(' ') : s;
}

export const answersFor = (item) => [item.pt, ...(item.alt || [])].map((a) => strip(a).trim());

export function checkAnswer(input, item) {
  const li = loose(input);
  const ei = exact(input);
  const answers = answersFor(item);
  for (const a of answers) {
    const la = loose(a);
    const ea = exact(a);
    if (li === la || dropArticle(li) === dropArticle(la)) {
      const accentsOk = ei === ea || dropArticle(ei) === dropArticle(ea);
      return { ok: true, accentsOk, articleMissing: li !== la, target: a };
    }
  }
  // Closest answer, for the comparison view.
  const target = answers
    .map((a) => ({ a, score: lcsLength(exact(input), exact(a)) }))
    .sort((x, y) => y.score - x.score)[0].a;
  return { ok: false, accentsOk: false, articleMissing: false, target };
}

function lcsTable(a, b) {
  const dp = Array.from({ length: a.length + 1 }, () => new Uint16Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  return dp;
}
const lcsLength = (a, b) => lcsTable([...a], [...b])[0][0];

// Returns the target text with the letters the learner missed wrapped in <mark>.
export function diffNodes(input, target) {
  const a = [...exact(input)];
  const t = [...String(target).normalize('NFC')];
  const b = t.map((c) => c.toLowerCase());
  const dp = lcsTable(a, b);
  const keep = new Array(b.length).fill(false);
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      keep[j] = true;
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  const out = [];
  let buf = '';
  let mode = null;
  t.forEach((c, k) => {
    const miss = !keep[k] && !/[\s.,!?¿¡…\-]/.test(c);
    if (mode === null) mode = miss;
    if (miss !== mode) {
      out.push(mode ? h('mark', {}, buf) : document.createTextNode(buf));
      buf = '';
      mode = miss;
    }
    buf += c;
  });
  if (buf) out.push(mode ? h('mark', {}, buf) : document.createTextNode(buf));
  return out;
}

export const tokens = (pt) => strip(pt).replace(/[.,!?¿¡;:]/g, '').split(/\s+/).filter(Boolean);

export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function formatDay(ts) {
  const day = 86_400_000;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.round((ts - today.getTime()) / day);
  if (diff <= 0) return 'today';
  if (diff === 1) return 'tomorrow';
  if (diff < 7) return `in ${diff} days`;
  return new Date(ts).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
}
