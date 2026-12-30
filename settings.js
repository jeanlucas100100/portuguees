import { h, fill } from '../ui.js';
import { speak, speechSupported, portugueseVoices, hasEuropeanVoice, currentVoice, onVoicesChanged } from '../tts.js';
import { store, setSetting, exportProgress, importProgress, resetProgress } from '../store.js';

export const APP_VERSION = '1.0.0';

const VOICE_HELP = 'On iPhone: Settings → Accessibility → Read & Speak (or Spoken Content) → Voices → Portuguese → Portugal. Download a voice (an “Enhanced” one sounds best), then reopen this app.';

export function renderSettings(root) {
  // ---- Voice ---------------------------------------------------------------
  const voiceBox = h('div', {});
  function renderVoice() {
    if (!speechSupported) {
      voiceBox.replaceChildren(h('p', { class: 'callout' }, 'Speech is not available in this browser. Open the app in Safari on your iPhone.'));
      return;
    }
    const voices = portugueseVoices();
    const current = currentVoice();
    const select = h('select', { class: 'select', 'aria-label': 'Voice' },
      voices.map((v) => h('option', { value: v.voiceURI, selected: current && v.voiceURI === current.voiceURI }, `${v.name} (${v.lang.replace('_', '-')})`)),
    );
    select.addEventListener('change', () => setSetting('voiceURI', select.value));
    fill(voiceBox,
      voices.length ? select : null,
      !voices.length
        ? h('p', { class: 'callout' }, `No Portuguese voice was found on this device. ${VOICE_HELP}`)
        : !hasEuropeanVoice()
          ? h('p', { class: 'callout' }, `Only a Brazilian voice is available, so the accent will not match Portugal. ${VOICE_HELP}`)
          : null,
      h('div', { class: 'inline-actions' },
        h('button', { type: 'button', class: 'btn btn-quiet', onclick: () => speak('Olá! Bem-vindo. Vamos aprender português de Portugal.') }, 'Test the voice'),
      ),
    );
  }
  renderVoice();
  const unsubscribe = onVoicesChanged(renderVoice);

  // ---- Speed ---------------------------------------------------------------
  const rate = Number(store.state.settings.rate) || 0.9;
  const rateLabel = h('output', { class: 'rate-value' }, `${Math.round(rate * 100)}%`);
  const rateInput = h('input', { type: 'range', min: '0.6', max: '1.1', step: '0.05', value: String(rate), class: 'range', 'aria-label': 'Speaking speed' });
  rateInput.addEventListener('input', () => {
    rateLabel.textContent = `${Math.round(Number(rateInput.value) * 100)}%`;
  });
  rateInput.addEventListener('change', () => {
    setSetting('rate', Number(rateInput.value));
    speak('Muito obrigado.');
  });

  // ---- Dialogues -----------------------------------------------------------
  const enToggle = h('input', { type: 'checkbox', id: 'set-en', class: 'switch' });
  enToggle.checked = Boolean(store.state.settings.showEnglish);
  enToggle.addEventListener('change', () => setSetting('showEnglish', enToggle.checked));

  // ---- Backup --------------------------------------------------------------
  const backupArea = h('div', {});
  const status = h('p', { class: 'status', 'aria-live': 'polite' });

  function showExport() {
    const text = exportProgress();
    const area = h('textarea', { class: 'textarea', readonly: true, rows: '4', 'aria-label': 'Progress backup' }, text);
    const copy = h('button', { type: 'button', class: 'btn btn-primary' }, 'Copy');
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(text);
        status.textContent = 'Copied. Paste it in Notes or a message to yourself.';
      } catch {
        area.select();
        status.textContent = 'Select the text above and copy it.';
      }
    });
    const actions = [copy];
    if (navigator.share) {
      actions.push(h('button', { type: 'button', class: 'btn btn-quiet', onclick: () => navigator.share({ title: 'Português progress backup', text }).catch(() => {}) }, 'Share'));
    }
    backupArea.replaceChildren(area, h('div', { class: 'inline-actions' }, actions));
  }

  function showImport() {
    const area = h('textarea', { class: 'textarea', rows: '4', placeholder: 'Paste your backup here', 'aria-label': 'Paste a progress backup' });
    const restore = h('button', { type: 'button', class: 'btn btn-primary' }, 'Restore progress');
    restore.addEventListener('click', () => {
      try {
        importProgress(area.value.trim());
        status.textContent = 'Progress restored.';
        backupArea.replaceChildren();
      } catch (e) {
        status.textContent = e instanceof SyntaxError ? 'This text is not a valid backup. Copy the whole backup and try again.' : e.message;
      }
    });
    backupArea.replaceChildren(area, h('div', { class: 'inline-actions' }, restore));
  }

  // ---- Reset ---------------------------------------------------------------
  const resetBox = h('div', {});
  function resetPrompt() {
    resetBox.replaceChildren(
      h('p', { class: 'callout' }, 'This erases your review schedule and completed works on this device. Your voice settings stay.'),
      h('div', { class: 'inline-actions' },
        h('button', { type: 'button', class: 'btn btn-danger', onclick: () => { resetProgress(); resetBox.replaceChildren(h('p', { class: 'status' }, 'Progress erased.')); } }, 'Erase progress'),
        h('button', { type: 'button', class: 'btn btn-quiet', onclick: () => resetBox.replaceChildren(resetBtn) }, 'Cancel'),
      ),
    );
  }
  const resetBtn = h('button', { type: 'button', class: 'btn btn-quiet', onclick: resetPrompt }, 'Erase all progress');
  resetBox.append(resetBtn);

  // ---- Update --------------------------------------------------------------
  const updateBtn = h('button', { type: 'button', class: 'btn btn-quiet' }, 'Load the latest version');
  updateBtn.addEventListener('click', async () => {
    updateBtn.disabled = true;
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      const reg = await navigator.serviceWorker?.getRegistration();
      await reg?.update();
    } catch {
      /* reload anyway */
    }
    location.reload();
  });

  root.append(
    h('h1', { class: 'page-title' }, 'Settings'),

    h('section', { class: 'setting' },
      h('h2', {}, 'Voice'),
      h('p', {}, 'The app speaks with your iPhone’s built-in voices. Choose one from Portugal.'),
      voiceBox,
    ),

    h('section', { class: 'setting' },
      h('h2', {}, 'Speaking speed'),
      h('div', { class: 'range-row' }, rateInput, rateLabel),
    ),

    h('section', { class: 'setting' },
      h('label', { class: 'switch-row bare', for: 'set-en' }, h('span', {}, 'Show English in dialogues by default'), enToggle),
    ),

    h('section', { class: 'setting' },
      h('h2', {}, 'Backup'),
      h('p', {}, 'Your progress is stored on this phone only. Copy a backup from time to time, or before changing phones.'),
      h('div', { class: 'inline-actions' },
        h('button', { type: 'button', class: 'btn btn-quiet', onclick: showExport }, 'Copy a backup'),
        h('button', { type: 'button', class: 'btn btn-quiet', onclick: showImport }, 'Restore a backup'),
      ),
      backupArea,
      status,
    ),

    h('section', { class: 'setting' },
      h('h2', {}, 'Updates'),
      h('p', {}, 'The app works offline. After you change the code on GitHub, use this to load the new version straight away. Your progress is kept.'),
      h('div', { class: 'inline-actions' }, updateBtn),
    ),

    h('section', { class: 'setting' },
      h('h2', {}, 'Progress'),
      resetBox,
    ),

    h('section', { class: 'setting about' },
      h('h2', {}, 'How this app teaches'),
      h('p', {}, h('strong', {}, 'You choose your work. '), 'Every unit is open from the start. The shelf suggests an order, but you decide what to do and when.'),
      h('p', {}, h('strong', {}, 'Concrete before abstract. '), 'Words come with a sound and an image first, then you meet them in sentences and dialogues. Grammar comes last, as a pattern you find yourself.'),
      h('p', {}, h('strong', {}, 'The three-period lesson. '), 'Naming (this is…), recognising (show me…), recalling (what is this?). The classic Montessori sequence for new vocabulary.'),
      h('p', {}, h('strong', {}, 'Errors are information. '), 'There are no penalties. When an answer differs, you see exactly where, then you correct it yourself.'),
      h('p', {}, h('strong', {}, 'Repetition at the right time. '), 'Each item returns after 1, 3, 7, 16 and 35 days as you recall it. A miss brings it back tomorrow.'),
      h('p', {}, h('strong', {}, 'No points, streaks or badges. '), 'The reward is understanding the café menu in Lisbon.'),
      h('p', { class: 'muted' }, `Version ${APP_VERSION}`),
    ),
  );

  return unsubscribe;
}
