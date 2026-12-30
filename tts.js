// Speech uses the device's built-in voices (Web Speech API). On iPhone, a
// "Portuguese (Portugal)" voice gives the right accent. See README for how to install one.

import { store } from './store.js';

export const speechSupported =
  typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

let voices = [];
const listeners = new Set();
const langOf = (v) => (v.lang || '').replace('_', '-').toLowerCase();

function refresh() {
  if (!speechSupported) return voices;
  voices = speechSynthesis
    .getVoices()
    .filter((v) => langOf(v).startsWith('pt'))
    .sort((a, b) => (langOf(a) === 'pt-pt' ? 0 : 1) - (langOf(b) === 'pt-pt' ? 0 : 1) || a.name.localeCompare(b.name));
  return voices;
}

export function initSpeech() {
  if (!speechSupported) return;
  const changed = () => {
    refresh();
    listeners.forEach((fn) => fn());
  };
  refresh();
  if (typeof speechSynthesis.addEventListener === 'function') {
    speechSynthesis.addEventListener('voiceschanged', changed);
  } else {
    speechSynthesis.onvoiceschanged = changed;
  }
  // Some iOS versions never fire voiceschanged: poll a couple of times.
  setTimeout(changed, 400);
  setTimeout(changed, 1500);
}

export function onVoicesChanged(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export const portugueseVoices = () => refresh().slice();
export const hasEuropeanVoice = () => refresh().some((v) => langOf(v) === 'pt-pt');

export function currentVoice() {
  refresh();
  const uri = store.state.settings.voiceURI;
  return voices.find((v) => v.voiceURI === uri) || voices.find((v) => langOf(v) === 'pt-pt') || voices[0] || null;
}

// iOS only allows speech after a user gesture. A silent utterance on the first tap unlocks it.
let unlocked = false;
export function unlockSpeech() {
  if (unlocked || !speechSupported) return;
  unlocked = true;
  try {
    const u = new SpeechSynthesisUtterance(' ');
    u.volume = 0;
    speechSynthesis.speak(u);
  } catch {
    /* ignore */
  }
}

export function stopSpeech() {
  if (speechSupported) speechSynthesis.cancel();
}

export function speak(text, { slow = false } = {}) {
  return new Promise((resolve) => {
    if (!speechSupported || !text) {
      resolve();
      return;
    }
    const clean = String(text).replace(/…|\.\.\./g, '').replace(/\s*\/\s*/g, ', ').trim();
    const u = new SpeechSynthesisUtterance(clean);
    const v = currentVoice();
    if (v) {
      u.voice = v;
      u.lang = v.lang;
    } else {
      u.lang = 'pt-PT';
    }
    const rate = Number(store.state.settings.rate) || 0.9;
    u.rate = slow ? Math.max(0.45, rate * 0.65) : rate;

    let settled = false;
    const done = () => {
      if (!settled) {
        settled = true;
        resolve();
      }
    };
    u.onend = done;
    u.onerror = done;
    // Safety net: some browsers occasionally never fire "end".
    setTimeout(done, 2500 + (clean.length * 140) / u.rate);

    const go = () => speechSynthesis.speak(u);
    if (speechSynthesis.speaking || speechSynthesis.pending) {
      speechSynthesis.cancel();
      setTimeout(go, 80);
    } else {
      go();
    }
  });
}
