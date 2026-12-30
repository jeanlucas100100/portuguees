// Phrases: hear a useful sentence, then build it with movable words.

import { h, lessonBar, doneScreen, speakBtn, tokens, fill } from '../ui.js';
import { produceExercise } from '../exercises.js';
import { speak } from '../tts.js';
import { markWorkDone } from '../store.js';
import { recordAll } from '../srs.js';

export function renderPhrases(root, unit, go) {
  const items = unit.phrases;
  const bar = lessonBar('Phrases', () => go(`#/unit/${unit.id}`));
  const stage = h('div', { class: 'lesson' });
  root.append(bar.el, stage);
  const show = (...nodes) => {
    fill(stage, ...nodes);
    window.scrollTo(0, 0);
  };

  const results = new Map();
  let k = 0;

  function next() {
    if (k >= items.length) {
      finish();
      return;
    }
    const it = items[k];
    bar.set('Phrases', `${k + 1} of ${items.length}`);
    const ex = produceExercise(it, (ok) => {
      results.set(it.id, ok);
      k++;
      next();
    });
    show(
      h('p', { class: 'instruction' }, tokens(it.pt).length >= 3 ? 'Listen, then build the sentence.' : 'Listen, then write it.'),
      h('p', { class: 'meaning prompt' }, it.en),
      h('div', { class: 'listen-row' },
        speakBtn(it.pt, { label: 'Listen' }),
        h('button', { type: 'button', class: 'link-btn', onclick: () => speak(it.pt, { slow: true }) }, 'Slowly'),
      ),
      ex,
    );
    speak(it.pt);
    ex.focusFirst();
  }

  function finish() {
    recordAll(results);
    markWorkDone(unit.id, 'phrases');
    bar.set('Phrases', '');
    show(doneScreen({
      text: 'These sentences now join your review.',
      items,
      actions: [
        h('button', { type: 'button', class: 'btn btn-primary', onclick: () => go(`#/unit/${unit.id}`) }, 'Back to the unit'),
        h('button', { type: 'button', class: 'btn btn-quiet', onclick: () => go(`#/work/${unit.id}/phrases`) }, 'Repeat this work'),
      ],
    }));
  }

  next();
}
