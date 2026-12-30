import { h, icon, add } from '../ui.js';
import { UNITS, ITEMS, worksOf, WORK_LABEL } from '../content.js';
import { isWorkDone } from '../store.js';
import { dueIds } from '../srs.js';

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return ['Bom dia', 'Good morning'];
  if (hour < 20) return ['Boa tarde', 'Good afternoon'];
  return ['Boa noite', 'Good evening'];
}

function nextWork() {
  for (const unit of UNITS) {
    for (const work of worksOf(unit)) {
      if (!isWorkDone(unit.id, work)) return { unit, work };
    }
  }
  return null;
}

function tile(unit) {
  const works = worksOf(unit);
  const done = works.filter((w) => isWorkDone(unit.id, w)).length;
  return h('a', { class: 'tile', href: `#/unit/${unit.id}` },
    h('span', { class: 'tile-emoji', 'aria-hidden': 'true' }, unit.emoji),
    h('span', { class: 'tile-pt', lang: 'pt-PT' }, unit.pt),
    h('span', { class: 'tile-en' }, unit.en),
    h('span', { class: 'tile-marks', role: 'img', 'aria-label': `${done} of ${works.length} works done` },
      works.map((w) => h('i', { class: isWorkDone(unit.id, w) ? 'mark on' : 'mark' })),
    ),
  );
}

export function renderHome(root) {
  const [pt, en] = greeting();
  const due = dueIds().filter((id) => ITEMS.has(id)).length;
  const next = nextWork();

  add(root,
    h('header', { class: 'home-head' },
      h('h1', { class: 'greeting', lang: 'pt-PT' }, pt),
      h('p', { class: 'gloss' }, en),
    ),
    due
      ? h('a', { class: 'review-card', href: '#/review' },
          h('span', {},
            h('strong', {}, `${due} ${due === 1 ? 'item' : 'items'} to review`),
            h('span', { class: 'review-sub' }, 'About 5 minutes'),
          ),
          icon('forward'),
        )
      : null,
    next
      ? h('p', { class: 'suggest' }, 'Next on the shelf: ',
          h('a', { href: `#/work/${next.unit.id}/${next.work}` }, `${next.unit.pt}, ${WORK_LABEL[next.work].toLowerCase()}`),
        )
      : h('p', { class: 'suggest' }, 'You have worked through every unit. Keep up your reviews and return to any work you like.'),
    h('h2', { class: 'section-title' }, 'Choose your work'),
    h('nav', { class: 'shelf', 'aria-label': 'Units' }, UNITS.map(tile)),
  );
}
