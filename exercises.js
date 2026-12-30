// Exercise components. Each one reports whether the learner got it right on the
// first attempt, but always lets them compare, retry and move on at their own pace.

import { h, checkAnswer, diffNodes, tokens, shuffle, loose, speakBtn, fill } from './ui.js';
import { speak } from './tts.js';

const ACCENTS = ['á', 'à', 'â', 'ã', 'é', 'ê', 'í', 'ó', 'ô', 'õ', 'ú', 'ç'];

// Short answers are typed; longer ones are built with movable words.
export function produceExercise(item, onDone) {
  return tokens(item.pt).length >= 3 ? tileExercise(item, onDone) : typingExercise(item, onDone);
}

const noteEl = (item) => (item.note ? h('p', { class: 'note' }, item.note) : null);

// "Say it aloud" alternative: the learner speaks, reveals, and judges for themselves.
function sayAloudFlow(fb, item, hideForm, onResult) {
  hideForm();
  const reveal = h('button', { type: 'button', class: 'btn btn-primary', onclick: show }, 'Show the answer');
  fill(fb,
    h('p', { class: 'fb-title' }, 'Say it out loud now.'),
    h('div', { class: 'actions' }, reveal),
  );
  reveal.focus();
  function show() {
    speak(item.pt);
    fill(fb,
      h('p', { class: 'fb-answer', lang: 'pt-PT' }, item.pt, ' ', speakBtn(item.pt)),
      noteEl(item),
      h('p', { class: 'fb-question' }, 'Did you say it?'),
      h('div', { class: 'actions row-actions' },
        h('button', { type: 'button', class: 'btn btn-primary', onclick: () => onResult(true) }, 'Yes'),
        h('button', { type: 'button', class: 'btn btn-quiet', onclick: () => onResult(false) }, 'Not yet'),
      ),
    );
  }
}

export function typingExercise(item, onDone) {
  let first = null;

  const input = h('input', {
    class: 'answer-input',
    type: 'text',
    lang: 'pt-PT',
    autocomplete: 'off',
    autocorrect: 'off',
    autocapitalize: 'off',
    spellcheck: 'false',
    enterkeyhint: 'done',
    placeholder: 'Type in Portuguese',
    'aria-label': 'Your answer in Portuguese',
  });

  const accentBar = h('div', { class: 'accent-bar', role: 'group', 'aria-label': 'Accented letters' },
    ACCENTS.map((ch) => {
      const key = h('button', { type: 'button', class: 'accent-key', lang: 'pt-PT' }, ch);
      const press = (e) => {
        e.preventDefault(); // keep the keyboard open
        insertAt(input, ch);
      };
      key.addEventListener('touchstart', press, { passive: false });
      key.addEventListener('mousedown', press);
      key.addEventListener('click', (e) => { if (e.detail === 0) insertAt(input, ch); }); // keyboard users
      return key;
    }),
  );

  const fb = h('div', { class: 'feedback', 'aria-live': 'polite' });
  const form = h('form', { class: 'produce', onsubmit: (e) => { e.preventDefault(); check(); } },
    input,
    accentBar,
    h('div', { class: 'actions' },
      h('button', { type: 'submit', class: 'btn btn-primary' }, 'Check'),
      h('button', { type: 'button', class: 'btn btn-quiet', onclick: () => sayAloudFlow(fb, item, () => { form.hidden = true; }, finish) }, 'Say it aloud instead'),
    ),
  );

  function finish(ok) {
    if (first === null) first = ok;
    onDone(first);
  }

  function check() {
    const value = input.value.trim();
    if (!value) {
      input.focus();
      return;
    }
    const r = checkAnswer(value, item);
    if (first === null) first = r.ok;
    speak(r.target);
    input.blur();
    form.hidden = true;

    if (r.ok) {
      let title = 'Certo.';
      if (!r.accentsOk) title = 'Certo. Mind the accents.';
      else if (r.articleMissing) title = 'Certo. Learn it with its article.';
      fill(fb,
        h('p', { class: 'fb-title' }, title),
        h('p', { class: 'fb-answer', lang: 'pt-PT' }, r.accentsOk ? r.target : diffNodes(value, r.target), ' ', speakBtn(r.target)),
        noteEl(item),
        h('div', { class: 'actions' }, h('button', { type: 'button', class: 'btn btn-primary', onclick: () => finish(true) }, 'Continue')),
      );
    } else {
      fill(fb,
        h('p', { class: 'fb-title' }, 'Compare'),
        h('div', { class: 'compare' },
          h('p', { class: 'compare-yours' }, h('span', { class: 'compare-label' }, 'You wrote'), value),
          h('p', { class: 'compare-target', lang: 'pt-PT' }, h('span', { class: 'compare-label' }, 'Portuguese'), diffNodes(value, r.target), ' ', speakBtn(r.target)),
        ),
        noteEl(item),
        h('div', { class: 'actions' },
          h('button', { type: 'button', class: 'btn btn-primary', onclick: () => finish(false) }, 'Continue'),
          h('button', { type: 'button', class: 'btn btn-quiet', onclick: retry }, 'Try again'),
        ),
      );
    }
    fb.querySelector('.btn')?.focus();
  }

  function retry() {
    fill(fb);
    form.hidden = false;
    input.value = '';
    input.focus();
  }

  const root = h('div', { class: 'exercise' }, form, fb);
  root.focusFirst = () => input.focus();
  return root;
}

function insertAt(input, ch) {
  const start = input.selectionStart ?? input.value.length;
  const end = input.selectionEnd ?? start;
  input.value = input.value.slice(0, start) + ch + input.value.slice(end);
  input.focus();
  input.setSelectionRange(start + ch.length, start + ch.length);
}

// Movable words: tap words in order to build the sentence.
export function tileExercise(item, onDone) {
  const words = tokens(item.pt);
  let first = null;
  let order = scramble(words);
  let placed = [];

  const line = h('div', { class: 'tile-line', 'aria-label': 'Your sentence' });
  const pool = h('div', { class: 'tile-pool', 'aria-label': 'Words to use' });
  const checkBtn = h('button', { type: 'button', class: 'btn btn-primary', onclick: check }, 'Check');
  const fb = h('div', { class: 'feedback', 'aria-live': 'polite' });
  const work = h('div', { class: 'produce' },
    line,
    pool,
    h('div', { class: 'actions' },
      checkBtn,
      h('button', { type: 'button', class: 'btn btn-quiet', onclick: () => sayAloudFlow(fb, item, () => { work.hidden = true; }, finish) }, 'Say it aloud instead'),
    ),
  );

  function render() {
    line.replaceChildren(
      ...placed.map((idx, pos) =>
        h('button', { type: 'button', class: 'word-tile', lang: 'pt-PT', onclick: () => { placed.splice(pos, 1); render(); } }, words[idx]),
      ),
    );
    if (!placed.length) line.append(h('span', { class: 'tile-hint' }, 'Tap the words in order'));
    pool.replaceChildren(
      ...order.map((idx) =>
        placed.includes(idx)
          ? h('span', { class: 'word-tile ghost', 'aria-hidden': 'true' }, words[idx])
          : h('button', { type: 'button', class: 'word-tile', lang: 'pt-PT', onclick: () => { placed.push(idx); render(); } }, words[idx]),
      ),
    );
    checkBtn.disabled = placed.length !== words.length;
  }

  function finish(ok) {
    if (first === null) first = ok;
    onDone(first);
  }

  function check() {
    const built = placed.map((i) => words[i]);
    const ok = loose(built.join(' ')) === loose(words.join(' '));
    if (first === null) first = ok;
    speak(item.pt);
    if (!ok) {
      [...line.children].forEach((el, pos) => {
        if (loose(built[pos] || '') !== loose(words[pos] || '')) el.classList.add('off');
      });
    }
    [...line.children, ...pool.children].forEach((el) => { el.disabled = true; });
    checkBtn.parentElement.hidden = true;

    fill(fb,
      h('p', { class: 'fb-title' }, ok ? 'Certo.' : 'Compare with the sentence'),
      h('p', { class: 'fb-answer', lang: 'pt-PT' }, item.pt, ' ', speakBtn(item.pt)),
      noteEl(item),
      h('div', { class: 'actions' },
        h('button', { type: 'button', class: 'btn btn-primary', onclick: () => finish(ok) }, 'Continue'),
        ok ? null : h('button', { type: 'button', class: 'btn btn-quiet', onclick: retry }, 'Try again'),
      ),
    );
    fb.querySelector('.btn')?.focus();
  }

  function retry() {
    fill(fb);
    placed = [];
    order = scramble(words);
    checkBtn.parentElement.hidden = false;
    render();
  }

  render();
  const root = h('div', { class: 'exercise' }, work, fb);
  root.focusFirst = () => {};
  return root;
}

function scramble(words) {
  const idx = words.map((_, i) => i);
  if (words.length < 2) return idx;
  let out = shuffle(idx);
  for (let tries = 0; tries < 10 && out.every((v, i) => v === i); tries++) out = shuffle(idx);
  return out;
}

// Multiple choice. A wrong option stays visible, dimmed, and can show what it really is.
export function choiceExercise({ options, onDone, autoAdvance = true }) {
  let first = null;
  let finished = false;
  const list = h('div', { class: 'choices' });
  for (const opt of options) {
    const btn = h('button', { type: 'button', class: 'choice' }, opt.label);
    btn.addEventListener('click', () => {
      if (finished) return;
      if (opt.correct) {
        finished = true;
        if (first === null) first = true;
        btn.classList.add('is-right');
        [...list.children].forEach((b) => { if (b !== btn) b.disabled = true; });
        if (autoAdvance) setTimeout(() => onDone(first), 650);
        else onDone(first);
      } else {
        if (first === null) first = false;
        btn.classList.add('is-off');
        btn.disabled = true;
        if (opt.reveal) btn.append(h('span', { class: 'choice-reveal', lang: 'pt-PT' }, opt.reveal));
      }
    });
    list.append(btn);
  }
  return list;
}
