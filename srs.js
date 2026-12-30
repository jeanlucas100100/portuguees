// Spaced review with five Leitner boxes.
// A new item starts in box 1 (back tomorrow). Each correct recall moves it up a box;
// a miss sends it back to box 1. No streaks, no points: just the right item at the right time.

import { store, save } from './store.js';

const DAY = 86_400_000;
export const INTERVALS = [0, 1, 3, 7, 16, 35]; // days, indexed by box

export function startOfDay(t = Date.now()) {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

const dueFor = (box) => startOfDay() + INTERVALS[box] * DAY;

export function record(id, correct) {
  const srs = store.state.srs;
  const cur = srs[id];
  if (!cur) {
    srs[id] = { box: 1, due: dueFor(1), seen: 1 };
    return;
  }
  cur.box = correct ? Math.min(5, (cur.box || 1) + 1) : 1;
  cur.due = dueFor(cur.box);
  cur.seen = (cur.seen || 0) + 1;
}

export function recordAll(results) {
  for (const [id, ok] of results) record(id, ok);
  save();
}

export function dueIds(now = Date.now()) {
  return Object.entries(store.state.srs)
    .filter(([, s]) => s.due <= now)
    .map(([id]) => id);
}

export function nextDue(now = Date.now()) {
  const later = Object.values(store.state.srs).map((s) => s.due).filter((d) => d > now);
  return later.length ? Math.min(...later) : null;
}

export const isMet = (id) => Boolean(store.state.srs[id]);
