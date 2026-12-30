import { initSpeech, unlockSpeech, stopSpeech } from './tts.js';
import { unitById, worksOf } from './content.js';
import { renderHome } from './views/home.js';
import { renderUnit } from './views/unit.js';
import { renderWords } from './views/words.js';
import { renderPhrases } from './views/phrases.js';
import { renderDialogue } from './views/dialogue.js';
import { renderPattern } from './views/pattern.js';
import { renderReview } from './views/review.js';
import { renderLibrary } from './views/library.js';
import { renderSettings } from './views/settings.js';

const view = document.getElementById('view');
const tabs = document.getElementById('tabs');
const WORKS = { words: renderWords, phrases: renderPhrases, dialogue: renderDialogue, pattern: renderPattern };
let cleanup = null;

function go(hash) {
  if (location.hash === hash) route();
  else location.hash = hash;
}

function route() {
  stopSpeech();
  if (typeof cleanup === 'function') cleanup();
  cleanup = null;
  view.replaceChildren();
  document.body.classList.remove('focus');

  const [page, a, b] = (location.hash || '#/').replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  const unit = a ? unitById(a) : null;
  let tab = 'home';

  if (!page) {
    cleanup = renderHome(view, go);
  } else if (page === 'unit' && unit) {
    cleanup = renderUnit(view, unit, go);
  } else if (page === 'work' && unit && WORKS[b] && worksOf(unit).includes(b)) {
    document.body.classList.add('focus');
    cleanup = WORKS[b](view, unit, go);
  } else if (page === 'review' || page === 'practice') {
    tab = 'review';
    cleanup = renderReview(view, go, { free: page === 'practice' });
  } else if (page === 'library') {
    tab = 'library';
    cleanup = renderLibrary(view, go);
  } else if (page === 'settings') {
    tab = 'settings';
    cleanup = renderSettings(view, go);
  } else {
    location.replace('#/');
    return;
  }

  for (const link of tabs.querySelectorAll('a')) {
    if (link.dataset.tab === tab) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  window.scrollTo(0, 0);
}

initSpeech();
document.addEventListener('touchend', unlockSpeech, { once: true, passive: true });
document.addEventListener('click', unlockSpeech, { once: true });
window.addEventListener('hashchange', route);
route();

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
