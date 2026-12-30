// Words: the Montessori three-period lesson.
// 1. Naming ("This is…")  2. Recognising ("Show me…")  3. Recalling ("What is this?")

import { h, plaque, lessonBar, doneScreen, tokens, shuffle, fill } from '../ui.js';
import { produceExercise, choiceExercise } from '../exercises.js';
import { speak } from '../tts.js';
import { markWorkDone } from '../store.js';
import { recordAll } from '../srs.js';

export function renderWords(root, unit, go) {
  const items = unit.words;
  const bar = lessonBar('Naming', () => go(`#/unit/${unit.id}`));
  const stage = h('div', { class: 'lesson' });
  root.append(bar.el, stage);
  const show = (...nodes) => {
    fill(stage, ...nodes);
    window.scrollTo(0, 0);
  };

  // ---- 1. Naming -----------------------------------------------------------
  function naming(i) {
    const it = items[i];
    const last = i === items.length - 1;
    bar.set('Naming', `${i + 1} of ${items.length}`);
    show(
      h('p', { class: 'instruction' }, 'Listen and look. Tap the tile to hear it again.'),
      h('div', { class: 'visual', 'aria-hidden': 'true' }, it.emoji),
      plaque(it.pt),
      h('p', { class: 'meaning' }, it.en),
      it.note ? h('p', { class: 'note' }, it.note) : null,
      h('div', { class: 'actions' },
        h('button', { type: 'button', class: 'btn btn-primary', onclick: () => (last ? recognising() : naming(i + 1)) }, last ? 'Continue to recognising' : 'Next'),
        h('button', { type: 'button', class: 'btn btn-quiet', onclick: () => speak(it.pt, { slow: true }) }, 'Hear it slowly'),
      ),
    );
    speak(it.pt);
  }

  // ---- 2. Recognising ------------------------------------------------------
  function recognising() {
    const queue = shuffle(items);
    const again = new Set();
    let done = 0;

    function next() {
      if (!queue.length) {
        recalling();
        return;
      }
      const it = queue[0];
      bar.set('Recognising', `${done + 1} of ${items.length}`);
      const others = shuffle(items.filter((x) => x !== it)).slice(0, 3);
      const options = shuffle([it, ...others]).map((x) => ({
        correct: x === it,
        reveal: x.pt,
        label: [h('span', { class: 'choice-visual', 'aria-hidden': 'true' }, x.emoji), h('span', { class: 'choice-text' }, x.en)],
      }));
      show(
        h('p', { class: 'instruction' }, 'Listen. Which one is it?'),
        plaque(it.pt, { small: true }),
        choiceExercise({
          options,
          onDone: (firstTry) => {
            queue.shift();
            if (!firstTry && !again.has(it)) {
              again.add(it);
              queue.push(it); // see it once more at the end
            } else {
              done++;
            }
            next();
          },
        }),
      );
      speak(it.pt);
    }
    next();
  }

  // ---- 3. Recalling --------------------------------------------------------
  function recalling() {
    const queue = shuffle(items);
    const results = new Map();
    let k = 0;

    function next() {
      if (k >= queue.length) {
        finish(results);
        return;
      }
      const it = queue[k];
      bar.set('Recalling', `${k + 1} of ${queue.length}`);
      const ex = produceExercise(it, (ok) => {
        results.set(it.id, ok);
        k++;
        next();
      });
      show(
        h('p', { class: 'instruction' }, tokens(it.pt).length >= 3 ? 'Put the words in order.' : 'Write it in Portuguese.'),
        h('div', { class: 'visual small', 'aria-hidden': 'true' }, it.emoji),
        h('p', { class: 'meaning prompt' }, it.en),
        ex,
      );
      ex.focusFirst();
    }
    next();
  }

  function finish(results) {
    recordAll(results);
    markWorkDone(unit.id, 'words');
    bar.set('Words', '');
    show(doneScreen({
      text: 'These words now join your review. You will see them again tomorrow, then at growing intervals.',
      items,
      actions: [
        h('button', { type: 'button', class: 'btn btn-primary', onclick: () => go(`#/unit/${unit.id}`) }, 'Back to the unit'),
        h('button', { type: 'button', class: 'btn btn-quiet', onclick: () => go(`#/work/${unit.id}/words`) }, 'Repeat this work'),
      ],
    }));
  }

  naming(0);
}
