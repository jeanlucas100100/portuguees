import { h, speakBtn, loose } from '../ui.js';
import { UNITS, ITEMS } from '../content.js';
import { isMet } from '../srs.js';

export function renderLibrary(root) {
  const total = ITEMS.size;
  const met = [...ITEMS.keys()].filter(isMet).length;

  const search = h('input', {
    type: 'search',
    class: 'search',
    placeholder: 'Search in Portuguese or English',
    'aria-label': 'Search words and phrases',
    autocomplete: 'off',
    autocorrect: 'off',
    autocapitalize: 'off',
    spellcheck: 'false',
  });
  const list = h('div', { class: 'library' });

  function render() {
    const q = loose(search.value);
    const sections = [];
    for (const unit of UNITS) {
      const items = [...unit.words, ...(unit.phrases || [])].filter(
        (it) => !q || loose(it.pt).includes(q) || loose(it.en).includes(q),
      );
      if (!items.length) continue;
      sections.push(h('section', { class: 'lib-unit' },
        h('h2', {}, h('span', { lang: 'pt-PT' }, unit.pt), h('span', { class: 'lib-en' }, unit.en)),
        h('ul', { class: 'rows' }, items.map((it) =>
          h('li', { class: isMet(it.id) ? 'row' : 'row is-new' },
            speakBtn(it.pt),
            h('div', {},
              h('div', { class: 'row-pt', lang: 'pt-PT' }, it.pt),
              h('div', { class: 'row-en' }, it.en),
            ),
          ),
        )),
      ));
    }
    list.replaceChildren(...(sections.length ? sections : [h('p', { class: 'muted' }, 'No word or phrase matches this search.')]));
  }

  search.addEventListener('input', render);
  root.append(
    h('h1', { class: 'page-title' }, 'Library'),
    h('p', { class: 'lead' }, `You have met ${met} of ${total} words and phrases. Grey ones are still ahead of you.`),
    search,
    list,
  );
  render();
}
