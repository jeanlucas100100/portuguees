// Dialogue: listen to a short scene, then play one of the parts.

import { h, lessonBar, icon, fill } from '../ui.js';
import { speak, stopSpeech } from '../tts.js';
import { store, setSetting, markWorkDone } from '../store.js';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export function renderDialogue(root, unit, go) {
  const d = unit.dialogue;
  const bar = lessonBar('Dialogue', () => go(`#/unit/${unit.id}`));
  const stage = h('div', { class: 'lesson' });
  root.append(bar.el, stage);
  const show = (...nodes) => {
    fill(stage, ...nodes);
    window.scrollTo(0, 0);
  };

  let run = 0; // incremented to stop any "play all" loop in progress
  const stop = () => {
    run++;
    stopSpeech();
  };

  // ---- Listen & read -------------------------------------------------------
  function listen() {
    stop();
    bar.set('Dialogue', 'Listen');
    let showEnglish = Boolean(store.state.settings.showEnglish);

    const lineEls = d.lines.map((ln) => {
      const en = h('p', { class: 'line-en' }, ln.en);
      en.hidden = !showEnglish;
      const li = h('li', { class: 'line', 'data-s': ln.s },
        h('span', { class: 'line-speaker' }, d.speakers[ln.s]),
        h('button', { type: 'button', class: 'line-body', lang: 'pt-PT', onclick: () => { stop(); speak(ln.pt); en.hidden = false; } },
          h('span', { class: 'line-pt' }, ln.pt),
          icon('speaker'),
        ),
        en,
      );
      li.en = en;
      return li;
    });

    const toggle = h('input', { type: 'checkbox', id: 'show-en', class: 'switch' });
    toggle.checked = showEnglish;
    toggle.addEventListener('change', () => {
      showEnglish = toggle.checked;
      setSetting('showEnglish', showEnglish);
      lineEls.forEach((li) => { li.en.hidden = !showEnglish; });
    });

    const playBtn = h('button', { type: 'button', class: 'btn btn-primary' }, 'Play the whole scene');
    playBtn.addEventListener('click', async () => {
      if (playBtn.dataset.playing) {
        stop();
        return;
      }
      const myRun = ++run;
      playBtn.dataset.playing = '1';
      playBtn.textContent = 'Stop';
      for (let i = 0; i < d.lines.length; i++) {
        if (run !== myRun) break;
        lineEls.forEach((li, j) => li.classList.toggle('current', j === i));
        lineEls[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        await speak(d.lines[i].pt);
        if (run !== myRun) break;
        await wait(450);
      }
      lineEls.forEach((li) => li.classList.remove('current'));
      delete playBtn.dataset.playing;
      playBtn.textContent = 'Play the whole scene';
    });

    show(
      h('p', { class: 'scene' }, d.scene),
      h('label', { class: 'switch-row', for: 'show-en' }, h('span', {}, 'Show English'), toggle),
      h('p', { class: 'instruction' }, 'Tap a line to hear it.'),
      h('ol', { class: 'dialogue' }, lineEls),
      h('div', { class: 'actions' },
        playBtn,
        h('button', { type: 'button', class: 'btn btn-quiet', onclick: chooseRole }, 'Play a part'),
      ),
    );
  }

  // ---- Role-play -----------------------------------------------------------
  function chooseRole() {
    stop();
    bar.set('Dialogue', 'Choose a part');
    show(
      h('p', { class: 'instruction' }, 'Which part do you want to play? The app reads the other one.'),
      h('div', { class: 'choices' },
        ['A', 'B'].map((s) => h('button', { type: 'button', class: 'choice', onclick: () => rolePlay(s) },
          h('span', { class: 'choice-text' }, h('span', { class: 'pt', lang: 'pt-PT' }, d.speakers[s]), ' ', h('span', { class: 'muted' }, `(${d.speakersEn[s]})`)),
        )),
      ),
      h('div', { class: 'actions' }, h('button', { type: 'button', class: 'btn btn-quiet', onclick: listen }, 'Back to listening')),
    );
  }

  function rolePlay(mine) {
    stop();
    const list = h('ol', { class: 'dialogue' });
    const controls = h('div', { class: 'actions' });
    show(
      h('p', { class: 'instruction' }, `You are ${d.speakers[mine]}. Say your lines out loud.`),
      list,
      controls,
    );
    let step = 0;

    function next() {
      if (step >= d.lines.length) {
        finished(mine);
        return;
      }
      const ln = d.lines[step];
      bar.set('Role-play', `${step + 1} of ${d.lines.length}`);
      if (ln.s !== mine) {
        list.append(lineItem(ln));
        speak(ln.pt);
        step++;
        controls.replaceChildren(nextBtn());
      } else {
        const card = h('li', { class: 'line your-turn', 'data-s': ln.s },
          h('span', { class: 'line-speaker' }, 'Your turn'),
          h('p', { class: 'line-prompt' }, `Say: ${ln.en}`),
        );
        list.append(card);
        controls.replaceChildren(
          h('button', { type: 'button', class: 'btn btn-primary', onclick: () => {
            card.replaceWith(lineItem(ln, true));
            speak(ln.pt);
            step++;
            controls.replaceChildren(nextBtn());
          } }, 'I said it: show me'),
        );
      }
      list.lastElementChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }

    const nextBtn = () => {
      const b = h('button', { type: 'button', class: 'btn btn-primary', onclick: next }, step >= d.lines.length ? 'Finish' : 'Next line');
      setTimeout(() => b.focus({ preventScroll: true }), 0);
      return b;
    };

    function lineItem(ln, isMine = false) {
      return h('li', { class: isMine ? 'line mine' : 'line', 'data-s': ln.s },
        h('span', { class: 'line-speaker' }, d.speakers[ln.s]),
        h('button', { type: 'button', class: 'line-body', lang: 'pt-PT', onclick: () => speak(ln.pt) },
          h('span', { class: 'line-pt' }, ln.pt),
          icon('speaker'),
        ),
        store.state.settings.showEnglish ? h('p', { class: 'line-en' }, ln.en) : null,
      );
    }

    next();
  }

  function finished(mine) {
    markWorkDone(unit.id, 'dialogue');
    const other = mine === 'A' ? 'B' : 'A';
    bar.set('Dialogue', '');
    show(
      h('section', { class: 'done' },
        h('h2', { class: 'done-title' }, 'Scene complete'),
        h('p', { class: 'done-text' }, 'Try the other part, or come back to this scene another day. Repetition is how the phrases become yours.'),
        h('div', { class: 'actions' },
          h('button', { type: 'button', class: 'btn btn-primary', onclick: () => go(`#/unit/${unit.id}`) }, 'Back to the unit'),
          h('button', { type: 'button', class: 'btn btn-quiet', onclick: () => rolePlay(other) }, `Play ${d.speakers[other]}`),
        ),
      ),
    );
  }

  listen();
  return stop;
}
