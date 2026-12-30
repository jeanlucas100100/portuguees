// Course content — European Portuguese (Portugal), beginner, travel & daily life.
// See CONTENT.md for how to add or edit a unit.

export const UNITS = [
  {
    id: 'sons',
    pt: 'Os sons',
    en: 'The sounds',
    emoji: '👂',
    intro: 'European Portuguese sounds softer and more “swallowed” than Spanish or Brazilian Portuguese. Start here to tune your ear: listen more than you read.',
    words: [
      { pt: 'pão', en: 'bread', emoji: '🍞', note: 'Nasal “ão”: say “ow” through your nose. One of the most frequent sounds in Portuguese.' },
      { pt: 'mãe', en: 'mother', emoji: '👩', note: 'Nasal “ãe”: like “my” said through the nose.' },
      { pt: 'vinho', en: 'wine', emoji: '🍷', note: '“nh” sounds like “gn” in French “vigne”, or “ny” in “canyon”.' },
      { pt: 'filho', en: 'son', emoji: '👦', note: '“lh” sounds like “lli” in “million”.' },
      { pt: 'chave', en: 'key', emoji: '🔑', note: '“ch” sounds like “sh”. The final “e” is barely pronounced: “shav”.' },
      { pt: 'três', en: 'three', emoji: '3️⃣', note: 'At the end of a word, “s” sounds like “sh”: “tresh”. Typical of Portugal.' },
      { pt: 'Lisboa', en: 'Lisbon', emoji: '🏙️', note: 'Before b, d, g, l, m, n, r or v, “s” sounds like the “s” in “measure”: “Lizh-boa”.' },
      { pt: 'leite', en: 'milk', emoji: '🥛', note: '“ei” is close to “ay” in “day”. The final “e” is almost silent: “layt”.' },
    ],
    phrases: [
      { pt: 'O pão e o leite.', en: 'The bread and the milk.', note: 'The word “e” (and) sounds like “ee”.' },
      { pt: 'Um copo de vinho.', en: 'A glass of wine.', note: 'In “de”, the vowel almost disappears: “d’”.' },
      { pt: 'A chave da mãe.', en: 'Mum’s key.', note: '“da” = de + a (of the).' },
    ],
    pattern: {
      title: 'Swallowed vowels',
      examples: [
        { pt: 'obrigado', en: 'thank you: sounds like “o-bri-GA-du”' },
        { pt: 'telefone', en: 'telephone: sounds like “t’l-FON”' },
        { pt: 'pequeno', en: 'small: sounds like “p’KE-nu”' },
        { pt: 'Portugal', en: 'Portugal: sounds like “pur-tu-GAL”' },
      ],
      question: 'Listen to each word. Which vowels do you actually hear clearly?',
      rule: 'In European Portuguese, only the <b>stressed</b> syllable keeps a full vowel. Unstressed vowels shrink: <b>o</b> becomes “u”, <b>e</b> almost disappears, and <b>a</b> becomes a short “uh”. This is why Portugal sounds so different from Brazil, where every vowel is pronounced.',
      checks: [
        { q: 'How does a final “o” usually sound, as in “obrigado”?', options: ['Like “o” in “hot”', 'Like “u” in “put”', 'Silent'], answer: 1, explain: 'Unstressed “o” becomes “u”: “obrigadu”.' },
        { q: 'In “três”, how does the final “s” sound?', options: ['Like “s” in “sun”', 'Like “z” in “zoo”', 'Like “sh” in “shoe”'], answer: 2, explain: 'At the end of a word, “s” sounds like “sh” in Portugal.' },
      ],
    },
  },

  {
    id: 'ola',
    pt: 'Primeiras palavras',
    en: 'First words',
    emoji: '👋',
    intro: 'Greetings and courtesy words you will use every day.',
    words: [
      { pt: 'Olá', en: 'hello', emoji: '👋', note: 'Works in any situation.' },
      { pt: 'Bom dia', en: 'good morning', emoji: '☀️', note: 'Used until lunchtime.' },
      { pt: 'Boa tarde', en: 'good afternoon', emoji: '🌤️', note: 'From lunch until it gets dark.' },
      { pt: 'Boa noite', en: 'good evening / good night', emoji: '🌙', note: 'Both a greeting in the evening and a way to say good night.' },
      { pt: 'Adeus', en: 'goodbye', emoji: '🚶', note: '“Adeus” is a bit final. Day to day, people often say “Até logo” (see you later) or “Tchau”.' },
      { pt: 'obrigado', en: 'thank you', emoji: '🙏', alt: ['obrigada'], note: 'Men say “obrigado”, women say “obrigada”. It agrees with the speaker, not the listener.' },
      { pt: 'Por favor', en: 'please', emoji: '🤲' },
      { pt: 'Desculpe', en: 'sorry / excuse me', emoji: '😔', note: 'Polite form. Use it to apologise or to get someone’s attention.' },
    ],
    phrases: [
      { pt: 'Bom dia, tudo bem?', en: 'Good morning, how are things?', note: '“Tudo bem?” (all good?) is the most common casual greeting. Answer: “Tudo bem, obrigado.”' },
      { pt: 'Muito obrigado!', en: 'Thank you very much!', alt: ['Muito obrigada!'] },
      { pt: 'De nada.', en: 'You’re welcome.', note: 'The standard answer to “obrigado”.' },
      { pt: 'Até logo!', en: 'See you later!' },
      { pt: 'Até amanhã!', en: 'See you tomorrow!' },
    ],
    dialogue: {
      scene: 'Walking into a small shop in the morning.',
      speakers: { A: 'Lojista', B: 'Cliente' },
      speakersEn: { A: 'shopkeeper', B: 'customer' },
      lines: [
        { s: 'A', pt: 'Bom dia!', en: 'Good morning!' },
        { s: 'B', pt: 'Bom dia! Tudo bem?', en: 'Good morning! How are things?' },
        { s: 'A', pt: 'Tudo bem, obrigada. E consigo?', en: 'Fine, thank you. And you?' },
        { s: 'B', pt: 'Também, obrigado.', en: 'Fine too, thanks.' },
        { s: 'B', pt: 'Até logo!', en: 'See you later!' },
        { s: 'A', pt: 'Adeus, bom dia!', en: 'Goodbye, have a good day!' },
      ],
    },
    pattern: {
      title: 'Bom or boa?',
      examples: [
        { pt: 'Bom dia', en: 'good morning (dia = day)' },
        { pt: 'Boa tarde', en: 'good afternoon (tarde = afternoon)' },
        { pt: 'Boa noite', en: 'good evening (noite = night)' },
        { pt: 'Bom apetite', en: 'enjoy your meal (apetite = appetite)' },
        { pt: 'Boa viagem', en: 'have a good trip (viagem = trip)' },
      ],
      question: 'Why “bom” in some and “boa” in others?',
      rule: 'Every noun is masculine or feminine. “Dia” and “apetite” are masculine, so <b>bom</b>. “Tarde”, “noite” and “viagem” are feminine, so <b>boa</b>. Adjectives change to match the noun. Note: “dia” ends in -a but is masculine, a common exception.',
      checks: [
        { q: '“Viagem” (trip) is feminine. How do you say “have a good trip”?', options: ['Bom viagem', 'Boa viagem'], answer: 1, explain: 'Feminine noun, feminine adjective: boa viagem.' },
        { q: 'A woman says thank you. What does she say?', options: ['Obrigado', 'Obrigada'], answer: 1, explain: 'The word agrees with the speaker: a woman says “obrigada”.' },
      ],
    },
  },

  {
    id: 'essencial',
    pt: 'O essencial',
    en: 'Getting by',
    emoji: '🛟',
    intro: 'Short phrases to keep a conversation going when you are lost for words.',
    words: [
      { pt: 'Sim', en: 'yes', emoji: '✅' },
      { pt: 'Não', en: 'no', emoji: '❌', note: 'Nasal “ão”, like in “pão”.' },
      { pt: 'Com licença', en: 'excuse me (to get past)', emoji: '🙋', note: 'To get past someone or enter a room. To apologise, use “desculpe”.' },
      { pt: 'Não percebo', en: 'I don’t understand', emoji: '🤔', note: 'The Portugal form. Brazil says “não entendo”, which is also understood.' },
      { pt: 'Fala inglês?', en: 'Do you speak English?', emoji: '🇬🇧', note: 'No word for “you” needed: “fala” already means “you speak” (polite).' },
      { pt: 'Pode repetir?', en: 'Can you repeat?', emoji: '🔁' },
      { pt: 'Mais devagar', en: 'more slowly', emoji: '🐢' },
      { pt: 'Está bem', en: 'OK / all right', emoji: '👌', note: 'In speech you will often hear the short form “tá bem”.' },
    ],
    phrases: [
      { pt: 'Desculpe, não percebo.', en: 'Sorry, I don’t understand.' },
      { pt: 'Pode falar mais devagar, por favor?', en: 'Can you speak more slowly, please?' },
      { pt: 'Como se diz isto em português?', en: 'How do you say this in Portuguese?' },
      { pt: 'Só falo um bocadinho de português.', en: 'I only speak a little Portuguese.', note: '“Um bocadinho” (a little bit) is very Portuguese.' },
    ],
    dialogue: {
      scene: 'Asking a passer-by for help.',
      speakers: { A: 'Turista', B: 'Senhora' },
      speakersEn: { A: 'tourist', B: 'local woman' },
      lines: [
        { s: 'A', pt: 'Desculpe, fala inglês?', en: 'Excuse me, do you speak English?' },
        { s: 'B', pt: 'Não, desculpe. Só falo português.', en: 'No, sorry. I only speak Portuguese.' },
        { s: 'A', pt: 'Está bem. Eu falo um bocadinho de português.', en: 'OK. I speak a little Portuguese.' },
        { s: 'B', pt: 'Muito bem! Em que posso ajudar?', en: 'Very good! How can I help?' },
        { s: 'A', pt: 'Pode falar mais devagar, por favor?', en: 'Can you speak more slowly, please?' },
        { s: 'B', pt: 'Claro. Em que posso ajudar?', en: 'Of course. How can I help?' },
      ],
    },
    pattern: {
      title: 'Polite “you” without “você”',
      examples: [
        { pt: 'Fala inglês?', en: 'Do you speak English?' },
        { pt: 'Pode repetir?', en: 'Can you repeat?' },
        { pt: 'O senhor é de Lisboa?', en: 'Are you from Lisbon? (to a man, very polite)' },
        { pt: 'A senhora fala francês?', en: 'Do you speak French? (to a woman, very polite)' },
      ],
      question: 'Look at the first two. Is there a word for “you”?',
      rule: 'In Portugal, you address a stranger politely with the verb in the “he/she” form and no pronoun: <b>Fala</b> inglês? <b>Pode</b> repetir? To be extra polite, add <b>o senhor</b> (to a man) or <b>a senhora</b> (to a woman). “Você” exists but can sound abrupt in Portugal, so avoid it at first.',
      checks: [
        { q: 'How do you politely ask a stranger “Can you help?”', options: ['Pode ajudar?', 'Você pode ajudar?', 'Podes ajudar?'], answer: 0, explain: 'Verb in the “he/she” form, no pronoun. “Podes” is the informal form for friends.' },
        { q: 'You speak to an older man very politely. Which fits?', options: ['O senhor fala inglês?', 'A senhora fala inglês?'], answer: 0, explain: '“O senhor” for a man, “a senhora” for a woman.' },
      ],
    },
  },

  {
    id: 'apresentar',
    pt: 'Apresentar-se',
    en: 'Introducing yourself',
    emoji: '🤝',
    intro: 'Say who you are and ask simple questions back.',
    words: [
      { pt: 'Chamo-me…', en: 'My name is…', emoji: '🏷️', note: 'Literally “I call myself”. In Portugal the pronoun goes after the verb: “chamo-me”.' },
      { pt: 'Como se chama?', en: 'What’s your name? (polite)', emoji: '❓' },
      { pt: 'Muito prazer', en: 'Nice to meet you', emoji: '😊' },
      { pt: 'Sou francês', en: 'I’m French', emoji: '🇫🇷', alt: ['Sou francesa'], note: 'A woman says “sou francesa”.' },
      { pt: 'De onde é?', en: 'Where are you from? (polite)', emoji: '🌍' },
      { pt: 'Como está?', en: 'How are you? (polite)', emoji: '💬', note: 'With friends: “Como estás?” or “Tudo bem?”.' },
      { pt: 'Estou bem', en: 'I’m fine', emoji: '👍' },
      { pt: 'Estou a aprender português', en: 'I’m learning Portuguese', emoji: '📚', note: '“Estar a” + verb is how Portugal says “-ing”. Brazil says “estou aprendendo”.' },
    ],
    phrases: [
      { pt: 'Chamo-me Ana. E o senhor?', en: 'My name is Ana. And you? (to a man)' },
      { pt: 'Sou de Paris, em França.', en: 'I’m from Paris, in France.' },
      { pt: 'Estou em Lisboa de férias.', en: 'I’m in Lisbon on holiday.' },
      { pt: 'Estou bem, obrigado. E o senhor?', en: 'I’m fine, thanks. And you?', alt: ['Estou bem, obrigada. E o senhor?'] },
    ],
    dialogue: {
      scene: 'Meeting someone at a guesthouse.',
      speakers: { A: 'Miguel', B: 'Ana' },
      speakersEn: { A: 'guesthouse owner', B: 'guest' },
      lines: [
        { s: 'A', pt: 'Olá, boa tarde! Como se chama?', en: 'Hello, good afternoon! What’s your name?' },
        { s: 'B', pt: 'Chamo-me Ana. E o senhor?', en: 'My name is Ana. And you?' },
        { s: 'A', pt: 'Chamo-me Miguel. Muito prazer.', en: 'My name is Miguel. Nice to meet you.' },
        { s: 'B', pt: 'Muito prazer.', en: 'Nice to meet you.' },
        { s: 'A', pt: 'De onde é?', en: 'Where are you from?' },
        { s: 'B', pt: 'Sou francesa, de Lyon. Estou a aprender português.', en: 'I’m French, from Lyon. I’m learning Portuguese.' },
        { s: 'A', pt: 'Que bom! Fala muito bem português.', en: 'How nice! You speak Portuguese very well.' },
      ],
    },
    pattern: {
      title: 'Where the little pronoun goes',
      examples: [
        { pt: 'Chamo-me Ana.', en: 'My name is Ana.' },
        { pt: 'Pode ajudar-me?', en: 'Can you help me?' },
        { pt: 'Como se chama?', en: 'What’s your name?' },
        { pt: 'Não me chamo Ana.', en: 'My name isn’t Ana.' },
      ],
      question: 'Look at “me” and “se”. When do they come after the verb, and when before?',
      rule: 'In Portugal, small pronouns like <b>me</b>, <b>te</b> and <b>se</b> usually come <b>after</b> the verb, joined with a hyphen: chamo-me, ajudar-me. They move <b>before</b> the verb after “não” or a question word (como, onde, quando): não me chamo, como se chama. Brazil puts them before the verb almost always.',
      checks: [
        { q: 'How do you say “My name is Tiago” in Portugal?', options: ['Me chamo Tiago.', 'Chamo-me Tiago.'], answer: 1, explain: 'In a simple statement, the pronoun goes after the verb: chamo-me.' },
        { q: 'Which is correct?', options: ['Como chama-se?', 'Como se chama?'], answer: 1, explain: 'After a question word like “como”, the pronoun moves before the verb.' },
      ],
    },
  },

  {
    id: 'numeros1',
    pt: 'Números 1–10',
    en: 'Numbers 1 to 10',
    emoji: '🔢',
    intro: 'For prices, times, rooms and tickets.',
    words: [
      { pt: 'um', en: 'one', emoji: '1️⃣', alt: ['uma'], note: '“Uma” before a feminine noun: uma água.' },
      { pt: 'dois', en: 'two', emoji: '2️⃣', alt: ['duas'], note: '“Duas” before a feminine noun: duas bicas.' },
      { pt: 'três', en: 'three', emoji: '3️⃣' },
      { pt: 'quatro', en: 'four', emoji: '4️⃣' },
      { pt: 'cinco', en: 'five', emoji: '5️⃣' },
      { pt: 'seis', en: 'six', emoji: '6️⃣', note: 'Sounds like “saysh”.' },
      { pt: 'sete', en: 'seven', emoji: '7️⃣' },
      { pt: 'oito', en: 'eight', emoji: '8️⃣' },
      { pt: 'nove', en: 'nine', emoji: '9️⃣' },
      { pt: 'dez', en: 'ten', emoji: '🔟', note: 'A final “z” also sounds like “sh”: “desh”.' },
    ],
    phrases: [
      { pt: 'Dois cafés, por favor.', en: 'Two espressos, please.' },
      { pt: 'São cinco euros.', en: 'That’s five euros.' },
      { pt: 'Uma água e duas bicas.', en: 'One water and two espressos.' },
      { pt: 'O quarto número oito.', en: 'Room number eight.' },
    ],
    pattern: {
      title: 'Um or uma, dois or duas',
      examples: [
        { pt: 'um café', en: 'one espresso' },
        { pt: 'uma água', en: 'one water' },
        { pt: 'dois cafés', en: 'two espressos' },
        { pt: 'duas águas', en: 'two waters' },
        { pt: 'três cafés, três águas', en: 'three espressos, three waters' },
      ],
      question: 'Which numbers change with the noun, and which stay the same?',
      rule: 'Only <b>one</b> and <b>two</b> change: um / uma, dois / duas. Use the feminine form before a feminine noun. From three on, numbers stay the same. To make a plural, add <b>-s</b>: café → cafés.',
      checks: [
        { q: '“Bica” (an espresso, in Lisbon) is feminine. Two espressos?', options: ['Dois bicas', 'Duas bicas'], answer: 1, explain: 'Feminine noun, so “duas”.' },
        { q: '“Bilhete” (ticket) is masculine. One ticket?', options: ['Um bilhete', 'Uma bilhete'], answer: 0, explain: 'Masculine noun, so “um”.' },
      ],
    },
  },

  {
    id: 'cafe',
    pt: 'No café',
    en: 'At the café',
    emoji: '☕',
    intro: 'Cafés are the centre of daily life in Portugal. Order like a local.',
    words: [
      { pt: 'um café', en: 'an espresso', emoji: '☕', note: 'In Portugal “um café” is a short espresso. In Lisbon people also say “uma bica”.' },
      { pt: 'um galão', en: 'a milky coffee in a glass', emoji: '🥛', note: 'Mostly milk with a little coffee, served in a tall glass.' },
      { pt: 'uma água', en: 'a water', emoji: '💧', note: '“Fresca” = cold, “natural” = room temperature, “com gás” = sparkling.' },
      { pt: 'um sumo de laranja', en: 'an orange juice', emoji: '🍊', note: '“Sumo” is the Portugal word. Brazil says “suco”.' },
      { pt: 'um pastel de nata', en: 'a custard tart', emoji: '🥧', note: 'Plural: “pastéis de nata”. Ask for “canela” (cinnamon) on top.' },
      { pt: 'uma torrada', en: 'buttered toast', emoji: '🍞', note: 'Thick slices of toast with plenty of butter. A breakfast classic.' },
      { pt: 'uma tosta mista', en: 'a ham and cheese toastie', emoji: '🥪' },
      { pt: 'a conta', en: 'the bill', emoji: '🧾' },
    ],
    phrases: [
      { pt: 'Queria um café, por favor.', en: 'I’d like an espresso, please.' },
      { pt: 'Mais um pastel de nata, por favor.', en: 'One more custard tart, please.' },
      { pt: 'A conta, por favor.', en: 'The bill, please.' },
      { pt: 'É tudo, obrigado.', en: 'That’s all, thanks.', alt: ['É tudo, obrigada.'] },
    ],
    dialogue: {
      scene: 'Ordering breakfast at the counter.',
      speakers: { A: 'Empregado', B: 'Cliente' },
      speakersEn: { A: 'waiter', B: 'customer' },
      lines: [
        { s: 'A', pt: 'Bom dia! O que vai ser?', en: 'Good morning! What will it be?' },
        { s: 'B', pt: 'Bom dia. Queria um galão e um pastel de nata, por favor.', en: 'Good morning. I’d like a milky coffee and a custard tart, please.' },
        { s: 'A', pt: 'Com canela?', en: 'With cinnamon?' },
        { s: 'B', pt: 'Sim, por favor.', en: 'Yes, please.' },
        { s: 'A', pt: 'Mais alguma coisa?', en: 'Anything else?' },
        { s: 'B', pt: 'Não, é tudo. Quanto é?', en: 'No, that’s all. How much is it?' },
        { s: 'A', pt: 'São dois euros e oitenta.', en: 'That’s €2.80.' },
        { s: 'B', pt: 'Aqui tem. Obrigado!', en: 'Here you are. Thanks!' },
      ],
    },
    pattern: {
      title: '“Queria”: the polite way to ask',
      examples: [
        { pt: 'Queria um café.', en: 'I’d like an espresso.' },
        { pt: 'Queria a conta, por favor.', en: 'I’d like the bill, please.' },
        { pt: 'Queria um bilhete para o Porto.', en: 'I’d like a ticket to Porto.' },
        { pt: 'Quero um café.', en: 'I want an espresso. (more direct)' },
      ],
      question: '“Queria” literally means “I wanted”. Why order with a past form?',
      rule: '<b>Queria</b> (I wanted) softens the request, like “I’d like” in English. It is the standard way to order in shops and cafés. <b>Quero</b> (I want) is fine with friends but sounds direct with strangers.',
      checks: [
        { q: 'You order at a bakery. What is most natural?', options: ['Quero dois pastéis de nata.', 'Queria dois pastéis de nata, por favor.'], answer: 1, explain: '“Queria” with “por favor” is polite and natural.' },
      ],
    },
  },

  {
    id: 'numeros2',
    pt: 'Números até 100',
    en: 'Numbers up to 100',
    emoji: '💶',
    intro: 'Enough to understand any price at a café or market.',
    words: [
      { pt: 'onze', en: 'eleven', emoji: '11' },
      { pt: 'doze', en: 'twelve', emoji: '12' },
      { pt: 'quinze', en: 'fifteen', emoji: '15' },
      { pt: 'vinte', en: 'twenty', emoji: '20' },
      { pt: 'vinte e cinco', en: 'twenty-five', emoji: '25', note: '“e” (and) links the tens and the units, and sounds like “ee”.' },
      { pt: 'trinta', en: 'thirty', emoji: '30' },
      { pt: 'cinquenta', en: 'fifty', emoji: '50' },
      { pt: 'cem', en: 'one hundred', emoji: '100', note: '“Cem” is exactly 100. From 101 it becomes “cento e um”.' },
    ],
    phrases: [
      { pt: 'Custa doze euros.', en: 'It costs twelve euros.' },
      { pt: 'São vinte e cinco euros.', en: 'That’s 25 euros.' },
      { pt: 'Três euros e cinquenta.', en: 'Three euros fifty.' },
    ],
    pattern: {
      title: 'Building numbers',
      examples: [
        { pt: 'vinte e um', en: '21' },
        { pt: 'trinta e dois', en: '32' },
        { pt: 'quarenta e cinco', en: '45' },
        { pt: 'noventa e nove', en: '99' },
      ],
      question: 'How are the tens and units joined?',
      rule: 'Say the tens, then <b>e</b> (and), then the units: vinte <b>e</b> um, trinta <b>e</b> dois. The tens: vinte (20), trinta (30), quarenta (40), cinquenta (50), sessenta (60), setenta (70), oitenta (80), noventa (90).',
      checks: [
        { q: 'How do you say 34?', options: ['trinta quatro', 'trinta e quatro', 'três e quatro'], answer: 1, explain: 'Tens + e + units.' },
        { q: 'Which number is “sessenta e seis”?', options: ['56', '66', '76'], answer: 1, explain: 'Sessenta = 60, seis = 6.' },
      ],
    },
  },

  {
    id: 'restaurante',
    pt: 'No restaurante',
    en: 'At the restaurant',
    emoji: '🍽️',
    intro: 'Lunch is the main meal for many Portuguese. Look for the “prato do dia”.',
    words: [
      { pt: 'a ementa', en: 'the menu', emoji: '📜', note: 'The Portugal word. “O menu” is also understood. Brazil says “cardápio”.' },
      { pt: 'o prato do dia', en: 'the dish of the day', emoji: '🍲', note: 'Usually the best value at lunch.' },
      { pt: 'o peixe', en: 'fish', emoji: '🐟' },
      { pt: 'a carne', en: 'meat', emoji: '🥩' },
      { pt: 'o vinho tinto', en: 'red wine', emoji: '🍷', note: 'White wine is “vinho branco”. Try “vinho verde”, a light young wine from the north.' },
      { pt: 'a sobremesa', en: 'dessert', emoji: '🍮' },
      { pt: 'o couvert', en: 'bread, olives and starters brought to the table', emoji: '🫒', note: 'Not free: you pay if you eat it. If you don’t want it, say “não, obrigado” and it will be taken away.' },
      { pt: 'Bom apetite', en: 'Enjoy your meal', emoji: '😋' },
    ],
    phrases: [
      { pt: 'Uma mesa para dois, por favor.', en: 'A table for two, please.' },
      { pt: 'Para mim, o prato do dia.', en: 'For me, the dish of the day.' },
      { pt: 'Pode trazer a ementa?', en: 'Can you bring the menu?' },
      { pt: 'Estava tudo ótimo!', en: 'Everything was great!' },
    ],
    dialogue: {
      scene: 'Lunch in a small restaurant.',
      speakers: { A: 'Empregada', B: 'Cliente' },
      speakersEn: { A: 'waitress', B: 'customer' },
      lines: [
        { s: 'A', pt: 'Boa tarde. Mesa para quantos?', en: 'Good afternoon. Table for how many?' },
        { s: 'B', pt: 'Para dois, por favor.', en: 'For two, please.' },
        { s: 'A', pt: 'Aqui tem a ementa. O prato do dia é bacalhau.', en: 'Here’s the menu. The dish of the day is salt cod.' },
        { s: 'B', pt: 'Para mim, o prato do dia, e um copo de vinho tinto.', en: 'For me, the dish of the day, and a glass of red wine.' },
        { s: 'A', pt: 'Muito bem. Deseja mais alguma coisa?', en: 'Very good. Would you like anything else?' },
        { s: 'B', pt: 'Não, obrigado. É tudo.', en: 'No, thanks. That’s all.' },
      ],
    },
    pattern: {
      title: '“O” and “a”: the word for “the”',
      examples: [
        { pt: 'o peixe', en: 'the fish' },
        { pt: 'a carne', en: 'the meat' },
        { pt: 'os vinhos', en: 'the wines' },
        { pt: 'as sobremesas', en: 'the desserts' },
      ],
      question: 'There are four forms of “the”. What decides which one to use?',
      rule: '“The” agrees with the noun: <b>o</b> (masculine), <b>a</b> (feminine), <b>os</b> and <b>as</b> in the plural. Nouns ending in -o are usually masculine, and in -a usually feminine. For nouns ending in -e (o peixe, a carne), learn the article with the word.',
      checks: [
        { q: '“Ementa” ends in -a. The menu?', options: ['o ementa', 'a ementa'], answer: 1, explain: 'Ending in -a, feminine: a ementa.' },
        { q: 'Plural of “o vinho”?', options: ['os vinhos', 'as vinhos', 'o vinhos'], answer: 0, explain: 'Masculine plural: os vinhos.' },
      ],
    },
  },

  {
    id: 'transportes',
    pt: 'Transportes',
    en: 'Getting around',
    emoji: '🚆',
    intro: 'Trains, buses and Lisbon trams. Many of these words differ from Brazil.',
    words: [
      { pt: 'o comboio', en: 'the train', emoji: '🚆', note: 'The Portugal word. Brazil says “trem”.' },
      { pt: 'o autocarro', en: 'the bus', emoji: '🚌', note: 'The Portugal word. Brazil says “ônibus”.' },
      { pt: 'o metro', en: 'the metro', emoji: '🚇' },
      { pt: 'o elétrico', en: 'the tram', emoji: '🚋', note: 'Lisbon’s yellow trams, like the famous 28.' },
      { pt: 'o bilhete', en: 'the ticket', emoji: '🎫' },
      { pt: 'a estação', en: 'the station', emoji: '🚉' },
      { pt: 'a paragem', en: 'the bus or tram stop', emoji: '🚏', note: 'The Portugal word. Brazil says “ponto”.' },
      { pt: 'o aeroporto', en: 'the airport', emoji: '✈️' },
    ],
    phrases: [
      { pt: 'Um bilhete para o Porto, por favor.', en: 'A ticket to Porto, please.' },
      { pt: 'A que horas parte o comboio?', en: 'What time does the train leave?' },
      { pt: 'Onde é a paragem do autocarro?', en: 'Where is the bus stop?' },
      { pt: 'Ida e volta, por favor.', en: 'A return, please.', note: '“Só ida” = one way.' },
    ],
    dialogue: {
      scene: 'Buying a train ticket in Lisbon.',
      speakers: { A: 'Funcionário', B: 'Passageira' },
      speakersEn: { A: 'ticket clerk', B: 'passenger' },
      lines: [
        { s: 'B', pt: 'Bom dia. Um bilhete para o Porto, por favor.', en: 'Good morning. A ticket to Porto, please.' },
        { s: 'A', pt: 'Só ida ou ida e volta?', en: 'One way or return?' },
        { s: 'B', pt: 'Só ida.', en: 'One way.' },
        { s: 'A', pt: 'Para hoje?', en: 'For today?' },
        { s: 'B', pt: 'Sim. A que horas parte o próximo comboio?', en: 'Yes. What time does the next train leave?' },
        { s: 'A', pt: 'Às onze e meia. São trinta euros.', en: 'At half past eleven. That’s 30 euros.' },
      ],
    },
    pattern: {
      title: 'Small words that merge',
      examples: [
        { pt: 'a paragem do autocarro', en: 'the bus stop (de + o)' },
        { pt: 'Estou no comboio.', en: 'I’m on the train. (em + o)' },
        { pt: 'Estou na estação.', en: 'I’m at the station. (em + a)' },
        { pt: 'Vou ao aeroporto.', en: 'I’m going to the airport. (a + o)' },
      ],
      question: 'Find “do”, “no”, “na” and “ao”. Which two words is each one made of?',
      rule: 'Prepositions merge with “the”: <b>de</b> + o = <b>do</b>, de + a = <b>da</b>; <b>em</b> + o = <b>no</b>, em + a = <b>na</b>; <b>a</b> + o = <b>ao</b>, a + a = <b>à</b>. These merges are not optional.',
      checks: [
        { q: '“I’m at the station” (a estação)', options: ['Estou em a estação.', 'Estou na estação.'], answer: 1, explain: 'em + a = na.' },
        { q: '“The train ticket” (o comboio)', options: ['o bilhete do comboio', 'o bilhete de o comboio'], answer: 0, explain: 'de + o = do.' },
      ],
    },
  },

  {
    id: 'direcoes',
    pt: 'Direções',
    en: 'Directions',
    emoji: '🗺️',
    intro: 'Ask the way and understand the answer.',
    words: [
      { pt: 'Onde fica…?', en: 'Where is…?', emoji: '📍', note: 'For places that don’t move: “Onde fica o museu?”' },
      { pt: 'à esquerda', en: 'on the left', emoji: '⬅️' },
      { pt: 'à direita', en: 'on the right', emoji: '➡️' },
      { pt: 'em frente', en: 'straight ahead', emoji: '⬆️' },
      { pt: 'perto', en: 'near', emoji: '🤏' },
      { pt: 'longe', en: 'far', emoji: '🔭' },
      { pt: 'aqui', en: 'here', emoji: '👇' },
      { pt: 'ali', en: 'over there', emoji: '👉' },
    ],
    phrases: [
      { pt: 'Desculpe, onde fica a estação?', en: 'Excuse me, where is the station?' },
      { pt: 'Siga em frente e vire à direita.', en: 'Go straight ahead and turn right.' },
      { pt: 'É perto daqui?', en: 'Is it near here?' },
      { pt: 'Fica a cinco minutos a pé.', en: 'It’s five minutes on foot.' },
    ],
    dialogue: {
      scene: 'Looking for a museum in Lisbon.',
      speakers: { A: 'Turista', B: 'Senhor' },
      speakersEn: { A: 'tourist', B: 'local man' },
      lines: [
        { s: 'A', pt: 'Desculpe, onde fica o Museu do Azulejo?', en: 'Excuse me, where is the Tile Museum?' },
        { s: 'B', pt: 'É um bocadinho longe. Vai a pé?', en: 'It’s a bit far. Are you walking?' },
        { s: 'A', pt: 'Sim.', en: 'Yes.' },
        { s: 'B', pt: 'Siga em frente e depois vire à esquerda. São vinte minutos.', en: 'Go straight ahead, then turn left. It’s twenty minutes.' },
        { s: 'A', pt: 'Muito obrigado!', en: 'Thank you very much!' },
        { s: 'B', pt: 'De nada. Boa visita!', en: 'You’re welcome. Enjoy your visit!' },
      ],
    },
    pattern: {
      title: 'Giving instructions politely',
      examples: [
        { pt: 'Siga em frente.', en: 'Go straight ahead. (seguir)' },
        { pt: 'Vire à direita.', en: 'Turn right. (virar)' },
        { pt: 'Desça a rua.', en: 'Go down the street. (descer)' },
        { pt: 'Atravesse a praça.', en: 'Cross the square. (atravessar)' },
      ],
      question: 'Compare each verb with its dictionary form in brackets. What happens to the ending?',
      rule: 'Polite instructions swap the vowel of the ending: -ar verbs end in <b>-e</b> (virar → vire, atravessar → atravesse), -er and -ir verbs end in <b>-a</b> (descer → desça, seguir → siga). You will hear these forms whenever you ask for directions.',
      checks: [
        { q: '“Virar” means to turn. How do you politely say “Turn left”?', options: ['Vira à esquerda.', 'Vire à esquerda.'], answer: 1, explain: '-ar verb, so the polite form ends in -e: vire. “Vira” is the informal form for friends.' },
      ],
    },
  },

  {
    id: 'compras',
    pt: 'Compras',
    en: 'Shopping',
    emoji: '🛍️',
    intro: 'Markets, shops and paying at the till.',
    words: [
      { pt: 'Quanto custa?', en: 'How much is it?', emoji: '💶' },
      { pt: 'caro', en: 'expensive', emoji: '💸' },
      { pt: 'barato', en: 'cheap', emoji: '🏷️' },
      { pt: 'o multibanco', en: 'cash machine / card payment', emoji: '🏧', note: 'Portugal’s national card network. “Aceita multibanco?” = Do you take cards?' },
      { pt: 'com cartão', en: 'by card', emoji: '💳' },
      { pt: 'em dinheiro', en: 'in cash', emoji: '💵' },
      { pt: 'um saco', en: 'a bag', emoji: '👜', note: 'Bags usually cost a few cents.' },
      { pt: 'Só estou a ver', en: 'I’m just looking', emoji: '👀' },
    ],
    phrases: [
      { pt: 'Quanto custa isto?', en: 'How much is this?' },
      { pt: 'Posso pagar com cartão?', en: 'Can I pay by card?' },
      { pt: 'Quer número de contribuinte?', en: 'Do you want your tax number on the receipt?', note: 'Asked at almost every till. As a visitor, just answer “Não, obrigado.”' },
      { pt: 'Não, obrigado. Só estou a ver.', en: 'No thanks, I’m just looking.', alt: ['Não, obrigada. Só estou a ver.'] },
    ],
    dialogue: {
      scene: 'Buying fruit at a market.',
      speakers: { A: 'Vendedora', B: 'Cliente' },
      speakersEn: { A: 'stallholder', B: 'customer' },
      lines: [
        { s: 'A', pt: 'Bom dia! Precisa de ajuda?', en: 'Good morning! Do you need help?' },
        { s: 'B', pt: 'Quanto custam as laranjas?', en: 'How much are the oranges?' },
        { s: 'A', pt: 'Dois euros o quilo.', en: 'Two euros a kilo.' },
        { s: 'B', pt: 'Um quilo, por favor. Posso pagar com cartão?', en: 'One kilo, please. Can I pay by card?' },
        { s: 'A', pt: 'Só em dinheiro, desculpe.', en: 'Cash only, sorry.' },
        { s: 'B', pt: 'Não faz mal. Aqui tem.', en: 'No problem. Here you are.' },
      ],
    },
    pattern: {
      title: 'Isto, isso, aquilo',
      examples: [
        { pt: 'Quanto custa isto?', en: 'How much is this? (near me)' },
        { pt: 'Queria isso, por favor.', en: 'I’d like that, please. (near you)' },
        { pt: 'O que é aquilo?', en: 'What is that? (over there)' },
      ],
      question: 'Three words for “this” and “that”. What decides which one is used?',
      rule: 'Portuguese uses distance: <b>isto</b> = this, near me; <b>isso</b> = that, near you; <b>aquilo</b> = that, far from both of us. Very handy when pointing at things you can’t name yet.',
      checks: [
        { q: 'You point at a cake in your own hand.', options: ['isto', 'isso', 'aquilo'], answer: 0, explain: 'Near the speaker: isto.' },
        { q: 'You point at a sign across the street.', options: ['isto', 'isso', 'aquilo'], answer: 2, explain: 'Far from both of you: aquilo.' },
      ],
    },
  },

  {
    id: 'alojamento',
    pt: 'Alojamento',
    en: 'Accommodation',
    emoji: '🏨',
    intro: 'Checking in and asking for what you need.',
    words: [
      { pt: 'a reserva', en: 'the booking', emoji: '📋' },
      { pt: 'o quarto', en: 'the room', emoji: '🛏️', note: '“Quarto” also means “quarter”. The context makes it clear.' },
      { pt: 'a chave', en: 'the key', emoji: '🔑' },
      { pt: 'a casa de banho', en: 'the bathroom', emoji: '🚿', note: 'The Portugal word, also for “toilet” in public places. Brazil says “banheiro”.' },
      { pt: 'o pequeno-almoço', en: 'breakfast', emoji: '🥐', note: 'The Portugal word, literally “small lunch”. Brazil says “café da manhã”.' },
      { pt: 'a receção', en: 'reception', emoji: '🛎️' },
      { pt: 'o elevador', en: 'the lift', emoji: '🛗' },
      { pt: 'a palavra-passe', en: 'the password', emoji: '📶', note: '“A palavra-passe do wifi” = the wifi password. Brazil says “senha”.' },
    ],
    phrases: [
      { pt: 'Tenho uma reserva em nome de Martin.', en: 'I have a booking in the name of Martin.' },
      { pt: 'A que horas é o pequeno-almoço?', en: 'What time is breakfast?' },
      { pt: 'Qual é a palavra-passe do wifi?', en: 'What’s the wifi password?' },
      { pt: 'Onde é a casa de banho?', en: 'Where is the bathroom?' },
    ],
    dialogue: {
      scene: 'Checking in at a small hotel in Porto.',
      speakers: { A: 'Rececionista', B: 'Hóspede' },
      speakersEn: { A: 'receptionist', B: 'guest' },
      lines: [
        { s: 'A', pt: 'Boa tarde! Tem reserva?', en: 'Good afternoon! Do you have a booking?' },
        { s: 'B', pt: 'Sim, tenho uma reserva em nome de Martin.', en: 'Yes, I have a booking in the name of Martin.' },
        { s: 'A', pt: 'Muito bem. É o quarto doze, no segundo andar.', en: 'Very good. It’s room twelve, on the second floor.' },
        { s: 'B', pt: 'Obrigado. A que horas é o pequeno-almoço?', en: 'Thanks. What time is breakfast?' },
        { s: 'A', pt: 'Das sete às dez. Aqui tem a chave.', en: 'From seven to ten. Here is your key.' },
        { s: 'B', pt: 'Muito obrigado. Boa tarde!', en: 'Thank you very much. Good afternoon!' },
      ],
    },
    pattern: {
      title: '“Ter”: to have',
      examples: [
        { pt: 'Tenho uma reserva.', en: 'I have a booking.' },
        { pt: 'Tem quartos livres?', en: 'Do you have rooms available?' },
        { pt: 'Temos duas malas.', en: 'We have two suitcases.' },
        { pt: 'Não tenho reserva.', en: 'I don’t have a booking.' },
      ],
      question: 'Find three forms of the same verb. Who does each one refer to?',
      rule: '<b>Ter</b> (to have) is one of the most used verbs: <b>tenho</b> (I have), <b>tem</b> (you have, polite; he or she has), <b>temos</b> (we have), <b>têm</b> (they have). To make a sentence negative, put <b>não</b> before the verb.',
      checks: [
        { q: '“We have a booking.”', options: ['Tenho uma reserva.', 'Temos uma reserva.', 'Tem uma reserva.'], answer: 1, explain: '“We” → temos.' },
        { q: '“I don’t have a key.”', options: ['Não tenho chave.', 'Tenho não chave.'], answer: 0, explain: '“Não” goes right before the verb.' },
      ],
    },
  },

  {
    id: 'tempo',
    pt: 'Dias e horas',
    en: 'Days and time',
    emoji: '🕐',
    intro: 'Opening hours, appointments and plans.',
    words: [
      { pt: 'hoje', en: 'today', emoji: '📅' },
      { pt: 'amanhã', en: 'tomorrow', emoji: '🌅' },
      { pt: 'ontem', en: 'yesterday', emoji: '⏪' },
      { pt: 'agora', en: 'now', emoji: '⏱️' },
      { pt: 'Que horas são?', en: 'What time is it?', emoji: '🕐' },
      { pt: 'de manhã', en: 'in the morning', emoji: '🌄' },
      { pt: 'à tarde', en: 'in the afternoon', emoji: '🌇' },
      { pt: 'à noite', en: 'in the evening / at night', emoji: '🌃' },
    ],
    phrases: [
      { pt: 'São duas horas.', en: 'It’s two o’clock.' },
      { pt: 'É uma hora.', en: 'It’s one o’clock.', note: 'Singular for one o’clock, plural from two o’clock.' },
      { pt: 'O museu abre às dez.', en: 'The museum opens at ten.' },
      { pt: 'Está fechado à segunda-feira.', en: 'It’s closed on Mondays.' },
    ],
    dialogue: {
      scene: 'Asking about opening hours.',
      speakers: { A: 'Turista', B: 'Funcionária' },
      speakersEn: { A: 'tourist', B: 'museum staff' },
      lines: [
        { s: 'A', pt: 'Desculpe, a que horas abre o museu?', en: 'Excuse me, what time does the museum open?' },
        { s: 'B', pt: 'Abre às dez da manhã.', en: 'It opens at ten in the morning.' },
        { s: 'A', pt: 'E fecha a que horas?', en: 'And what time does it close?' },
        { s: 'B', pt: 'Às seis da tarde. Mas hoje fecha às cinco.', en: 'At six in the evening. But today it closes at five.' },
        { s: 'A', pt: 'E amanhã?', en: 'And tomorrow?' },
        { s: 'B', pt: 'Amanhã é segunda-feira. Está fechado.', en: 'Tomorrow is Monday. It’s closed.' },
      ],
    },
    pattern: {
      title: 'The days of the week',
      examples: [
        { pt: 'segunda-feira', en: 'Monday' },
        { pt: 'terça-feira', en: 'Tuesday' },
        { pt: 'quarta-feira', en: 'Wednesday' },
        { pt: 'quinta-feira', en: 'Thursday' },
        { pt: 'sexta-feira', en: 'Friday' },
        { pt: 'sábado', en: 'Saturday' },
        { pt: 'domingo', en: 'Sunday' },
      ],
      question: 'Look at Monday to Friday. What do segunda, terça, quarta, quinta and sexta have in common?',
      rule: 'Monday to Friday are <b>numbered</b>: segunda (second), terça (third), quarta (fourth), quinta (fifth), sexta (sixth), counting from Sunday as the first day. People often drop “-feira”: “Até segunda!” (see you Monday). Days are written in lower case.',
      checks: [
        { q: 'Which day is “quinta-feira”?', options: ['Tuesday', 'Thursday', 'Friday'], answer: 1, explain: 'Quinta = fifth day, counting from Sunday: Thursday.' },
        { q: '“See you on Friday!”', options: ['Até sexta!', 'Até sábado!'], answer: 0, explain: 'Sexta(-feira) = Friday.' },
      ],
    },
  },

  {
    id: 'ajuda',
    pt: 'Ajuda',
    en: 'Help and health',
    emoji: '🆘',
    intro: 'Words you hope not to need, but should know. The emergency number in Portugal is 112.',
    words: [
      { pt: 'Socorro!', en: 'Help!', emoji: '🆘' },
      { pt: 'Preciso de ajuda', en: 'I need help', emoji: '✋' },
      { pt: 'a farmácia', en: 'the pharmacy', emoji: '💊', note: 'Look for the green cross. Pharmacists give a lot of advice.' },
      { pt: 'o hospital', en: 'the hospital', emoji: '🏥', note: 'The “h” is silent.' },
      { pt: 'o médico', en: 'the doctor', emoji: '🩺' },
      { pt: 'Estou perdido', en: 'I’m lost', emoji: '🧭', alt: ['Estou perdida'], note: 'A woman says “estou perdida”.' },
      { pt: 'Pode ajudar-me?', en: 'Can you help me?', emoji: '🙏' },
      { pt: 'Dói-me aqui', en: 'It hurts here', emoji: '🤕', note: 'Point to where it hurts. “Dói-me a cabeça” = my head hurts.' },
    ],
    phrases: [
      { pt: 'Ligue para o 112!', en: 'Call 112!', note: '112 is the emergency number across Europe, including Portugal.' },
      { pt: 'Onde fica a farmácia mais próxima?', en: 'Where is the nearest pharmacy?' },
      { pt: 'Preciso de um médico.', en: 'I need a doctor.' },
      { pt: 'Tenho uma alergia.', en: 'I have an allergy.' },
    ],
    dialogue: {
      scene: 'At the pharmacy.',
      speakers: { A: 'Farmacêutica', B: 'Cliente' },
      speakersEn: { A: 'pharmacist', B: 'customer' },
      lines: [
        { s: 'A', pt: 'Boa tarde. Em que posso ajudar?', en: 'Good afternoon. How can I help?' },
        { s: 'B', pt: 'Boa tarde. Dói-me a cabeça.', en: 'Good afternoon. I have a headache.' },
        { s: 'A', pt: 'Desde quando?', en: 'Since when?' },
        { s: 'B', pt: 'Desde ontem.', en: 'Since yesterday.' },
        { s: 'A', pt: 'Tome este comprimido com água.', en: 'Take this tablet with water.' },
        { s: 'B', pt: 'Muito obrigado. Quanto é?', en: 'Thank you very much. How much is it?' },
      ],
    },
    pattern: {
      title: '“Precisar de”: to need',
      examples: [
        { pt: 'Preciso de ajuda.', en: 'I need help.' },
        { pt: 'Preciso de um táxi.', en: 'I need a taxi.' },
        { pt: 'Precisa de alguma coisa?', en: 'Do you need anything?' },
        { pt: 'Não preciso de saco.', en: 'I don’t need a bag.' },
      ],
      question: 'What small word always follows “preciso” or “precisa” before a noun?',
      rule: '<b>Precisar</b> (to need) takes <b>de</b> before a noun: preciso <b>de</b> ajuda, preciso <b>de</b> um médico. The forms: <b>preciso</b> (I need), <b>precisa</b> (you need, polite; he or she needs).',
      checks: [
        { q: '“I need a taxi.”', options: ['Preciso um táxi.', 'Preciso de um táxi.'], answer: 1, explain: '“Precisar” always takes “de” before a noun.' },
      ],
    },
  },
];

// ---- Index & helpers -------------------------------------------------------

export const ITEMS = new Map();
for (const unit of UNITS) {
  for (const w of unit.words) {
    w.id = `${unit.id}|w|${w.pt}`;
    w.kind = 'word';
    w.unit = unit.id;
    ITEMS.set(w.id, w);
  }
  for (const p of unit.phrases || []) {
    p.id = `${unit.id}|p|${p.pt}`;
    p.kind = 'phrase';
    p.unit = unit.id;
    ITEMS.set(p.id, p);
  }
}

export const unitById = (id) => UNITS.find((u) => u.id === id);

export const WORK_LABEL = {
  words: 'Words',
  phrases: 'Phrases',
  dialogue: 'Dialogue',
  pattern: 'Pattern',
};

export function worksOf(unit) {
  const works = ['words'];
  if (unit.phrases?.length) works.push('phrases');
  if (unit.dialogue) works.push('dialogue');
  if (unit.pattern) works.push('pattern');
  return works;
}

export function workDesc(unit, work) {
  switch (work) {
    case 'words': return `Meet ${unit.words.length} words: name, recognise, recall.`;
    case 'phrases': return `Build ${unit.phrases.length} useful sentences.`;
    case 'dialogue': return 'Listen to a short scene, then play a part.';
    case 'pattern': return 'Find the rule in the examples.';
    default: return '';
  }
}
