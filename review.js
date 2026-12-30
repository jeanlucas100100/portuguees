// Review: items come back at growing intervals. Free practice: any items, schedule untouched.

import { h, plaque, lessonBar, doneScreen, shuffle, tokens, formatDay, add, fill } from '../ui.js';
import { produceExercise, choiceExercise } from '../exercises.js';
import { speak } from '../tts.js';
import { store, save } from '../store.js';
import { ITEMS, unitById } from '../content.js';
import { dueIds, nextDue, record } from '../srs.js';

const SESSION = 10;

export function renderReview(root, go, { free = false } = {}) {
  const met = Object.keys(store.state.srs).filter((id) => ITEMS.has(id));
  const due = dueIds().filter((id) => ITEMS.has(id));
  const title = free ? 'Free practice' : 'Review';

  if (!met.length) {
    root.append(
      h('h1', { class: 'page-title' }, title),
      h('p', { class: 'lead' }, 'Nothing here yet. Words and phrases you meet in a unit come here, then return after 1 day, 3 days, a week, and so on.'),
      h('div', { class: 'actions' }, h('a', { class: 'btn btn-primary', href: '#/' }, 'Choose a unit')),
    );
    return;
  }

  if (!free && !due.length) {
    const next = nextDue();
    add(root,
      h('h1', { class: 'page-title' }, title),
      h('p', { class: 'lead' }, 'Nothing to review today.'),
      next ? h('p', { class: 'muted' }, `Next review: ${formatDay(next)}.`) : null,
      h('div', { class: 'actions' },
        h('a', { class: 'btn btn-quiet', href: '#/practice' }, 'Practise anyway'),
      ),
      h('p', { class: 'hint' }, 'Free practice uses words you have already met and does not change your review schedule.'),
    );
    return;
  }

  const pickFrom = free ? met : due;
  const ids = shuffle(pickFrom).slice(0, SESSION);

  root.append(
    h('h1', { class: 'page-title' }, title),
    h('p', { class: 'lead' }, free
      ? `${ids.length} items you have already met, in random order. Your review schedule will not change.`
      : `${due.length} ${due.length === 1 ? 'item is' : 'items are'} ready. A session takes about 5 minutes${due.length > SESSION ? ` and covers ${SESSION} of them` : ''}.`),
    h('div', { class: 'actions' }, h('button', { type: 'button', class: 'btn btn-primary', onclick: start }, 'Start')),
  );

  function start() {
    document.body.classList.add('focus');
    root.replaceChildren();
    const bar = lessonBar(title, () => go('#/'));
    const stage = h('div', { class: 'lesson' });
    root.append(bar.el, stage);
    const show = (...nodes) => {
      fill(stage, ...nodes);
      window.scrollTo(0, 0);
    };

    const missed = [];
    let k = 0;
    let firstTryCount = 0;

    function next() {
      if (k >= ids.length) {
        finish();
        return;
      }
      const it = ITEMS.get(ids[k]);
      const box = store.state.srs[it.id]?.box || 1;
      bar.set(title, `${k + 1} of ${ids.length}`);
      const recognise = free ? Math.random() < 0.35 : box <= 1;
      const onResult = (ok) => {
        if (ok) firstTryCount++;
        else missed.push(it);
        if (!free) {
          record(it.id, ok);
          save();
        }
        k++;
        next();
      };
      if (recognise) recogniseStep(it, onResult);
      else recallStep(it, onResult);
    }

    function recogniseStep(it, onResult) {
      const pool = [...ITEMS.values()].filter((x) => x.kind === it.kind && x !== it);
      const sameUnit = shuffle(pool.filter((x) => x.unit === it.unit));
      const others = sameUnit.length >= 3 ? sameUnit.slice(0, 3) : [...sameUnit, ...shuffle(pool.filter((x) => x.unit !== it.unit))].slice(0, 3);
      const options = shuffle([it, ...others]).map((x) => ({
        correct: x === it,
        reveal: x.pt,
        label: [x.emoji ? h('span', { class: 'choice-visual', 'aria-hidden': 'true' }, x.emoji) : null, h('span', { class: 'choice-text' }, x.en)],
      }));
      show(
        h('p', { class: 'instruction' }, 'Listen. What does it mean?'),
        plaque(it.pt, { small: true }),
        choiceExercise({ options, onDone: onResult }),
      );
      speak(it.pt);
    }

    function recallStep(it, onResult) {
      const ex = produceExercise(it, onResult);
      show(
        h('p', { class: 'instruction' }, tokens(it.pt).length >= 3 ? 'Put the words in order.' : 'Write it in Portuguese.'),
        h('div', { class: 'visual small', 'aria-hidden': 'true' }, it.emoji || unitById(it.unit).emoji),
        h('p', { class: 'meaning prompt' }, it.en),
        ex,
      );
      ex.focusFirst();
    }

    function finish() {
      bar.set(title, '');
      const n = ids.length;
      const text = free
        ? `You practised ${n} items.`
        : missed.length
          ? `${firstTryCount} of ${n} recalled on the first try. The others come back tomorrow:`
          : `All ${n} recalled on the first try. Each one now comes back a little later than before.`;
      show(doneScreen({
        title: free ? 'Practice complete' : 'Review complete',
        text,
        items: free ? [] : missed,
        actions: [
          h('button', { type: 'button', class: 'btn btn-primary', onclick: () => go('#/') }, 'Back to the shelf'),
          free ? h('button', { type: 'button', class: 'btn btn-quiet', onclick: () => go('#/practice') }, 'Practise 10 more') : null,
        ],
      }));
    }

    next();
  }
}

