// Pattern: examples first, then a question, then the rule. Concrete to abstract.

import { h, lessonBar, speakBtn } from '../ui.js';
import { choiceExercise } from '../exercises.js';
import { markWorkDone } from '../store.js';

export function renderPattern(root, unit, go) {
  const p = unit.pattern;
  const bar = lessonBar('Pattern', () => go(`#/unit/${unit.id}`));
  const stage = h('div', { class: 'lesson' });
  root.append(bar.el, stage);
  bar.set('Pattern', 'Look');

  const revealBtn = h('button', { type: 'button', class: 'btn btn-primary', onclick: reveal }, 'Show the rule');
  const after = h('div', {});

  stage.append(
    h('h2', { class: 'pattern-title' }, p.title),
    h('p', { class: 'instruction' }, 'Look and listen.'),
    h('ul', { class: 'examples' }, p.examples.map((ex) =>
      h('li', { class: 'example' },
        speakBtn(ex.pt),
        h('div', {},
          h('div', { class: 'example-pt', lang: 'pt-PT' }, ex.pt),
          h('div', { class: 'example-en' }, ex.en),
        ),
      ),
    )),
    h('p', { class: 'question' }, p.question),
    h('div', { class: 'actions' }, revealBtn),
    after,
  );

  function reveal() {
    revealBtn.parentElement.remove();
    bar.set('Pattern', 'The rule');
    after.append(h('div', { class: 'rule', html: p.rule }));
    showCheck(0);
    after.firstElementChild.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  function showCheck(i) {
    const checks = p.checks || [];
    if (i >= checks.length) {
      after.append(h('div', { class: 'actions' },
        h('button', { type: 'button', class: 'btn btn-primary', onclick: finish }, 'Finish'),
      ));
      return;
    }
    const c = checks[i];
    const box = h('div', { class: 'check' },
      h('p', { class: 'check-q' }, c.q),
    );
    box.append(choiceExercise({
      autoAdvance: false,
      options: c.options.map((label, idx) => ({ label: h('span', { class: 'choice-text', lang: 'pt-PT' }, label), correct: idx === c.answer })),
      onDone: () => {
        box.append(h('p', { class: 'explain' }, c.explain));
        showCheck(i + 1);
        after.lastElementChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      },
    }));
    after.append(box);
  }

  function finish() {
    markWorkDone(unit.id, 'pattern');
    go(`#/unit/${unit.id}`);
  }
}
