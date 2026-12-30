# Português

A calm, self-paced app for learning **European Portuguese** (Portugal), built for short daily sessions on iPhone. Beginner level, focused on travel and daily life.

It follows Montessori principles rather than gamification: no points, streaks, hearts or badges.

- **You choose your work.** All 14 units are open from the start. The shelf suggests an order; you decide.
- **Concrete before abstract.** Sound and image first, then sentences and dialogues, grammar last, as a pattern you discover.
- **Three-period lesson** for vocabulary: naming, recognising, recalling.
- **Control of error.** Answers are compared letter by letter so you can see and fix the difference yourself.
- **Spaced review.** Items come back after 1, 3, 7, 16 and 35 days. A miss brings an item back tomorrow.

It is a Progressive Web App: plain HTML, CSS and JavaScript, no build step, no account, no tracking. Progress stays on your phone. Audio uses the iPhone's built-in Portuguese voices.

---

## 1. Put it on GitHub

You need a free GitHub account. On a free plan, GitHub Pages only works with a **public** repository.

**Option A: in the browser (no tools needed)**

1. Unzip the download on your computer.
2. On github.com, click **New repository**. Name it, for example, `portugues`. Set it to **Public**. Don't add a README. Click **Create repository**.
3. On the empty repository page, click **uploading an existing file**.
4. Open the unzipped `portugues` folder, select **everything inside it** (not the folder itself) and drag it into the page. Folders such as `js/` and `icons/` keep their structure.
5. Click **Commit changes**.

**Option B: with git**

```bash
cd portugues
git init
git add .
git commit -m "First version"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portugues.git
git push -u origin main
```

## 2. Turn on GitHub Pages

1. In the repository, go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose branch **main** and folder **/ (root)**, then click **Save**.
4. Wait one or two minutes. The page shows your address:
   `https://YOUR-USERNAME.github.io/portugues/`

## 3. Install it on your iPhone

1. Open that address in **Safari** (other browsers can't install web apps on iOS).
2. Tap the **Share** button, then **Add to Home Screen**. If you see **Open as Web App**, leave it on.
3. Tap **Add**. Open the app from its icon on your home screen: it runs full screen and works offline.

## 4. Get the right accent

The app speaks with your iPhone's voices. For a Portugal accent (not Brazilian):

1. On iPhone, open **Settings → Accessibility → Spoken Content** (called **Read & Speak** on recent iOS versions) **→ Voices → Portuguese → Portugal**.
2. Download a voice. The **Enhanced** versions sound noticeably better.
3. Reopen the app, go to **Settings → Voice**, choose the Portugal voice and tap **Test the voice**.

If the app shows only a Brazilian voice, the Portugal voice isn't installed yet.

---

## Using the app

A session takes 5 to 10 minutes. Each unit has up to four works:

| Work | What you do |
|---|---|
| Words | Three-period lesson on 8 words: hear and see them, recognise them, then recall them |
| Phrases | Hear a useful sentence, then build it with movable words |
| Dialogue | Listen to a short scene, then play one of the parts out loud |
| Pattern | Look at examples, find the rule, check it with one or two questions |

**Review** shows what is due today. **Library** lists every word and phrase with audio. Typing accents is easy with the accent bar under the answer field; answers without accents are accepted, with the difference shown.

## Back up your progress

Progress is stored in the app on your phone. **Deleting the app from your home screen deletes your progress.** Before that, or before changing phones, go to **Settings → Backup → Copy a backup** and paste the text into Notes. **Restore a backup** brings it back.

## Update the app

Change files on GitHub and commit. The app downloads the new version in the background and shows it the next time you open it. To get it straight away: **Settings → Updates → Load the latest version**. Your progress is kept.

If you **add or rename** a file, also add it to the `ASSETS` list in `sw.js` and change `CACHE` (for example to `'portugues-v2'`), so it is available offline.

## Add content

All lessons live in `js/content.js`. See [CONTENT.md](CONTENT.md) for the format and how to add a unit.

## Try it on a computer first

The app uses JavaScript modules, which don't load from a double-clicked file. Run a small local server in the folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Speech works in Safari and Chrome on a Mac, with whatever Portuguese voices the Mac has.

## Troubleshooting

- **No sound.** Check the volume. If the iPhone is in silent mode, try turning silent mode off. Tap a speaker icon once: iOS only allows speech after a tap.
- **Brazilian accent.** Install a Portugal voice (step 4), then pick it in Settings.
- **The page shows 404.** Wait a few minutes after turning on Pages, and check that `index.html` is at the top level of the repository, not inside a subfolder.
- **Changes don't show.** Use **Settings → Load the latest version**, or close and reopen the app twice.

## Project structure

```
index.html              App shell and tab bar
manifest.webmanifest    Name, icons and colours for "Add to Home Screen"
sw.js                   Offline cache
css/styles.css          All styles (light and dark mode)
js/content.js           The course: units, words, phrases, dialogues, patterns
js/main.js              Router
js/store.js             Progress saved on the device
js/srs.js               Spaced review schedule
js/tts.js               Speech
js/ui.js                Shared helpers
js/exercises.js         Typing, movable words, choices, say-it-aloud
js/views/               One file per screen
icons/                  App icons
```
