// Progress is stored on this device only (localStorage). Nothing is sent anywhere.

const KEY = 'portugues-pt:v1';

const isObj = (v) => Boolean(v) && typeof v === 'object' && !Array.isArray(v);

function defaults() {
  return {
    works: {},  // { unitId: { words: timestamp, phrases: timestamp, ... } }
    srs: {},    // { itemId: { box: 1-5, due: timestamp, seen: n } }
    settings: { voiceURI: '', rate: 0.9, showEnglish: false },
  };
}

function merge(data) {
  const base = defaults();
  if (!isObj(data)) return base;
  return {
    works: isObj(data.works) ? data.works : base.works,
    srs: isObj(data.srs) ? data.srs : base.srs,
    settings: { ...base.settings, ...(isObj(data.settings) ? data.settings : {}) },
  };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? merge(JSON.parse(raw)) : defaults();
  } catch {
    return defaults();
  }
}

export const store = { state: load() };

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(store.state));
    return true;
  } catch {
    return false;
  }
}

export function markWorkDone(unitId, work) {
  (store.state.works[unitId] ||= {})[work] = Date.now();
  save();
}

export function isWorkDone(unitId, work) {
  return Boolean(store.state.works[unitId]?.[work]);
}

export function setSetting(key, value) {
  store.state.settings[key] = value;
  save();
}

export function exportProgress() {
  return JSON.stringify({ app: 'portugues', version: 1, exported: new Date().toISOString(), ...store.state });
}

export function importProgress(text) {
  const data = JSON.parse(text);
  if (!isObj(data) || !isObj(data.srs) || !isObj(data.works)) {
    throw new Error('This text is not a progress backup from this app.');
  }
  store.state = merge(data);
  save();
}

export function resetProgress() {
  const { settings } = store.state;
  store.state = defaults();
  store.state.settings = settings;
  save();
}
