# Adding and editing content

All lessons live in `js/content.js`, in the `UNITS` list. Units appear on the shelf in the order they are listed. After editing, commit to GitHub; the app picks up the change the next time it opens.

## Unit format

```js
{
  id: 'praia',                 // unique, lowercase, no spaces; never change it once used
  pt: 'Na praia',              // title in Portuguese
  en: 'At the beach',          // title in English
  emoji: '🏖️',
  intro: 'One or two sentences shown at the top of the unit.',

  words: [                     // 6 to 10 items; this is the "Words" work
    { pt: 'o mar', en: 'the sea', emoji: '🌊' },
    { pt: 'obrigado', en: 'thank you', emoji: '🙏',
      alt: ['obrigada'],       // optional: other accepted answers
      note: 'Shown under the word and after answering.' },  // optional
  ],

  phrases: [                   // optional, 3 to 5 items; the "Phrases" work
    { pt: 'Onde fica a praia?', en: 'Where is the beach?', note: 'Optional.' },
  ],

  dialogue: {                  // optional; the "Dialogue" work
    scene: 'One line setting the scene.',
    speakers:   { A: 'Nadador-salvador', B: 'Turista' },
    speakersEn: { A: 'lifeguard',        B: 'tourist' },
    lines: [
      { s: 'B', pt: 'Bom dia. Pode-se nadar hoje?', en: 'Good morning. Can you swim today?' },
      { s: 'A', pt: 'Hoje não. O mar está forte.', en: 'Not today. The sea is rough.' },
    ],
  },

  pattern: {                   // optional; the "Pattern" work
    title: 'Short title of the rule',
    examples: [ { pt: '…', en: '…' } ],   // 3 to 6 examples that show the rule
    question: 'A question that makes the learner look for the rule.',
    rule: 'The rule, 2 to 4 sentences. <b>Bold</b> is allowed.',
    checks: [
      { q: 'Question', options: ['A', 'B', 'C'], answer: 1, explain: 'Shown after the right answer.' },
    ],
  },
}
```

## How items are practised

- Answers of **one or two words** are typed. **Three words or more** are built with movable words.
- Typed answers ignore capitals, punctuation and hyphens. Missing accents are accepted but shown. A leading article is optional: for `um café`, typing `café` is accepted.
- Use `…` (not `...`) for open phrases such as `Chamo-me…`.
- Each word and phrase is identified by its unit `id` and its `pt` text. Changing the `pt` text of an item resets its review history.

## Language checklist (European Portuguese)

- Portugal vocabulary: comboio, autocarro, pequeno-almoço, casa de banho, telemóvel, sumo, ementa.
- Pronoun after the verb in statements: chamo-me, pode ajudar-me?
- Progressive with `estar a` + infinitive: estou a aprender.
- Polite address without `você`: verb in the third person, or `o senhor` / `a senhora`.
- Post-1990 spelling: ação, receção, ótimo, elétrico.

## Generate a unit with Claude

Paste this file into a chat and ask, for example: “Write a new unit for content.js in this exact format: European Portuguese, beginner, topic: at the beach.”
