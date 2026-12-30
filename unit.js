import { h, icon } from '../ui.js';
import { worksOf, workDesc, WORK_LABEL } from '../content.js';
import { isWorkDone } from '../store.js';

export function renderUnit(root, unit) {
  const works = worksOf(unit);
  root.append(
    h('a', { class: 'back', href: '#/' }, icon('back'), 'Shelf'),
    h('header', { class: 'unit-head' },
      h('div', { class: 'unit-emoji', 'aria-hidden': 'true' }, unit.emoji),
      h('h1', { class: 'unit-title', lang: 'pt-PT' }, unit.pt),
      h('p', { class: 'unit-en' }, unit.en),
      h('p', { class: 'unit-intro' }, unit.intro),
    ),
    h('ol', { class: 'works' }, works.map((w, i) => {
      const done = isWorkDone(unit.id, w);
      return h('li', { class: 'work' },
        h('a', { href: `#/work/${unit.id}/${w}` },
          h('span', { class: 'work-num', 'aria-hidden': 'true' }, String(i + 1)),
          h('span', { class: 'work-text' },
            h('span', { class: 'work-name' }, WORK_LABEL[w]),
            h('span', { class: 'work-desc' }, workDesc(unit, w)),
          ),
          h('span', { class: done ? 'work-state done' : 'work-state' }, done ? 'Done' : ''),
        ),
      );
    })),
    h('p', { class: 'hint' }, 'Suggested order: from concrete to abstract. You can start with any work and repeat it as often as you like.'),
  );
}
