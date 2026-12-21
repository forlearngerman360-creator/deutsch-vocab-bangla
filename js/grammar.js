// Grammar section data — level segments A1 / A2 / B1, all built.
// Topics serial in Netzwerk neu Kapitel progression per level (chapter
// theme/grammar order only; every explanation here is original, written
// in simple Bengali for this site — no book text is copied).
// A1 ids are the original un-namespaced ids so saved progress keeps
// working; A2/B1 ids are namespaced a2-*/b1-*.
// Preposition topics are deepened: each preposition's uses, contrasts
// (nach/zu/in, aus/von, bei/mit, an/auf/in, über/unter ...), multiple
// examples per use and common mistakes (Alamin: depth was insufficient).
// Grammar terms (verb, article, Nominativ, Akkusativ, Dativ ...) stay
// as-is per Alamin's preference; German examples always carry a Bengali
// translation.
// Shape per topic: { id, level, title, chapter, intro[], tables[{title,
// head, rows}], examples[{de, bn}], practice[{q, options[3], answer,
// explain}] }.
// **bold** markers in intro/table cells are rendered by app.js.

const GRAMMAR_A1 = [
  {
    id: "w-fragen-sein",
    title: "W-Fragen ও sein — প্রশ্ন করা আর “হওয়া”",
    chapter: "Kapitel 1 · Guten Tag!",
    intro: [
      "জার্মানে প্রশ্নের শব্দগুলো প্রায় সবই **W** দিয়ে শুরু হয়, তাই এদের বলে **W-Fragen**। প্রথমে এই চারটা শেখো: **wer** (কে), **was** (কী), **wo** (কোথায়), **woher** (কোথা থেকে)। আরও আছে **wie** (কেমন/কীভাবে), **wann** (কখন), **warum** (কেন)।",
      "W-Frage-তে নিয়মটা সহজ: প্রথমে প্রশ্নের শব্দ, তারপর verb, তারপর বাকি অংশ। যেমন: **Wo wohnst du?** — এখানে wo প্রথমে, তারপর verb wohnst, তারপর du।",
      "**sein** মানে “হওয়া/আছি/আছে”। এটা খুব দরকারি verb, কিন্তু এর রূপ নিয়ম মেনে হয় না — মুখস্থ করতে হবে: **ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind**। নিজের পরিচয় দিতে sein-ই সবচেয়ে বেশি লাগে।",
    ],
    tables: [
      {
        title: "W-Fragen",
        head: ["প্রশ্নের শব্দ", "বাংলা অর্থ", "উদাহরণ"],
        rows: [
          ["wer", "কে", "Wer ist das?"],
          ["was", "কী", "Was ist das?"],
          ["wo", "কোথায়", "Wo wohnst du?"],
          ["woher", "কোথা থেকে", "Woher kommst du?"],
          ["wie", "কেমন / কীভাবে", "Wie heißt du?"],
          ["wann", "কখন", "Wann beginnt der Kurs?"],
        ],
      },
      {
        title: "sein — “হওয়া”",
        head: ["Pronomen", "sein-এর রূপ", "বাংলা"],
        rows: [
          ["ich", "bin", "আমি আছি / আমি হই"],
          ["du", "bist", "তুমি আছো / তুমি হও"],
          ["er / sie / es", "ist", "সে আছে / সে হয়"],
          ["wir", "sind", "আমরা আছি"],
          ["ihr", "seid", "তোমরা আছো"],
          ["sie / Sie", "sind", "তারা আছে / আপনি আছেন"],
        ],
      },
    ],
    examples: [
      { de: "Wer bist du? — Ich bin Rafik.", bn: "তুমি কে? — আমি রফিক।" },
      { de: "Woher kommst du? — Ich komme aus Bangladesch.", bn: "তুমি কোথা থেকে এসেছো? — আমি বাংলাদেশ থেকে এসেছি।" },
      { de: "Wo ist die Schule?", bn: "স্কুলটা কোথায়?" },
      { de: "Sie ist Lehrerin.", bn: "তিনি (মহিলা) শিক্ষিকা।" },
      { de: "Wir sind Freunde.", bn: "আমরা বন্ধু।" },
      { de: "Was ist das? — Das ist ein Buch.", bn: "এটা কী? — এটা একটা বই।" },
    ],
    practice: [
      { q: "___ heißt du? (তোমার নাম কী?)", options: ["Wer", "Wie", "Wo"], answer: 1, explain: "নাম জিজ্ঞেস করতে wie ব্যবহার হয়: Wie heißt du?" },
      { q: "Ich ___ Student.", options: ["bist", "ist", "bin"], answer: 2, explain: "ich-এর সাথে sein-এর রূপ bin: Ich bin Student." },
      { q: "___ kommst du? — Aus Dhaka. (কোথা থেকে)", options: ["Woher", "Wo", "Was"], answer: 0, explain: "“কোথা থেকে” বোঝাতে woher: Woher kommst du?" },
      { q: "Er ___ mein Lehrer.", options: ["sind", "ist", "seid"], answer: 1, explain: "er-এর সাথে ist: Er ist mein Lehrer." },
    ],
  },
  {
    id: "personalpronomen-praesens",
    title: "Personalpronomen ও Präsens — verb-এর রূপ বদল",
    chapter: "Kapitel 1–2 · Freunde, Kollegen und ich",
    intro: [
      "**Personalpronomen** মানে আমি, তুমি, সে — এই শব্দগুলো: **ich** (আমি), **du** (তুমি), **er** (সে, ছেলে), **sie** (সে, মেয়ে), **es** (এটা/সে, neutral), **wir** (আমরা), **ihr** (তোমরা), **sie** (তারা), **Sie** (আপনি/আপনারা — সবসময় বড় হাতের S)।",
      "**Präsens** হলো বর্তমান কালের রূপ। নিয়মিত verb-এ শেষের **-en** বাদ দিয়ে pronoun অনুযায়ী ending বসে: ich **-e**, du **-st**, er/sie/es **-t**, wir **-en**, ihr **-t**, sie/Sie **-en**। যেমন lernen: ich lerne, du lernst, er lernt, wir lernen, ihr lernt, sie lernen।",
      "কিছু verb-এ **du** আর **er/sie/es**-এর রূপে মাঝখানের vowel বদলে যায়। যেমন **sprechen**: du spr**i**chst, er spr**i**cht (e → i)। **lesen**: du l**ie**st, er l**ie**st (e → ie)। **fahren**: du f**ä**hrst, er f**ä**hrt (a → ä)। এই বদল শুধু du আর er/sie/es-এ হয়, বাকিদের বেলায় হয় না।",
    ],
    tables: [
      {
        title: "Präsens ending (নিয়মিত verb: lernen)",
        head: ["Pronomen", "Ending", "lernen"],
        rows: [
          ["ich", "-e", "ich lerne"],
          ["du", "-st", "du lernst"],
          ["er / sie / es", "-t", "er lernt"],
          ["wir", "-en", "wir lernen"],
          ["ihr", "-t", "ihr lernt"],
          ["sie / Sie", "-en", "sie lernen"],
        ],
      },
      {
        title: "Vowel বদলায় এমন verb (শুধু du আর er/sie/es)",
        head: ["Verb", "du", "er / sie / es"],
        rows: [
          ["sprechen (কথা বলা)", "du sprichst", "er spricht"],
          ["lesen (পড়া)", "du liest", "sie liest"],
          ["fahren (যাওয়া/চালানো)", "du fährst", "er fährt"],
          ["essen (খাওয়া)", "du isst", "sie isst"],
          ["sehen (দেখা)", "du siehst", "er sieht"],
        ],
      },
    ],
    examples: [
      { de: "Ich lerne Deutsch.", bn: "আমি জার্মান শিখছি।" },
      { de: "Du sprichst sehr gut.", bn: "তুমি খুব ভালো কথা বলো।" },
      { de: "Sie liest ein Buch.", bn: "সে (মেয়ে) একটা বই পড়ছে।" },
      { de: "Wir wohnen in Dhaka.", bn: "আমরা ঢাকায় থাকি।" },
      { de: "Ihr lernt zusammen.", bn: "তোমরা একসাথে শেখো।" },
      { de: "Er fährt nach Berlin.", bn: "সে বার্লিনে যাচ্ছে।" },
    ],
    practice: [
      { q: "Du ___ Deutsch. (lernen)", options: ["lerne", "lernst", "lernt"], answer: 1, explain: "du-এর ending -st: du lernst।" },
      { q: "Sie (সে, মেয়ে) ___ ein Buch. (lesen)", options: ["lest", "liest", "lese"], answer: 1, explain: "lesen-এ e → ie হয়: sie liest।" },
      { q: "Wir ___ in Dhaka. (wohnen)", options: ["wohnt", "wohne", "wohnen"], answer: 2, explain: "wir-এর ending -en: wir wohnen।" },
      { q: "Er ___ Deutsch. (sprechen)", options: ["spricht", "sprecht", "spreche"], answer: 0, explain: "sprechen-এ e → i হয়: er spricht।" },
    ],
  },
  {
    id: "artikel-plural",
    title: "Artikel der/die/das ও Plural",
    chapter: "Kapitel 3 · In der Stadt",
    intro: [
      "জার্মানে প্রতিটা noun-এর একটা **article** থাকে: **der** (maskulin), **die** (feminin), **das** (neutrum)। কোন noun-এর article কোনটা, তার নির্দিষ্ট নিয়ম প্রায় নেই — তাই নতুন শব্দ শেখার সময় article-সহ মুখস্থ করতে হয়: der Tisch, die Tür, das Buch।",
      "**Plural** মানে বহুবচন। Plural-এ সবার article একটাই: **die**। কিন্তু noun-এর শেষটা বদলায়, আর সেটাও শব্দের সাথে মুখস্থ করতে হয়: der Tisch → die Tisch**e**, die Tür → die Tür**en**, das Buch → die B**ü**cher।",
      "Plural-এর ধরনগুলো চিনে রাখো: **-e** (Tische), **-en/-n** (Türen, Frauen), **-er** (Bücher, Kinder), **-s** (Autos, Handys), কোনো বদল নেই (Lehrer → Lehrer), আর মাঝে মাঝে vowel-এ umlaut আসে (Buch → Bücher, Stadt → Städte)।",
    ],
    tables: [
      {
        title: "Article আর Plural-এর উদাহরণ",
        head: ["Singular", "Plural", "বাংলা"],
        rows: [
          ["der Tisch", "die Tische", "টেবিল"],
          ["die Tür", "die Türen", "দরজা"],
          ["das Buch", "die Bücher", "বই"],
          ["der Lehrer", "die Lehrer", "শিক্ষক"],
          ["das Auto", "die Autos", "গাড়ি"],
          ["die Stadt", "die Städte", "শহর"],
          ["das Kind", "die Kinder", "বাচ্চা"],
          ["die Frau", "die Frauen", "মহিলা"],
        ],
      },
    ],
    examples: [
      { de: "Der Tisch ist groß.", bn: "টেবিলটা বড়।" },
      { de: "Die Tür ist offen.", bn: "দরজাটা খোলা।" },
      { de: "Das Buch ist neu.", bn: "বইটা নতুন।" },
      { de: "Die Kinder spielen im Park.", bn: "বাচ্চারা পার্কে খেলছে।" },
      { de: "Die Autos sind schnell.", bn: "গাড়িগুলো দ্রুত।" },
      { de: "Ich habe zwei Bücher.", bn: "আমার দুইটা বই আছে।" },
    ],
    practice: [
      { q: "___ Buch ist neu.", options: ["Der", "Die", "Das"], answer: 2, explain: "Buch-এর article das: das Buch।" },
      { q: "Plural: die Tür → ___", options: ["die Türe", "die Türen", "die Türs"], answer: 1, explain: "Tür-এর plural die Türen (-en)।" },
      { q: "___ Kinder spielen im Park.", options: ["Das", "Die", "Der"], answer: 1, explain: "Plural-এ article সবসময় die: die Kinder।" },
      { q: "Plural: das Auto → ___", options: ["die Autos", "die Autoen", "die Äutos"], answer: 0, explain: "Auto-এর plural die Autos (-s)।" },
    ],
  },
  {
    id: "artikel-alle-typen",
    title: "Artikel-এর সব ধরন — পুরো table একসাথে",
    chapter: "Kapitel 3–6 · সারসংক্ষেপ",
    intro: [
      "Article-এর ছয়টা ধরন A1-এ লাগে: **definite** (der/die/das — নির্দিষ্ট জিনিস), **indefinite** (ein/eine — একটা, অনির্দিষ্ট), **negative kein** (কোনো ... না/নেই), **possessive mein/dein** (আমার/তোমার), **demonstrative dieser** (এই), **interrogative welcher** (কোনটা)।",
      "প্রতিটা ধরনই case অনুযায়ী বদলায়: **Nominativ** (কে/কী — subject), **Akkusativ** (কাকে/কী — সরাসরি object), **Dativ** (কাকে/কার জন্য — পরোক্ষ object)। সবচেয়ে বেশি বদল হয় maskulin-এ: der → den → dem। Feminin, neutrum আর plural-এ বদল কম।",
      "খেয়াল করো: **ein, kein, mein** — এই তিনটার ending-এর ধরন একই। আর **dieser, welcher**-এর ending definite article-এর মতো। নিচের table-গুলো একবার ভালো করে দেখলেই পুরো ছবিটা পরিষ্কার হয়ে যাবে।",
      "আর preposition + article মিলে ছোট রূপ হয়, এগুলো মুখস্থ রাখো: **am** (an + dem), **im** (in + dem), **vom** (von + dem), **zum** (zu + dem), **zur** (zu + der), **beim** (bei + dem)।",
    ],
    tables: [
      {
        title: "১. Definite article — der/die/das",
        head: ["Case", "Maskulin", "Feminin", "Neutrum", "Plural"],
        rows: [
          ["Nominativ", "der", "die", "das", "die"],
          ["Akkusativ", "den", "die", "das", "die"],
          ["Dativ", "dem", "der", "dem", "den (+n)"],
        ],
      },
      {
        title: "২. Indefinite article — ein/eine (Plural নেই)",
        head: ["Case", "Maskulin", "Feminin", "Neutrum", "Plural"],
        rows: [
          ["Nominativ", "ein", "eine", "ein", "—"],
          ["Akkusativ", "einen", "eine", "ein", "—"],
          ["Dativ", "einem", "einer", "einem", "—"],
        ],
      },
      {
        title: "৩. Negative article — kein (ein-এর মতোই ending)",
        head: ["Case", "Maskulin", "Feminin", "Neutrum", "Plural"],
        rows: [
          ["Nominativ", "kein", "keine", "kein", "keine"],
          ["Akkusativ", "keinen", "keine", "kein", "keine"],
          ["Dativ", "keinem", "keiner", "keinem", "keinen"],
        ],
      },
      {
        title: "৪. Possessive article — mein (dein/sein/ihr/unser/euer-ও একই ending)",
        head: ["Case", "Maskulin", "Feminin", "Neutrum", "Plural"],
        rows: [
          ["Nominativ", "mein", "meine", "mein", "meine"],
          ["Akkusativ", "meinen", "meine", "mein", "meine"],
          ["Dativ", "meinem", "meiner", "meinem", "meinen"],
        ],
      },
      {
        title: "৫. Demonstrative — dieser (এই)",
        head: ["Case", "Maskulin", "Feminin", "Neutrum", "Plural"],
        rows: [
          ["Nominativ", "dieser", "diese", "dieses", "diese"],
          ["Akkusativ", "diesen", "diese", "dieses", "diese"],
          ["Dativ", "diesem", "dieser", "diesem", "diesen"],
        ],
      },
      {
        title: "৬. Interrogative — welcher (কোনটা)",
        head: ["Case", "Maskulin", "Feminin", "Neutrum", "Plural"],
        rows: [
          ["Nominativ", "welcher", "welche", "welches", "welche"],
          ["Akkusativ", "welchen", "welche", "welches", "welche"],
          ["Dativ", "welchem", "welcher", "welchem", "welchen"],
        ],
      },
      {
        title: "Preposition + article = ছোট রূপ (contraction)",
        head: ["ছোট রূপ", "পুরো রূপ", "উদাহরণ"],
        rows: [
          ["am", "an + dem", "am Montag (সোমবারে)"],
          ["im", "in + dem", "im Park (পার্কে)"],
          ["vom", "von + dem", "vom Bahnhof (স্টেশন থেকে)"],
          ["zum", "zu + dem", "zum Arzt (ডাক্তারের কাছে)"],
          ["zur", "zu + der", "zur Schule (স্কুলে)"],
          ["beim", "bei + dem", "beim Lehrer (শিক্ষকের কাছে)"],
        ],
      },
    ],
    examples: [
      { de: "Ich sehe den Mann.", bn: "আমি লোকটাকে দেখছি। (Akkusativ: der → den)" },
      { de: "Das ist ein Buch. Ich habe kein Buch.", bn: "এটা একটা বই। আমার কোনো বই নেই।" },
      { de: "Meine Schwester ist Lehrerin.", bn: "আমার বোন শিক্ষিকা।" },
      { de: "Dieser Tisch ist neu.", bn: "এই টেবিলটা নতুন।" },
      { de: "Welchen Bus nimmst du?", bn: "তুমি কোন বাসটা নেবে?" },
      { de: "Wir gehen zur Schule und dann zum Markt.", bn: "আমরা স্কুলে যাই, তারপর বাজারে।" },
    ],
    practice: [
      { q: "Ich sehe ___ Mann. (der Mann, Akkusativ)", options: ["der", "den", "dem"], answer: 1, explain: "Maskulin Akkusativ-এ der → den: Ich sehe den Mann." },
      { q: "Ich habe ___ Zeit. (kein, die Zeit)", options: ["kein", "keinen", "keine"], answer: 2, explain: "Zeit feminin, Akkusativ-এ keine: Ich habe keine Zeit." },
      { q: "Wir gehen ___ Schule. (zu + der)", options: ["zum", "zur", "beim"], answer: 1, explain: "zu + der = zur: Wir gehen zur Schule." },
      { q: "___ Buch ist neu? — Dieses. (কোন বইটা)", options: ["Welcher", "Welches", "Welchen"], answer: 1, explain: "Buch neutrum, Nominativ: Welches Buch ...?" },
    ],
  },
  {
    id: "pronomen-tabelle",
    title: "Pronomen table — Nominativ/Akkusativ/Dativ/Possessiv",
    chapter: "Kapitel 2–6 · সারসংক্ষেপ",
    intro: [
      "Pronomen case অনুযায়ী বদলায়। **Nominativ**-এ ich (আমি), **Akkusativ**-এ mich (আমাকে), **Dativ**-এ mir (আমাকে/আমার জন্য)। আর **Possessiv** হলো mein (আমার)।",
      "পুরো table-টা একসাথে দেখলে pattern বোঝা সহজ: wir আর ihr-এর Akkusativ আর Dativ একই (uns, euch)। er আর es-এর Dativ একই (ihm)। sie (তারা) আর Sie (আপনি)-এর Dativ ihnen/Ihnen।",
      "একটা জরুরি কথা: **sie** তিন রকম হতে পারে — সে (মেয়ে), তারা, আর বড় হাতের **Sie** মানে আপনি। বাক্যের verb দেখে বুঝতে হয় কোনটা: Sie ist ... (সে/আপনি — একজন), Sie sind ... (তারা/আপনারা)।",
    ],
    tables: [
      {
        title: "Pronomen — পুরো table",
        head: ["Nominativ", "Akkusativ", "Dativ", "Possessiv"],
        rows: [
          ["ich (আমি)", "mich", "mir", "mein"],
          ["du (তুমি)", "dich", "dir", "dein"],
          ["er (সে, ছেলে)", "ihn", "ihm", "sein"],
          ["sie (সে, মেয়ে)", "sie", "ihr", "ihr"],
          ["es (এটা)", "es", "ihm", "sein"],
          ["wir (আমরা)", "uns", "uns", "unser"],
          ["ihr (তোমরা)", "euch", "euch", "euer"],
          ["sie (তারা)", "sie", "ihnen", "ihr"],
          ["Sie (আপনি)", "Sie", "Ihnen", "Ihr"],
        ],
      },
    ],
    examples: [
      { de: "Ich sehe dich.", bn: "আমি তোমাকে দেখছি। (Akkusativ: dich)" },
      { de: "Hilfst du mir?", bn: "তুমি কি আমাকে সাহায্য করবে? (Dativ: mir)" },
      { de: "Das ist mein Buch.", bn: "এটা আমার বই।" },
      { de: "Ich kenne ihn.", bn: "আমি তাকে (ছেলে) চিনি।" },
      { de: "Wir danken euch.", bn: "আমরা তোমাদের ধন্যবাদ দিই।" },
      { de: "Wie geht es Ihnen?", bn: "আপনি কেমন আছেন? (Dativ: Ihnen)" },
    ],
    practice: [
      { q: "Ich sehe ___ . (তোমাকে)", options: ["du", "dich", "dir"], answer: 1, explain: "sehen-এর object Akkusativ: Ich sehe dich." },
      { q: "Hilfst du ___? (আমাকে)", options: ["mich", "ich", "mir"], answer: 2, explain: "helfen Dativ verb: Hilfst du mir?" },
      { q: "Das ist ___ Buch. (তার, ছেলের)", options: ["sein", "ihr", "mein"], answer: 0, explain: "er-এর possessive sein: sein Buch।" },
      { q: "Wir danken ___ . (তোমাদের)", options: ["ihr", "euch", "euer"], answer: 1, explain: "danken Dativ verb, ihr-এর Dativ euch: Wir danken euch." },
    ],
  },
  {
    id: "possessivartikel",
    title: "Possessivartikel — mein, dein, sein, ihr, unser, euer",
    chapter: "Kapitel 4 · Guten Appetit!",
    intro: [
      "**Possessivartikel** মানে “কার” বোঝানো শব্দ: **mein** (আমার), **dein** (তোমার), **sein** (তার, ছেলের), **ihr** (তার, মেয়ের / তাদের), **unser** (আমাদের), **euer** (তোমাদের), **Ihr** (আপনার)।",
      "এগুলো article-এর মতোই noun-এর আগে বসে, আর ending noun-এর gender আর case অনুযায়ী হয় — ঠিক **kein**-এর মতো: mein Vater, meine Mutter, mein Kind, meine Bücher। Akkusativ maskulin-এ meinen Vater।",
      "একটা ছোট্ট খেয়াল: **euer**-এর পরে ending বসলে মাঝের e পড়ে যায় — eure Mutter, euren Vater (euer-e নয়)। আর **unser** ঠিক থাকে: unsere Mutter।",
    ],
    tables: [
      {
        title: "Possessivartikel কার জন্য কোনটা",
        head: ["Pronomen", "Possessiv", "বাংলা", "উদাহরণ"],
        rows: [
          ["ich", "mein", "আমার", "mein Bruder"],
          ["du", "dein", "তোমার", "dein Bruder"],
          ["er / es", "sein", "তার (ছেলে)", "sein Bruder"],
          ["sie (সে, মেয়ে)", "ihr", "তার (মেয়ে)", "ihr Bruder"],
          ["wir", "unser", "আমাদের", "unser Bruder"],
          ["ihr", "euer", "তোমাদের", "euer Bruder"],
          ["sie (তারা)", "ihr", "তাদের", "ihr Bruder"],
          ["Sie", "Ihr", "আপনার", "Ihr Bruder"],
        ],
      },
      {
        title: "mein-এর ending (সবার একই ধরন)",
        head: ["Case", "Maskulin", "Feminin", "Neutrum", "Plural"],
        rows: [
          ["Nominativ", "mein", "meine", "mein", "meine"],
          ["Akkusativ", "meinen", "meine", "mein", "meine"],
          ["Dativ", "meinem", "meiner", "meinem", "meinen"],
        ],
      },
    ],
    examples: [
      { de: "Das ist mein Vater.", bn: "ইনি আমার বাবা।" },
      { de: "Wo ist deine Mutter?", bn: "তোমার মা কোথায়?" },
      { de: "Seine Schwester heißt Anna.", bn: "তার (ছেলের) বোনের নাম আন্না।" },
      { de: "Unser Haus ist groß.", bn: "আমাদের বাড়িটা বড়।" },
      { de: "Ich besuche meinen Bruder.", bn: "আমি আমার ভাইয়ের কাছে যাচ্ছি। (Akkusativ: meinen)" },
      { de: "Eure Lehrerin ist nett.", bn: "তোমাদের শিক্ষিকা ভালো।" },
    ],
    practice: [
      { q: "Das ist ___ Mutter. (আমার)", options: ["mein", "meine", "meinen"], answer: 1, explain: "Mutter feminin, তাই meine Mutter।" },
      { q: "Wo ist ___ Buch? (তোমার)", options: ["dein", "deine", "deinen"], answer: 0, explain: "Buch neutrum, Nominativ-এ dein Buch।" },
      { q: "Ich besuche ___ Schwester. (তার, ছেলের)", options: ["sein", "seine", "seinen"], answer: 1, explain: "Schwester feminin, Akkusativ-এও seine।" },
      { q: "___ Haus ist groß. (আমাদের)", options: ["Unser", "Unsere", "Unseren"], answer: 0, explain: "Haus neutrum, Nominativ-এ unser Haus।" },
    ],
  },
  {
    id: "akkusativ-kein-nicht",
    title: "Akkusativ ও kein/nicht — “না” বলা",
    chapter: "Kapitel 4 · Guten Appetit!",
    intro: [
      "**Akkusativ** হলো verb-এর সরাসরি object — “কাকে?” বা “কী?” প্রশ্নের উত্তর। Ich esse **einen Apfel** (আমি একটা আপেল খাই) — কী খাই? einen Apfel, তাই Akkusativ।",
      "Akkusativ-এ বদল শুধু maskulin-এ: der → **den**, ein → **einen**, mein → **meinen**। Feminin, neutrum, plural একই থাকে: die Frau, das Buch, die Bücher।",
      "“না/নেই” বলতে দুইটা শব্দ: noun-এর আগে **kein** (Ich habe **kein** Geld — আমার টাকা নেই), আর verb বা adjective-এর সাথে **nicht** (Ich komme **nicht** — আমি আসছি না; Das ist **nicht** gut — এটা ভালো না)। সহজ নিয়ম: noun থাকলে kein, noun না থাকলে nicht।",
    ],
    tables: [
      {
        title: "Nominativ → Akkusativ",
        head: ["", "Maskulin", "Feminin", "Neutrum", "Plural"],
        rows: [
          ["Nominativ", "der / ein", "die / eine", "das / ein", "die"],
          ["Akkusativ", "den / einen", "die / eine", "das / ein", "die"],
        ],
      },
      {
        title: "kein নাকি nicht?",
        head: ["শব্দ", "কখন", "উদাহরণ"],
        rows: [
          ["kein", "noun-এর আগে (ein/কোনো article-এর বদলে)", "Ich habe kein Auto."],
          ["nicht", "verb, adjective বা পুরো বাক্য না করতে", "Ich fahre nicht."],
        ],
      },
    ],
    examples: [
      { de: "Ich esse einen Apfel.", bn: "আমি একটা আপেল খাচ্ছি।" },
      { de: "Sie kauft die Zeitung.", bn: "সে খবরের কাগজটা কিনছে।" },
      { de: "Ich habe kein Geld.", bn: "আমার টাকা নেই।" },
      { de: "Er trinkt keinen Kaffee.", bn: "সে কফি খায় না। (maskulin Akkusativ: keinen)" },
      { de: "Ich komme heute nicht.", bn: "আমি আজ আসছি না।" },
      { de: "Das Buch ist nicht interessant.", bn: "বইটা মজার না।" },
    ],
    practice: [
      { q: "Ich esse ___ Apfel. (ein, der Apfel)", options: ["ein", "einen", "einem"], answer: 1, explain: "Apfel maskulin, Akkusativ-এ einen Apfel।" },
      { q: "Ich habe ___ Zeit. (না)", options: ["nicht", "keine", "kein"], answer: 1, explain: "Zeit noun, feminin — keine Zeit।" },
      { q: "Er kommt heute ___. (না)", options: ["kein", "keine", "nicht"], answer: 2, explain: "verb না করতে nicht: Er kommt nicht." },
      { q: "Sie sieht ___ Mann. (der Mann)", options: ["der", "den", "dem"], answer: 1, explain: "Maskulin Akkusativ: den Mann।" },
    ],
  },
  {
    id: "akkusativpraepositionen",
    title: "Akkusativpräpositionen — durch, für, gegen, ohne, um",
    chapter: "Kapitel 4–6 · Akkusativ Präpositionen",
    intro: [
      "পাঁচটা preposition-এর পরে সবসময় **Akkusativ** হয়: **durch** (মধ্য দিয়ে), **für** (জন্য), **gegen** (বিরুদ্ধে/দিকে ঠেকে), **ohne** (ছাড়া), **um** (চারপাশে/ঠিক সময়ে)। Dativ-এর সাতটার মতো এগুলোও একসাথে মুখস্থ করো: durch, für, gegen, ohne, um।",
      "**für** মানে কারো/কিছুর **জন্য**: Das Geschenk ist **für dich** (উপহারটা তোমার জন্য)। Das ist gut **für die Gesundheit** (এটা স্বাস্থ্যের জন্য ভালো)। কার জন্য — এই প্রশ্নের উত্তরেই für আসে।",
      "**gegen**-এর দুটো ব্যবহার: এক, **বিরুদ্ধে/বিপক্ষে** — Wir spielen **gegen** eine starke Mannschaft (আমরা শক্তিশালী একটা দলের বিরুদ্ধে খেলছি); ওষুধের ক্ষেত্রে **gegen** মানে কোনো সমস্যার জন্য ওষুধ: ein Mittel **gegen** Kopfschmerzen (মাথাব্যথার ওষুধ)। দুই, কোনো কিছুর গায়ে **ঠেকে/ধাক্কা**: Er fährt **gegen** einen Baum (সে একটা গাছে ধাক্কা খায়)।",
      "**ohne** মানে **ছাড়া**: Ich trinke Tee **ohne Zucker** (আমি চিনি ছাড়া চা খাই)। **Ohne dich** gehe ich nicht (তোমাকে ছাড়া আমি যাবো না)। খেয়াল করো: ohne-এর পরে noun-এ সাধারণত article থাকে না (ohne Zucker, ohne Geld)। এর উল্টো **mit** (সাথে) কিন্তু Dativ নেয়: mit Zucker, mit dir। এই জুটিটা গুলিয়ে ফেলা খুব সাধারণ ভুল: **ohne + Akkusativ, mit + Dativ**।",
      "**durch** মানে কোনো কিছুর **মধ্য দিয়ে/ভেতর দিয়ে** যাওয়া: Wir gehen **durch den Park** (আমরা পার্কের মধ্য দিয়ে যাই)। Der Zug fährt **durch einen Tunnel** (ট্রেনটা টানেলের মধ্য দিয়ে যায়)। আরেকটা ব্যবহার: কারো/কিছুর **মাধ্যমে** — Ich habe den Job **durch einen Freund** bekommen (আমি বন্ধুর মাধ্যমে চাকরিটা পেয়েছি)।",
      "**um**-এর দুটো ব্যবহার: এক, **চারপাশে** — Wir sitzen **um den Tisch** (আমরা টেবিলের চারপাশে বসি)। দুই, **ঠিক ঘড়ির সময়ে**: Der Kurs beginnt **um neun Uhr** (কোর্স ঠিক নয়টায় শুরু হয়)। সময়ের ক্ষেত্রে গুলিও না: **um** + ঘড়ির সময়, **am** + দিন/তারিখ, **im** + মাস/ঋতু।",
      "সাধারণ ভুল: für-এর পরে Dativ বসানো (✗ für dir → ✓ **für dich**), ohne-এর পরে article দেওয়া (✗ ohne den Zucker → সাধারণত ✓ **ohne Zucker**), আর mit-কে Akkusativ ভাবা (✗ mit dich → ✓ **mit dir**)। মনে রাখো: **für dich, ohne dich — কিন্তু mit dir**।",
    ],
    tables: [
      {
        title: "পাঁচটা Akkusativpräpositionen",
        head: ["Preposition", "বাংলা অর্থ", "উদাহরণ"],
        rows: [
          ["durch", "মধ্য দিয়ে / মাধ্যমে", "Wir gehen durch den Park."],
          ["für", "জন্য", "Das ist für dich."],
          ["gegen", "বিরুদ্ধে / গায়ে ঠেকে", "Wir spielen gegen eine starke Mannschaft."],
          ["ohne", "ছাড়া", "Tee ohne Zucker, bitte."],
          ["um", "চারপাশে / ঠিক সময়ে", "Der Kurs beginnt um neun Uhr."],
        ],
      },
      {
        title: "গুলিয়ে যাওয়া জুটি",
        head: ["জুটি", "পার্থক্য", "উদাহরণ"],
        rows: [
          ["für / gegen", "für = পক্ষে/জন্য, gegen = বিপক্ষে", "Ich bin für den Plan. / Ich bin gegen den Plan."],
          ["ohne / mit", "ohne + Akkusativ, mit + Dativ", "ohne dich, aber mit dir"],
          ["durch / über", "durch = ভেতর দিয়ে, über = উপর দিয়ে", "durch den Tunnel / über die Brücke"],
          ["um / am / im", "um = ঘড়ির সময়, am = দিন, im = মাস", "um 9 Uhr, am Montag, im Mai"],
        ],
      },
    ],
    examples: [
      { de: "Das Geschenk ist für meine Mutter.", bn: "উপহারটা আমার মায়ের জন্য।" },
      { de: "Ich kaufe Blumen für dich.", bn: "আমি তোমার জন্য ফুল কিনছি।" },
      { de: "Wir spielen heute gegen eine starke Mannschaft.", bn: "আমরা আজ শক্তিশালী একটা দলের বিরুদ্ধে খেলছি।" },
      { de: "Ich brauche ein Mittel gegen Kopfschmerzen.", bn: "আমার মাথাব্যথার ওষুধ দরকার।" },
      { de: "Er trinkt Kaffee ohne Zucker.", bn: "সে চিনি ছাড়া কফি খায়।" },
      { de: "Ohne Geld kann man nichts kaufen.", bn: "টাকা ছাড়া কিছুই কেনা যায় না।" },
      { de: "Wir gehen durch den Park zur Schule.", bn: "আমরা পার্কের মধ্য দিয়ে স্কুলে যাই।" },
      { de: "Der Bus fährt durch die Stadt.", bn: "বাসটা শহরের মধ্য দিয়ে যায়।" },
      { de: "Die Kinder sitzen um den Tisch.", bn: "বাচ্চারা টেবিলের চারপাশে বসে আছে।" },
      { de: "Der Unterricht beginnt um acht Uhr.", bn: "ক্লাস ঠিক আটটায় শুরু হয়।" },
      { de: "Sport ist gut für die Gesundheit.", bn: "খেলাধুলা স্বাস্থ্যের জন্য ভালো।" },
      { de: "Ich fahre ohne dich, aber mit meinem Bruder.", bn: "আমি তোমাকে ছাড়া যাচ্ছি, কিন্তু আমার ভাইয়ের সাথে।" },
    ],
    practice: [
      { q: "Das Buch ist ___ dich. (তোমার জন্য)", options: ["für", "mit", "von"], answer: 0, explain: "জন্য বোঝাতে für + Akkusativ: für dich।" },
      { q: "Ich trinke Tee ___ Zucker. (ছাড়া)", options: ["mit", "ohne", "durch"], answer: 1, explain: "ছাড়া বোঝাতে ohne, article ছাড়া: ohne Zucker।" },
      { q: "Wir gehen ___ den Park. (মধ্য দিয়ে)", options: ["um", "gegen", "durch"], answer: 2, explain: "মধ্য দিয়ে বোঝাতে durch + Akkusativ: durch den Park।" },
      { q: "Der Kurs beginnt ___ neun Uhr. (ঠিক নয়টায়)", options: ["am", "um", "im"], answer: 1, explain: "ঘড়ির সময়ের আগে um: um neun Uhr।" },
      { q: "Wir spielen ___ eine starke Mannschaft. (বিরুদ্ধে)", options: ["für", "gegen", "ohne"], answer: 1, explain: "বিরুদ্ধে বোঝাতে gegen: gegen eine starke Mannschaft।" },
      { q: "Ich komme ___ dich, aber ___ dir fahre ich gern. (ছাড়া / সাথে)", options: ["ohne … mit", "mit … ohne", "für … gegen"], answer: 0, explain: "ohne dich (Akkusativ), aber mit dir (Dativ) — এই জুটিটা মনে রাখো।" },
    ],
  },
  {
    id: "modalverben",
    title: "Modalverben — können, müssen, wollen, dürfen, sollen, möchten",
    chapter: "Kapitel 5–6 · Tag für Tag / Zeit mit Freunden",
    intro: [
      "**Modalverb** মূল verb-এর অর্থে “পারা, চাওয়া, বাধ্য হওয়া” জাতীয় ভাব যোগ করে: **können** (পারা), **müssen** (বাধ্য হওয়া/হতেই হবে), **wollen** (চাওয়া), **dürfen** (অনুমতি থাকা), **sollen** (উচিত/করতে বলা হয়েছে), **möchten** (চাই — ভদ্রভাবে)।",
      "বাক্যের গঠনটা মনে রাখো — একে বলে **Satzklammer** (বাক্যের বন্ধনী): modalverb বসে **দ্বিতীয় জায়গায়**, আর মূল verb তার আসল রূপে (infinitive) চলে যায় **একদম শেষে**। Ich **kann** gut Deutsch **sprechen**। মাঝখানের সবকিছু এই বন্ধনীর ভিতরে থাকে।",
      "Modalverb-এর রূপে একটা বিশেষ ব্যাপার: **ich** আর **er/sie/es**-এর রূপ একই, আর শেষে -t থাকে না: ich kann, er kann; ich muss, sie muss। du-এর রূপে -st: du kannst, du musst।",
    ],
    tables: [
      {
        title: "Modalverb-এর রূপ (Präsens)",
        head: ["Pronomen", "können", "müssen", "wollen", "dürfen", "sollen", "möchten"],
        rows: [
          ["ich", "kann", "muss", "will", "darf", "soll", "möchte"],
          ["du", "kannst", "musst", "willst", "darfst", "sollst", "möchtest"],
          ["er/sie/es", "kann", "muss", "will", "darf", "soll", "möchte"],
          ["wir", "können", "müssen", "wollen", "dürfen", "sollen", "möchten"],
          ["ihr", "könnt", "müsst", "wollt", "dürft", "sollt", "möchtet"],
          ["sie/Sie", "können", "müssen", "wollen", "dürfen", "sollen", "möchten"],
        ],
      },
    ],
    examples: [
      { de: "Ich kann gut Deutsch sprechen.", bn: "আমি ভালো জার্মান বলতে পারি।" },
      { de: "Du musst heute lernen.", bn: "তোমাকে আজ পড়তেই হবে।" },
      { de: "Wir wollen nach Berlin fahren.", bn: "আমরা বার্লিন যেতে চাই।" },
      { de: "Hier darf man nicht rauchen.", bn: "এখানে ধূমপান করা যায় না (অনুমতি নেই)।" },
      { de: "Ich möchte einen Kaffee, bitte.", bn: "আমি একটা কফি চাই, দয়া করে।" },
      { de: "Er soll zum Arzt gehen.", bn: "তার ডাক্তারের কাছে যাওয়া উচিত।" },
    ],
    practice: [
      { q: "Ich ___ Deutsch sprechen. (পারি)", options: ["kann", "kannst", "können"], answer: 0, explain: "ich-এর সাথে kann: Ich kann Deutsch sprechen." },
      { q: "Du musst heute ___. (lernen)", options: ["lernst", "lernen", "lernt"], answer: 1, explain: "Modalverb থাকলে মূল verb শেষে infinitive: lernen।" },
      { q: "Er ___ nach Hause gehen. (চায়)", options: ["willst", "wollen", "will"], answer: 2, explain: "er-এর সাথে will: Er will nach Hause gehen." },
      { q: "Ich ___ einen Tee, bitte. (ভদ্রভাবে চাই)", options: ["möchte", "möchtest", "möchten"], answer: 0, explain: "ich-এর সাথে möchte: Ich möchte einen Tee." },
    ],
  },
  {
    id: "trennbare-verben",
    title: "Trennbare Verben — verb ভেঙে যায়",
    chapter: "Kapitel 5 · Tag für Tag",
    intro: [
      "কিছু verb-এর শুরুতে একটা ছোট অংশ (prefix) থাকে: **auf**stehen (ঘুম থেকে ওঠা), **ein**kaufen (কেনাকাটা করা), **an**rufen (ফোন করা), **fern**sehen (টিভি দেখা), **mit**kommen (সাথে আসা)। বাক্যে এই অংশটা verb থেকে **আলাদা হয়ে বাক্যের একদম শেষে** চলে যায় — তাই এদের বলে **trennbare Verben**।",
      "গঠনটা modalverb-এর Satzklammer-এর মতোই: verb-এর মূল অংশ দ্বিতীয় জায়গায়, prefix শেষে। Ich **stehe** um 7 Uhr **auf**। (আমি ৭টায় উঠি।) প্রশ্নেও একই: **Rufst** du mich **an**?",
      "কিন্তু modalverb থাকলে verb ভাঙে না, পুরোটা শেষে infinitive হয়ে বসে: Ich muss um 7 Uhr **aufstehen**।",
    ],
    tables: [
      {
        title: "দরকারি trennbare Verben",
        head: ["Verb", "বাংলা", "উদাহরণ"],
        rows: [
          ["aufstehen", "ঘুম থেকে ওঠা", "Ich stehe um 7 Uhr auf."],
          ["einkaufen", "কেনাকাটা করা", "Wir kaufen im Supermarkt ein."],
          ["anrufen", "ফোন করা", "Rufst du mich an?"],
          ["fernsehen", "টিভি দেখা", "Er sieht abends fern."],
          ["mitkommen", "সাথে আসা", "Kommst du mit?"],
          ["abfahren", "ছেড়ে যাওয়া (বাস/ট্রেন)", "Der Bus fährt um 9 Uhr ab."],
          ["aufmachen", "খোলা", "Machst du die Tür auf?"],
          ["zumachen", "বন্ধ করা", "Ich mache das Fenster zu."],
        ],
      },
    ],
    examples: [
      { de: "Ich stehe um 7 Uhr auf.", bn: "আমি সকাল ৭টায় উঠি।" },
      { de: "Wir kaufen am Samstag ein.", bn: "আমরা শনিবারে কেনাকাটা করি।" },
      { de: "Rufst du mich heute an?", bn: "তুমি কি আজ আমাকে ফোন করবে?" },
      { de: "Der Zug fährt um 9 Uhr ab.", bn: "ট্রেনটা ৯টায় ছাড়ে।" },
      { de: "Kommst du mit ins Kino?", bn: "তুমি কি আমার সাথে সিনেমায় যাবে?" },
      { de: "Ich muss früh aufstehen.", bn: "আমাকে তাড়াতাড়ি উঠতেই হবে। (modalverb থাকলে ভাঙে না)" },
    ],
    practice: [
      { q: "Ich stehe um 6 Uhr ___. (aufstehen)", options: ["auf", "stehen", "an"], answer: 0, explain: "aufstehen-এর prefix auf শেষে যায়: Ich stehe ... auf." },
      { q: "___ du mich an? (anrufen)", options: ["Rufst", "Anrufst", "Rufen"], answer: 0, explain: "মূল অংশ rufst দ্বিতীয় জায়গায়, an শেষে: Rufst du mich an?" },
      { q: "Der Bus fährt um 9 Uhr ___. (abfahren)", options: ["fahren", "ab", "auf"], answer: 1, explain: "abfahren-এর prefix ab: Der Bus fährt ... ab." },
      { q: "Ich muss früh ___. (aufstehen)", options: ["stehe auf", "aufstehen", "aufstehe"], answer: 1, explain: "Modalverb থাকলে পুরো verb শেষে infinitive: aufstehen।" },
    ],
  },
  {
    id: "perfekt",
    title: "Perfekt — haben/sein + Partizip II (কথা বলার অতীত)",
    chapter: "Kapitel 10 · Studium und Beruf",
    intro: [
      "**Perfekt** হলো কথা বলার সময় অতীত বলার সবচেয়ে সাধারণ উপায়: Ich habe Deutsch **gelernt** (আমি জার্মান শিখেছি)। গঠন: **haben** বা **sein** দ্বিতীয় জায়গায় + **Partizip II** বাক্যের শেষে। আবার সেই Satzklammer!",
      "বেশিরভাগ verb-এর সাথে **haben**: ich habe gelernt, gemacht, gekauft। কিন্তু **চলাচল** (যাওয়া, আসা, ওড়া) আর **অবস্থা বদল** (ঘুমিয়ে পড়া, জেগে ওঠা) বোঝালে **sein**: ich bin gegangen, gekommen, aufgewacht। দুইটা ব্যতিক্রম মুখস্থ রাখো: **bleiben** (থাকা) আর **passieren** (ঘটা) — চলাচল না হলেও sein: ich bin geblieben।",
      "**Partizip II** বানানোর নিয়ম: নিয়মিত verb-এ **ge- + মূল অংশ + -t**: lernen → **ge**lern**t**, machen → **ge**mach**t**। অনিয়মিত verb-এ **ge- ... -en** আর মাঝখান বদলায়: sprechen → **ge**sproch**en**, gehen → **ge**gang**en** — এগুলো মুখস্থ করতে হয়।",
      "দুইটা বিশেষ নিয়ম: **-ieren** দিয়ে শেষ verb-এ ge- হয় না: studieren → studier**t**, telefonieren → telefonier**t**। আর **be-, ver-, er-, ent-** দিয়ে শুরু verb-এও ge- হয় না: bekommen → bekommen, verstehen → verstanden, besuchen → besucht। Trennbare verb-এ ge- মাঝখানে বসে: aufstehen → auf**ge**standen, einkaufen → ein**ge**kauft।",
    ],
    tables: [
      {
        title: "haben নাকি sein?",
        head: ["সহায়ক verb", "কখন", "উদাহরণ"],
        rows: [
          ["haben", "বেশিরভাগ verb", "Ich habe gelernt."],
          ["sein", "চলাচল: gehen, kommen, fahren, fliegen", "Ich bin gegangen."],
          ["sein", "অবস্থা বদল: aufwachen, einschlafen, wachsen", "Ich bin aufgewacht."],
          ["sein", "ব্যতিক্রম: bleiben, passieren", "Ich bin zu Hause geblieben."],
        ],
      },
      {
        title: "Partizip II বানানো",
        head: ["ধরন", "নিয়ম", "উদাহরণ"],
        rows: [
          ["নিয়মিত", "ge- + মূল + -t", "lernen → gelernt, kaufen → gekauft"],
          ["অনিয়মিত", "ge- + বদলানো মূল + -en", "sprechen → gesprochen, essen → gegessen"],
          ["-ieren verb", "ge- নেই, শেষে -t", "studieren → studiert"],
          ["be-/ver- verb", "ge- নেই", "bekommen → bekommen, verstehen → verstanden"],
          ["trennbar", "prefix + ge + মূল", "aufstehen → aufgestanden"],
        ],
      },
    ],
    examples: [
      { de: "Ich habe gestern Deutsch gelernt.", bn: "আমি গতকাল জার্মান শিখেছি।" },
      { de: "Wir sind nach Berlin gefahren.", bn: "আমরা বার্লিন গিয়েছিলাম।" },
      { de: "Sie hat einen Brief geschrieben.", bn: "সে একটা চিঠি লিখেছে।" },
      { de: "Er ist um 6 Uhr aufgewacht.", bn: "সে ৬টায় জেগে উঠেছে।" },
      { de: "Ich habe das nicht verstanden.", bn: "আমি এটা বুঝিনি। (verstehen → verstanden, ge- নেই)" },
      { de: "Hast du gut geschlafen?", bn: "তুমি কি ভালো ঘুমিয়েছো?" },
    ],
    practice: [
      { q: "Ich ___ gestern Deutsch gelernt.", options: ["bin", "habe", "ist"], answer: 1, explain: "lernen-এর সাথে haben: Ich habe gelernt." },
      { q: "Wir ___ nach Dhaka gefahren.", options: ["haben", "sind", "habt"], answer: 1, explain: "fahren চলাচল, তাই sein: Wir sind gefahren." },
      { q: "Partizip II: studieren → ___", options: ["gestudiert", "studiert", "studieren"], answer: 1, explain: "-ieren verb-এ ge- হয় না: studiert।" },
      { q: "Ich habe einen Brief ___. (bekommen)", options: ["gebekommen", "bekommt", "bekommen"], answer: 2, explain: "be- verb-এ ge- হয় না: bekommen।" },
    ],
  },
  {
    id: "praeteritum-war-hatte",
    title: "Präteritum — war আর hatte",
    chapter: "Kapitel 10–11 · Studium und Beruf",
    intro: [
      "**Präteritum** আরেকটা অতীত কাল। লেখায় (গল্প, খবর, বই) এটাই বেশি চলে, কিন্তু কথা বলায় সাধারণত Perfekt। তবে দুইটা verb-এর Präteritum কথা বলাতেও সবসময় লাগে: **sein → war** (ছিলাম/ছিল) আর **haben → hatte** (ছিল — আমার কাছে ছিল)।",
      "Ich **war** gestern krank (আমি গতকাল অসুস্থ ছিলাম)। Ich **hatte** keine Zeit (আমার সময় ছিল না)। খেয়াল করো: **habe** হলো বর্তমান (আমার আছে), **hatte** হলো অতীত (আমার ছিল)। আর modalverb-এর Präteritum-ও কথা বলায় চলে: ich konnte (পারতাম), ich musste (বাধ্য ছিলাম), ich wollte (চেয়েছিলাম)।",
    ],
    tables: [
      {
        title: "war আর hatte",
        head: ["Pronomen", "sein → war", "haben → hatte"],
        rows: [
          ["ich", "war", "hatte"],
          ["du", "warst", "hattest"],
          ["er / sie / es", "war", "hatte"],
          ["wir", "waren", "hatten"],
          ["ihr", "wart", "hattet"],
          ["sie / Sie", "waren", "hatten"],
        ],
      },
    ],
    examples: [
      { de: "Ich war gestern krank.", bn: "আমি গতকাল অসুস্থ ছিলাম।" },
      { de: "Wir waren im Park.", bn: "আমরা পার্কে ছিলাম।" },
      { de: "Ich hatte keine Zeit.", bn: "আমার সময় ছিল না।" },
      { de: "Sie hatte einen Hund.", bn: "তার (মেয়ের) একটা কুকুর ছিল।" },
      { de: "Wo warst du gestern?", bn: "তুমি গতকাল কোথায় ছিলে?" },
      { de: "Ich konnte nicht kommen.", bn: "আমি আসতে পারিনি। (können → konnte)" },
    ],
    practice: [
      { q: "Ich ___ gestern krank. (sein, অতীত)", options: ["bin", "war", "waren"], answer: 1, explain: "sein-এর Präteritum war: Ich war krank." },
      { q: "Wir ___ im Kino. (sein, অতীত)", options: ["waren", "wart", "warst"], answer: 0, explain: "wir-এর সাথে waren: Wir waren im Kino." },
      { q: "Sie ___ keine Zeit. (haben, অতীত)", options: ["hat", "hatte", "hatten"], answer: 1, explain: "haben-এর Präteritum hatte: Sie hatte keine Zeit." },
      { q: "Wo ___ du gestern? (sein, অতীত)", options: ["warst", "bist", "wart"], answer: 0, explain: "du-এর সাথে warst: Wo warst du?" },
    ],
  },
  {
    id: "dativ-verben",
    title: "Dativ — article/pronoun বদল আর Dativ Verben",
    chapter: "Kapitel 7–8 · Dativ পরিচিতি",
    intro: [
      "**Dativ** হলো পরোক্ষ object — “কাকে?” (কার জন্য/কার কাছে) প্রশ্নের উত্তর। Ich gebe **dem Mann** das Buch (আমি লোকটাকে বইটা দিই) — বইটা Akkusativ, লোকটা Dativ।",
      "Dativ-এ article বদলায়: der → **dem**, die → **der**, das → **dem**, die (plural) → **den** আর noun-এর শেষে **-n** যোগ হয় (den Kinder**n**)। Noun আগে থেকেই -n দিয়ে শেষ হলে আর যোগ হয় না: den Frauen (Frauenn নয়)। Plural -s দিয়ে শেষ হলেও -n যোগ হয় না: den Autos।",
      "কিছু verb-এর object সবসময় Dativ হয় — এদের বলে **Dativ Verben**: **helfen** (সাহায্য করা), **danken** (ধন্যবাদ দেওয়া), **gefallen** (পছন্দ হওয়া), **gehören** (কারো হওয়া), **antworten** (উত্তর দেওয়া), **folgen** (অনুসরণ করা), **gratulieren** (অভিনন্দন জানানো), **passen** (মানানসই হওয়া), **schmecken** (স্বাদ ভালো লাগা), **glauben** (বিশ্বাস করা), **zuhören** (মন দিয়ে শোনা), **wehtun** (ব্যথা করা), **passieren** (ঘটা), **raten** (পরামর্শ দেওয়া)।",
    ],
    tables: [
      {
        title: "Dativ-এ article",
        head: ["", "Maskulin", "Feminin", "Neutrum", "Plural"],
        rows: [
          ["Nominativ", "der", "die", "das", "die"],
          ["Dativ", "dem", "der", "dem", "den (+n)"],
          ["উদাহরণ", "dem Mann", "der Frau", "dem Kind", "den Kindern"],
        ],
      },
      {
        title: "Dativ Verben (object সবসময় Dativ)",
        head: ["Verb", "বাংলা", "উদাহরণ"],
        rows: [
          ["helfen", "সাহায্য করা", "Ich helfe dir."],
          ["danken", "ধন্যবাদ দেওয়া", "Ich danke Ihnen."],
          ["gefallen", "পছন্দ হওয়া", "Das Buch gefällt mir."],
          ["gehören", "কারো হওয়া", "Das Handy gehört mir."],
          ["antworten", "উত্তর দেওয়া", "Er antwortet dem Lehrer."],
          ["gratulieren", "অভিনন্দন জানানো", "Wir gratulieren dir."],
          ["schmecken", "স্বাদ ভালো লাগা", "Der Tee schmeckt mir."],
          ["glauben", "বিশ্বাস করা", "Ich glaube dir."],
        ],
      },
    ],
    examples: [
      { de: "Ich helfe meiner Mutter.", bn: "আমি আমার মাকে সাহায্য করি।" },
      { de: "Das Buch gefällt mir sehr.", bn: "বইটা আমার খুব পছন্দ।" },
      { de: "Ich danke dem Lehrer.", bn: "আমি শিক্ষককে ধন্যবাদ দিই।" },
      { de: "Das Handy gehört meinem Bruder.", bn: "মোবাইলটা আমার ভাইয়ের।" },
      { de: "Gibst du den Kindern Wasser?", bn: "তুমি কি বাচ্চাদের পানি দেবে? (plural Dativ: den Kindern)" },
      { de: "Ich glaube dir.", bn: "আমি তোমাকে বিশ্বাস করি।" },
    ],
    practice: [
      { q: "Ich helfe ___ Mutter. (die Mutter)", options: ["die", "der", "den"], answer: 1, explain: "helfen Dativ verb, feminin Dativ der: Ich helfe der Mutter." },
      { q: "Das Buch gefällt ___. (আমার পছন্দ)", options: ["mich", "ich", "mir"], answer: 2, explain: "gefallen Dativ verb: Das Buch gefällt mir." },
      { q: "Ich danke ___ Lehrer. (der Lehrer)", options: ["dem", "den", "der"], answer: 0, explain: "Maskulin Dativ dem: Ich danke dem Lehrer." },
      { q: "Er gibt ___ Kindern Wasser.", options: ["die", "den", "dem"], answer: 1, explain: "Plural Dativ den + noun-এ -n: den Kindern।" },
    ],
  },
  {
    id: "dativpraepositionen",
    title: "Dativpräpositionen — aus, bei, mit, nach, seit, von, zu",
    chapter: "Kapitel 7–8 · Dativ Präpositionen",
    intro: [
      "সাতটা preposition-এর পরে সবসময় **Dativ** হয়: **aus, bei, mit, nach, seit, von, zu**। একটা ছড়ার মতো মুখস্থ করো — aus, bei, mit, nach, seit, von, zu — তাহলে Dativ দেখলেই চিনতে পারবে। নিচে প্রতিটার সব ব্যবহার আলাদা করে দেওয়া আছে।",
      "**aus** — ভিতর থেকে বের হওয়া আর উৎস: Ich komme **aus Bangladesch** (আমি বাংলাদেশ থেকে এসেছি — দেশ/শহর থেকে এলে aus)। Er geht **aus dem Haus** (সে বাড়ি থেকে বের হচ্ছে — ভিতর থেকে বের হওয়া)। জিনিস কী দিয়ে তৈরি তাও aus: Der Tisch ist **aus Holz** (টেবিলটা কাঠের তৈরি)।",
      "**bei** — কারো কাছে থাকা, কোনো জায়গায় কাজে থাকা, কোনো প্রতিষ্ঠানে কাজ করা: Ich bin **bei meiner Freundin** (আমি আমার বান্ধবীর কাছে/বাসায় আছি)। Ich arbeite **bei einer Bank** (আমি একটা ব্যাংকে কাজ করি)। Ich bin **bei der Bank** মানে ব্যাংকে কাজে গেছি — ভিতরে নাও থাকতে পারি; ভিতরে বোঝাতে **in der Bank**। bei + dem = **beim**: beim Arzt (ডাক্তারের কাছে)।",
      "**mit** — সাথে (মানুষ) আর দিয়ে (জিনিস/যানবাহন): Ich gehe **mit meinem Bruder** (আমি আমার ভাইয়ের সাথে যাই)। Ich fahre **mit dem Bus** (আমি বাসে করে যাই)। Ich schreibe **mit einem Stift** (আমি কলম দিয়ে লিখি)। যানবাহনে mit, পায়ে হেঁটে গেলে **zu Fuß**।",
      "**nach** — তিনটা ব্যবহার: এক, শহর/দেশের দিকে (article ছাড়া নাম): Wir fahren **nach Berlin**, **nach Deutschland**। দুই, বাড়ির দিকে মুখস্থ রূপ **nach Hause** (বাড়িতে যাচ্ছি), আর বাড়িতে আছি বোঝাতে **zu Hause**। তিন, কোনো কিছুর **পরে**: **nach dem Essen** (খাওয়ার পরে), **nach der Arbeit** (কাজের পরে)। দিক বোঝাতে nach-এর পরেও Dativ-ই হয়, Akkusativ না।",
      "**seit** — কতদিন ধরে চলছে (শুরু অতীতে, এখনো চলছে): Ich lerne **seit einem Jahr** Deutsch (এক বছর ধরে জার্মান শিখছি — এখনো শিখছি)। **Seit Montag** bin ich krank (সোমবার থেকে অসুস্থ আছি)। seit-এর সাথে verb সবসময় Präsens হয়, Perfekt না — এটা বড় ভুলের জায়গা।",
      "**von** — থেকে (জায়গা/কাজ থেকে ফেরা), কারো কাছ থেকে পাওয়া, কারো জিনিস: Er kommt **von der Arbeit** (সে কাজ থেকে আসছে)। Der Brief ist **von meiner Mutter** (চিঠিটা আমার মায়ের কাছ থেকে)। Das Auto **von meinem Vater** (আমার বাবার গাড়ি)। von + dem = **vom**: vom Bahnhof (স্টেশন থেকে)।",
      "**zu** — মানুষের কাছে যাওয়া, নির্দিষ্ট জায়গায় (article-সহ) যাওয়া: Ich gehe **zum Arzt** (ডাক্তারের কাছে যাই), **zur Schule** (স্কুলে যাই), **zu meiner Freundin** (বান্ধবীর কাছে যাই)। zu + dem = **zum**, zu + der = **zur**। আর **zu Hause** মানে বাড়িতে আছি (স্থির), **nach Hause** মানে বাড়ির দিকে যাচ্ছি (চলাচল)।",
      "গুলিয়ে যাওয়া জুটি মনে রাখো: **aus বনাম von** — দেশ/শহর/ভিতর থেকে হলে aus (aus Dhaka, aus dem Haus), কাজ/মানুষ/জায়গা থেকে ফিরলে von (von der Arbeit, von meiner Mutter)। **nach বনাম zu** — নামের (শহর/দেশ) আগে nach (nach Berlin), মানুষ/article-ওয়ালা জায়গার আগে zu (zum Arzt, zur Schule)। **bei বনাম zu** — bei মানে কাছে **আছি** (স্থির), zu মানে কাছে **যাচ্ছি** (চলাচল): Ich bin bei meiner Freundin / Ich gehe zu meiner Freundin। **in** শহর/দেশে থাকা বোঝায়: Ich wohne **in Dhaka**, কিন্তু যাওয়া বোঝাতে **nach Dhaka**।",
      "সাধারণ ভুল: ✗ Ich fahre zu Berlin → ✓ **nach Berlin**। ✗ Ich gehe nach dem Arzt → ✓ **zum Arzt**। ✗ Seit einem Jahr habe ich gelernt → ✓ **Seit einem Jahr lerne ich**। ✗ Ich bin zu Hause gehen → যাওয়া হলে **Ich gehe nach Hause**।",
    ],
    tables: [
      {
        title: "সাতটা Dativpräpositionen — সব ব্যবহার",
        head: ["Preposition", "ব্যবহার", "উদাহরণ"],
        rows: [
          ["aus", "দেশ/শহর থেকে, ভিতর থেকে বের, তৈরি", "Ich komme aus Bangladesch. / aus Holz"],
          ["bei", "কারো কাছে থাকা, প্রতিষ্ঠানে কাজ", "bei meiner Freundin / bei einer Bank"],
          ["mit", "সাথে, দিয়ে, যানবাহনে", "mit meinem Bruder / mit dem Bus"],
          ["nach", "শহর/দেশের দিকে, পরে, nach Hause", "nach Berlin / nach dem Essen"],
          ["seit", "কতদিন ধরে চলছে (Präsens!)", "seit einem Jahr lerne ich"],
          ["von", "কাজ/মানুষ থেকে, কারো জিনিস", "von der Arbeit / von meiner Mutter"],
          ["zu", "মানুষ/জায়গার কাছে যাওয়া", "zum Arzt / zur Schule"],
        ],
      },
      {
        title: "ছোট রূপ (contraction)",
        head: ["পুরো রূপ", "ছোট রূপ", "উদাহরণ"],
        rows: [
          ["bei + dem", "beim", "beim Arzt"],
          ["von + dem", "vom", "vom Bahnhof"],
          ["zu + dem", "zum", "zum Arzt, zum Bahnhof"],
          ["zu + der", "zur", "zur Schule, zur Arbeit"],
        ],
      },
      {
        title: "কোনটা কখন? — nach / zu / in / bei",
        head: ["বাক্য", "কেন"],
        rows: [
          ["Ich fahre nach Berlin.", "শহরের নামের দিকে → nach"],
          ["Ich gehe zur Schule.", "নির্দিষ্ট জায়গায় যাওয়া → zu"],
          ["Ich wohne in Berlin.", "শহরে থাকা (স্থির) → in + Dativ"],
          ["Ich bin bei meiner Freundin.", "কারো কাছে আছি (স্থির) → bei"],
          ["Ich gehe zu meiner Freundin.", "কারো কাছে যাচ্ছি (চলাচল) → zu"],
          ["Ich gehe nach Hause. / Ich bin zu Hause.", "যাচ্ছি → nach Hause, আছি → zu Hause"],
        ],
      },
    ],
    examples: [
      { de: "Ich komme aus Bangladesch und wohne jetzt in Berlin.", bn: "আমি বাংলাদেশ থেকে এসেছি আর এখন বার্লিনে থাকি।" },
      { de: "Der Tisch ist aus Holz.", bn: "টেবিলটা কাঠের তৈরি।" },
      { de: "Ich bin heute bei meiner Freundin.", bn: "আমি আজ আমার বান্ধবীর কাছে আছি।" },
      { de: "Er arbeitet bei einer Bank.", bn: "সে একটা ব্যাংকে কাজ করে।" },
      { de: "Ich fahre mit dem Bus zur Schule.", bn: "আমি বাসে করে স্কুলে যাই।" },
      { de: "Kommst du mit mir ins Kino?", bn: "তুমি কি আমার সাথে সিনেমায় আসবে?" },
      { de: "Wir fahren morgen nach Berlin.", bn: "আমরা কাল বার্লিনে যাচ্ছি।" },
      { de: "Nach dem Essen trinke ich Tee.", bn: "খাওয়ার পরে আমি চা খাই।" },
      { de: "Seit einem Monat lerne ich Deutsch.", bn: "এক মাস ধরে আমি জার্মান শিখছি।" },
      { de: "Er kommt gerade von der Arbeit.", bn: "সে এইমাত্র কাজ থেকে আসছে।" },
      { de: "Der Brief ist von meiner Mutter.", bn: "চিঠিটা আমার মায়ের কাছ থেকে এসেছে।" },
      { de: "Ich gehe heute zum Arzt.", bn: "আমি আজ ডাক্তারের কাছে যাচ্ছি।" },
      { de: "Gehst du jetzt nach Hause? — Nein, ich bin schon zu Hause.", bn: "তুমি কি এখন বাড়ি যাচ্ছো? — না, আমি ইতিমধ্যে বাড়িতে আছি।" },
      { de: "Ich bin bei der Bank, aber nicht in der Bank.", bn: "আমি ব্যাংকে কাজে গেছি, কিন্তু ব্যাংকের ভিতরে নেই।" },
    ],
    practice: [
      { q: "Ich fahre ___ dem Bus. (দিয়ে)", options: ["mit", "nach", "seit"], answer: 0, explain: "যানবাহন দিয়ে বোঝাতে mit: mit dem Bus।" },
      { q: "Wir fahren ___ Berlin. (শহরের দিকে)", options: ["zu", "nach", "bei"], answer: 1, explain: "শহরের নামের আগে nach: nach Berlin।" },
      { q: "Ich gehe ___ Arzt. (zu + dem)", options: ["zur", "zum", "von"], answer: 1, explain: "zu + dem = zum: Ich gehe zum Arzt." },
      { q: "Ich lerne ___ einem Jahr Deutsch. (এক বছর ধরে)", options: ["von", "aus", "seit"], answer: 2, explain: "সময় ধরে চলছে বোঝাতে seit + Präsens: seit einem Jahr lerne ich।" },
      { q: "Ich bin ___ meiner Freundin. (কাছে আছি)", options: ["zu", "bei", "nach"], answer: 1, explain: "কাছে থাকা (স্থির) বোঝাতে bei; যাওয়া হলে zu হতো।" },
      { q: "Er kommt ___ der Arbeit. (কাজ থেকে ফিরছে)", options: ["aus", "von", "seit"], answer: 1, explain: "কাজ থেকে ফেরা বোঝাতে von: von der Arbeit। দেশ থেকে এলে aus হতো।" },
    ],
  },
  {
    id: "wechselpraepositionen",
    title: "Wechselpräpositionen — Wo? Dativ, Wohin? Akkusativ",
    chapter: "Kapitel 8–9 · Wohnen",
    intro: [
      "নয়টা preposition আছে যেগুলো কখনো Dativ, কখনো Akkusativ নেয় — তাই নাম **Wechselpräpositionen** (বদলানো preposition)। তোমার সিরিয়ালেই মনে রাখো: **an, auf, in, vor, neben, hinter, unter, über, zwischen**।",
      "মূল নিয়ম এক লাইনে: **Wo?** (কোথায় আছে — স্থির অবস্থা) হলে **Dativ**, **Wohin?** (কোথায় যাচ্ছে/রাখা হচ্ছে — চলাচল) হলে **Akkusativ**। Das Buch liegt **auf dem Tisch** (বইটা টেবিলের উপর আছে)। Ich lege das Buch **auf den Tisch** (আমি বইটা টেবিলের উপর রাখছি)। verb দেখেও বোঝা যায়: **liegen/stehen/sitzen/hängen** (স্থির) → Dativ; **legen/stellen/setzen/hängen** (রাখা) → Akkusativ।",
      "**an** — কোনো কিছুর গায়ে লেগে/কিনারায়: Das Bild hängt **an der Wand** (ছবিটা দেয়ালে ঝুলছে)। Wir sitzen **am Tisch** (আমরা টেবিলে বসে আছি)। নদী/সমুদ্রের পাড়ে: **am Meer**। সময়ে: **am Montag, am Abend** (দিন/সন্ধ্যায়)। an + dem = **am**, an + das = **ans**।",
      "**auf** — উপরে ছুঁয়ে থাকা: Das Buch liegt **auf dem Tisch**। খোলা জায়গায়: **auf dem Markt, auf der Straße, auf dem Platz**। ভাষায়: **auf Deutsch** (জার্মান ভাষায়)। Wohin হলে: Ich gehe **auf den Markt** (বাজারে যাচ্ছি)।",
      "**in** — ভিতরে: Ich bin **in der Schule** (স্কুলের ভিতরে আছি), Ich gehe **in die Schule** (স্কুলের ভিতরে যাচ্ছি)। শহর/দেশে থাকা: Ich wohne **in Dhaka**। মাস/ঋতুতে: **im Mai, im Sommer**। in + dem = **im**, in + das = **ins** (ins Kino — সিনেমায়)।",
      "**vor** — সামনে: Das Auto steht **vor dem Haus** (গাড়িটা বাড়ির সামনে আছে)। সময়ে দুই ব্যবহার: কোনো কিছুর আগে — **vor dem Essen** (খাওয়ার আগে); কত আগে ঘটেছে — **vor einem Jahr** (এক বছর আগে, সবসময় Dativ)। **neben** — ঠিক পাশে: Der Stuhl steht **neben dem Tisch**। **hinter** — পিছনে: Der Garten ist **hinter dem Haus**। **zwischen** — দুটোর মাঝখানে (plural Dativ-এ -n খেয়াল করো): **zwischen den Häusern**।",
      "**unter** — নিচে: Die Katze ist **unter dem Bett**। আরেক অর্থ: অনেকের মধ্যে — **unter Freunden** (বন্ধুদের মধ্যে)। **über** — উপরে না ছুঁয়ে: Die Lampe hängt **über dem Tisch** (বাতিটা টেবিলের উপরে ঝুলছে, ছুঁয়ে নেই)। über-এর আরেক বড় ব্যবহার: কোনো বিষয়ে কথা বলা — Wir sprechen **über den Kurs** (আমরা কোর্সটা নিয়ে কথা বলছি, এখানে সবসময় Akkusativ)। **auf বনাম über**: ছুঁয়ে থাকলে auf (auf dem Tisch), উপরে ভেসে/ঝুলে থাকলে über (über dem Tisch)। **an বনাম in**: গায়ে লেগে an der Wand, ভিতরে in der Schule।",
      "সাধারণ ভুল: স্থির অবস্থায় Akkusativ দেওয়া (✗ Das Buch liegt auf den Tisch → ✓ **auf dem Tisch**), রাখার সময় Dativ দেওয়া (✗ Ich lege das Buch auf dem Tisch → ✓ **auf den Tisch**), আর শহরে যাওয়ায় in দেওয়া (✗ Ich fahre in Berlin → যাওয়া হলে **nach Berlin**, থাকলে **in Berlin**)।",
    ],
    tables: [
      {
        title: "নয়টা Wechselpräpositionen (তোমার সিরিয়ালে)",
        head: ["Preposition", "বাংলা", "Wo? (Dativ)", "Wohin? (Akkusativ)"],
        rows: [
          ["an", "গায়ে লেগে / কিনারায়", "an der Wand", "an die Wand"],
          ["auf", "উপরে (ছুঁয়ে)", "auf dem Tisch", "auf den Tisch"],
          ["in", "ভিতরে", "in der Schule", "in die Schule"],
          ["vor", "সামনে / আগে", "vor dem Haus", "vor das Haus"],
          ["neben", "ঠিক পাশে", "neben dem Bett", "neben das Bett"],
          ["hinter", "পিছনে", "hinter dem Haus", "hinter das Haus"],
          ["unter", "নিচে / মধ্যে", "unter dem Tisch", "unter den Tisch"],
          ["über", "উপরে (না ছুঁয়ে) / বিষয়ে", "über dem Tisch", "über den Tisch"],
          ["zwischen", "মাঝখানে", "zwischen den Häusern", "zwischen die Häuser"],
        ],
      },
      {
        title: "স্থির verb বনাম রাখার verb",
        head: ["স্থির (Wo? → Dativ)", "রাখা (Wohin? → Akkusativ)", "উদাহরণ"],
        rows: [
          ["liegen (শুয়ে/পড়ে থাকা)", "legen (রাখা)", "Das Buch liegt auf dem Tisch. / Ich lege es auf den Tisch."],
          ["stehen (দাঁড়িয়ে থাকা)", "stellen (দাঁড় করানো)", "Die Flasche steht auf dem Tisch. / Ich stelle sie auf den Tisch."],
          ["sitzen (বসে থাকা)", "setzen (বসানো)", "Das Kind sitzt auf dem Stuhl. / Ich setze es auf den Stuhl."],
          ["hängen (ঝুলে থাকা)", "hängen (ঝোলানো)", "Das Bild hängt an der Wand. / Ich hänge es an die Wand."],
        ],
      },
      {
        title: "ছোট রূপ (contraction)",
        head: ["পুরো রূপ", "ছোট রূপ", "উদাহরণ"],
        rows: [
          ["an + dem", "am", "am Tisch, am Montag"],
          ["an + das", "ans", "ans Fenster"],
          ["in + dem", "im", "im Mai, im Sommer"],
          ["in + das", "ins", "ins Kino, ins Bett"],
        ],
      },
    ],
    examples: [
      { de: "Das Buch liegt auf dem Tisch.", bn: "বইটা টেবিলের উপর আছে। (Wo? → Dativ)" },
      { de: "Ich lege das Buch auf den Tisch.", bn: "আমি বইটা টেবিলের উপর রাখছি। (Wohin? → Akkusativ)" },
      { de: "Das Bild hängt an der Wand.", bn: "ছবিটা দেয়ালে ঝুলছে।" },
      { de: "Ich hänge das Bild an die Wand.", bn: "আমি ছবিটা দেয়ালে ঝোলাচ্ছি।" },
      { de: "Wir gehen in die Schule.", bn: "আমরা স্কুলের ভিতরে যাচ্ছি।" },
      { de: "Die Kinder sind in der Schule.", bn: "বাচ্চারা স্কুলের ভিতরে আছে।" },
      { de: "Die Katze ist unter dem Bett.", bn: "বিড়ালটা বিছানার নিচে আছে।" },
      { de: "Die Lampe hängt über dem Tisch.", bn: "বাতিটা টেবিলের উপরে ঝুলছে (ছুঁয়ে নেই)।" },
      { de: "Das Auto steht vor dem Haus.", bn: "গাড়িটা বাড়ির সামনে আছে।" },
      { de: "Vor einem Jahr habe ich Deutsch gelernt.", bn: "এক বছর আগে আমি জার্মান শিখেছিলাম।" },
      { de: "Er stellt den Stuhl neben das Fenster.", bn: "সে চেয়ারটা জানালার পাশে রাখছে।" },
      { de: "Der Garten ist hinter dem Haus.", bn: "বাগানটা বাড়ির পিছনে।" },
      { de: "Das Café ist zwischen den Häusern.", bn: "ক্যাফেটা বাড়িগুলোর মাঝখানে।" },
      { de: "Wir sprechen über den neuen Kurs.", bn: "আমরা নতুন কোর্সটা নিয়ে কথা বলছি। (বিষয়ে → Akkusativ)" },
    ],
    practice: [
      { q: "Das Buch liegt auf ___ Tisch. (Wo? der Tisch)", options: ["den", "dem", "der"], answer: 1, explain: "Wo? স্থির অবস্থা → Dativ: auf dem Tisch।" },
      { q: "Ich lege das Buch auf ___ Tisch. (Wohin?)", options: ["dem", "den", "das"], answer: 1, explain: "Wohin? চলাচল → Akkusativ: auf den Tisch।" },
      { q: "Wir gehen in ___ Schule. (die Schule, Wohin?)", options: ["der", "die", "den"], answer: 1, explain: "Wohin? → Akkusativ, feminin die-ই থাকে: in die Schule।" },
      { q: "Die Katze ist unter ___ Bett. (das Bett, Wo?)", options: ["das", "dem", "den"], answer: 1, explain: "Wo? → Dativ, neutrum dem: unter dem Bett।" },
      { q: "Das Bild hängt an ___ Wand. (die Wand, Wo?)", options: ["die", "der", "den"], answer: 1, explain: "ঝুলে থাকা স্থির → Dativ: an der Wand।" },
      { q: "Wir sprechen über ___ Kurs. (der Kurs, বিষয়ে)", options: ["dem", "den", "der"], answer: 1, explain: "বিষয়ে কথা বলা বোঝাতে über সবসময় Akkusativ: über den Kurs।" },
    ],
  },
  {
    id: "komparativ-superlativ",
    title: "Komparativ ও Superlativ — größer, am größten",
    chapter: "Kapitel 9 · Komparativ",
    intro: [
      "দুইটা জিনিসের তুলনা করতে **Komparativ**: adjective + **-er** + **als**। Dhaka ist groß**er als** Khulna (ঢাকা খুলনার চেয়ে বড়)। সবার মধ্যে সেরা বোঝাতে **Superlativ**: **am** + adjective + **-sten**। Dhaka ist **am größten** (ঢাকা সবচেয়ে বড়)।",
      "ছোট adjective-এ প্রায়ই umlaut আসে: groß → gr**ö**ßer, alt → **ä**lter, jung → j**ü**nger, warm → w**ä**rmer। আর কয়েকটা পুরোপুরি অনিয়মিত, মুখস্থ করতে হয়: **gut → besser → am besten** (ভালো), **gern → lieber → am liebsten** (পছন্দ করে), **viel → mehr → am meisten** (অনেক)।",
      "সমান বোঝাতে: **so ... wie** — Er ist so groß **wie** ich (সে আমার মতোই লম্বা)।",
    ],
    tables: [
      {
        title: "Komparativ আর Superlativ",
        head: ["Adjective", "Komparativ", "Superlativ", "বাংলা"],
        rows: [
          ["groß", "größer", "am größten", "বড়"],
          ["klein", "kleiner", "am kleinsten", "ছোট"],
          ["schön", "schöner", "am schönsten", "সুন্দর"],
          ["alt", "älter", "am ältesten", "বয়স্ক/পুরনো"],
          ["jung", "jünger", "am jüngsten", "তরুণ"],
          ["schnell", "schneller", "am schnellsten", "দ্রুত"],
          ["gut", "besser", "am besten", "ভালো (অনিয়মিত)"],
          ["gern", "lieber", "am liebsten", "পছন্দ (অনিয়মিত)"],
          ["viel", "mehr", "am meisten", "অনেক (অনিয়মিত)"],
        ],
      },
    ],
    examples: [
      { de: "Dhaka ist größer als Khulna.", bn: "ঢাকা খুলনার চেয়ে বড়।" },
      { de: "Mein Bruder ist älter als ich.", bn: "আমার ভাই আমার চেয়ে বড় (বয়সে)।" },
      { de: "Dieses Buch ist am interessantesten.", bn: "এই বইটা সবচেয়ে মজার।" },
      { de: "Ich trinke lieber Tee als Kaffee.", bn: "আমি কফির চেয়ে চা বেশি পছন্দ করি।" },
      { de: "Am liebsten esse ich Reis.", bn: "আমি সবচেয়ে বেশি পছন্দ করি ভাত খেতে।" },
      { de: "Er ist so groß wie ich.", bn: "সে আমার মতোই লম্বা।" },
    ],
    practice: [
      { q: "Dhaka ist ___ als Khulna. (groß)", options: ["großer", "größer", "am größten"], answer: 1, explain: "Komparativ-এ umlaut: größer als।" },
      { q: "Dieses Auto ist am ___. (schnell)", options: ["schneller", "schnellsten", "schnell"], answer: 1, explain: "Superlativ: am schnellsten।" },
      { q: "Ich trinke ___ Tee als Kaffee. (gern)", options: ["gerner", "lieber", "am liebsten"], answer: 1, explain: "gern-এর Komparativ lieber।" },
      { q: "Mein Bruder ist ___ als ich. (alt)", options: ["alter", "älter", "am ältesten"], answer: 1, explain: "alt → älter (umlaut আসে)।" },
    ],
  },
  {
    id: "imperativ",
    title: "Imperativ — আদেশ/অনুরোধ করা",
    chapter: "Kapitel 6–7 · Imperativ",
    intro: [
      "**Imperativ** দিয়ে আদেশ বা অনুরোধ করা হয়: **Komm!** (এসো!), **Lern Deutsch!** (জার্মান শেখো!)। তিনটা রূপ আছে — du, ihr আর Sie-এর জন্য।",
      "**du**-এর রূপ: verb-এর মূল অংশ, ending ছাড়া, আর du শব্দটা থাকে না: du lernst → **Lern!**; du kommst → **Komm!**। কিন্তু vowel বদলানো verb-এ (e → i/ie) বদলটা থাকে: du sprichst → **Sprich!**; du liest → **Lies!**। a → ä বদলটা থাকে না: du fährst → **Fahr!**।",
      "**ihr**-এর রূপ: ihr-এর রূপটাই, শুধু ihr শব্দটা বাদ: **Lernt!** **Kommt!**। **Sie**-এর রূপ: infinitive + Sie: **Lernen Sie!** **Kommen Sie!**। Trennbare verb-এ prefix শেষে যায়: **Steh auf!** **Ruf mich an!**।",
    ],
    tables: [
      {
        title: "Imperativ-এর তিন রূপ",
        head: ["Verb", "du", "ihr", "Sie"],
        rows: [
          ["lernen", "Lern!", "Lernt!", "Lernen Sie!"],
          ["kommen", "Komm!", "Kommt!", "Kommen Sie!"],
          ["sprechen", "Sprich!", "Sprecht!", "Sprechen Sie!"],
          ["lesen", "Lies!", "Lest!", "Lesen Sie!"],
          ["fahren", "Fahr!", "Fahrt!", "Fahren Sie!"],
          ["sein", "Sei!", "Seid!", "Seien Sie!"],
          ["aufstehen", "Steh auf!", "Steht auf!", "Stehen Sie auf!"],
        ],
      },
    ],
    examples: [
      { de: "Komm bitte her!", bn: "দয়া করে এখানে এসো!" },
      { de: "Lern jeden Tag Deutsch!", bn: "প্রতিদিন জার্মান শেখো!" },
      { de: "Sprich bitte langsam!", bn: "দয়া করে আস্তে কথা বলো!" },
      { de: "Kommt morgen um 9 Uhr!", bn: "তোমরা কাল ৯টায় এসো!" },
      { de: "Nehmen Sie bitte Platz!", bn: "দয়া করে বসুন! (Sie রূপ)" },
      { de: "Steh auf! Es ist 7 Uhr.", bn: "ওঠো! ৭টা বাজে।" },
    ],
    practice: [
      { q: "___ bitte her! (kommen, du)", options: ["Kommst", "Komm", "Kommt"], answer: 1, explain: "du Imperativ: Komm! (ending নেই, du-ও নেই)" },
      { q: "___ bitte langsam! (sprechen, du)", options: ["Sprich", "Sprech", "Sprecht"], answer: 0, explain: "e → i বদল থাকে: Sprich!" },
      { q: "___ morgen um 9 Uhr! (kommen, ihr)", options: ["Komm", "Kommt", "Kommen Sie"], answer: 1, explain: "ihr Imperativ: Kommt!" },
      { q: "___ Sie bitte Platz! (nehmen, Sie)", options: ["Nimm", "Nehmt", "Nehmen"], answer: 2, explain: "Sie Imperativ: infinitive + Sie — Nehmen Sie!" },
    ],
  },
  {
    id: "nebensaetze",
    title: "Nebensätze — weil, dass, wenn (verb শেষে)",
    chapter: "Kapitel 11–12 · Nebensätze পরিচিতি",
    intro: [
      "দুইটা বাক্য জোড়া দিতে **weil** (কারণ), **dass** (যে), **wenn** (যদি/যখন) ব্যবহার হয়। এই শব্দগুলো দিয়ে শুরু হওয়া অংশটাকে বলে **Nebensatz**, আর এর সবচেয়ে বড় নিয়ম: **verb একদম শেষে যায়**।",
      "Ich lerne Deutsch, **weil ich in Deutschland arbeiten will**। (আমি জার্মান শিখি, কারণ আমি জার্মানিতে কাজ করতে চাই।) খেয়াল করো: will শেষে গেছে। Modalverb না থাকলে মূল verb-টাই শেষে: ..., weil ich müde **bin**।",
      "**dass**: Ich glaube, **dass er heute kommt** (আমার মনে হয়, সে আজ আসবে)। **wenn**: **Wenn ich Zeit habe**, komme ich (আমার সময় থাকলে আমি আসব)। wenn-এর অংশ আগে এলে পরের অংশে verb আগে আসে: komme ich — verb দ্বিতীয় জায়গায় রাখতেই হয়।",
    ],
    tables: [
      {
        title: "তিনটা Nebensatz-শব্দ",
        head: ["শব্দ", "বাংলা", "উদাহরণ"],
        rows: [
          ["weil", "কারণ", "Ich bleibe zu Hause, weil ich krank bin."],
          ["dass", "যে", "Ich weiß, dass du Deutsch lernst."],
          ["wenn", "যদি / যখন", "Wenn ich Zeit habe, komme ich."],
        ],
      },
    ],
    examples: [
      { de: "Ich lerne Deutsch, weil ich in Deutschland arbeiten will.", bn: "আমি জার্মান শিখি, কারণ আমি জার্মানিতে কাজ করতে চাই।" },
      { de: "Er bleibt zu Hause, weil er krank ist.", bn: "সে বাড়িতে থাকে, কারণ সে অসুস্থ।" },
      { de: "Ich glaube, dass er heute kommt.", bn: "আমার মনে হয়, সে আজ আসবে।" },
      { de: "Wenn ich Zeit habe, komme ich.", bn: "আমার সময় থাকলে আমি আসব।" },
      { de: "Sie sagt, dass das Buch interessant ist.", bn: "সে বলছে যে বইটা মজার।" },
      { de: "Ich freue mich, wenn du kommst.", bn: "তুমি এলে আমি খুশি হব।" },
    ],
    practice: [
      { q: "Ich bleibe zu Hause, weil ich krank ___.", options: ["bin", "ich bin", "ist"], answer: 0, explain: "weil-এর বাক্যে verb শেষে: weil ich krank bin." },
      { q: "Ich weiß, dass du Deutsch ___.", options: ["lernst", "du lernst", "lernen"], answer: 0, explain: "dass-এর বাক্যে verb শেষে: dass du Deutsch lernst." },
      { q: "Wenn ich Zeit ___, komme ich.", options: ["habe", "ich habe", "hat"], answer: 0, explain: "wenn-এর বাক্যে verb শেষে: Wenn ich Zeit habe, ..." },
      { q: "Er lernt Deutsch, weil er in Berlin arbeiten ___.", options: ["will", "er will", "wollen"], answer: 0, explain: "Modalverb-ও শেষে যায়: weil er ... arbeiten will." },
    ],
  },
  {
    id: "reflexive-verben",
    title: "Reflexive Verben — sich freuen, sich interessieren",
    chapter: "Kapitel 12 · Reflexive Verben পরিচিতি",
    intro: [
      "কিছু verb-এর সাথে নিজেকে বোঝানো pronoun লাগে — এদের বলে **reflexive Verben**: **sich freuen** (খুশি হওয়া), **sich interessieren für** (আগ্রহী হওয়া), **sich waschen** (নিজেকে ধোয়া), **sich treffen** (দেখা করা)।",
      "Reflexive pronoun বেশিরভাগই Akkusativ রূপ: ich → **mich**, du → **dich**, er/sie/es → **sich**, wir → **uns**, ihr → **euch**, sie/Sie → **sich**। Ich freue **mich** (আমি খুশি)। Er interessiert **sich** für Musik (সে গানে আগ্রহী)।",
      "খেয়াল করো: শুধু er/sie/es আর sie/Sie-এর বেলায় **sich** আসে; ich/du/wir/ihr-এর বেলায় mich/dich/uns/euch।",
    ],
    tables: [
      {
        title: "Reflexive pronoun (Akkusativ)",
        head: ["Pronomen", "Reflexive", "sich freuen"],
        rows: [
          ["ich", "mich", "Ich freue mich."],
          ["du", "dich", "Du freust dich."],
          ["er / sie / es", "sich", "Er freut sich."],
          ["wir", "uns", "Wir freuen uns."],
          ["ihr", "euch", "Ihr freut euch."],
          ["sie / Sie", "sich", "Sie freuen sich."],
        ],
      },
      {
        title: "দরকারি reflexive Verben",
        head: ["Verb", "বাংলা", "উদাহরণ"],
        rows: [
          ["sich freuen", "খুশি হওয়া", "Ich freue mich."],
          ["sich interessieren für", "আগ্রহী হওয়া", "Er interessiert sich für Musik."],
          ["sich waschen", "নিজেকে ধোয়া", "Ich wasche mich."],
          ["sich treffen", "দেখা করা", "Wir treffen uns um 5 Uhr."],
          ["sich beeilen", "তাড়াহুড়া করা", "Beeil dich!"],
          ["sich fühlen", "অনুভব করা", "Wie fühlst du dich?"],
        ],
      },
    ],
    examples: [
      { de: "Ich freue mich sehr.", bn: "আমি খুব খুশি।" },
      { de: "Er interessiert sich für Fußball.", bn: "সে ফুটবলে আগ্রহী।" },
      { de: "Wir treffen uns um 5 Uhr.", bn: "আমরা ৫টায় দেখা করব।" },
      { de: "Wie fühlst du dich?", bn: "তুমি কেমন অনুভব করছো?" },
      { de: "Sie wäscht sich die Hände.", bn: "সে নিজের হাত ধুচ্ছে।" },
      { de: "Beeil dich! Der Bus kommt.", bn: "তাড়াতাড়ি করো! বাস আসছে।" },
    ],
    practice: [
      { q: "Ich freue ___.", options: ["mich", "sich", "dich"], answer: 0, explain: "ich-এর reflexive mich: Ich freue mich." },
      { q: "Er interessiert ___ für Musik.", options: ["mich", "sich", "uns"], answer: 1, explain: "er-এর reflexive sich: Er interessiert sich ..." },
      { q: "Wir treffen ___ um 5 Uhr.", options: ["sich", "euch", "uns"], answer: 2, explain: "wir-এর reflexive uns: Wir treffen uns." },
      { q: "Wie fühlst du ___?", options: ["dich", "sich", "mich"], answer: 0, explain: "du-এর reflexive dich: Wie fühlst du dich?" },
    ],
  },
  {
    id: "infinitiv-mit-zu",
    title: "Infinitiv mit zu — “…তে” বলা",
    chapter: "Kapitel 12 · Infinitiv mit zu পরিচিতি",
    intro: [
      "“আমার সময় নেই জার্মান **শিখতে**” — এই “-তে” ভাবটা জার্মানে আসে **zu + infinitive** দিয়ে, বাক্যের শেষে: Ich habe keine Zeit, Deutsch **zu lernen**।",
      "কখন লাগে? **haben** (সময়/ইচ্ছা আছে), **vergessen** (ভুলে যাওয়া), **versuchen** (চেষ্টা করা), **beginnen** (শুরু করা) — এই ধরনের verb-এর পরে: Ich vergesse immer, das Fenster **zu schließen** (আমি জানালা বন্ধ করতে সবসময় ভুলে যাই)। Es ist wichtig, jeden Tag **zu lernen** (প্রতিদিন শেখা জরুরি)।",
      "Trennbare verb-এ **zu** মাঝখানে বসে: auf**zu**stehen, ein**zu**kaufen। Ich habe keine Lust, früh **aufzustehen** (আমার তাড়াতাড়ি উঠতে ইচ্ছা করে না)। আর modalverb-এর পরে zu লাগে না: Ich muss **lernen** (zu lernen নয়)।",
    ],
    tables: [
      {
        title: "কোথায় zu লাগে, কোথায় লাগে না",
        head: ["গঠন", "উদাহরণ"],
        rows: [
          ["haben + zu", "Ich habe keine Zeit, Deutsch zu lernen."],
          ["vergessen + zu", "Ich vergesse, ihn anzurufen."],
          ["versuchen + zu", "Er versucht, gut zu sprechen."],
          ["es ist wichtig + zu", "Es ist wichtig, jeden Tag zu lernen."],
          ["modalverb — zu নেই", "Ich muss lernen. (zu নয়)"],
        ],
      },
    ],
    examples: [
      { de: "Ich habe keine Zeit, Deutsch zu lernen.", bn: "আমার জার্মান শেখার সময় নেই।" },
      { de: "Es ist wichtig, jeden Tag zu üben.", bn: "প্রতিদিন অনুশীলন করা জরুরি।" },
      { de: "Ich vergesse immer, das Fenster zu schließen.", bn: "আমি জানালা বন্ধ করতে সবসময় ভুলে যাই।" },
      { de: "Er versucht, gut Deutsch zu sprechen.", bn: "সে ভালো জার্মান বলার চেষ্টা করে।" },
      { de: "Ich habe keine Lust, früh aufzustehen.", bn: "আমার তাড়াতাড়ি উঠতে ইচ্ছা করে না।" },
      { de: "Hast du Zeit, mir zu helfen?", bn: "তোমার কি আমাকে সাহায্য করার সময় আছে?" },
    ],
    practice: [
      { q: "Ich habe keine Zeit, Deutsch ___ lernen.", options: ["zu", "für", "mit"], answer: 0, explain: "haben-এর পরে zu + infinitive: zu lernen।" },
      { q: "Es ist wichtig, jeden Tag ___ üben.", options: ["üben", "zu üben", "geübt"], answer: 1, explain: "es ist wichtig-এর পরে zu üben।" },
      { q: "Ich muss heute ___. (lernen)", options: ["zu lernen", "lernen", "gelernt"], answer: 1, explain: "Modalverb-এর পরে zu লাগে না: Ich muss lernen." },
      { q: "Ich habe keine Lust, früh ___. (aufstehen)", options: ["zu aufstehen", "aufzustehen", "aufstehen zu"], answer: 1, explain: "Trennbare verb-এ zu মাঝখানে: aufzustehen।" },
    ],
  },
  {
    id: "konjunktiv-ii",
    title: "Konjunktiv II পরিচিতি — würde gern, hätte gern, könnte",
    chapter: "Kapitel 12 · ভদ্রভাবে বলা (A1 রূপ)",
    intro: [
      "**Konjunktiv II** দিয়ে ভদ্রভাবে চাওয়া বা ইচ্ছা বলা হয়। A1-এ পুরো নিয়ম লাগে না — তিনটা তৈরি রূপ মুখস্থ রাখলেই চলে: **würde gern** (করতে চাইতাম), **hätte gern** (চাই — কিছু পেতে), **könnte** (পারতেন কি — ভদ্র অনুরোধ)।",
      "Ich **würde gern** nach Deutschland reisen (আমি জার্মানিতে যেতে চাইতাম)। ক্যাফেতে: Ich **hätte gern** einen Kaffee (আমি একটা কফি চাই)। অনুরোধে: **Könnten Sie** mir helfen? (আপনি কি আমাকে সাহায্য করতে পারবেন?) — können-এর চেয়ে এটা অনেক ভদ্র শোনায়।",
      "গঠন খেয়াল করো: würde দ্বিতীয় জায়গায়, মূল verb infinitive হয়ে শেষে — modalverb-এর মতোই Satzklammer। hätte gern-এর পরে noun Akkusativ-এ: einen Kaffee, ein Wasser।",
    ],
    tables: [
      {
        title: "তিনটা ভদ্র রূপ",
        head: ["রূপ", "বাংলা", "উদাহরণ"],
        rows: [
          ["würde gern + infinitive", "করতে চাইতাম", "Ich würde gern reisen."],
          ["hätte gern + noun", "চাই (কিছু পেতে)", "Ich hätte gern einen Tee."],
          ["könnte / könnten Sie", "পারতেন কি (ভদ্র অনুরোধ)", "Könnten Sie mir helfen?"],
        ],
      },
      {
        title: "würde-এর রূপ",
        head: ["Pronomen", "würde", "hätte", "könnte"],
        rows: [
          ["ich", "würde", "hätte", "könnte"],
          ["du", "würdest", "hättest", "könntest"],
          ["er / sie / es", "würde", "hätte", "könnte"],
          ["wir", "würden", "hätten", "könnten"],
          ["ihr", "würdet", "hättet", "könntet"],
          ["sie / Sie", "würden", "hätten", "könnten"],
        ],
      },
    ],
    examples: [
      { de: "Ich würde gern nach Deutschland reisen.", bn: "আমি জার্মানিতে যেতে চাইতাম।" },
      { de: "Ich hätte gern einen Kaffee, bitte.", bn: "আমি একটা কফি চাই, দয়া করে।" },
      { de: "Könnten Sie mir helfen?", bn: "আপনি কি আমাকে সাহায্য করতে পারবেন?" },
      { de: "Wir würden gern Deutsch lernen.", bn: "আমরা জার্মান শিখতে চাইতাম।" },
      { de: "Hätten Sie einen Moment Zeit?", bn: "আপনার কি এক মুহূর্ত সময় হবে?" },
      { de: "Ich könnte morgen kommen.", bn: "আমি কাল আসতে পারতাম।" },
    ],
    practice: [
      { q: "Ich ___ gern nach Berlin reisen. (চাইতাম)", options: ["würde", "werde", "wurde"], answer: 0, explain: "ইচ্ছা বোঝাতে würde gern + infinitive।" },
      { q: "Ich ___ gern einen Tee. (চাই)", options: ["hätte", "habe gern", "hatte"], answer: 0, explain: "কিছু চাইতে hätte gern: Ich hätte gern einen Tee." },
      { q: "___ Sie mir helfen? (ভদ্র অনুরোধ)", options: ["Könnten", "Können gern", "Konnten"], answer: 0, explain: "ভদ্র অনুরোধে Könnten Sie ...?" },
      { q: "Wir ___ gern Deutsch lernen.", options: ["würde", "würden", "würdest"], answer: 1, explain: "wir-এর সাথে würden: Wir würden gern lernen." },
    ],
  },
];

const GRAMMAR_A2 = [
{
id:"a2-perfekt-vertiefung", title:"Perfekt Vertiefung — haben / sein ও Partizip II", chapter:"Kapitel 1 · Und was machst du?",
intro:["Perfekt = **haben / sein (present) + Partizip II** (বাক্যের শেষে)। বেশিরভাগ verb-এর সঙ্গে **haben** বসে। যাওয়া-আসা, জায়গা বদল আর অবস্থা বদলের verb-এর সঙ্গে **sein** বসে: gehen, fahren, kommen, bleiben, werden, aufstehen, einschlafen।","**Trennbare verb**-এ ge- মাঝখানে বসে: aufstehen → auf**ge**standen, einkaufen → ein**ge**kauft। কিন্তু **nicht trennbare** verb-এ (be-, ver-, er-, ent- দিয়ে শুরু) ge- বসে না: besuchen → besucht, verstehen → verstanden। **-ieren** verb-এও ge- নেই: studieren → studiert, telefonieren → telefoniert।","সাধারণ verb: ge- + stem + **-t** (machen → gemacht)। কিছু verb অনিয়মিত: sehen → gesehen, trinken → getrunken, schreiben → geschrieben — এগুলো মুখস্থ করতে হয়।"],
tables:[{title:"Partizip II বানানোর ধরন",head:["ধরন","Infinitive","Partizip II","haben/sein"],rows:[["সাধারণ","machen","gemacht","haben"],["অনিয়মিত","sehen / trinken","gesehen / getrunken","haben"],["Trennbar","aufstehen / einkaufen","aufgestanden / eingekauft","sein / haben"],["Nicht trennbar (be-, ver-)","besuchen / verstehen","besucht / verstanden","haben"],["-ieren","studieren","studiert","haben"],["জায়গা বদল","fahren / gehen","gefahren / gegangen","sein"]]}],
examples:[
{de:"Rafik hat gestern seine Hausaufgaben gemacht.",bn:"রফিক গতকাল তার বাড়ির কাজ করেছে।"},
{de:"Wir sind am Samstag nach Chattogram gefahren.",bn:"আমরা শনিবার চট্টগ্রামে গিয়েছিলাম।"},
{de:"Tanvir ist heute um sechs Uhr aufgestanden.",bn:"তানভীর আজ ছয়টায় উঠেছে।"},
{de:"Ich habe meine Tante in Khulna besucht.",bn:"আমি খুলনায় আমার খালাকে দেখতে গিয়েছিলাম।"},
{de:"Nusrat hat zwei Jahre in Dhaka studiert.",bn:"নুসরাত ঢাকায় দুই বছর পড়াশোনা করেছে।"},
{de:"Hast du den Film schon gesehen?",bn:"তুমি কি সিনেমাটা ইতিমধ্যে দেখেছ?"}],
practice:[
{q:"Wir ___ gestern lange geschlafen.",options:["sind","haben","ist"],answer:1,explain:"schlafen-এর সঙ্গে haben বসে: Wir haben geschlafen।"},
{q:"Er ist früh ___.",options:["geaufstanden","aufgestanden","aufstanden"],answer:1,explain:"Trennbare verb-এ ge- মাঝখানে: auf-ge-standen।"},
{q:"Ich habe das Wort nicht ___.",options:["geverstanden","verstandet","verstanden"],answer:2,explain:"ver- দিয়ে শুরু, তাই ge- নেই: verstanden।"},
{q:"Sie ___ nach Sylhet gefahren.",options:["hat","ist","haben"],answer:1,explain:"fahren = জায়গা বদল, তাই sein: Sie ist gefahren।"}]
},
{
id:"a2-weil-genitiv-name", title:"Nebensatz mit weil / denn ও Genitiv: Name + s", chapter:"Kapitel 1 · Und was machst du?",
intro:["কারণ বলতে **weil** ব্যবহার হয়। weil-এর বাক্যে **verb একদম শেষে** যায়: Ich lerne Deutsch, **weil** ich in Deutschland arbeiten **will**।","**denn** দিয়েও কারণ বলা যায়, কিন্তু denn-এর পরে বাক্য সাধারণ থাকে — verb দ্বিতীয় জায়গায়: Ich lerne Deutsch, **denn** ich **will** in Deutschland arbeiten। মনে রাখো: weil → verb শেষে, denn → verb মাঝখানে।","কারো জিনিস বোঝাতে নামের শেষে **-s** যোগ হয় (Genitiv): **Rafiks** Buch = রফিকের বই, **Marias** Tasche = মারিয়ার ব্যাগ। নাম s/x/z দিয়ে শেষ হলে শুধু apostrophe: **Hans'** Auto।"],
tables:[{title:"weil বনাম denn",head:["","weil","denn"],rows:[["Verb-এর জায়গা","বাক্যের শেষে","দ্বিতীয় জায়গায়"],["উদাহরণ","..., weil ich müde bin.","..., denn ich bin müde."]]}],
examples:[
{de:"Rafik bleibt zu Hause, weil er krank ist.",bn:"রফিক বাড়িতে থাকে, কারণ সে অসুস্থ।"},
{de:"Ich trinke Tee, denn ich bin müde.",bn:"আমি চা খাই, কারণ আমি ক্লান্ত।"},
{de:"Nusrat lernt Deutsch, weil sie eine Ausbildung machen will.",bn:"নুসরাত জার্মান শেখে, কারণ সে একটি Ausbildung করতে চায়।"},
{de:"Das ist Rafiks Fahrrad.",bn:"এটা রফিকের সাইকেল।"},
{de:"Wo ist Marias Handy?",bn:"মারিয়ার মোবাইল কোথায়?"},
{de:"Wir gehen nicht raus, weil es stark regnet.",bn:"আমরা বাইরে যাই না, কারণ জোরে বৃষ্টি হচ্ছে।"}],
practice:[
{q:"Ich esse nichts, weil ich keinen Hunger ___.",options:["habe","hat","haben"],answer:0,explain:"weil-এর বাক্যে verb শেষে, আর ich-এর সঙ্গে habe।"},
{q:"Er kommt später, denn er ___ noch arbeiten.",options:["muss","müssen","musst"],answer:0,explain:"denn-এর পরে verb দ্বিতীয় জায়গায়: er muss।"},
{q:"Das ist ___ Tasche.",options:["Nusrats","Nusrat","Nusraten"],answer:0,explain:"নামের শেষে -s: Nusrats Tasche = নুসরাতের ব্যাগ।"},
{q:"Sie bleibt im Bett, ___ sie Fieber hat.",options:["denn","weil","aber"],answer:1,explain:"verb (hat) শেষে আছে, তাই weil।"}]
},
{
id:"a2-modal-praeteritum", title:"Modalverben im Präteritum", chapter:"Kapitel 2 · Nach der Schulzeit",
intro:["অতীতের কথা বলতে Modalverb-এর **Präteritum** ব্যবহার হয়: können → **konnte**, müssen → **musste**, wollen → **wollte**, dürfen → **durfte**, sollen → **sollte**, mögen → **mochte**।","লক্ষ্য করো: umlaut (ö, ü) চলে যায় — können → konnte (könnte নয়, ওটা অন্য অর্থ)। আর **ich** আর **er/sie**-এর form একই: ich konnte, er konnte। মূল verb infinitive হয়ে বাক্যের শেষে থাকে।"],
tables:[{title:"Modalverb — Präteritum form",head:["Infinitive","ich / er, sie","wir / sie (Plural)","অর্থ"],rows:[["können","konnte","konnten","পারতাম / পারত"],["müssen","musste","mussten","করতে হতো"],["wollen","wollte","wollten","চাইতাম / চাইত"],["dürfen","durfte","durften","অনুমতি ছিল"],["sollen","sollte","sollten","করার কথা ছিল"],["mögen","mochte","mochten","পছন্দ করতাম"]]}],
examples:[
{de:"Als Kind konnte Rafik sehr gut Fußball spielen.",bn:"ছোটবেলায় রফিক খুব ভালো ফুটবল খেলতে পারত।"},
{de:"Gestern musste ich lange arbeiten.",bn:"গতকাল আমাকে অনেকক্ষণ কাজ করতে হয়েছিল।"},
{de:"Nusrat wollte Ärztin werden.",bn:"নুসরাত ডাক্তার হতে চাইত।"},
{de:"Wir durften im Unterricht kein Handy benutzen.",bn:"ক্লাসে আমাদের মোবাইল ব্যবহারের অনুমতি ছিল না।"},
{de:"Tanvir mochte früher keinen Fisch.",bn:"তানভীর আগে মাছ পছন্দ করত না।"},
{de:"Sie sollten um acht Uhr da sein, aber sie kamen später.",bn:"তাদের আটটায় আসার কথা ছিল, কিন্তু তারা পরে এসেছিল।"}],
practice:[
{q:"Früher ___ ich nicht schwimmen.",options:["konnte","kann","könnte"],answer:0,explain:"অতীত বোঝাতে Präteritum: ich konnte।"},
{q:"Wir ___ gestern früh aufstehen.",options:["musste","mussten","muss"],answer:1,explain:"wir-এর সঙ্গে mussten।"},
{q:"Er ___ als Kind Pilot werden.",options:["wollten","wollte","will"],answer:1,explain:"er-এর form wollte।"},
{q:"Die Kinder ___ nicht allein ins Wasser gehen.",options:["durfte","durften","darf"],answer:1,explain:"Plural subject, তাই durften।"}]
},
{
id:"a2-possessiv-dativ", title:"Possessivartikel im Dativ", chapter:"Kapitel 2 · Nach der Schulzeit",
intro:["Dativ-এ Possessivartikel-এর শেষে article-এর মতোই ending বসে: **meinem** (maskulin/neutral), **meiner** (feminin), **meinen** (Plural)। যেমন: mit **meinem** Bruder, bei **meiner** Schwester, von **meinen** Eltern।","মনে রাখার সহজ উপায়: dem → meinem, der → meiner, den → meinen। শুধু mein নয় — dein, sein, ihr, unser, euer, Ihr — সবার একই নিয়ম। euer-এর Dativ-এ মাঝের e পড়ে যায়: **euren** Eltern।"],
tables:[{title:"Possessivartikel — Dativ",head:["","maskulin / neutral","feminin","Plural"],rows:[["mein","meinem","meiner","meinen"],["dein","deinem","deiner","deinen"],["sein / ihr","seinem / ihrem","seiner / ihrer","seinen / ihren"],["unser","unserem","unserer","unseren"],["euer","eurem","eurer","euren"],["Ihr","Ihrem","Ihrer","Ihren"]]}],
examples:[
{de:"Ich fahre mit meinem Vater nach Dhaka.",bn:"আমি আমার বাবার সঙ্গে ঢাকায় যাই।"},
{de:"Rafik hilft seiner Mutter in der Küche.",bn:"রফিক রান্নাঘরে তার মাকে সাহায্য করে।"},
{de:"Wir wohnen bei unseren Großeltern.",bn:"আমরা আমাদের দাদা-দাদির কাছে থাকি।"},
{de:"Hast du mit deiner Lehrerin gesprochen?",bn:"তুমি কি তোমার শিক্ষিকার সঙ্গে কথা বলেছ?"},
{de:"Nusrat dankt ihren Freunden für die Hilfe.",bn:"নুসরাত তার বন্ধুদের সাহায্যের জন্য ধন্যবাদ দেয়।"},
{de:"Er gibt seinem Bruder das Buch.",bn:"সে তার ভাইকে বইটা দেয়।"}],
practice:[
{q:"Ich gehe mit ___ Schwester ins Kino.",options:["meinem","meiner","meinen"],answer:1,explain:"die Schwester feminin, Dativ-এ meiner।"},
{q:"Er spielt mit ___ Freunden Fußball.",options:["seinem","seiner","seinen"],answer:2,explain:"Plural Dativ-এ seinen।"},
{q:"Wir helfen ___ Lehrer.",options:["unserem","unserer","unseren"],answer:0,explain:"der Lehrer maskulin, Dativ-এ unserem।"},
{q:"Sie wohnt bei ___ Tante.",options:["ihrem","ihrer","ihren"],answer:1,explain:"die Tante feminin, bei + Dativ: ihrer।"}]
},
{
id:"a2-komparativ", title:"Komparativ — als / wie", chapter:"Kapitel 3 · Immer online?",
intro:["দুটি জিনিসের তুলনা করতে adjective-এর শেষে **-er** যোগ হয়: klein → **kleiner**, schnell → **schneller**। অনেক এক-syllable adjective-এ umlaut আসে: groß → **größer**, alt → **älter**, jung → **jünger**।","তুলনায় আলাদা হলে **als**: Dhaka ist größer **als** Khulna। সমান হলে **so ... wie**: Rafik ist so groß **wie** Tanvir। কিছু অনিয়মিত: gut → **besser**, viel → **mehr**, gern → **lieber**।"],
tables:[{title:"Komparativ form",head:["Adjektiv","Komparativ","উদাহরণ"],rows:[["klein","kleiner","Mein Zimmer ist kleiner als deins."],["groß","größer","Dhaka ist größer als Sylhet."],["alt","älter","Sie ist älter als ich."],["gut","besser","Dein Deutsch ist besser als mein Deutsch."],["viel","mehr","Er hat mehr Zeit als ich."],["gern","lieber","Ich trinke lieber Tee als Kaffee."]]}],
examples:[
{de:"Dhaka ist größer als Chattogram.",bn:"ঢাকা চট্টগ্রামের চেয়ে বড়।"},
{de:"Rafik läuft schneller als Tanvir.",bn:"রফিক তানভীরের চেয়ে দ্রুত দৌড়ায়।"},
{de:"Mein Handy ist so alt wie dein Handy.",bn:"আমার মোবাইল তোমার মোবাইলের মতোই পুরোনো।"},
{de:"Heute ist es kälter als gestern.",bn:"আজ গতকালের চেয়ে ঠান্ডা।"},
{de:"Nusrat spricht besser Deutsch als ich.",bn:"নুসরাত আমার চেয়ে ভালো জার্মান বলে।"},
{de:"Ich esse lieber Reis als Brot.",bn:"আমি রুটির চেয়ে ভাত বেশি পছন্দ করে খাই।"}],
practice:[
{q:"Mein Bruder ist ___ als ich.",options:["jung","jünger","jüngsten"],answer:1,explain:"als থাকলে Komparativ: jünger।"},
{q:"Sie ist so groß ___ ihre Schwester.",options:["als","wie","denn"],answer:1,explain:"so ... wie = সমান তুলনা।"},
{q:"Das Wetter ist heute ___ als gestern.",options:["guter","besser","gut"],answer:1,explain:"gut-এর Komparativ অনিয়মিত: besser।"},
{q:"Er hat ___ Geld als ich.",options:["vieler","mehr","meist"],answer:1,explain:"viel → mehr।"}]
},
{
id:"a2-superlativ-dass", title:"Superlativ ও Nebensatz mit dass", chapter:"Kapitel 3 · Immer online?",
intro:["সবার মধ্যে সবচেয়ে বোঝাতে **Superlativ**: adjective + **-sten**, আগে **am**: am klein**sten**, am schnell**sten**। Noun-এর আগে বসলে article সহ: **der größte** Fluss, **die schönste** Stadt, **das beste** Essen।","অনিয়মিত: gut → am **besten**, viel → am **meisten**, gern → am **liebsten**, groß → am **größten**।","**dass** দিয়ে অন্যের কথা বা নিজের মত বলা হয়; dass-এর বাক্যে **verb শেষে**: Ich finde, **dass** Deutsch interessant **ist**। Ich weiß, dass er morgen **kommt**।"],
tables:[{title:"Superlativ form",head:["Adjektiv","am ...-sten","der/die/das ...-ste"],rows:[["klein","am kleinsten","das kleinste Zimmer"],["groß","am größten","die größte Stadt"],["schnell","am schnellsten","der schnellste Zug"],["gut","am besten","das beste Essen"],["gern","am liebsten","—"],["viel","am meisten","die meisten Leute"]]}],
examples:[
{de:"Dhaka ist die größte Stadt in Bangladesch.",bn:"ঢাকা বাংলাদেশের সবচেয়ে বড় শহর।"},
{de:"Rafik läuft am schnellsten von allen.",bn:"সবার মধ্যে রফিক সবচেয়ে দ্রুত দৌড়ায়।"},
{de:"Ich finde, dass Deutsch gar nicht so schwer ist.",bn:"আমার মনে হয়, জার্মান মোটেও তত কঠিন নয়।"},
{de:"Nusrat sagt, dass sie morgen keine Zeit hat.",bn:"নুসরাত বলে যে আগামীকাল তার সময় নেই।"},
{de:"Am liebsten esse ich Biryani.",bn:"আমি সবচেয়ে পছন্দ করে বিরিয়ানি খাই।"},
{de:"Es ist schade, dass du nicht kommen kannst.",bn:"দুঃখের বিষয় যে তুমি আসতে পারছ না।"}],
practice:[
{q:"Das ist ___ Film von allen.",options:["der beste","am besten","besser"],answer:0,explain:"Noun-এর আগে article সহ Superlativ: der beste Film।"},
{q:"Sie singt ___ in der Klasse.",options:["am schönsten","die schönste","schöner"],answer:0,explain:"Verb-এর সঙ্গে am ...-sten: am schönsten।"},
{q:"Ich glaube, dass er heute ___ .",options:["kommt","kommen","kommst"],answer:0,explain:"dass-এর বাক্যে verb শেষে: er kommt।"},
{q:"Er sagt, ___ er krank ist.",options:["weil","dass","denn"],answer:1,explain:"অন্যের কথা জানাতে dass।"}]
},
{
id:"a2-reflexive-verben", title:"Reflexive Verben", chapter:"Kapitel 4 · Große und kleine Gefühle",
intro:["কিছু verb-এর সঙ্গে **sich** বসে — কাজটা নিজের উপরেই হয়: **sich freuen** (খুশি হওয়া), **sich waschen** (নিজেকে ধোয়া), **sich anziehen** (পোশাক পরা), **sich treffen** (দেখা করা), **sich erinnern** (মনে করা)।","Pronomen বদলায়: ich freue **mich**, du freust **dich**, er/sie freut **sich**, wir freuen **uns**, ihr freut **euch**, sie freuen **sich**। কিন্তু শরীরের অংশ থাকলে Dativ: Ich wasche **mir** die Hände (আমি আমার হাত ধুই)।"],
tables:[{title:"Reflexivpronomen",head:["Person","Akkusativ","Dativ (শরীরের অংশের সঙ্গে)"],rows:[["ich","mich","mir"],["du","dich","dir"],["er / sie / es","sich","sich"],["wir","uns","uns"],["ihr","euch","euch"],["sie / Sie","sich","sich"]]}],
examples:[
{de:"Rafik freut sich über das Geschenk.",bn:"রফিক উপহারটা পেয়ে খুশি।"},
{de:"Ich wasche mir morgens das Gesicht.",bn:"আমি সকালে আমার মুখ ধুই।"},
{de:"Wir treffen uns morgen um fünf Uhr.",bn:"আমরা আগামীকাল পাঁচটায় দেখা করব।"},
{de:"Nusrat zieht sich schnell an.",bn:"নুসরাত তাড়াতাড়ি পোশাক পরে।"},
{de:"Erinnerst du dich an unseren Lehrer?",bn:"তোমার কি আমাদের শিক্ষকের কথা মনে আছে?"},
{de:"Tanvir ärgert sich über den Stau.",bn:"তানভীর যানজটের কারণে বিরক্ত।"}],
practice:[
{q:"Ich freue ___ auf den Urlaub.",options:["mich","sich","dich"],answer:0,explain:"ich-এর সঙ্গে mich।"},
{q:"Wir treffen ___ im Park.",options:["sich","uns","euch"],answer:1,explain:"wir-এর সঙ্গে uns।"},
{q:"Sie wäscht ___ die Hände.",options:["sich","ihr","sie"],answer:0,explain:"শরীরের অংশ থাকলেও er/sie-এর Dativ sich।"},
{q:"Freust du ___ über die Nachricht?",options:["mich","dich","sich"],answer:1,explain:"du-এর সঙ্গে dich।"}]
},
{
id:"a2-wenn", title:"Nebensatz mit wenn", chapter:"Kapitel 4 · Große und kleine Gefühle",
intro:["**wenn** মানে 'যখন / যদি' — শর্ত বা বারবার ঘটা ঘটনা বোঝায়। wenn-এর বাক্যে **verb শেষে** যায়: **Wenn** ich Zeit **habe**, lerne ich Deutsch।","wenn-বাক্য আগে এলে মূল বাক্যে verb সবার আগে আসে (comma-র ঠিক পরে): Wenn es regnet, **bleibe** ich zu Hause। মূল বাক্য আগে এলে সাধারণ: Ich bleibe zu Hause, wenn es regnet।"],
tables:[{title:"wenn-বাক্যের গঠন",head:["ধরন","উদাহরণ"],rows:[["wenn আগে","Wenn ich müde bin, schlafe ich früh."],["wenn পরে","Ich schlafe früh, wenn ich müde bin."]]}],
examples:[
{de:"Wenn ich Zeit habe, besuche ich meine Freunde.",bn:"আমার সময় থাকলে আমি বন্ধুদের কাছে যাই।"},
{de:"Rafik fährt mit dem Bus, wenn es regnet.",bn:"বৃষ্টি হলে রফিক বাসে যায়।"},
{de:"Wenn du willst, können wir zusammen lernen.",bn:"তুমি চাইলে আমরা একসঙ্গে পড়তে পারি।"},
{de:"Nusrat trinkt Tee, wenn sie müde ist.",bn:"নুসরাত ক্লান্ত থাকলে চা খায়।"},
{de:"Wenn der Kurs zu Ende ist, mache ich eine Prüfung.",bn:"কোর্স শেষ হলে আমি পরীক্ষা দেব।"},
{de:"Ruf mich an, wenn du in Dhaka bist!",bn:"তুমি ঢাকায় থাকলে আমাকে ফোন করো!"}],
practice:[
{q:"Wenn ich krank ___, bleibe ich im Bett.",options:["bin","ist","sind"],answer:0,explain:"wenn-বাক্যে verb শেষে: ich bin।"},
{q:"Wenn es schneit, ___ wir zu Hause.",options:["wir bleiben","bleiben","bleibt"],answer:1,explain:"wenn-বাক্যের পরে মূল বাক্যের verb আগে আসে: bleiben wir।"},
{q:"Ich helfe dir, wenn du mich ___.",options:["fragst","fragen","fragt"],answer:0,explain:"du fragst, verb শেষে।"},
{q:"___ du kommst, essen wir zusammen.",options:["Wenn","Weil","Dass"],answer:0,explain:"শর্ত বোঝাতে wenn।"}]
},
{
id:"a2-adjektiv-bestimmter-artikel", title:"Adjektive nach bestimmtem Artikel", chapter:"Kapitel 5 · Leben in der Stadt",
intro:["Noun-এর আগে adjective বসলে তার শেষে ending লাগে। **der/die/das**-এর পরে নিয়ম সহজ: Nominativ-এ (আর feminin/neutral Akkusativ-এ) **-e**, বাকি সব জায়গায় **-en**।","উদাহরণ: der klein**e** Mann, den klein**en** Mann, dem klein**en** Mann; die schön**e** Stadt, der schön**en** Stadt; das neu**e** Haus; Plural সবসময় -en: die klein**en** Kinder।"],
tables:[{title:"Adjektivendung — bestimmter Artikel",head:["Kasus","maskulin","feminin","neutral","Plural"],rows:[["Nominativ","der kleine Mann","die kleine Frau","das kleine Kind","die kleinen Kinder"],["Akkusativ","den kleinen Mann","die kleine Frau","das kleine Kind","die kleinen Kinder"],["Dativ","dem kleinen Mann","der kleinen Frau","dem kleinen Kind","den kleinen Kindern"]]}],
examples:[
{de:"Der kleine Junge spielt im Park.",bn:"ছোট ছেলেটা পার্কে খেলে।"},
{de:"Ich kenne den neuen Lehrer nicht.",bn:"আমি নতুন শিক্ষককে চিনি না।"},
{de:"Nusrat wohnt in der schönen Stadt Sylhet.",bn:"নুসরাত সুন্দর শহর সিলেটে থাকে।"},
{de:"Das alte Haus ist sehr groß.",bn:"পুরোনো বাড়িটা খুব বড়।"},
{de:"Rafik hilft dem alten Mann.",bn:"রফিক বৃদ্ধ লোকটিকে সাহায্য করে।"},
{de:"Die kleinen Kinder spielen draußen.",bn:"ছোট বাচ্চারা বাইরে খেলে।"}],
practice:[
{q:"Der ___ Zug kommt um acht Uhr.",options:["schnelle","schnellen","schnell"],answer:0,explain:"Nominativ maskulin: der schnelle Zug।"},
{q:"Ich sehe den ___ Hund.",options:["kleine","kleinen","kleiner"],answer:1,explain:"Akkusativ maskulin: den kleinen Hund।"},
{q:"Sie wohnt in der ___ Wohnung.",options:["neue","neuen","neuer"],answer:1,explain:"Dativ feminin: der neuen Wohnung।"},
{q:"Das ___ Buch ist interessant.",options:["dicke","dicken","dicker"],answer:0,explain:"Nominativ neutral: das dicke Buch।"}]
},
{
id:"a2-ohne-mit-koennte", title:"ohne + Akkusativ, mit + Dativ ও könnte", chapter:"Kapitel 5 · Leben in der Stadt",
intro:["**ohne + Akkusativ** মানে 'ছাড়া / ব্যতীত': ohne **meinen** Bruder, ohne **dich**, ohne Geld। ohne-এর পরে সবসময় Akkusativ — এটা কখনো বদলায় না। Article না থাকলেও চলে: ohne Geld, ohne Zeit, ohne Zucker।","**mit + Dativ** মানে 'সঙ্গে / দিয়ে': mit **meinem** Bruder, mit **dem** Bus (যানবাহন), mit **der** Hand (শরীরের অংশ/যন্ত্র), mit **dir**। যানবাহনে সবসময় mit: mit dem Zug, mit dem Fahrrad — কিন্তু zu Fuß (পায়ে হেঁটে) ব্যতিক্রম।","**bei বনাম mit** — সবচেয়ে বেশি ভুল হয় এখানে। **bei + Dativ** = কারো বাড়িতে / কাছে / কোনো জায়গায় থাকা: Ich bin **bei** meiner Freundin (বান্ধবীর বাড়িতে আছি), Er arbeitet **bei** einer Bank (ব্যাংকে চাকরি করে)। **mit + Dativ** = একসঙ্গে কিছু করা: Ich gehe **mit** meiner Freundin ins Kino (বান্ধবীর সঙ্গে সিনেমায় যাই)। সহজ মনে রাখো: থাকা/অবস্থান = bei, একসঙ্গে কাজ = mit।","**könnte** হলো Konjunktiv II — ভদ্রভাবে অনুরোধ বা পরামর্শ দিতে: **Könntest** du mir helfen? (তুমি কি আমাকে সাহায্য করতে পারতে?) Du **könntest** mehr üben (তুমি আরও অনুশীলন করতে পারো — পরামর্শ)। সরাসরি kannst-এর চেয়ে könnte অনেক ভদ্র শোনায়।","**সাধারণ ভুল:** ✗ ohne mit mir → ✓ ohne mich। ✗ mit den Bus → ✓ mit dem Bus (mit-এর পরে Dativ)। ✗ Ich bin mit meiner Freundin zu Hause (বাড়িতে থাকা বোঝালে) → ✓ Ich bin **bei** meiner Freundin। ✗ ohne ein Geld → ✓ ohne Geld (article লাগে না)। ✗ Könnte du...? → ✓ Könntest du...?"],
tables:[
{title:"ohne (Akkusativ) ও mit (Dativ) — form",head:["","ohne + Akkusativ","mit + Dativ"],rows:[["maskulin","ohne meinen Bruder / ohne den Schlüssel","mit meinem Bruder / mit dem Bus"],["feminin","ohne meine Schwester / ohne die Tasche","mit meiner Schwester / mit der Bahn"],["neutral","ohne mein Handy / ohne das Buch","mit meinem Handy / mit dem Fahrrad"],["Plural","ohne meine Freunde","mit meinen Freunden"],["Pronomen","ohne mich / dich / ihn / sie / uns","mit mir / dir / ihm / ihr / uns"],["Article ছাড়া","ohne Geld, ohne Zeit","—"]]},
{title:"Contrast: bei বনাম mit বনাম ohne",head:["Preposition","কখন","উদাহরণ"],rows:[["bei + Dativ","কারো বাড়িতে/কাছে থাকা, প্রতিষ্ঠানে কাজ","Ich bin bei Rafik. / Sie arbeitet bei einer Firma."],["mit + Dativ","একসঙ্গে কাজ করা, যানবাহন, যন্ত্র","Ich lerne mit Rafik. / Ich fahre mit dem Bus."],["ohne + Akkusativ","ছাড়া, অনুপস্থিতি","Ich lerne ohne Rafik. / Kaffee ohne Zucker."]]}],
examples:[
{de:"Rafik geht ohne seinen Bruder in die Stadt.",bn:"রফিক তার ভাইকে ছাড়া শহরে যায়।"},
{de:"Ich trinke Tee ohne Zucker.",bn:"আমি চিনি ছাড়া চা খাই।"},
{de:"Ohne dich kann ich das nicht machen.",bn:"তোমাকে ছাড়া আমি এটা করতে পারি না।"},
{de:"Nusrat fährt jeden Tag mit dem Bus zur Universität.",bn:"নুসরাত প্রতিদিন বাসে বিশ্ববিদ্যালয়ে যায়।"},
{de:"Tanvir schreibt mit einem blauen Stift.",bn:"তানভীর নীল কলম দিয়ে লেখে।"},
{de:"Kommst du mit mir zum Markt?",bn:"তুমি কি আমার সঙ্গে বাজারে আসবে?"},
{de:"Ich bin heute Abend bei meiner Tante.",bn:"আজ সন্ধ্যায় আমি আমার খালার বাড়িতে আছি।"},
{de:"Er arbeitet bei einer großen Firma in Dhaka.",bn:"সে ঢাকায় একটি বড় কোম্পানিতে কাজ করে।"},
{de:"Wir lernen zusammen mit unseren Freunden.",bn:"আমরা আমাদের বন্ধুদের সঙ্গে একসঙ্গে পড়ি।"},
{de:"Könntest du mir bitte das Salz geben?",bn:"তুমি কি দয়া করে আমাকে লবণটা দিতে পারতে?"},
{de:"Du könntest jeden Tag zehn Wörter lernen.",bn:"তুমি প্রতিদিন দশটা শব্দ শিখতে পারো (পরামর্শ)।"},
{de:"Ohne ein Handy fühlt sich Rafik nicht wohl.",bn:"মোবাইল ছাড়া রফিক স্বস্তি বোধ করে না।"}],
practice:[
{q:"Ich gehe nicht ohne ___ aus dem Haus.",options:["mein Handy","meinem Handy","meiner Handy"],answer:0,explain:"ohne + Akkusativ: ohne mein Handy।"},
{q:"Sie fährt mit ___ Zug nach Chattogram.",options:["den","dem","der"],answer:1,explain:"mit + Dativ, der Zug → mit dem Zug।"},
{q:"Ich übernachte heute bei ___ Freund.",options:["meinen","meinem","mein"],answer:1,explain:"কারো বাড়িতে থাকা = bei + Dativ: bei meinem Freund।"},
{q:"___ du mir bitte helfen?",options:["Könnte","Könntest","Können"],answer:1,explain:"du-এর সঙ্গে könntest — ভদ্র অনুরোধ।"},
{q:"Er isst Reis ohne ___ .",options:["Fisch","mit Fisch","Fisches"],answer:0,explain:"ohne + Akkusativ, article ছাড়া: ohne Fisch।"},
{q:"Wir spielen Fußball mit ___ Kindern.",options:["die","den","der"],answer:1,explain:"mit + Dativ Plural: mit den Kindern।"}]
},
{
id:"a2-werden", title:"Das Verb werden", chapter:"Kapitel 6 · Arbeitswelten",
intro:["**werden** মানে 'হওয়া': Ich **werde** Lehrer (আমি শিক্ষক হবো/হচ্ছি)। Form: ich werde, du **wirst**, er/sie **wird**, wir werden, ihr werdet, sie werden।","werden + **Infinitive** (বাক্যের শেষে) = ভবিষ্যৎ (Futur): Morgen **wird** es regnen (আগামীকাল বৃষ্টি হবে)। Ich **werde** dich anrufen (আমি তোমাকে ফোন করব)। আবহাওয়া ও অবস্থা বদলেও werden: Es wird kalt (ঠান্ডা পড়ছে)।"],
tables:[{title:"werden — present",head:["Person","Form"],rows:[["ich","werde"],["du","wirst"],["er / sie / es","wird"],["wir","werden"],["ihr","werdet"],["sie / Sie","werden"]]}],
examples:[
{de:"Rafik will Krankenpfleger werden.",bn:"রফিক নার্স (পুরুষ সেবক) হতে চায়।"},
{de:"Es wird heute Abend kalt.",bn:"আজ সন্ধ্যায় ঠান্ডা পড়বে।"},
{de:"Nusrat wird nächstes Jahr in Deutschland studieren.",bn:"নুসরাত আগামী বছর জার্মানিতে পড়াশোনা করবে।"},
{de:"Du wirst bestimmt gut Deutsch sprechen.",bn:"তুমি নিশ্চয়ই ভালো জার্মান বলতে পারবে।"},
{de:"Die Kinder werden schnell groß.",bn:"বাচ্চারা তাড়াতাড়ি বড় হয়ে যায়।"},
{de:"Ich werde dir morgen helfen.",bn:"আমি আগামীকাল তোমাকে সাহায্য করব।"}],
practice:[
{q:"Er ___ später Arzt.",options:["wird","wirst","werden"],answer:0,explain:"er-এর সঙ্গে wird।"},
{q:"Wir ___ morgen nach Sylhet fahren.",options:["wird","werden","werdet"],answer:1,explain:"wir werden + Infinitive = ভবিষ্যৎ।"},
{q:"___ du auch Lehrer?",options:["Wirst","Wird","Werden"],answer:0,explain:"du wirst।"},
{q:"Es ___ dunkel.",options:["werden","wird","wirst"],answer:1,explain:"es wird dunkel = অন্ধকার হয়ে আসছে।"}]
},
{
id:"a2-adjektiv-unbestimmter-artikel", title:"Adjektive nach unbestimmtem Artikel", chapter:"Kapitel 6 · Arbeitswelten",
intro:["**ein/eine**-এর পরে adjective-কে article-এর কাজটাও করতে হয়। তাই Nominativ-এ maskulin **-er** (ein klein**er** Mann — der-এর r), neutral **-es** (ein klein**es** Kind — das-এর s), feminin **-e** (eine klein**e** Frau)।","বাকি সব জায়গায় (Akkusativ maskulin, সব Dativ) **-en**: einen klein**en** Mann, einem klein**en** Mann, einer klein**en** Frau। Plural-এ ein নেই; keine/meine-এর পরে **-en**: keine klein**en** Kinder, meine klein**en** Kinder।"],
tables:[{title:"Adjektivendung — unbestimmter Artikel",head:["Kasus","maskulin","feminin","neutral","Plural (keine/meine)"],rows:[["Nominativ","ein kleiner Mann","eine kleine Frau","ein kleines Kind","keine kleinen Kinder"],["Akkusativ","einen kleinen Mann","eine kleine Frau","ein kleines Kind","keine kleinen Kinder"],["Dativ","einem kleinen Mann","einer kleinen Frau","einem kleinen Kind","keinen kleinen Kindern"]]}],
examples:[
{de:"Das ist ein interessantes Buch.",bn:"এটা একটা মজার বই।"},
{de:"Rafik hat einen neuen Computer.",bn:"রফিকের একটা নতুন কম্পিউটার আছে।"},
{de:"Nusrat wohnt in einer kleinen Wohnung.",bn:"নুসরাত একটা ছোট বাসায় থাকে।"},
{de:"Ein junger Mann fragt nach dem Weg.",bn:"একজন তরুণ লোক রাস্তা জিজ্ঞেস করে।"},
{de:"Ich trinke einen heißen Tee.",bn:"আমি এক কাপ গরম চা খাই।"},
{de:"Sie hat keine kleinen Kinder.",bn:"তার কোনো ছোট বাচ্চা নেই।"}],
practice:[
{q:"Das ist ein ___ Film.",options:["guter","gute","guten"],answer:0,explain:"Nominativ maskulin: ein guter Film।"},
{q:"Ich sehe einen ___ Hund.",options:["kleiner","kleinen","kleines"],answer:1,explain:"Akkusativ maskulin: einen kleinen Hund।"},
{q:"Sie hat ein ___ Fahrrad.",options:["neuer","neue","neues"],answer:2,explain:"Nominativ neutral: ein neues Fahrrad।"},
{q:"Er wohnt in einer ___ Stadt.",options:["große","großen","großer"],answer:1,explain:"Dativ feminin: einer großen Stadt।"}]
},
{
id:"a2-indirekte-fragen", title:"Indirekte Fragen — ob ও W-Fragen", chapter:"Kapitel 6 · Arbeitswelten",
intro:["ভদ্রভাবে বা অন্যের প্রশ্ন জানাতে **indirekte Frage** ব্যবহার হয়। হ্যাঁ/না প্রশ্ন হলে **ob** বসে: Kommt er? → Ich weiß nicht, **ob** er kommt।","W-প্রশ্ন হলে W-শব্দটাই থাকে: Wo wohnt er? → Kannst du mir sagen, **wo** er wohnt? দুই ক্ষেত্রেই **verb বাক্যের শেষে** যায়।"],
tables:[{title:"Direkt → Indirekt",head:["Direkte Frage","Indirekte Frage"],rows:[["Kommt Rafik morgen?","Ich weiß nicht, ob Rafik morgen kommt."],["Wo ist der Bahnhof?","Wissen Sie, wo der Bahnhof ist?"],["Wann beginnt der Kurs?","Sie fragt, wann der Kurs beginnt."]]}],
examples:[
{de:"Weißt du, ob Nusrat heute kommt?",bn:"তুমি কি জানো নুসরাত আজ আসবে কিনা?"},
{de:"Können Sie mir sagen, wo die Bank ist?",bn:"আপনি কি আমাকে বলতে পারেন ব্যাংকটা কোথায়?"},
{de:"Rafik fragt, wann der Zug abfährt.",bn:"রফিক জিজ্ঞেস করে ট্রেন কখন ছাড়বে।"},
{de:"Ich weiß nicht, ob ich Zeit habe.",bn:"আমি জানি না আমার সময় আছে কিনা।"},
{de:"Sie möchte wissen, wie viel das kostet.",bn:"সে জানতে চায় এটার দাম কত।"},
{de:"Frag ihn, warum er so spät kommt!",bn:"তাকে জিজ্ঞেস করো সে কেন এত দেরি করে আসে!"}],
practice:[
{q:"Ich weiß nicht, ___ er Zeit hat.",options:["ob","dass","weil"],answer:0,explain:"হ্যাঁ/না প্রশ্নের indirect form-এ ob।"},
{q:"Kannst du mir sagen, wo er ___?",options:["wohnt","wohnen","wohnst"],answer:0,explain:"verb শেষে: wo er wohnt।"},
{q:"Sie fragt, ___ der Kurs beginnt.",options:["wann","ob","dass"],answer:0,explain:"W-প্রশ্নে W-শব্দ থাকে: wann।"},
{q:"Weißt du, ob sie Deutsch ___?",options:["spricht","sprechen","sprichst"],answer:0,explain:"sie spricht, verb শেষে।"}]
},
{
id:"a2-ortsangaben", title:"Ortsangaben — Präpositionen দিয়ে জায়গা বলা", chapter:"Kapitel 7 · Ganz schön mobil",
intro:["**nach** ব্যবহার হয়: (১) article ছাড়া শহর/দেশের দিকে — nach Dhaka, nach Deutschland, nach Sylhet; (২) দিক — nach links, nach oben; (৩) **nach Hause** = বাড়ির দিকে (যাওয়া)। কিন্তু দেশের article থাকলে nach নয়: **in die** Türkei, **in den** Iran।","**zu + Dativ** ব্যবহার হয়: (১) মানুষের কাছে যাওয়া — zu Rafik, zum Arzt, zur Lehrerin; (২) নির্দিষ্ট জায়গা/প্রতিষ্ঠান — zur Schule, zum Bahnhof, zur Arbeit; (৩) **zu Hause** = বাড়িতে (থাকা)। zu + dem = **zum**, zu + der = **zur**।","**in** দুইভাবে: যাওয়া বোঝালে **in + Akkusativ** — in die Stadt, ins Kino, in den Park, in die Schule (ভবনের ভিতরে ঢোকা); থাকা বোঝালে **in + Dativ** — in der Stadt, im Kino, in Dhaka (শহরে থাকা, article নেই)। **an + Dativ/Akkusativ** = পাশে/কিনারে/গায়ে লেগে: am Bahnhof, an der Wand, an den See fahren। **auf** = উপরে/খোলা জায়গায়: auf dem Markt, auf dem Land, auf die Straße gehen।","**aus + Dativ** = কোথা থেকে এসেছ (উৎস/দেশ/শহর): aus Bangladesch, aus Dhaka, aus dem Haus kommen। **von + Dativ** = কারো কাছ থেকে / কোনো জায়গা থেকে ফেরা: von Rafik, von der Arbeit, vom Arzt। **bei + Dativ** = কারো বাড়িতে/কাছে থাকা: bei meiner Tante, bei der Bank (ব্যাংকের কাছে/কাজে)। **durch + Akkusativ** = ভিতর দিয়ে: durch den Park, durch die Stadt। **über + Akkusativ** = উপর দিয়ে/পেরিয়ে: über die Brücke, über die Straße gehen।","**Contrast মনে রাখো:** nach Dhaka (শহরের দিকে) ↔ zu Rafik (মানুষের কাছে) ↔ in die Stadt (শহরের ভিতরে ঢোকা)। aus Dhaka (ঢাকা থেকে এসেছি — উৎস) ↔ von der Arbeit (কাজ থেকে ফিরছি)। bei Rafik (রফিকের বাড়িতে আছি) ↔ mit Rafik (রফিকের সঙ্গে)। am See (লেকের পাশে) ↔ auf dem See (লেকের উপরে, নৌকায়) ↔ im See (লেকের পানিতে)। durch den Park (পার্কের ভিতর দিয়ে) ↔ über die Brücke (ব্রিজের উপর দিয়ে পেরিয়ে)।","**সাধারণ ভুল:** ✗ Ich gehe nach dem Arzt → ✓ Ich gehe **zum** Arzt (মানুষ = zu)। ✗ Ich fahre zu Dhaka → ✓ **nach** Dhaka (শহর = nach)। ✗ Ich bin nach Hause (থাকা বোঝালে) → ✓ Ich bin **zu Hause**; যাওয়া হলে Ich gehe **nach Hause**। ✗ Ich komme von Bangladesch (উৎস বোঝালে) → ✓ Ich komme **aus** Bangladesch। ✗ in Hause → হয় zu Hause নয়তো nach Hause।"],
tables:[
{title:"কোথায় যাচ্ছি / কোথায় আছি / কোথা থেকে",head:["প্রশ্ন","Preposition","উদাহরণ"],rows:[["Wohin? (শহর/দেশ, article ছাড়া)","nach","nach Dhaka, nach Deutschland"],["Wohin? (মানুষ/প্রতিষ্ঠান)","zu + Dativ","zum Arzt, zur Schule, zu Rafik"],["Wohin? (ভিতরে ঢোকা)","in + Akkusativ","in die Stadt, ins Kino"],["Wo? (ভিতরে থাকা)","in + Dativ","in der Stadt, im Park"],["Wo? (পাশে/কিনারে)","an + Dativ","am Bahnhof, an der Wand"],["Wo? (উপরে/খোলা জায়গা)","auf + Dativ","auf dem Markt, auf dem Land"],["Wo? (কারো কাছে)","bei + Dativ","bei meiner Tante"],["Woher? (উৎস)","aus + Dativ","aus Bangladesch, aus dem Haus"],["Woher? (ফেরা)","von + Dativ","von der Arbeit, vom Arzt"]]},
{title:"Contrast: nach / zu / in ও aus / von",head:["জোড়া","পার্থক্য","উদাহরণ"],rows:[["nach বনাম zu","শহর/দেশ = nach; মানুষ/প্রতিষ্ঠান = zu","nach Sylhet, aber zum Arzt"],["zu বনাম in","প্রতিষ্ঠানে যাওয়া = zu; ভবনে ঢোকা = in","zur Schule gehen / in die Schule gehen (ভিতরে)"],["nach Hause বনাম zu Hause","যাওয়া = nach Hause; থাকা = zu Hause","Ich gehe nach Hause. Ich bin zu Hause."],["aus বনাম von","উৎস/জন্মস্থান = aus; জায়গা থেকে ফেরা = von","aus Khulna kommen / von der Uni kommen"],["bei বনাম mit","কারো বাড়িতে থাকা = bei; একসঙ্গে = mit","bei Rafik sein / mit Rafik lernen"],["durch বনাম über","ভিতর দিয়ে = durch; উপর দিয়ে পেরিয়ে = über","durch den Park / über die Brücke"]]}],
examples:[
{de:"Rafik fährt morgen nach Chattogram.",bn:"রফিক আগামীকাল চট্টগ্রামে যাবে।"},
{de:"Nusrat geht heute zum Arzt.",bn:"নুসরাত আজ ডাক্তারের কাছে যাবে।"},
{de:"Die Kinder gehen um acht Uhr zur Schule.",bn:"বাচ্চারা আটটায় স্কুলে যায়।"},
{de:"Wir gehen am Abend ins Kino.",bn:"আমরা সন্ধ্যায় সিনেমা হলে যাই।"},
{de:"Tanvir wohnt in Dhaka, aber seine Familie lebt in Barishal.",bn:"তানভীর ঢাকায় থাকে, কিন্তু তার পরিবার বরিশালে থাকে।"},
{de:"Ich warte am Bahnhof auf meinen Freund.",bn:"আমি স্টেশনে আমার বন্ধুর জন্য অপেক্ষা করি।"},
{de:"Am Sonntag kaufen wir auf dem Markt ein.",bn:"রবিবার আমরা বাজারে কেনাকাটা করি।"},
{de:"Sie kommt aus Bangladesch und wohnt jetzt in Berlin.",bn:"সে বাংলাদেশ থেকে এসেছে এবং এখন বার্লিনে থাকে।"},
{de:"Er kommt gerade von der Arbeit nach Hause.",bn:"সে এইমাত্র কাজ থেকে বাড়ি ফিরছে।"},
{de:"Heute Abend bin ich bei meiner Schwester.",bn:"আজ সন্ধ্যায় আমি আমার বোনের বাড়িতে আছি।"},
{de:"Wir gehen durch den Park und dann über die Brücke.",bn:"আমরা পার্কের ভিতর দিয়ে যাই, তারপর ব্রিজ পেরোই।"},
{de:"Bist du zu Hause oder gehst du noch in die Stadt?",bn:"তুমি কি বাড়িতে আছ, নাকি এখনো শহরে যাবে?"}],
practice:[
{q:"Ich fahre im Sommer ___ Deutschland.",options:["zu","nach","bei"],answer:1,explain:"দেশ (article ছাড়া) = nach Deutschland।"},
{q:"Sie geht ___ Zahnarzt.",options:["nach dem","zum","in den"],answer:1,explain:"মানুষের কাছে = zu + dem = zum Zahnarzt।"},
{q:"Er ist krank und bleibt ___ Hause.",options:["nach","zu","in"],answer:1,explain:"থাকা বোঝালে zu Hause।"},
{q:"Wir kommen ___ Bangladesch.",options:["von","aus","bei"],answer:1,explain:"উৎস বোঝালে aus।"},
{q:"Die Kinder spielen ___ Park.",options:["in den","im","nach dem"],answer:1,explain:"থাকা/খেলা = in + Dativ: im Park।"},
{q:"Geh nicht ___ die Straße, ohne zu schauen!",options:["über","durch","bei"],answer:0,explain:"রাস্তা পেরোনো = über die Straße।"}]
},
{
id:"a2-sollte", title:"Konjunktiv II — sollte দিয়ে পরামর্শ", chapter:"Kapitel 7 · Ganz schön mobil",
intro:["পরামর্শ দিতে **sollte** ব্যবহার হয় (sollen-এর Konjunktiv II): Du **solltest** mehr schlafen (তোমার আরও ঘুমানো উচিত)। Form: ich sollte, du solltest, er sollte, wir sollten, ihr solltet, sie sollten।","মূল verb infinitive হয়ে শেষে থাকে। sollte দিয়ে পরামর্শ নরম শোনায় — সরাসরি আদেশ নয়। প্রশ্নেও হয়: **Sollte** ich zum Arzt gehen? (আমার কি ডাক্তারের কাছে যাওয়া উচিত?)"],
tables:[{title:"sollte — form",head:["Person","Form"],rows:[["ich / er, sie","sollte"],["du","solltest"],["wir / sie","sollten"],["ihr","solltet"]]}],
examples:[
{de:"Du solltest mehr Wasser trinken.",bn:"তোমার আরও পানি খাওয়া উচিত।"},
{de:"Rafik sollte jeden Tag Deutsch üben.",bn:"রফিকের প্রতিদিন জার্মান অনুশীলন করা উচিত।"},
{de:"Wir sollten früher losfahren.",bn:"আমাদের আরও আগে রওনা হওয়া উচিত।"},
{de:"Sollte ich einen Regenschirm mitnehmen?",bn:"আমার কি ছাতা সঙ্গে নেওয়া উচিত?"},
{de:"Ihr solltet nicht so viel Handy schauen.",bn:"তোমাদের এত মোবাইল দেখা উচিত নয়।"},
{de:"Nusrat sollte sich ausruhen, sie ist müde.",bn:"নুসরাতের বিশ্রাম নেওয়া উচিত, সে ক্লান্ত।"}],
practice:[
{q:"Du ___ früher schlafen gehen.",options:["solltest","sollte","sollten"],answer:0,explain:"du solltest।"},
{q:"Er ___ zum Arzt gehen.",options:["solltest","sollte","solltet"],answer:1,explain:"er sollte।"},
{q:"Wir ___ mehr üben.",options:["sollte","sollten","solltest"],answer:1,explain:"wir sollten।"},
{q:"___ ich das kaufen?",options:["Sollte","Solltest","Solltet"],answer:0,explain:"ich sollte।"}]
},
{
id:"a2-was-fuer-ein", title:"was für ein(e) — কী ধরনের", chapter:"Kapitel 8 · Gelernt ist gelernt!",
intro:["**was für ein(e)** দিয়ে জিজ্ঞেস করা হয় 'কী ধরনের / কেমন': **Was für ein** Handy hast du? (তোমার কী ধরনের মোবাইল আছে?) উত্তর: Ein neues / Ein Samsung।","ein-এর form noun অনুযায়ী বদলায়: was für **ein** Mann (maskulin), was für **eine** Frau (feminin), was für **ein** Buch (neutral)। Akkusativ maskulin-এ: Was für **einen** Kurs machst du? Plural-এ ein থাকে না: Was für Bücher liest du?"],
tables:[{title:"was für ein — form",head:["","maskulin","feminin","neutral","Plural"],rows:[["Nominativ","was für ein Mann","was für eine Frau","was für ein Kind","was für Leute"],["Akkusativ","was für einen Mann","was für eine Frau","was für ein Kind","was für Bücher"]]}],
examples:[
{de:"Was für ein Auto hat Rafik?",bn:"রফিকের কী ধরনের গাড়ি আছে?"},
{de:"Was für eine Arbeit suchst du?",bn:"তুমি কী ধরনের কাজ খুঁজছ?"},
{de:"Was für einen Kurs machst du?",bn:"তুমি কী ধরনের কোর্স করছ?"},
{de:"Nusrat fragt: Was für Bücher liest du gern?",bn:"নুসরাত জিজ্ঞেস করে: তুমি কী ধরনের বই পড়তে পছন্দ করো?"},
{de:"Was für ein Wetter ist heute!",bn:"আজ কী আবহাওয়া!"},
{de:"Er weiß nicht, was für ein Geschenk er kaufen soll.",bn:"সে জানে না কী ধরনের উপহার কেনা উচিত।"}],
practice:[
{q:"Was für ___ Handy hast du?",options:["ein","eine","einen"],answer:0,explain:"das Handy neutral: was für ein Handy।"},
{q:"Was für ___ Kurs machst du?",options:["ein","eine","einen"],answer:2,explain:"Akkusativ maskulin: was für einen Kurs।"},
{q:"Was für ___ Frau ist sie?",options:["ein","eine","einen"],answer:1,explain:"feminin: was für eine Frau।"},
{q:"Was für ___ liest du?",options:["Bücher","ein Bücher","einen Bücher"],answer:0,explain:"Plural-এ ein থাকে না: Was für Bücher?"}]
},
{
id:"a2-deshalb-trotzdem", title:"deshalb ও trotzdem", chapter:"Kapitel 8 · Gelernt ist gelernt!",
intro:["**deshalb** মানে 'তাই / সেজন্য' — কারণের ফল: Es regnet, **deshalb** bleibe ich zu Hause। **trotzdem** মানে 'তবুও' — বাধা সত্ত্বেও: Es regnet, **trotzdem** gehe ich spazieren।","দুটোই বাক্যের শুরুতে বসলে **verb দ্বিতীয় জায়গায়**, subject verb-এর পরে: deshalb **bleibe ich**, trotzdem **gehe ich**। এটাই সবচেয়ে গুরুত্বপূর্ণ নিয়ম — deshalb ich bleibe বলা যাবে না।"],
tables:[{title:"deshalb বনাম trotzdem",head:["শব্দ","অর্থ","উদাহরণ"],rows:[["deshalb","তাই (ফল)","Ich bin müde, deshalb schlafe ich früh."],["trotzdem","তবুও (বাধা সত্ত্বেও)","Ich bin müde, trotzdem lerne ich weiter."]]}],
examples:[
{de:"Rafik ist krank, deshalb bleibt er zu Hause.",bn:"রফিক অসুস্থ, তাই সে বাড়িতে থাকে।"},
{de:"Es ist kalt, trotzdem geht Nusrat laufen.",bn:"ঠান্ডা, তবুও নুসরাত দৌড়াতে যায়।"},
{de:"Ich habe morgen eine Prüfung, deshalb lerne ich heute viel.",bn:"আগামীকাল আমার পরীক্ষা, তাই আজ অনেক পড়ি।"},
{de:"Tanvir hat wenig Zeit, trotzdem hilft er seinem Freund.",bn:"তানভীরের সময় কম, তবুও সে বন্ধুকে সাহায্য করে।"},
{de:"Der Bus ist spät, deshalb komme ich zu spät zur Arbeit.",bn:"বাস দেরি করেছে, তাই আমি কাজে দেরি করে পৌঁছাই।"},
{de:"Deutsch ist schwer, trotzdem macht es mir Spaß.",bn:"জার্মান কঠিন, তবুও আমার ভালো লাগে।"}],
practice:[
{q:"Ich bin müde, deshalb ___ ich früh.",options:["schlafe","ich schlafe","schlafen"],answer:0,explain:"deshalb-এর পরে verb আগে: deshalb schlafe ich।"},
{q:"Es regnet, ___ gehen wir raus.",options:["deshalb","trotzdem","weil"],answer:1,explain:"বৃষ্টি সত্ত্বেও যাওয়া = trotzdem।"},
{q:"Er hat Hunger, deshalb ___ er etwas.",options:["isst","essen","esst"],answer:0,explain:"er isst, verb দ্বিতীয় জায়গায়।"},
{q:"Sie ist krank, trotzdem ___ sie zur Arbeit.",options:["geht","gehen","gehst"],answer:0,explain:"sie geht।"}]
},
{
id:"a2-verben-dativ-akkusativ", title:"Verben mit Dativ + Akkusativ ও Pronomen-এর ক্রম", chapter:"Kapitel 9 · Sportlich, sportlich",
intro:["কিছু verb-এর দুটি object লাগে: **কাকে** (Dativ) আর **কী** (Akkusativ): geben, zeigen, schenken, erklären, schicken, bringen। Ich gebe **dem Mann** (Dativ) **das Buch** (Akkusativ)।","ক্রমের নিয়ম: (১) দুটোই noun হলে **Dativ আগে**: Ich gebe dem Mann das Buch। (২) দুটোই pronoun হলে **Akkusativ আগে**: Ich gebe **es ihm**। (৩) একটা pronoun হলে pronoun আগে: Ich gebe **es** dem Mann / Ich gebe **ihm** das Buch।"],
tables:[{title:"Object-এর ক্রম",head:["ধরন","ক্রম","উদাহরণ"],rows:[["Noun + Noun","Dativ → Akkusativ","Ich zeige der Lehrerin die Hausaufgaben."],["Pronomen + Pronomen","Akkusativ → Dativ","Ich zeige sie ihr."],["Pronomen + Noun","Pronomen আগে","Ich zeige sie der Lehrerin. / Ich zeige ihr die Hausaufgaben."]]}],
examples:[
{de:"Rafik gibt seiner Schwester ein Buch.",bn:"রফিক তার বোনকে একটা বই দেয়।"},
{de:"Ich gebe es ihr morgen.",bn:"আমি আগামীকাল ওটা তাকে দেব।"},
{de:"Nusrat erklärt dem Schüler die Aufgabe.",bn:"নুসরাত ছাত্রটিকে কাজটা বুঝিয়ে দেয়।"},
{de:"Kannst du mir den Weg zeigen?",bn:"তুমি কি আমাকে রাস্তাটা দেখাতে পারো?"},
{de:"Tanvir schenkt seinem Vater eine Uhr.",bn:"তানভীর তার বাবাকে একটা ঘড়ি উপহার দেয়।"},
{de:"Sie schickt ihm die Fotos.",bn:"সে তাকে ছবিগুলো পাঠায়।"}],
practice:[
{q:"Ich gebe ___ das Geld.",options:["ihm","ihn","er"],answer:0,explain:"কাকে = Dativ: ihm।"},
{q:"Sie gibt ___ ihm. (das Buch)",options:["ihn","es","sie"],answer:1,explain:"das Buch = es, pronoun ক্রমে Akkusativ আগে: es ihm।"},
{q:"Er zeigt ___ Lehrerin die Hausaufgaben.",options:["die","der","den"],answer:1,explain:"কাকে দেখায় = Dativ: der Lehrerin।"},
{q:"Kannst du ___ mir erklären? (die Regel)",options:["ihn","es","sie"],answer:2,explain:"die Regel = sie: Kannst du sie mir erklären?"}]
},
{
id:"a2-wechselpraepositionen", title:"Wechselpräpositionen — Wo? Dativ, Wohin? Akkusativ", chapter:"Kapitel 9 · Sportlich, sportlich",
intro:["নয়টি **Wechselpräposition**: **an, auf, hinter, in, neben, über, unter, vor, zwischen**। নিয়ম একটাই: **Wo?** (কোথায় আছে — অবস্থান) হলে **Dativ**, **Wohin?** (কোথায় রাখছি/যাচ্ছি — দিক) হলে **Akkusativ**। Das Buch liegt **auf dem** Tisch (Wo? Dativ) ↔ Ich lege das Buch **auf den** Tisch (Wohin? Akkusativ)।","**Positionsverb** (অবস্থান, Wo? → Dativ): **stehen** (দাঁড়িয়ে থাকা), **liegen** (শুয়ে/পড়ে থাকা), **sitzen** (বসে থাকা), **hängen** (ঝুলে থাকা — hing, gehangen)। **Richtungsverben** (রাখা, Wohin? → Akkusativ): **stellen** (দাঁড় করিয়ে রাখা), **legen** (শুইয়ে রাখা), **setzen** (বসানো), **hängen** (ঝুলিয়ে দেওয়া — hängte, gehängt)। জোড়া মনে রাখো: stellen/stehen, legen/liegen, setzen/sitzen, hängen/hängen।","**Contrast:** **in** = ভিতরে (in der Tasche), **auf** = উপরের পৃষ্ঠে (auf dem Tisch), **an** = গায়ে লেগে/পাশে খাড়া পৃষ্ঠে (an der Wand, am Fenster)। **über** = উপরে, ছোঁয়া ছাড়া (über dem Tisch hängt eine Lampe), **unter** = নিচে (unter dem Tisch)। **vor** = সামনে (vor dem Haus), **hinter** = পিছনে (hinter dem Haus)। **neben** = পাশে (neben dem Bett), **zwischen** = দুটির মাঝখানে (zwischen den Häusern — Plural Dativ-এ -n)।","সংক্ষেপ: in dem = **im**, in das = **ins**, an dem = **am**, an das = **ans**। কিন্তু auf-এর সংক্ষেপ হয় না। **সাধারণ ভুল:** ✗ Ich stelle die Flasche auf dem Tisch → ✓ auf **den** Tisch (রাখছি = Wohin? Akkusativ)। ✗ Das Bild hängt an die Wand (অবস্থান বোঝালে) → ✓ an **der** Wand। ✗ Ich sitze mich auf den Stuhl → ✓ Ich **setze** mich... (sitzen = বসে থাকা, setzen = বসা/বসানো)। ✗ zwischen die Häusern → Wohin হলে zwischen die Häuser, Wo হলে zwischen den Häusern।"],
tables:[
{title:"Positionsverb (Wo? Dativ) বনাম Richtungsverb (Wohin? Akkusativ)",head:["জোড়া","Wo? + Dativ","Wohin? + Akkusativ"],rows:[["stehen / stellen","Die Flasche steht auf dem Tisch.","Ich stelle die Flasche auf den Tisch."],["liegen / legen","Das Buch liegt auf dem Bett.","Ich lege das Buch auf das Bett."],["sitzen / setzen","Er sitzt auf dem Stuhl.","Er setzt sich auf den Stuhl."],["hängen / hängen","Das Bild hängt an der Wand.","Ich hänge das Bild an die Wand."]]},
{title:"নয়টি Wechselpräposition — contrast সহ",head:["Preposition","অর্থ","Wo? (Dativ)","Wohin? (Akkusativ)"],rows:[["in","ভিতরে","in der Tasche / im Zimmer","in die Tasche / ins Zimmer"],["auf","উপরের পৃষ্ঠে","auf dem Tisch","auf den Tisch"],["an","গায়ে/পাশে","an der Wand / am Fenster","an die Wand / ans Fenster"],["über","উপরে (ছোঁয়া ছাড়া)","über dem Tisch","über den Tisch"],["unter","নিচে","unter dem Bett","unter das Bett"],["vor","সামনে","vor dem Haus","vor das Haus"],["hinter","পিছনে","hinter dem Haus","hinter das Haus"],["neben","পাশে","neben dem Bett","neben das Bett"],["zwischen","মাঝখানে","zwischen den Häusern","zwischen die Häuser"]]}],
examples:[
{de:"Das Buch liegt auf dem Tisch.",bn:"বইটা টেবিলের উপরে আছে।"},
{de:"Rafik legt das Buch auf den Tisch.",bn:"রফিক বইটা টেবিলের উপরে রাখে।"},
{de:"Die Flasche steht im Kühlschrank.",bn:"বোতলটা ফ্রিজের ভিতরে আছে।"},
{de:"Stell die Flasche bitte in den Kühlschrank!",bn:"বোতলটা দয়া করে ফ্রিজে রাখো!"},
{de:"Das Bild hängt an der Wand über dem Sofa.",bn:"ছবিটা সোফার উপরে দেয়ালে ঝুলছে।"},
{de:"Nusrat hängt die Lampe über den Tisch.",bn:"নুসরাত বাতিটা টেবিলের উপরে ঝুলিয়ে দেয়।"},
{de:"Die Katze liegt unter dem Bett.",bn:"বিড়ালটা বিছানার নিচে শুয়ে আছে।"},
{de:"Tanvir sitzt neben seiner Schwester.",bn:"তানভীর তার বোনের পাশে বসে আছে।"},
{de:"Setz dich bitte zwischen Rafik und mich!",bn:"দয়া করে রফিক আর আমার মাঝখানে বসো!"},
{de:"Das Fahrrad steht vor dem Haus, nicht hinter dem Haus.",bn:"সাইকেলটা বাড়ির সামনে আছে, পিছনে নয়।"},
{de:"Er stellt das Fahrrad hinter das Haus.",bn:"সে সাইকেলটা বাড়ির পিছনে রাখে।"},
{de:"Die Schlüssel sind in meiner Tasche.",bn:"চাবিগুলো আমার ব্যাগের ভিতরে আছে।"}],
practice:[
{q:"Ich lege das Handy auf ___ Tisch.",options:["dem","den","der"],answer:1,explain:"Wohin? রাখছি → Akkusativ: auf den Tisch।"},
{q:"Das Handy liegt auf ___ Tisch.",options:["dem","den","das"],answer:0,explain:"Wo? অবস্থান → Dativ: auf dem Tisch।"},
{q:"Sie hängt das Bild an ___ Wand.",options:["der","die","dem"],answer:1,explain:"Wohin? ঝুলিয়ে দিচ্ছে → Akkusativ: an die Wand।"},
{q:"Er sitzt ___ seiner Mutter.",options:["neben","zwischen","über"],answer:0,explain:"পাশে বসা = neben + Dativ।"},
{q:"Stell die Schuhe bitte ___ die Tür! (সামনে)",options:["vor","hinter","unter"],answer:0,explain:"সামনে রাখা = vor + Akkusativ: vor die Tür।"},
{q:"Die Lampe hängt ___ dem Tisch.",options:["unter","über","zwischen"],answer:1,explain:"টেবিলের উপরে ঝুলছে = über + Dativ।"}]
},
{
id:"a2-als-wenn", title:"als / wenn — অতীতের 'যখন'", chapter:"Kapitel 10 · Zusammen leben",
intro:["অতীতে **একবার** ঘটা ঘটনায় **als**: **Als** ich zehn Jahre alt war, wohnte ich in Khulna। বর্তমান/ভবিষ্যতে বা **বারবার** ঘটা ঘটনায় **wenn**: **Wenn** ich Zeit habe, lerne ich Deutsch। অতীতে বারবার হলেও wenn: Immer **wenn** es regnete, blieb er zu Hause।","দুটোরই বাক্যে **verb শেষে** যায়। als/wenn-বাক্য আগে এলে মূল বাক্যের verb comma-র ঠিক পরে আসে: Als ich ankam, **war** niemand da।"],
tables:[{title:"als বনাম wenn",head:["শব্দ","কখন","উদাহরণ"],rows:[["als","অতীতে একবার","Als ich in Dhaka ankam, war es Nacht."],["wenn","বর্তমান/ভবিষ্যৎ, বা বারবার","Wenn ich Zeit habe, rufe ich dich an."]]}],
examples:[
{de:"Als Rafik ein Kind war, spielte er jeden Tag Fußball.",bn:"রফিক যখন ছোট ছিল, প্রতিদিন ফুটবল খেলত।"},
{de:"Als wir in Sylhet ankamen, regnete es.",bn:"আমরা যখন সিলেটে পৌঁছালাম, বৃষ্টি হচ্ছিল।"},
{de:"Wenn ich müde bin, trinke ich Tee.",bn:"আমি ক্লান্ত থাকলে চা খাই।"},
{de:"Immer wenn Nusrat Zeit hatte, las sie ein Buch.",bn:"নুসরাতের যখনই সময় থাকত, সে বই পড়ত।"},
{de:"Als Tanvir die Prüfung bestand, freute er sich sehr.",bn:"তানভীর যখন পরীক্ষায় পাস করল, সে খুব খুশি হলো।"},
{de:"Wenn du morgen kommst, essen wir zusammen.",bn:"তুমি আগামীকাল এলে আমরা একসঙ্গে খাব।"}],
practice:[
{q:"___ ich klein war, wohnte ich auf dem Land.",options:["Als","Wenn","Dass"],answer:0,explain:"অতীতের একটা সময় = als।"},
{q:"___ ich Zeit habe, lerne ich Deutsch.",options:["Als","Wenn","Ob"],answer:1,explain:"বর্তমানে বারবার = wenn।"},
{q:"Als er ankam, ___ niemand da.",options:["war","ist","sein"],answer:0,explain:"অতীত: war, আর মূল বাক্যের verb আগে।"},
{q:"Immer ___ es regnete, blieb sie zu Hause.",options:["als","wenn","dass"],answer:1,explain:"অতীতে বারবার হলে wenn।"}]
},
{
id:"a2-konjunktiv2-wuerde", title:"Konjunktiv II — würde / hätte / wäre", chapter:"Kapitel 10 · Zusammen leben",
intro:["ইচ্ছা, কল্পনা বা ভদ্র অনুরোধে **Konjunktiv II** ব্যবহার হয়। সহজ form: **würde + Infinitive** (শেষে): Ich **würde** gern nach Deutschland **fahren** (আমি জার্মানিতে যেতে চাইতাম)।","haben/sein-এর নিজস্ব form মুখস্থ করো: **hätte** (থাকত), **wäre** (হতো)। Wenn ich Zeit **hätte**, würde ich mehr lernen (সময় থাকলে আরও পড়তাম)। An deiner Stelle **wäre** ich vorsichtig (তোমার জায়গায় হলে আমি সাবধান হতাম)।"],
tables:[{title:"Konjunktiv II — form",head:["Person","würde","hätte","wäre"],rows:[["ich / er, sie","würde","hätte","wäre"],["du","würdest","hättest","wärst"],["wir / sie","würden","hätten","wären"],["ihr","würdet","hättet","wärt"]]}],
examples:[
{de:"Ich würde gern in Deutschland arbeiten.",bn:"আমি জার্মানিতে কাজ করতে চাইতাম।"},
{de:"Wenn Rafik mehr Geld hätte, würde er ein Fahrrad kaufen.",bn:"রফিকের আরও টাকা থাকলে সে একটা সাইকেল কিনত।"},
{de:"An deiner Stelle wäre ich nicht so spät gekommen.",bn:"তোমার জায়গায় হলে আমি এত দেরি করে আসতাম না।"},
{de:"Würdest du mir bitte helfen?",bn:"তুমি কি দয়া করে আমাকে সাহায্য করবে?"},
{de:"Nusrat hätte gern mehr Zeit für ihre Familie.",bn:"নুসরাত পরিবারের জন্য আরও সময় পেতে চাইত।"},
{de:"Es wäre schön, wenn du kommen könntest.",bn:"তুমি আসতে পারলে ভালো হতো।"}],
practice:[
{q:"Ich ___ gern nach Berlin fahren.",options:["würde","wurde","werden"],answer:0,explain:"ইচ্ছা বোঝাতে würde + Infinitive।"},
{q:"Wenn ich Zeit ___, würde ich dich besuchen.",options:["habe","hätte","hatte"],answer:1,explain:"কল্পনা: hätte।"},
{q:"___ du mir bitte das Salz geben?",options:["Würdest","Würde","Würden"],answer:0,explain:"du würdest — ভদ্র অনুরোধ।"},
{q:"Das ___ sehr schön!",options:["wäre","war","ist gewesen"],answer:0,explain:"কল্পনা/ইচ্ছা: wäre।"}]
},
{
id:"a2-verben-mit-praepositionen", title:"Verben mit Präpositionen ও W-Fragen (worauf / darauf)", chapter:"Kapitel 11 · Wie die Zeit vergeht!",
intro:["অনেক verb-এর সঙ্গে নির্দিষ্ট **preposition** মুখস্থ করতে হয় — বাংলার সঙ্গে মেলে না: **warten auf** + Akkusativ (অপেক্ষা করা), **denken an** + Akkusativ (ভাবা), **träumen von** + Dativ (স্বপ্ন দেখা), **sich interessieren für** + Akkusativ (আগ্রহী), **Angst haben vor** + Dativ (ভয় পাওয়া), **sich freuen auf** (ভবিষ্যতের জন্য খুশি) বনাম **sich freuen über** (ঘটে যাওয়া বিষয়ে খুশি), **teilnehmen an** + Dativ (অংশ নেওয়া), **fragen nach** + Dativ (খোঁজ করা), **sich erinnern an** + Akkusativ (মনে করা), **sprechen mit** + Dativ (কারো সঙ্গে কথা) বনাম **sprechen über** + Akkusativ (কোনো বিষয়ে কথা)।","প্রশ্ন করতে জিনিস হলে **wo + preposition**: **Worauf** wartest du? (কিসের জন্য অপেক্ষা করছ?) **Wovon** träumst du? **Wofür** interessierst du dich? Preposition vowel দিয়ে শুরু হলে মাঝে **-r-**: wo**r**auf, wo**r**über, wo**r**an। কিন্তু **মানুষ** হলে wo- নয় — preposition + wen/wem: **Auf wen** wartest du? **Mit wem** sprichst du?","উত্তরে জিনিসের বদলে **da + preposition**: **Darauf** warte ich (ওটার জন্য অপেক্ষা করছি), **davon** träume ich, **darüber** freue ich mich। Vowel-এর আগে আবার -r-: da**r**auf, da**r**über, da**r**an। মানুষের বদলে pronoun: Ich warte auf **ihn**।","**Contrast:** sich freuen **auf** den Urlaub (আসন্ন ছুটির জন্য অপেক্ষায় খুশি) ↔ sich freuen **über** das Geschenk (পাওয়া উপহারে খুশি)। sprechen **mit** Rafik (রফিকের সঙ্গে) ↔ sprechen **über** Rafik (রফিক সম্পর্কে)। denken **an** dich (তোমার কথা ভাবি) ↔ träumen **von** dir (তোমাকে স্বপ্নে দেখি)। **durch** (ভিতর দিয়ে) বনাম **über** (উপর দিয়ে/বিষয়ে): durch den Park gehen, aber über den Film sprechen।","**সাধারণ ভুল:** ✗ Ich warte für den Bus → ✓ Ich warte **auf** den Bus। ✗ Worauf wartest du? — Rafik (মানুষ) → ✓ **Auf wen** wartest du? ✗ Ich freue mich auf das Geschenk (ইতিমধ্যে পেয়েছি) → ✓ Ich freue mich **über** das Geschenk। ✗ Ich interessiere mich in Fußball → ✓ **für** Fußball। ✗ daauf → ✓ da**r**auf।"],
tables:[
{title:"গুরুত্বপূর্ণ Verb + Präposition",head:["Verb + Präposition","Kasus","অর্থ"],rows:[["warten auf","Akkusativ","অপেক্ষা করা"],["denken an","Akkusativ","কারো/কিছুর কথা ভাবা"],["träumen von","Dativ","স্বপ্ন দেখা"],["sich interessieren für","Akkusativ","আগ্রহী হওয়া"],["Angst haben vor","Dativ","ভয় পাওয়া"],["sich freuen auf / über","Akkusativ","আসন্ন বিষয়ে / পাওয়া বিষয়ে খুশি"],["teilnehmen an","Dativ","অংশ নেওয়া"],["fragen nach","Dativ","খোঁজ করা"],["sich erinnern an","Akkusativ","মনে করা"],["sprechen mit / über","Dativ / Akkusativ","সঙ্গে কথা / বিষয়ে কথা"]]},
{title:"প্রশ্ন ও উত্তর: জিনিস বনাম মানুষ",head:["","জিনিস","মানুষ"],rows:[["প্রশ্ন","Worauf wartest du? / Wovon träumst du?","Auf wen wartest du? / Mit wem sprichst du?"],["উত্তর","Darauf. / Davon träume ich.","Auf Rafik. / Mit ihm."]]}],
examples:[
{de:"Rafik wartet auf den Bus.",bn:"রফিক বাসের জন্য অপেক্ষা করছে।"},
{de:"Auf wen wartest du? — Auf meinen Freund.",bn:"তুমি কার জন্য অপেক্ষা করছ? — আমার বন্ধুর জন্য। (মানুষ হলে worauf নয়, auf wen)"},
{de:"Nusrat denkt oft an ihre Familie.",bn:"নুসরাত প্রায়ই তার পরিবারের কথা ভাবে।"},
{de:"Tanvir träumt von einer Ausbildung in Deutschland.",bn:"তানভীর জার্মানিতে Ausbildung-এর স্বপ্ন দেখে।"},
{de:"Wovon träumst du? — Davon träume ich auch!",bn:"তুমি কিসের স্বপ্ন দেখো? — আমিও ওটারই স্বপ্ন দেখি!"},
{de:"Ich interessiere mich für Fußball und Musik.",bn:"আমি ফুটবল ও গানে আগ্রহী।"},
{de:"Die Kinder haben Angst vor dem Hund.",bn:"বাচ্চারা কুকুরটাকে ভয় পায়।"},
{de:"Wir freuen uns auf den Urlaub im Dezember.",bn:"আমরা ডিসেম্বরের ছুটির জন্য আনন্দে অপেক্ষা করছি।"},
{de:"Sie freut sich über das schöne Geschenk.",bn:"সে সুন্দর উপহারটা পেয়ে খুশি।"},
{de:"Rafik nimmt an einem Deutschkurs teil.",bn:"রফিক একটি জার্মান কোর্সে অংশ নেয়।"},
{de:"Er fragt nach dem Weg zum Bahnhof.",bn:"সে স্টেশনের রাস্তা জিজ্ঞেস করে।"},
{de:"Mit wem sprichst du? — Ich spreche mit meiner Mutter über den Kurs.",bn:"তুমি কার সঙ্গে কথা বলছ? — আমি মায়ের সঙ্গে কোর্স নিয়ে কথা বলছি।"}],
practice:[
{q:"Ich warte ___ den Zug.",options:["auf","für","an"],answer:0,explain:"warten auf + Akkusativ।"},
{q:"___ interessierst du dich? — Für Musik.",options:["Wofür","Worauf","Wovon"],answer:0,explain:"sich interessieren für → Wofür?"},
{q:"Sie träumt ___ einem Haus am Meer.",options:["von","an","auf"],answer:0,explain:"träumen von + Dativ: von einem Haus।"},
{q:"Auf ___ wartest du? — Auf Rafik.",options:["was","wen","wem"],answer:1,explain:"মানুষ হলে auf wen, worauf নয়।"},
{q:"Ich freue mich ___ deinen Besuch morgen.",options:["über","auf","von"],answer:1,explain:"আসন্ন বিষয় = sich freuen auf।"},
{q:"Denkst du oft ___ deine Heimat? — Ja, oft daran.",options:["an","von","für"],answer:0,explain:"denken an + Akkusativ; উত্তরে daran।"}]
},
{
id:"a2-indefinitpronomen", title:"Indefinitpronomen — jemand, niemand, alles, nichts, einer", chapter:"Kapitel 11 · Wie die Zeit vergeht!",
intro:["**jemand** = কেউ, **niemand** = কেউ না, **alles** = সবকিছু, **nichts** = কিছুই না। jemand/niemand-এর Dativ: jemand**em** / niemand**em**, Akkusativ: jemand**en** / niemand**en** (শেষের -en না দিলেও চলে কথায়)।","**einer/eine/eines** মানে 'একজন/একটা' — আগের noun-এর বদলে: Hast du einen Stift? — Ja, ich habe **einen**। এখানে einen maskulin Akkusativ, কারণ der Stift। Feminine হলে **eine**, neutral হলে **eins/eines**।"],
tables:[{title:"Indefinitpronomen",head:["শব্দ","অর্থ","উদাহরণ"],rows:[["jemand","কেউ","Jemand hat angerufen."],["niemand","কেউ না","Niemand weiß das."],["alles","সবকিছু","Alles ist gut."],["nichts","কিছুই না","Ich habe nichts gehört."],["einer / eine / eins","একটা (noun-এর বদলে)","Ich brauche einen Stift. Hast du einen?"]]}],
examples:[
{de:"Jemand steht vor der Tür.",bn:"কেউ দরজার সামনে দাঁড়িয়ে আছে।"},
{de:"Niemand kennt die Antwort.",bn:"কেউ উত্তরটা জানে না।"},
{de:"Rafik hat alles verstanden.",bn:"রফিক সবকিছু বুঝেছে।"},
{de:"Ich habe heute nichts gegessen.",bn:"আমি আজ কিছুই খাইনি।"},
{de:"Hast du einen Regenschirm? — Ja, ich habe einen.",bn:"তোমার কি ছাতা আছে? — হ্যাঁ, একটা আছে।"},
{de:"Nusrat hilft jedem, der Hilfe braucht.",bn:"নুসরাত যার সাহায্য দরকার সবাইকে সাহায্য করে।"}],
practice:[
{q:"___ hat mein Handy genommen!",options:["Jemand","Nichts","Alles"],answer:0,explain:"কেউ নিয়েছে = Jemand।"},
{q:"Ich weiß ___ über das Thema.",options:["alles","nichts","jemand"],answer:1,explain:"কিছুই জানি না = nichts।"},
{q:"Hast du eine Tasche? — Ja, ich habe ___.",options:["einen","eine","eins"],answer:1,explain:"die Tasche feminin: eine।"},
{q:"___ war zu Hause, alle waren weg.",options:["Jemand","Niemand","Alles"],answer:1,explain:"কেউ বাড়িতে ছিল না = Niemand।"}]
},
{
id:"a2-waehrend-bevor-nachdem", title:"Temporale Nebensätze — während, bevor, nachdem", chapter:"Kapitel 11 · Wie die Zeit vergeht!",
intro:["**während** = যখন/চলাকালীন (দুটি কাজ একই সময়ে): **Während** ich koche, hört Rafik Musik। **bevor** = আগে (কাজটা পরে হবে): **Bevor** du gehst, ruf mich an!","**nachdem** = পরে (কাজটা আগেই শেষ): **Nachdem** ich gegessen **hatte**, ging ich spazieren। nachdem-এর বাক্যে সাধারণত **Plusquamperfekt** (hatte/war + Partizip II) থাকে, কারণ ওই কাজটা মূল বাক্যের আগেই শেষ হয়েছে। তিন ক্ষেত্রেই verb বাক্যের শেষে।"],
tables:[{title:"während / bevor / nachdem",head:["শব্দ","সময়","উদাহরণ"],rows:[["während","একই সময়ে","Während er lernt, trinkt er Tee."],["bevor","আগে","Bevor sie schläft, liest sie ein Buch."],["nachdem","পরে (আগের কাজ শেষ)","Nachdem er gegessen hatte, ging er raus."]]}],
examples:[
{de:"Während Nusrat lernt, hört sie leise Musik.",bn:"নুসরাত পড়ার সময় আস্তে গান শোনে।"},
{de:"Bevor du ins Bett gehst, putz dir die Zähne!",bn:"বিছানায় যাওয়ার আগে দাঁত মাজো!"},
{de:"Nachdem Rafik seine Hausaufgaben gemacht hatte, spielte er Fußball.",bn:"রফিক বাড়ির কাজ শেষ করার পর ফুটবল খেলল।"},
{de:"Während es regnete, blieben wir zu Hause.",bn:"বৃষ্টি চলাকালীন আমরা বাড়িতে ছিলাম।"},
{de:"Bevor der Kurs beginnt, trinke ich einen Tee.",bn:"কোর্স শুরুর আগে আমি এক কাপ চা খাই।"},
{de:"Nachdem sie in Dhaka angekommen war, rief sie ihre Mutter an.",bn:"ঢাকায় পৌঁছানোর পর সে তার মাকে ফোন করল।"}],
practice:[
{q:"___ ich esse, schaue ich kein Handy.",options:["Während","Bevor","Nachdem"],answer:0,explain:"একই সময়ে = während।"},
{q:"Bevor du gehst, ___ das Fenster!",options:["schließ","schließt","schließen"],answer:0,explain:"আদেশ: Schließ das Fenster!"},
{q:"Nachdem er gegessen ___, ging er schlafen.",options:["hatte","hat","haben"],answer:0,explain:"nachdem + Plusquamperfekt: gegessen hatte।"},
{q:"___ der Film beginnt, kaufen wir Popcorn.",options:["Bevor","Während","Nachdem"],answer:0,explain:"সিনেমা শুরুর আগে = bevor।"}]
},
{
id:"a2-relativsaetze", title:"Relativsätze — Nominativ ও Akkusativ", chapter:"Kapitel 12 · Gute Unterhaltung!",
intro:["**Relativsatz** noun সম্পর্কে বাড়তি তথ্য দেয়। Relativpronomen আগের noun-এর **gender/number** অনুযায়ী হয়, কিন্তু **case** নির্ভর করে Relativsatz-এর ভিতরের কাজের উপর। Nominativ: der Mann, **der** hier wohnt (যে লোকটা এখানে থাকে)। Akkusativ: der Mann, **den** ich kenne (যে লোকটাকে আমি চিনি)।","Form article-এর মতোই: maskulin **der/den**, feminin **die/die**, neutral **das/das**, Plural **die/die**। Relativsatz-এ **verb শেষে** যায়, আর দুই পাশে comma থাকে।"],
tables:[{title:"Relativpronomen",head:["Kasus","maskulin","feminin","neutral","Plural"],rows:[["Nominativ","der","die","das","die"],["Akkusativ","den","die","das","die"]]}],
examples:[
{de:"Das ist der Mann, der in Dhaka wohnt.",bn:"এই সেই লোক, যিনি ঢাকায় থাকেন।"},
{de:"Das ist der Mann, den ich gestern gesehen habe.",bn:"এই সেই লোক, যাকে আমি গতকাল দেখেছিলাম।"},
{de:"Die Frau, die dort steht, ist meine Lehrerin.",bn:"ওখানে দাঁড়িয়ে থাকা মহিলা আমার শিক্ষিকা।"},
{de:"Das Buch, das auf dem Tisch liegt, gehört Rafik.",bn:"টেবিলের উপরে থাকা বইটা রফিকের।"},
{de:"Die Kinder, die im Park spielen, sind laut.",bn:"পার্কে খেলতে থাকা বাচ্চারা জোরে শব্দ করে।"},
{de:"Nusrat sucht einen Kurs, den sie online machen kann.",bn:"নুসরাত এমন একটা কোর্স খোঁজে যেটা সে অনলাইনে করতে পারে।"}],
practice:[
{q:"Das ist die Frau, ___ mir geholfen hat.",options:["die","der","den"],answer:0,explain:"feminin Nominativ: die।"},
{q:"Der Film, ___ wir gestern gesehen haben, war toll.",options:["der","den","das"],answer:1,explain:"Akkusativ maskulin: den Film sehen।"},
{q:"Das Kind, ___ dort spielt, ist mein Bruder.",options:["der","die","das"],answer:2,explain:"neutral Nominativ: das।"},
{q:"Die Leute, ___ hier wohnen, sind nett.",options:["die","der","den"],answer:0,explain:"Plural Nominativ: die।"}]
}
];

const GRAMMAR_B1 = [
 {
  "id": "b1-infinitiv-mit-zu",
  "title": "Infinitiv mit zu",
  "chapter": "Kapitel 1 · Gute Reise!",
  "intro": [
   "কিছু বাক্যে দ্বিতীয় verb-টি **zu + infinitive** আকারে বাক্যের শেষে থাকে। যেমন: **Es ist wichtig, früh zu kommen.**",
   "**versuchen, vergessen, anfangen, vorhaben, hoffen**-এর মতো verb-এর পরেও zu + infinitive হয়। trennbares Verb হলে zu মাঝখানে বসে: **aufzustehen, einzukaufen**।",
   "infinitive-কে Nomen হিসেবেও ব্যবহার করা যায়। তখন শব্দটি বড় হাতের হয় এবং Artikel হয় **das**: **das Lernen, das Reisen, das Lesen**।"
  ],
  "tables": [
   {
    "title": "গঠন",
    "head": [
     "ধরন",
     "উদাহরণ",
     "অর্থ"
    ],
    "rows": [
     [
      "Es ist + Adjektiv",
      "Es ist wichtig, pünktlich zu sein.",
      "সময়মতো থাকা গুরুত্বপূর্ণ।"
     ],
     [
      "verb + zu + infinitive",
      "Ich versuche, Deutsch zu sprechen.",
      "আমি জার্মান বলার চেষ্টা করি।"
     ],
     [
      "trennbares Verb",
      "Er hat vor, früh aufzustehen.",
      "সে ভোরে ওঠার পরিকল্পনা করেছে।"
     ],
     [
      "infinitive als Nomen",
      "Das Reisen macht mir Spaß.",
      "ভ্রমণ করা আমার ভালো লাগে।"
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Es ist gesund, jeden Tag Wasser zu trinken.",
    "bn": "প্রতিদিন পানি পান করা স্বাস্থ্যকর।"
   },
   {
    "de": "Rafik hat vergessen, das Ticket zu kaufen.",
    "bn": "রফিক টিকিট কিনতে ভুলে গেছে।"
   },
   {
    "de": "Wir haben vor, im Sommer nach Berlin zu fahren.",
    "bn": "আমাদের গ্রীষ্মে বার্লিনে যাওয়ার পরিকল্পনা আছে।"
   },
   {
    "de": "Es ist nicht leicht, früh aufzustehen.",
    "bn": "ভোরে ওঠা সহজ নয়।"
   },
   {
    "de": "Das Lernen einer neuen Sprache braucht Zeit.",
    "bn": "নতুন ভাষা শেখার জন্য সময় লাগে।"
   },
   {
    "de": "Sie beginnt, jeden Morgen zu joggen.",
    "bn": "সে প্রতিদিন সকালে জগিং করা শুরু করে।"
   }
  ],
  "practice": [
   {
    "q": "Es ist wichtig, jeden Tag Deutsch ___ .",
    "options": [
     "zu üben",
     "üben zu",
     "geübt"
    ],
    "answer": 0,
    "explain": "Es ist wichtig-এর পর zu + infinitive হয়: zu üben।"
   },
   {
    "q": "Ich habe vor, morgen früh ___ .",
    "options": [
     "aufstehen zu",
     "aufzustehen",
     "zu aufstehen"
    ],
    "answer": 1,
    "explain": "trennbares Verb-এ zu মাঝখানে বসে: aufzustehen।"
   },
   {
    "q": "___ macht mir viel Spaß.",
    "options": [
     "Das Reisen",
     "Reisen das",
     "Zu reisen das"
    ],
    "answer": 0,
    "explain": "infinitive Nomen হলে das + বড় হাতের শব্দ: das Reisen।"
   },
   {
    "q": "Er versucht, den Text ___ .",
    "options": [
     "verstehen",
     "zu verstehen",
     "verstanden zu"
    ],
    "answer": 1,
    "explain": "versuchen-এর পর zu + infinitive হয়।"
   }
  ]
 },
 {
  "id": "b1-da-weil-obwohl",
  "title": "da / weil + obwohl",
  "chapter": "Kapitel 1 · Gute Reise!",
  "intro": [
   "**weil** এবং **da** দুটোই কারণ বোঝায়। দুটোতেই verb বাক্যের শেষে যায়।",
   "**da** সাধারণত বাক্যের শুরুতে আসে, যখন কারণটি শ্রোতার কাছে পরিচিত বা স্পষ্ট। **weil** দিয়ে প্রশ্নের উত্তর দেওয়া সহজ: **Warum? — Weil ...**",
   "**obwohl** মানে যদিও। এখানে দুটি অংশের মধ্যে বৈপরীত্য থাকে এবং verb শেষে যায়।"
  ],
  "tables": [
   {
    "title": "অর্থ ও ব্যবহার",
    "head": [
     "শব্দ",
     "অর্থ",
     "verb-এর জায়গা"
    ],
    "rows": [
     [
      "da",
      "যেহেতু / কারণ",
      "শেষে"
     ],
     [
      "weil",
      "কারণ",
      "শেষে"
     ],
     [
      "obwohl",
      "যদিও",
      "শেষে"
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Da es regnet, bleiben wir zu Hause.",
    "bn": "যেহেতু বৃষ্টি হচ্ছে, আমরা বাড়িতে থাকছি।"
   },
   {
    "de": "Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.",
    "bn": "আমি জার্মান শিখছি, কারণ আমি জার্মানিতে কাজ করতে চাই।"
   },
   {
    "de": "Obwohl er müde ist, arbeitet er weiter.",
    "bn": "যদিও সে ক্লান্ত, সে কাজ চালিয়ে যাচ্ছে।"
   },
   {
    "de": "Da der Zug Verspätung hat, nehmen wir den Bus.",
    "bn": "যেহেতু ট্রেন দেরি করছে, আমরা বাস নিচ্ছি।"
   },
   {
    "de": "Sie geht spazieren, obwohl es kalt ist.",
    "bn": "যদিও ঠান্ডা, সে হাঁটতে যাচ্ছে।"
   },
   {
    "de": "Er bleibt im Bett, weil er krank ist.",
    "bn": "সে বিছানায় আছে, কারণ সে অসুস্থ।"
   }
  ],
  "practice": [
   {
    "q": "Ich bleibe zu Hause, ___ ich krank bin.",
    "options": [
     "obwohl",
     "weil",
     "aber"
    ],
    "answer": 1,
    "explain": "কারণ বোঝাতে weil, আর verb শেষে: bin।"
   },
   {
    "q": "___ er wenig Zeit hat, hilft er mir.",
    "options": [
     "Obwohl",
     "Weil",
     "Deshalb"
    ],
    "answer": 0,
    "explain": "বৈপরীত্য বোঝাতে obwohl মানে যদিও।"
   },
   {
    "q": "Da es schon spät ist, ___ .",
    "options": [
     "wir gehen jetzt",
     "gehen wir jetzt",
     "jetzt wir gehen"
    ],
    "answer": 1,
    "explain": "da-অংশের পর মূল বাক্যে verb দ্বিতীয় জায়গায় থাকে।"
   },
   {
    "q": "Sie lernt viel, ___ sie die Prüfung bestehen möchte.",
    "options": [
     "obwohl",
     "weil",
     "trotzdem"
    ],
    "answer": 1,
    "explain": "পরীক্ষায় পাসের ইচ্ছা হলো কারণ, তাই weil।"
   }
  ]
 },
 {
  "id": "b1-lassen",
  "title": "lassen + Infinitiv",
  "chapter": "Kapitel 2 · Das ist ja praktisch!",
  "intro": [
   "**lassen + infinitive** দিয়ে বোঝায় কেউ নিজে কাজটি না করে অন্য কাউকে দিয়ে করায়। যেমন: **Ich lasse mein Auto reparieren.**",
   "lassen দিয়ে কাউকে কিছু করতে দেওয়া বা অনুমতিও বোঝায়: **Lass mich bitte gehen!**",
   "lassen-এর রূপ: ich lasse, du lässt, er/sie lässt, wir lassen, ihr lasst, sie lassen।"
  ],
  "tables": [
   {
    "title": "দুই ধরনের অর্থ",
    "head": [
     "অর্থ",
     "উদাহরণ",
     "বাংলা"
    ],
    "rows": [
     [
      "কাউকে দিয়ে করানো",
      "Sie lässt ihre Haare schneiden.",
      "সে চুল কাটায়।"
     ],
     [
      "করতে দেওয়া",
      "Er lässt die Kinder spielen.",
      "সে বাচ্চাদের খেলতে দেয়।"
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Ich lasse mein Fahrrad reparieren.",
    "bn": "আমি আমার সাইকেল মেরামত করাই।"
   },
   {
    "de": "Rafik lässt sich die Haare schneiden.",
    "bn": "রফিক চুল কাটায়।"
   },
   {
    "de": "Wir lassen das Essen liefern.",
    "bn": "আমরা খাবার ডেলিভারি করাই।"
   },
   {
    "de": "Lass mich bitte in Ruhe arbeiten!",
    "bn": "আমাকে শান্তিতে কাজ করতে দাও!"
   },
   {
    "de": "Sie lässt ihre Wohnung putzen.",
    "bn": "সে তার বাসা পরিষ্কার করায়।"
   },
   {
    "de": "Der Lehrer lässt die Schüler einen Text lesen.",
    "bn": "শিক্ষক শিক্ষার্থীদের একটি লেখা পড়তে দেন।"
   }
  ],
  "practice": [
   {
    "q": "Ich lasse mein Auto ___ .",
    "options": [
     "reparieren",
     "repariert",
     "zu reparieren"
    ],
    "answer": 0,
    "explain": "lassen-এর পর infinitive হয়, zu ছাড়া।"
   },
   {
    "q": "Du ___ dir die Haare schneiden.",
    "options": [
     "lässt",
     "lasst",
     "lassen"
    ],
    "answer": 0,
    "explain": "du-এর সঙ্গে lassen-এর রূপ lässt।"
   },
   {
    "q": "Sie lässt die Kinder im Garten ___ .",
    "options": [
     "spielt",
     "spielen",
     "gespielt"
    ],
    "answer": 1,
    "explain": "lassen-এর পর infinitive: spielen।"
   },
   {
    "q": "কোন বাক্যে কাউকে দিয়ে কাজ করানো বোঝায়?",
    "options": [
     "Ich repariere das Auto.",
     "Ich lasse das Auto reparieren.",
     "Das Auto ist kaputt."
    ],
    "answer": 1,
    "explain": "lassen + infinitive মানে অন্য কাউকে দিয়ে করানো।"
   }
  ]
 },
 {
  "id": "b1-genitiv-wegen-trotz",
  "title": "Genitiv + wegen / trotz",
  "chapter": "Kapitel 2 · Das ist ja praktisch!",
  "intro": [
   "**Genitiv** দিয়ে মালিকানা বা সম্পর্ক বোঝায়: **das Auto des Mannes, die Tasche der Frau, die Farbe des Hauses**। maskulin ও neutral Nomen-এর শেষে সাধারণত **-s** বা **-es** যোগ হয় (des Mannes, des Kindes), feminin ও Plural-এ Nomen বদলায় না, শুধু Artikel হয় **der**। নামের ক্ষেত্রে Genitiv আগে বসতে পারে: **Rafiks Fahrrad**।",
   "চারটি গুরুত্বপূর্ণ Präposition-এর পর Genitiv হয়। **wegen** = কারণে (wegen des Regens), **trotz** = সত্ত্বেও (trotz der Kälte), **während** = চলাকালীন (während des Unterrichts), **statt** = বদলে/পরিবর্তে (statt eines Autos)। পার্থক্য মনে রাখো: wegen কারণ দেয়, trotz বাধা সত্ত্বেও কাজ হওয়া বোঝায়, während সময় বোঝায়, statt একটির বদলে অন্যটি বোঝায়।",
   "কথা বলায় অনেকেই **wegen dem Wetter, trotz dem Regen** বলেন, অর্থাৎ Dativ ব্যবহার করেন। দৈনন্দিন কথায় এটি শোনা যায়, কিন্তু পরীক্ষা ও লেখায় Genitiv-ই সঠিক ধরা হয়: **wegen des Wetters**। সাধারণ ভুল: trotz-এর পর পুরো বাক্য বসানো — বাক্য হলে **obwohl** লাগে (Obwohl es regnet, ...), আর Nomen হলে **trotz des Regens**। একইভাবে während + Nomen, কিন্তু বাক্য হলে während + Nebensatz। statt-এর পর Nomen হলে Genitiv, কিন্তু verb হলে **statt ... zu + infinitive**: Statt zu schlafen, lernt er."
  ],
  "tables": [
   {
    "title": "Genitiv Artikel ও Nomen-এর শেষ",
    "head": [
     "",
     "maskulin",
     "feminin",
     "neutral",
     "Plural"
    ],
    "rows": [
     [
      "bestimmter Artikel",
      "des Mannes",
      "der Frau",
      "des Kindes",
      "der Kinder"
     ],
     [
      "unbestimmter Artikel",
      "eines Mannes",
      "einer Frau",
      "eines Kindes",
      "—"
     ],
     [
      "Nomen-এর শেষ",
      "-s / -es",
      "—",
      "-s / -es",
      "—"
     ]
    ]
   },
   {
    "title": "wegen / trotz / während / statt",
    "head": [
     "Präposition",
     "অর্থ",
     "উদাহরণ",
     "কখন ব্যবহার"
    ],
    "rows": [
     [
      "wegen",
      "কারণে",
      "wegen des Regens",
      "কারণ বোঝাতে"
     ],
     [
      "trotz",
      "সত্ত্বেও",
      "trotz der Kälte",
      "বাধা থাকলেও কাজ হলে"
     ],
     [
      "während",
      "চলাকালীন",
      "während des Essens",
      "সময় বোঝাতে"
     ],
     [
      "statt",
      "বদলে",
      "statt eines Autos",
      "একটির পরিবর্তে অন্যটি"
     ]
    ]
   },
   {
    "title": "Nomen বনাম পুরো বাক্য",
    "head": [
     "অর্থ",
     "Nomen দিয়ে",
     "বাক্য দিয়ে"
    ],
    "rows": [
     [
      "সত্ত্বেও",
      "trotz des Regens",
      "obwohl es regnet"
     ],
     [
      "চলাকালীন",
      "während des Unterrichts",
      "während ich lerne"
     ],
     [
      "কারণে",
      "wegen der Krankheit",
      "weil er krank ist"
     ],
     [
      "বদলে",
      "statt eines Busses",
      "statt zu laufen"
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Das ist das Fahrrad meines Bruders.",
    "bn": "এটি আমার ভাইয়ের সাইকেল।"
   },
   {
    "de": "Wegen des Regens bleiben wir heute zu Hause.",
    "bn": "বৃষ্টির কারণে আজ আমরা বাড়িতে থাকছি।"
   },
   {
    "de": "Wegen einer Krankheit kann er nicht arbeiten.",
    "bn": "অসুস্থতার কারণে সে কাজ করতে পারছে না।"
   },
   {
    "de": "Trotz der Kälte geht sie jeden Morgen spazieren.",
    "bn": "ঠান্ডা সত্ত্বেও সে প্রতিদিন সকালে হাঁটতে যায়।"
   },
   {
    "de": "Trotz des Lärms schläft das Kind ruhig.",
    "bn": "শব্দ সত্ত্বেও শিশুটি শান্তিতে ঘুমাচ্ছে।"
   },
   {
    "de": "Während des Unterrichts darf man nicht telefonieren.",
    "bn": "ক্লাস চলাকালীন ফোনে কথা বলা যায় না।"
   },
   {
    "de": "Während der Pause trinken wir Tee.",
    "bn": "বিরতির সময় আমরা চা পান করি।"
   },
   {
    "de": "Statt eines Autos kauft er ein Fahrrad.",
    "bn": "গাড়ির বদলে সে একটি সাইকেল কেনে।"
   },
   {
    "de": "Statt zu schlafen, lernt Rafik Deutsch.",
    "bn": "ঘুমানোর বদলে রফিক জার্মান শেখে।"
   },
   {
    "de": "Die Farbe des Autos gefällt mir sehr.",
    "bn": "গাড়িটির রং আমার খুব পছন্দ।"
   },
   {
    "de": "Wegen des Staus kommt der Bus zu spät.",
    "bn": "যানজটের কারণে বাসটি দেরি করে আসে।"
   },
   {
    "de": "Trotz seiner Angst spricht er vor vielen Leuten.",
    "bn": "ভয় সত্ত্বেও সে অনেক মানুষের সামনে কথা বলে।"
   }
  ],
  "practice": [
   {
    "q": "Wegen ___ Wetters bleiben wir zu Hause.",
    "options": [
     "das",
     "dem",
     "des"
    ],
    "answer": 2,
    "explain": "লেখা ও পরীক্ষায় wegen + Genitiv: wegen des Wetters।"
   },
   {
    "q": "Trotz ___ Krankheit arbeitet sie weiter.",
    "options": [
     "die",
     "der",
     "das"
    ],
    "answer": 1,
    "explain": "trotz + Genitiv feminin: trotz der Krankheit।"
   },
   {
    "q": "Während ___ Pause essen wir etwas.",
    "options": [
     "der",
     "die",
     "den"
    ],
    "answer": 0,
    "explain": "während + Genitiv: während der Pause।"
   },
   {
    "q": "Statt ___ Autos nimmt er den Bus.",
    "options": [
     "ein",
     "eines",
     "einem"
    ],
    "answer": 1,
    "explain": "statt + Genitiv: statt eines Autos।"
   },
   {
    "q": "___ es regnet, gehen wir spazieren.",
    "options": [
     "Trotz",
     "Obwohl",
     "Wegen"
    ],
    "answer": 1,
    "explain": "পুরো বাক্য থাকলে obwohl হয়, trotz-এর পর Nomen থাকে।"
   },
   {
    "q": "Das ist die Tasche ___ Lehrerin.",
    "options": [
     "die",
     "der",
     "den"
    ],
    "answer": 1,
    "explain": "feminin Genitiv Artikel হলো der।"
   }
  ]
 },
 {
  "id": "b1-deshalb-sodass",
  "title": "deshalb / darum / sodass / so ... dass",
  "chapter": "Kapitel 2 · Das ist ja praktisch!",
  "intro": [
   "**deshalb** এবং **darum** মানে তাই / সেজন্য। এগুলোর পর verb দ্বিতীয় জায়গায় থাকে: **Er ist krank, deshalb bleibt er zu Hause.**",
   "**sodass** মানে ফলে / যাতে করে। এখানে verb বাক্যের শেষে যায়।",
   "**so ... dass** দিয়ে মাত্রা ও তার ফল বোঝায়: **Er war so müde, dass er sofort schlief.**"
  ],
  "tables": [
   {
    "title": "ফল বোঝানো শব্দ",
    "head": [
     "শব্দ",
     "অর্থ",
     "verb-এর জায়গা"
    ],
    "rows": [
     [
      "deshalb / darum",
      "তাই, সেজন্য",
      "দ্বিতীয় জায়গায়"
     ],
     [
      "sodass",
      "ফলে",
      "শেষে"
     ],
     [
      "so ... dass",
      "এত ... যে",
      "dass-অংশে শেষে"
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Es regnet, deshalb nehme ich einen Regenschirm mit.",
    "bn": "বৃষ্টি হচ্ছে, তাই আমি ছাতা নিচ্ছি।"
   },
   {
    "de": "Er hat viel gelernt, darum hat er die Prüfung bestanden.",
    "bn": "সে অনেক পড়েছে, তাই সে পরীক্ষায় পাস করেছে।"
   },
   {
    "de": "Sie spricht langsam, sodass alle sie verstehen.",
    "bn": "সে ধীরে কথা বলে, ফলে সবাই তাকে বোঝে।"
   },
   {
    "de": "Das Essen war so lecker, dass wir alles gegessen haben.",
    "bn": "খাবার এত মজা ছিল যে আমরা সব খেয়েছি।"
   },
   {
    "de": "Ich war müde, deshalb bin ich früh ins Bett gegangen.",
    "bn": "আমি ক্লান্ত ছিলাম, তাই তাড়াতাড়ি ঘুমাতে গেছি।"
   },
   {
    "de": "Er ist so krank, dass er nicht arbeiten kann.",
    "bn": "সে এত অসুস্থ যে কাজ করতে পারছে না।"
   }
  ],
  "practice": [
   {
    "q": "Er ist krank, deshalb ___ er zu Hause.",
    "options": [
     "bleibt",
     "bleiben",
     "geblieben"
    ],
    "answer": 0,
    "explain": "deshalb-এর পর verb দ্বিতীয় জায়গায়: bleibt er।"
   },
   {
    "q": "Sie übt jeden Tag, ___ sie gut Deutsch spricht.",
    "options": [
     "deshalb",
     "sodass",
     "obwohl"
    ],
    "answer": 1,
    "explain": "ফল বোঝাতে sodass, verb শেষে।"
   },
   {
    "q": "Es war so kalt, ___ wir zu Hause blieben.",
    "options": [
     "dass",
     "deshalb",
     "weil"
    ],
    "answer": 0,
    "explain": "so ... dass গঠনে দ্বিতীয় অংশ dass দিয়ে শুরু হয়।"
   },
   {
    "q": "Ich habe Hunger, darum ___ ich etwas.",
    "options": [
     "esse",
     "essen",
     "gegessen"
    ],
    "answer": 0,
    "explain": "darum-এর পর verb দ্বিতীয় জায়গায় থাকে।"
   }
  ]
 },
 {
  "id": "b1-praeteritum",
  "title": "Präteritum",
  "chapter": "Kapitel 3 · Veränderungen",
  "intro": [
   "**Präteritum** হলো অতীতের একটি রূপ। গল্প, খবর ও লেখায় এটি বেশি ব্যবহৃত হয়।",
   "regelmäßige verb-এ **-te** যোগ হয়: machen → machte, lernen → lernte। unregelmäßige verb-এর মাঝের স্বর বদলায়: gehen → ging, kommen → kam।",
   "কথা বলায় সাধারণত **Perfekt** বেশি শোনা যায়, কিন্তু **sein, haben** ও Modalverb-এর Präteritum কথাতেও খুব সাধারণ: war, hatte, konnte, musste।"
  ],
  "tables": [
   {
    "title": "রূপের উদাহরণ",
    "head": [
     "infinitive",
     "Präteritum (ich/er)",
     "ধরন"
    ],
    "rows": [
     [
      "machen",
      "machte",
      "regelmäßig"
     ],
     [
      "lernen",
      "lernte",
      "regelmäßig"
     ],
     [
      "gehen",
      "ging",
      "unregelmäßig"
     ],
     [
      "kommen",
      "kam",
      "unregelmäßig"
     ],
     [
      "sein",
      "war",
      "বিশেষ"
     ],
     [
      "haben",
      "hatte",
      "বিশেষ"
     ],
     [
      "können",
      "konnte",
      "Modalverb"
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Gestern war ich zu Hause.",
    "bn": "গতকাল আমি বাড়িতে ছিলাম।"
   },
   {
    "de": "Als Kind spielte Rafik oft Fußball.",
    "bn": "শিশু বয়সে রফিক প্রায়ই ফুটবল খেলত।"
   },
   {
    "de": "Wir gingen am Abend spazieren.",
    "bn": "আমরা সন্ধ্যায় হাঁটতে গেলাম।"
   },
   {
    "de": "Sie hatte keine Zeit.",
    "bn": "তার সময় ছিল না।"
   },
   {
    "de": "Er konnte nicht kommen.",
    "bn": "সে আসতে পারেনি।"
   },
   {
    "de": "Früher lebte meine Familie in einem Dorf.",
    "bn": "আগে আমার পরিবার একটি গ্রামে থাকত।"
   }
  ],
  "practice": [
   {
    "q": "Gestern ___ ich sehr müde.",
    "options": [
     "war",
     "bin",
     "sein"
    ],
    "answer": 0,
    "explain": "sein-এর Präteritum হলো war।"
   },
   {
    "q": "Er ___ jeden Tag Deutsch.",
    "options": [
     "lernte",
     "gelernt",
     "lernen"
    ],
    "answer": 0,
    "explain": "regelmäßige verb-এ -te: lernte।"
   },
   {
    "q": "Wir ___ gestern ins Kino.",
    "options": [
     "gehen",
     "gingen",
     "gegangen"
    ],
    "answer": 1,
    "explain": "gehen-এর Präteritum: ging, wir gingen।"
   },
   {
    "q": "Sie ___ keine Zeit.",
    "options": [
     "hatte",
     "hat",
     "haben"
    ],
    "answer": 0,
    "explain": "haben-এর Präteritum হলো hatte।"
   }
  ]
 },
 {
  "id": "b1-zeitangaben",
  "title": "Zeitangaben: Präpositionen mit Dativ / Genitiv",
  "chapter": "Kapitel 3 · Veränderungen",
  "intro": [
   "**vor + Dativ** দুইভাবে ব্যবহৃত হয়: সময়ের ব্যবধান বোঝাতে **vor zwei Jahren** (দুই বছর আগে), আর কোনো ঘটনার আগে বোঝাতে **vor dem Essen** (খাওয়ার আগে)। **seit + Dativ** মানে থেকে, এবং কাজটি এখনো চলছে: **Seit einem Jahr lerne ich Deutsch** — এখানে verb Präsens-এ থাকে, কারণ শেখা এখনো চলছে। vor ও seit-এর পার্থক্য: vor অতীতের একটি বিন্দু, seit অতীতে শুরু হয়ে এখন পর্যন্ত।",
   "**während + Genitiv** মানে চলাকালীন: **während des Unterrichts**। **innerhalb + Genitiv** মানে নির্দিষ্ট সময়ের মধ্যে শেষ করতে হবে: **innerhalb einer Woche** (এক সপ্তাহের মধ্যে)। এর সঙ্গে **in + Dativ**-এর পার্থক্য আছে: **in einer Woche** মানে এক সপ্তাহ পরে (ভবিষ্যতের বিন্দু), কিন্তু innerhalb মানে ওই সময়সীমার ভেতরে যেকোনো সময়। **außerhalb + Genitiv** মানে বাইরে: **außerhalb der Stadt**, সময়ের ক্ষেত্রেও হয়: außerhalb der Arbeitszeit (কাজের সময়ের বাইরে)।",
   "সাধারণ ভুল তিনটি: এক, seit-এর সঙ্গে Perfekt বলা — সঠিক হলো Präsens: **Ich wohne seit zwei Jahren hier**। দুই, vor-এর পর Akkusativ বলা — vor সময় বোঝালে Dativ: **vor einem Monat**। তিন, während-এর পর Dativ লেখা — কথা বলায় শোনা গেলেও লেখায় Genitiv: **während des Films**। আরো মনে রাখো: **bis** মানে পর্যন্ত (bis morgen), **ab** মানে থেকে শুরু ভবিষ্যতে (ab morgen), **von ... bis** মানে থেকে ... পর্যন্ত।"
  ],
  "tables": [
   {
    "title": "সময়ের Präposition",
    "head": [
     "Präposition",
     "Kasus",
     "অর্থ",
     "উদাহরণ"
    ],
    "rows": [
     [
      "vor",
      "Dativ",
      "আগে",
      "vor zwei Jahren"
     ],
     [
      "seit",
      "Dativ",
      "থেকে (এখনো চলছে)",
      "seit einem Monat"
     ],
     [
      "während",
      "Genitiv",
      "চলাকালীন",
      "während des Films"
     ],
     [
      "innerhalb",
      "Genitiv",
      "মধ্যে (সময়সীমা)",
      "innerhalb einer Woche"
     ],
     [
      "außerhalb",
      "Genitiv",
      "বাইরে",
      "außerhalb der Stadt"
     ],
     [
      "bis",
      "Akkusativ",
      "পর্যন্ত",
      "bis nächsten Montag"
     ],
     [
      "ab",
      "Dativ",
      "থেকে শুরু (ভবিষ্যৎ)",
      "ab morgen"
     ]
    ]
   },
   {
    "title": "গুরুত্বপূর্ণ পার্থক্য",
    "head": [
     "জোড়া",
     "পার্থক্য"
    ],
    "rows": [
     [
      "vor zwei Jahren / seit zwei Jahren",
      "দুই বছর আগে (শেষ) / দুই বছর ধরে (এখনো চলছে)"
     ],
     [
      "in einer Woche / innerhalb einer Woche",
      "এক সপ্তাহ পরে / এক সপ্তাহের মধ্যে যেকোনো সময়"
     ],
     [
      "seit gestern / ab morgen",
      "গতকাল থেকে চলছে / আগামীকাল থেকে শুরু হবে"
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Vor drei Jahren bin ich nach Dhaka gezogen.",
    "bn": "তিন বছর আগে আমি ঢাকায় এসেছি।"
   },
   {
    "de": "Seit zwei Monaten lernt sie Deutsch.",
    "bn": "দুই মাস ধরে সে জার্মান শিখছে।"
   },
   {
    "de": "Ich wohne seit einem Jahr in dieser Wohnung.",
    "bn": "আমি এক বছর ধরে এই বাসায় থাকছি।"
   },
   {
    "de": "Vor dem Essen waschen wir die Hände.",
    "bn": "খাওয়ার আগে আমরা হাত ধুই।"
   },
   {
    "de": "Während des Unterrichts ist das Handy aus.",
    "bn": "ক্লাস চলাকালীন ফোন বন্ধ থাকে।"
   },
   {
    "de": "Während der Fahrt hat er geschlafen.",
    "bn": "যাত্রার সময় সে ঘুমিয়েছে।"
   },
   {
    "de": "Innerhalb einer Woche bekommst du eine Antwort.",
    "bn": "এক সপ্তাহের মধ্যে তুমি উত্তর পাবে।"
   },
   {
    "de": "Du musst die Aufgabe innerhalb zweier Tage abgeben.",
    "bn": "তোমাকে দুই দিনের মধ্যে কাজটি জমা দিতে হবে।"
   },
   {
    "de": "Außerhalb der Stadt ist die Luft besser.",
    "bn": "শহরের বাইরে বাতাস ভালো।"
   },
   {
    "de": "Außerhalb der Arbeitszeit lese ich keine E-Mails.",
    "bn": "কাজের সময়ের বাইরে আমি ইমেইল পড়ি না।"
   },
   {
    "de": "Vor kurzem habe ich einen neuen Job gefunden.",
    "bn": "সম্প্রতি আমি নতুন কাজ পেয়েছি।"
   },
   {
    "de": "Seit gestern regnet es ohne Pause.",
    "bn": "গতকাল থেকে বিরতিহীন বৃষ্টি হচ্ছে।"
   }
  ],
  "practice": [
   {
    "q": "Seit ___ Jahr lerne ich Deutsch.",
    "options": [
     "ein",
     "einem",
     "eines"
    ],
    "answer": 1,
    "explain": "seit + Dativ: seit einem Jahr।"
   },
   {
    "q": "Vor zwei ___ war ich in Berlin.",
    "options": [
     "Jahre",
     "Jahren",
     "Jahr"
    ],
    "answer": 1,
    "explain": "vor + Dativ Plural: vor zwei Jahren।"
   },
   {
    "q": "Während ___ Unterrichts ist es ruhig.",
    "options": [
     "des",
     "dem",
     "den"
    ],
    "answer": 0,
    "explain": "লেখায় während + Genitiv: des Unterrichts।"
   },
   {
    "q": "Innerhalb ___ Woche musst du antworten.",
    "options": [
     "einer",
     "eine",
     "einem"
    ],
    "answer": 0,
    "explain": "innerhalb + Genitiv feminin: einer Woche।"
   },
   {
    "q": "Ich wohne seit drei Jahren hier und ___ hier immer noch.",
    "options": [
     "wohne",
     "wohnte",
     "gewohnt"
    ],
    "answer": 0,
    "explain": "seit-এর সঙ্গে কাজ চলমান, তাই Präsens হয়।"
   },
   {
    "q": "Außerhalb ___ Stadt gibt es viele Felder.",
    "options": [
     "die",
     "der",
     "den"
    ],
    "answer": 1,
    "explain": "außerhalb + Genitiv: außerhalb der Stadt।"
   }
  ]
 },
 {
  "id": "b1-konjunktiv2-irreal",
  "title": "Konjunktiv II: irreale Bedingung",
  "chapter": "Kapitel 4 · Arbeitswelt",
  "intro": [
   "যে শর্ত বাস্তবে সত্য নয় বা সম্ভাবনা কম, সেখানে **wenn + Konjunktiv II** হয়। যেমন: **Wenn ich Zeit hätte, würde ich dir helfen.**",
   "**sein → wäre, haben → hätte**, আর অন্য বেশিরভাগ verb-এ **würde + infinitive** ব্যবহার হয়।",
   "অতীতের অবাস্তব শর্তে **hätte/wäre + Partizip II** হয়: **Wenn ich gelernt hätte, hätte ich bestanden.**"
  ],
  "tables": [
   {
    "title": "গঠন",
    "head": [
     "সময়",
     "wenn-অংশ",
     "মূল অংশ"
    ],
    "rows": [
     [
      "বর্তমান / ভবিষ্যৎ",
      "Wenn ich reich wäre,",
      "würde ich reisen."
     ],
     [
      "বর্তমান / ভবিষ্যৎ",
      "Wenn ich Zeit hätte,",
      "käme ich mit."
     ],
     [
      "অতীত",
      "Wenn ich früher gekommen wäre,",
      "hätte ich ihn getroffen."
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Wenn ich mehr Geld hätte, würde ich ein Fahrrad kaufen.",
    "bn": "আমার বেশি টাকা থাকলে আমি একটি সাইকেল কিনতাম।"
   },
   {
    "de": "Wenn es nicht regnen würde, gingen wir spazieren.",
    "bn": "বৃষ্টি না হলে আমরা হাঁটতে যেতাম।"
   },
   {
    "de": "Wenn Rafik in Berlin wäre, würde er uns besuchen.",
    "bn": "রফিক বার্লিনে থাকলে আমাদের দেখতে আসত।"
   },
   {
    "de": "Wenn ich Deutsch besser könnte, würde ich mich bewerben.",
    "bn": "আমি জার্মান ভালো পারলে আবেদন করতাম।"
   },
   {
    "de": "Wenn du früher aufgestanden wärst, hättest du den Bus erreicht.",
    "bn": "তুমি আগে উঠলে বাসটি ধরতে পারতে।"
   },
   {
    "de": "Wenn sie mehr gelernt hätte, hätte sie die Prüfung bestanden.",
    "bn": "সে বেশি পড়লে পরীক্ষায় পাস করত।"
   }
  ],
  "practice": [
   {
    "q": "Wenn ich Zeit ___, würde ich dir helfen.",
    "options": [
     "hätte",
     "habe",
     "hatte"
    ],
    "answer": 0,
    "explain": "অবাস্তব শর্তে haben-এর Konjunktiv II হলো hätte।"
   },
   {
    "q": "Wenn er hier ___, würde er uns helfen.",
    "options": [
     "ist",
     "wäre",
     "war"
    ],
    "answer": 1,
    "explain": "sein-এর Konjunktiv II হলো wäre।"
   },
   {
    "q": "Wenn ich reich wäre, ___ ich ein Haus kaufen.",
    "options": [
     "würde",
     "werde",
     "wurde"
    ],
    "answer": 0,
    "explain": "würde + infinitive হয়।"
   },
   {
    "q": "Wenn du gelernt hättest, ___ du bestanden.",
    "options": [
     "hättest",
     "hast",
     "hattest"
    ],
    "answer": 0,
    "explain": "অতীতের অবাস্তব ফল: hättest + Partizip II।"
   }
  ]
 },
 {
  "id": "b1-pronominaladverbien",
  "title": "Pronominaladverbien: da- / wo- + Präposition",
  "chapter": "Kapitel 4 · Arbeitswelt",
  "intro": [
   "অনেক verb-এর সঙ্গে নির্দিষ্ট Präposition মুখস্থ করতে হয়, কারণ Präposition বদলালে অর্থ বদলে যায়। যেমন **warten auf + Akkusativ** (অপেক্ষা করা), **denken an + Akkusativ** (কারও/কিছুর কথা ভাবা), **träumen von + Dativ** (স্বপ্ন দেখা), **Angst haben vor + Dativ** (ভয় পাওয়া), **sich interessieren für + Akkusativ** (আগ্রহী হওয়া), **fragen nach + Dativ** (খোঁজ নেওয়া/জিজ্ঞেস করা), **sich kümmern um + Akkusativ** (যত্ন নেওয়া), **sich erinnern an + Akkusativ** (মনে করা)। বিশেষ করে **sich freuen auf** মানে ভবিষ্যতের কিছুর জন্য আনন্দে অপেক্ষা, আর **sich freuen über** মানে ঘটে যাওয়া বা পাওয়া কিছু নিয়ে খুশি হওয়া। একইভাবে **sprechen über + Akkusativ** মানে কোনো বিষয় নিয়ে কথা বলা, কিন্তু **sprechen mit + Dativ** মানে কারও সঙ্গে কথা বলা।",
   "জিনিস, বিষয় বা পরিস্থিতির বদলে **da + Präposition** হয়: darauf, daran, davon, dafür, darüber। প্রশ্নে হয় **wo + Präposition**: Worauf? Woran? Wovon? Präposition স্বরধ্বনি দিয়ে শুরু হলে মাঝে **-r-** আসে: da**r**auf, wo**r**an, da**r**über। কিন্তু মানুষের ক্ষেত্রে da-/wo- হয় না; তখন Präposition + Pronomen হয়: **auf ihn, an sie, mit ihm, für dich**। প্রশ্নেও মানুষ হলে **Auf wen? An wen? Mit wem?** বলতে হয়।",
   "সাধারণ ভুল হলো সব জায়গায় darauf/daran বসানো। মনে রাখো: **জিনিস/বিষয় = darauf, মানুষ = auf ihn/sie**। আরেকটি ভুল হলো verb-এর Präposition বাদ দেওয়া — শুধু Ich warte den Bus নয়, সঠিক হলো **Ich warte auf den Bus**।"
  ],
  "tables": [
   {
    "title": "গুরুত্বপূর্ণ Verben mit Präposition",
    "head": [
     "verb + Präposition",
     "Kasus",
     "অর্থ ও পার্থক্য"
    ],
    "rows": [
     [
      "warten auf",
      "Akkusativ",
      "অপেক্ষা করা"
     ],
     [
      "sich freuen auf",
      "Akkusativ",
      "ভবিষ্যতের কিছুর অপেক্ষায় খুশি"
     ],
     [
      "sich freuen über",
      "Akkusativ",
      "পাওয়া/ঘটা কিছু নিয়ে খুশি"
     ],
     [
      "denken an",
      "Akkusativ",
      "কথা ভাবা"
     ],
     [
      "träumen von",
      "Dativ",
      "স্বপ্ন দেখা"
     ],
     [
      "Angst haben vor",
      "Dativ",
      "ভয় পাওয়া"
     ],
     [
      "sich interessieren für",
      "Akkusativ",
      "আগ্রহী হওয়া"
     ],
     [
      "sprechen über",
      "Akkusativ",
      "বিষয় নিয়ে কথা বলা"
     ],
     [
      "sprechen mit",
      "Dativ",
      "কারও সঙ্গে কথা বলা"
     ],
     [
      "fragen nach",
      "Dativ",
      "খোঁজ/তথ্য জিজ্ঞেস করা"
     ],
     [
      "sich kümmern um",
      "Akkusativ",
      "যত্ন/দায়িত্ব নেওয়া"
     ],
     [
      "sich erinnern an",
      "Akkusativ",
      "মনে করা"
     ]
    ]
   },
   {
    "title": "da- / wo- রূপ",
    "head": [
     "Präposition",
     "উত্তরে: da-",
     "প্রশ্নে: wo-"
    ],
    "rows": [
     [
      "auf",
      "darauf",
      "worauf"
     ],
     [
      "an",
      "daran",
      "woran"
     ],
     [
      "von",
      "davon",
      "wovon"
     ],
     [
      "für",
      "dafür",
      "wofür"
     ],
     [
      "über",
      "darüber",
      "worüber"
     ],
     [
      "vor",
      "davor",
      "wovor"
     ],
     [
      "nach",
      "danach",
      "wonach"
     ],
     [
      "um",
      "darum",
      "worum"
     ],
     [
      "mit",
      "damit",
      "womit"
     ]
    ]
   },
   {
    "title": "জিনিস বনাম মানুষ",
    "head": [
     "",
     "জিনিস / বিষয়",
     "মানুষ"
    ],
    "rows": [
     [
      "warten auf",
      "Ich warte darauf.",
      "Ich warte auf ihn."
     ],
     [
      "denken an",
      "Ich denke daran.",
      "Ich denke an sie."
     ],
     [
      "sprechen mit",
      "—",
      "Ich spreche mit ihm."
     ],
     [
      "fragen nach",
      "Ich frage danach.",
      "Ich frage nach ihr."
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Worauf wartest du? — Auf den Bus. Ich warte schon lange darauf.",
    "bn": "তুমি কিসের অপেক্ষা করছ? — বাসের, অর্থাৎ সেটারই অপেক্ষা করছি।"
   },
   {
    "de": "Ich freue mich auf den Urlaub.",
    "bn": "আমি ছুটির অপেক্ষায় খুশি (ছুটি এখনো আসেনি)।"
   },
   {
    "de": "Ich freue mich über dein Geschenk.",
    "bn": "তোমার উপহার পেয়ে আমি খুশি।"
   },
   {
    "de": "Denkst du oft an die Prüfung? — Ja, ich denke oft daran.",
    "bn": "তুমি কি প্রায়ই পরীক্ষার কথা ভাবো? — হ্যাঁ, প্রায়ই ভাবি।"
   },
   {
    "de": "Sie träumt von einer Reise nach Deutschland.",
    "bn": "সে জার্মানি ভ্রমণের স্বপ্ন দেখে।"
   },
   {
    "de": "Das Kind hat Angst vor dem großen Hund.",
    "bn": "শিশুটি বড় কুকুরটিকে ভয় পায়।"
   },
   {
    "de": "Interessierst du dich für Musik? — Ja, ich interessiere mich sehr dafür.",
    "bn": "তুমি কি গানে আগ্রহী? — হ্যাঁ, আমি এতে খুব আগ্রহী।"
   },
   {
    "de": "Wir sprechen über den neuen Plan. Darüber sprechen wir auch mit dem Lehrer.",
    "bn": "আমরা নতুন পরিকল্পনা নিয়ে কথা বলি, তারপর শিক্ষকের সঙ্গে সেটা নিয়ে কথা বলি।"
   },
   {
    "de": "Er fragt nach dem Weg zur Bank.",
    "bn": "সে ব্যাংকে যাওয়ার পথ জিজ্ঞেস করে।"
   },
   {
    "de": "Wer kümmert sich um die Kinder? — Die Großmutter kümmert sich um sie.",
    "bn": "বাচ্চাদের যত্ন কে নেয়? — দাদি/নানি তাদের যত্ন নেন।"
   },
   {
    "de": "Erinnerst du dich an unsere Schulzeit? — Ja, ich erinnere mich gut daran.",
    "bn": "তোমার কি আমাদের স্কুলজীবনের কথা মনে আছে? — হ্যাঁ, ভালো মনে আছে।"
   },
   {
    "de": "Wartest du auf Rafik? — Ja, ich warte auf ihn.",
    "bn": "তুমি কি রফিকের অপেক্ষা করছ? — হ্যাঁ, তারই অপেক্ষা করছি।"
   }
  ],
  "practice": [
   {
    "q": "Worauf wartest du? — Ich warte ___ den Zug.",
    "options": [
     "auf",
     "an",
     "für"
    ],
    "answer": 0,
    "explain": "warten auf + Akkusativ হয়।"
   },
   {
    "q": "Ich freue mich ___ meinen Geburtstag morgen.",
    "options": [
     "über",
     "auf",
     "von"
    ],
    "answer": 1,
    "explain": "ভবিষ্যতের ঘটনার অপেক্ষায় sich freuen auf হয়।"
   },
   {
    "q": "Das Geschenk ist toll. Ich freue mich sehr ___ .",
    "options": [
     "darauf",
     "darüber",
     "davon"
    ],
    "answer": 1,
    "explain": "পাওয়া জিনিস নিয়ে খুশি হলে sich freuen über, তাই darüber।"
   },
   {
    "q": "Wartest du auf deine Schwester? — Ja, ich warte ___ .",
    "options": [
     "darauf",
     "auf sie",
     "worauf"
    ],
    "answer": 1,
    "explain": "মানুষের ক্ষেত্রে da- হয় না: auf sie।"
   },
   {
    "q": "___ interessierst du dich? — Für Geschichte.",
    "options": [
     "Wofür",
     "Worüber",
     "Wovon"
    ],
    "answer": 0,
    "explain": "sich interessieren für, প্রশ্নে wofür।"
   },
   {
    "q": "Er spricht ___ seiner Lehrerin über die Prüfung.",
    "options": [
     "über",
     "mit",
     "an"
    ],
    "answer": 1,
    "explain": "কারও সঙ্গে কথা বলা: sprechen mit + Dativ।"
   }
  ]
 },
 {
  "id": "b1-adjektivdeklination-komparativ",
  "title": "Adjektivdeklination: Komparativ / Superlativ vor Nomen",
  "chapter": "Kapitel 5 · Umweltfreundlich?",
  "intro": [
   "Nomen-এর আগে Komparativ বা Superlativ থাকলেও Adjektiv-এর শেষে Artikel অনুযায়ী ending যোগ হয়: **ein größeres Haus, das größte Haus**।",
   "Komparativ হয় **-er** দিয়ে, Superlativ হয় **-ste** দিয়ে; তারপর Adjektiv ending বসে।",
   "কিছু অনিয়মিত রূপ: gut → besser → beste, viel → mehr → meiste, hoch → höher → höchste, nah → näher → nächste।"
  ],
  "tables": [
   {
    "title": "উদাহরণ",
    "head": [
     "Positiv",
     "Komparativ",
     "Superlativ"
    ],
    "rows": [
     [
      "ein großes Haus",
      "ein größeres Haus",
      "das größte Haus"
     ],
     [
      "eine kleine Stadt",
      "eine kleinere Stadt",
      "die kleinste Stadt"
     ],
     [
      "der schnelle Zug",
      "der schnellere Zug",
      "der schnellste Zug"
     ],
     [
      "gute Arbeit",
      "bessere Arbeit",
      "die beste Arbeit"
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Berlin ist eine größere Stadt als Bonn.",
    "bn": "বার্লিন বনের চেয়ে বড় শহর।"
   },
   {
    "de": "Das ist der schnellste Zug nach München.",
    "bn": "এটি মিউনিখগামী সবচেয়ে দ্রুত ট্রেন।"
   },
   {
    "de": "Ich suche eine günstigere Wohnung.",
    "bn": "আমি আরও সস্তা একটি বাসা খুঁজছি।"
   },
   {
    "de": "Sie hat die beste Note in der Klasse.",
    "bn": "ক্লাসে তার নম্বর সবচেয়ে ভালো।"
   },
   {
    "de": "Wir brauchen ein größeres Zimmer.",
    "bn": "আমাদের আরও বড় একটি ঘর দরকার।"
   },
   {
    "de": "Der nächste Bus kommt in zehn Minuten.",
    "bn": "পরের বাসটি দশ মিনিটে আসবে।"
   }
  ],
  "practice": [
   {
    "q": "Das ist das ___ Haus in der Straße.",
    "options": [
     "größte",
     "größer",
     "groß"
    ],
    "answer": 0,
    "explain": "Superlativ vor Nomen: das größte Haus।"
   },
   {
    "q": "Ich suche eine ___ Wohnung.",
    "options": [
     "günstigere",
     "günstigeres",
     "günstigsten"
    ],
    "answer": 0,
    "explain": "feminin Akkusativ, ein-Artikel: eine günstigere Wohnung।"
   },
   {
    "q": "gut → besser → ___",
    "options": [
     "guteste",
     "beste",
     "besserste"
    ],
    "answer": 1,
    "explain": "gut-এর Superlativ অনিয়মিত: beste।"
   },
   {
    "q": "Er fährt mit dem ___ Zug.",
    "options": [
     "schnellsten",
     "schnellste",
     "schneller"
    ],
    "answer": 0,
    "explain": "Dativ maskulin: mit dem schnellsten Zug।"
   }
  ]
 },
 {
  "id": "b1-damit-um-zu",
  "title": "damit / um ... zu",
  "chapter": "Kapitel 5 · Umweltfreundlich?",
  "intro": [
   "উদ্দেশ্য বোঝাতে **damit** বা **um ... zu** ব্যবহার হয়। দুটোরই অর্থ: যাতে / করার জন্য।",
   "দুই অংশের কর্তা একই হলে **um ... zu + infinitive** হয়: **Ich lerne Deutsch, um in Deutschland zu arbeiten.**",
   "কর্তা আলাদা হলে **damit** হয় এবং verb শেষে যায়: **Ich spreche langsam, damit du mich verstehst.**"
  ],
  "tables": [
   {
    "title": "পার্থক্য",
    "head": [
     "গঠন",
     "কর্তা",
     "verb"
    ],
    "rows": [
     [
      "um ... zu",
      "একই কর্তা",
      "zu + infinitive শেষে"
     ],
     [
      "damit",
      "আলাদা কর্তা",
      "verb শেষে"
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Ich fahre mit dem Fahrrad, um gesund zu bleiben.",
    "bn": "সুস্থ থাকার জন্য আমি সাইকেল চালাই।"
   },
   {
    "de": "Sie lernt viel, um die Prüfung zu bestehen.",
    "bn": "পরীক্ষায় পাস করার জন্য সে অনেক পড়ে।"
   },
   {
    "de": "Ich öffne das Fenster, damit frische Luft hereinkommt.",
    "bn": "আমি জানালা খুলি, যাতে তাজা বাতাস ঢোকে।"
   },
   {
    "de": "Er spricht laut, damit alle ihn hören.",
    "bn": "সে জোরে কথা বলে, যাতে সবাই তাকে শোনে।"
   },
   {
    "de": "Wir sparen Geld, um ein Auto zu kaufen.",
    "bn": "গাড়ি কেনার জন্য আমরা টাকা জমাই।"
   },
   {
    "de": "Die Lehrerin erklärt es noch einmal, damit wir es verstehen.",
    "bn": "শিক্ষিকা আবার বোঝান, যাতে আমরা বুঝতে পারি।"
   }
  ],
  "practice": [
   {
    "q": "Ich lerne Deutsch, ___ in Deutschland zu arbeiten.",
    "options": [
     "damit",
     "um",
     "weil"
    ],
    "answer": 1,
    "explain": "একই কর্তা হলে um ... zu হয়।"
   },
   {
    "q": "Ich spreche langsam, ___ du mich verstehst.",
    "options": [
     "um",
     "damit",
     "zu"
    ],
    "answer": 1,
    "explain": "কর্তা আলাদা, তাই damit।"
   },
   {
    "q": "Er trainiert jeden Tag, um fit ___ .",
    "options": [
     "bleiben",
     "zu bleiben",
     "bleibt"
    ],
    "answer": 1,
    "explain": "um ... zu + infinitive: zu bleiben।"
   },
   {
    "q": "Sie gibt ihm Geld, ___ er ein Ticket kaufen kann.",
    "options": [
     "damit",
     "um zu",
     "weil"
    ],
    "answer": 0,
    "explain": "দ্বিতীয় অংশের কর্তা er, আলাদা, তাই damit।"
   }
  ]
 },
 {
  "id": "b1-futur1",
  "title": "Futur I: werden + Infinitiv",
  "chapter": "Kapitel 6 · Blick nach vorn",
  "intro": [
   "**Futur I** হয় **werden + infinitive** দিয়ে। ভবিষ্যতের পরিকল্পনা, প্রতিশ্রুতি বা অনুমানে এটি ব্যবহৃত হয়।",
   "দৈনন্দিন কথায় সময় উল্লেখ থাকলে Präsens দিয়েও ভবিষ্যৎ বোঝানো হয়: **Morgen fahre ich nach Berlin.**",
   "**wohl** থাকলে বর্তমান সম্পর্কে অনুমান বোঝায়: **Er wird wohl krank sein.** মানে সে সম্ভবত অসুস্থ।"
  ],
  "tables": [
   {
    "title": "werden-এর রূপ",
    "head": [
     "Person",
     "werden",
     "উদাহরণ"
    ],
    "rows": [
     [
      "ich",
      "werde",
      "Ich werde lernen."
     ],
     [
      "du",
      "wirst",
      "Du wirst lernen."
     ],
     [
      "er/sie/es",
      "wird",
      "Er wird lernen."
     ],
     [
      "wir",
      "werden",
      "Wir werden lernen."
     ],
     [
      "ihr",
      "werdet",
      "Ihr werdet lernen."
     ],
     [
      "sie/Sie",
      "werden",
      "Sie werden lernen."
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Nächstes Jahr werde ich nach Deutschland fahren.",
    "bn": "আগামী বছর আমি জার্মানিতে যাব।"
   },
   {
    "de": "Es wird morgen regnen.",
    "bn": "আগামীকাল বৃষ্টি হবে।"
   },
   {
    "de": "Wir werden dich am Bahnhof abholen.",
    "bn": "আমরা তোমাকে স্টেশন থেকে নিয়ে আসব।"
   },
   {
    "de": "Er wird wohl noch schlafen.",
    "bn": "সে সম্ভবত এখনো ঘুমাচ্ছে।"
   },
   {
    "de": "Sie wird bald eine neue Arbeit finden.",
    "bn": "সে শিগগিরই নতুন কাজ পাবে।"
   },
   {
    "de": "Du wirst die Prüfung bestimmt bestehen.",
    "bn": "তুমি নিশ্চয়ই পরীক্ষায় পাস করবে।"
   }
  ],
  "practice": [
   {
    "q": "Morgen ___ ich dich anrufen.",
    "options": [
     "werde",
     "wird",
     "werden"
    ],
    "answer": 0,
    "explain": "ich-এর সঙ্গে werde হয়।"
   },
   {
    "q": "Er ___ nächstes Jahr umziehen.",
    "options": [
     "wirst",
     "wird",
     "werdet"
    ],
    "answer": 1,
    "explain": "er-এর সঙ্গে wird হয়।"
   },
   {
    "q": "Sie ist nicht da. Sie wird ___ krank sein.",
    "options": [
     "wohl",
     "gestern",
     "schon"
    ],
    "answer": 0,
    "explain": "wohl দিয়ে অনুমান বোঝায়।"
   },
   {
    "q": "Wir ___ im Sommer verreisen.",
    "options": [
     "werden",
     "wird",
     "wirst"
    ],
    "answer": 0,
    "explain": "wir-এর সঙ্গে werden হয়।"
   }
  ]
 },
 {
  "id": "b1-n-deklination",
  "title": "n-Deklination",
  "chapter": "Kapitel 6 · Blick nach vorn",
  "intro": [
   "কিছু maskulin Nomen-এর Nominativ ছাড়া সব Kasus-এ **-n** বা **-en** যোগ হয়। এটাই **n-Deklination**।",
   "এমন শব্দ: **der Student, der Mensch, der Nachbar, der Kollege, der Kunde, der Polizist**।",
   "ব্যতিক্রম মনে রাখো: **der Herr → den/dem Herrn**, কিন্তু Genitiv-এ **des Herrn**; **der Name → des Namens**।"
  ],
  "tables": [
   {
    "title": "der Student",
    "head": [
     "Kasus",
     "Singular",
     "Plural"
    ],
    "rows": [
     [
      "Nominativ",
      "der Student",
      "die Studenten"
     ],
     [
      "Akkusativ",
      "den Studenten",
      "die Studenten"
     ],
     [
      "Dativ",
      "dem Studenten",
      "den Studenten"
     ],
     [
      "Genitiv",
      "des Studenten",
      "der Studenten"
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Ich kenne den neuen Studenten.",
    "bn": "আমি নতুন শিক্ষার্থীটিকে চিনি।"
   },
   {
    "de": "Sie hilft dem Nachbarn.",
    "bn": "সে প্রতিবেশীকে সাহায্য করে।"
   },
   {
    "de": "Das ist das Auto des Kollegen.",
    "bn": "এটি সহকর্মীর গাড়ি।"
   },
   {
    "de": "Wir sprechen mit dem Kunden.",
    "bn": "আমরা গ্রাহকের সঙ্গে কথা বলছি।"
   },
   {
    "de": "Der Polizist fragt den Menschen.",
    "bn": "পুলিশ সদস্যটি লোকটিকে জিজ্ঞেস করেন।"
   },
   {
    "de": "Kennen Sie den Herrn dort?",
    "bn": "আপনি কি ওখানের ভদ্রলোকটিকে চেনেন?"
   }
  ],
  "practice": [
   {
    "q": "Ich sehe den ___ .",
    "options": [
     "Student",
     "Studenten",
     "Students"
    ],
    "answer": 1,
    "explain": "Akkusativ-এ n-Deklination: den Studenten।"
   },
   {
    "q": "Sie hilft dem ___ .",
    "options": [
     "Nachbar",
     "Nachbarn",
     "Nachbars"
    ],
    "answer": 1,
    "explain": "Dativ-এ dem Nachbarn হয়।"
   },
   {
    "q": "Das ist die Tasche des ___ .",
    "options": [
     "Kollege",
     "Kollegen",
     "Kolleges"
    ],
    "answer": 1,
    "explain": "Genitiv-এ des Kollegen হয়।"
   },
   {
    "q": "Wir warten auf den ___ .",
    "options": [
     "Kunde",
     "Kunden",
     "Kundes"
    ],
    "answer": 1,
    "explain": "auf + Akkusativ: den Kunden।"
   }
  ]
 },
 {
  "id": "b1-relativsaetze-dativ-praeposition",
  "title": "Relativsätze: Dativ + Präposition",
  "chapter": "Kapitel 6 · Blick nach vorn",
  "intro": [
   "Relativsatz-এ Relativpronomen-এর **Genus ও Numerus** আসে আগের Nomen থেকে, কিন্তু **Kasus** ঠিক হয় Relativsatz-এর ভেতরের verb বা Präposition অনুযায়ী। যেমন **der Mann, dem ich helfe** — Mann maskulin বলে dem-এর ভিত্তি maskulin, আর helfen Dativ নেয় বলে Kasus Dativ। একইভাবে **die Frau, der ich danke**, **das Kind, dem ich ein Buch gebe**, **die Freunde, denen ich vertraue**। Plural Dativ-এ সবসময় **denen** হয়, এটি ভুলে যাওয়া সবচেয়ে সাধারণ ভুল।",
   "Präposition থাকলে তা Relativpronomen-এর **আগে** বসে এবং Kasus ঠিক করে দেয়: **mit + Dativ** → die Frau, **mit der** ich spreche; **von + Dativ** → der Mann, **von dem** ich erzählt habe; **in + Dativ** (অবস্থান) → die Stadt, **in der** ich lebe; কিন্তু **für + Akkusativ** → der Freund, **für den** ich das Geschenk kaufe। অর্থাৎ Präposition দেখলেই তার Kasus মনে করতে হবে, আগের Nomen-এর Kasus নয়।",
   "সাধারণ ভুল তিনটি: এক, আগের বাক্যের Kasus 그대로 বসানো; দুই, Präposition-কে বাক্যের শেষে রেখে দেওয়া — জার্মানে তা হয় না, Präposition Relativpronomen-এর আগেই থাকে; তিন, Dativ Plural-এ denen-এর বদলে die/den বলা। মনে রাখো: **Nomen ঠিক করে der/die/das-এর ধরন, ভেতরের verb/Präposition ঠিক করে Kasus**।"
  ],
  "tables": [
   {
    "title": "Relativpronomen",
    "head": [
     "Kasus",
     "maskulin",
     "feminin",
     "neutral",
     "Plural"
    ],
    "rows": [
     [
      "Nominativ",
      "der",
      "die",
      "das",
      "die"
     ],
     [
      "Akkusativ",
      "den",
      "die",
      "das",
      "die"
     ],
     [
      "Dativ",
      "dem",
      "der",
      "dem",
      "denen"
     ],
     [
      "Genitiv",
      "dessen",
      "deren",
      "dessen",
      "deren"
     ]
    ]
   },
   {
    "title": "Präposition + Relativpronomen",
    "head": [
     "Präposition",
     "Kasus",
     "উদাহরণ"
    ],
    "rows": [
     [
      "mit",
      "Dativ",
      "die Frau, mit der ich spreche"
     ],
     [
      "von",
      "Dativ",
      "der Mann, von dem ich spreche"
     ],
     [
      "in (অবস্থান)",
      "Dativ",
      "das Haus, in dem wir wohnen"
     ],
     [
      "für",
      "Akkusativ",
      "der Freund, für den ich koche"
     ],
     [
      "ohne",
      "Akkusativ",
      "das Handy, ohne das ich nicht leben kann"
     ],
     [
      "über",
      "Akkusativ",
      "das Thema, über das wir sprechen"
     ]
    ]
   },
   {
    "title": "কোন verb কোন Kasus নেয়",
    "head": [
     "verb",
     "Kasus",
     "Relativsatz"
    ],
    "rows": [
     [
      "helfen, danken, vertrauen",
      "Dativ",
      "der Mann, dem ich helfe"
     ],
     [
      "sehen, kennen, besuchen",
      "Akkusativ",
      "der Mann, den ich kenne"
     ],
     [
      "gehören",
      "Dativ",
      "das Buch, das mir gehört"
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Das ist der Mann, dem ich gestern geholfen habe.",
    "bn": "ইনি সেই লোক, যাকে আমি গতকাল সাহায্য করেছি।"
   },
   {
    "de": "Die Frau, der ich gedankt habe, ist meine Lehrerin.",
    "bn": "যে মহিলাকে আমি ধন্যবাদ দিয়েছি, তিনি আমার শিক্ষিকা।"
   },
   {
    "de": "Das Kind, dem sie ein Buch schenkt, freut sich.",
    "bn": "যে শিশুটিকে সে বই উপহার দিচ্ছে, সে খুশি।"
   },
   {
    "de": "Das sind die Freunde, denen ich vertraue.",
    "bn": "এরা সেই বন্ধু, যাদের আমি বিশ্বাস করি।"
   },
   {
    "de": "Die Kollegin, mit der ich arbeite, kommt aus Polen.",
    "bn": "যে সহকর্মীর সঙ্গে আমি কাজ করি, তিনি পোল্যান্ড থেকে এসেছেন।"
   },
   {
    "de": "Der Mann, von dem ich erzählt habe, wohnt hier.",
    "bn": "যে লোকটির কথা আমি বলেছিলাম, তিনি এখানে থাকেন।"
   },
   {
    "de": "Das Haus, in dem wir wohnen, ist alt.",
    "bn": "যে বাড়িতে আমরা থাকি, তা পুরোনো।"
   },
   {
    "de": "Die Stadt, in der Rafik lebt, ist groß.",
    "bn": "যে শহরে রফিক থাকে, তা বড়।"
   },
   {
    "de": "Der Freund, für den ich koche, kommt um sieben.",
    "bn": "যে বন্ধুর জন্য আমি রান্না করছি, সে সাতটায় আসবে।"
   },
   {
    "de": "Die Leute, mit denen wir gesprochen haben, waren freundlich.",
    "bn": "যাদের সঙ্গে আমরা কথা বলেছি, তারা বন্ধুসুলভ ছিল।"
   },
   {
    "de": "Das ist die Ärztin, der ich mein Problem erklärt habe.",
    "bn": "ইনি সেই ডাক্তার, যাকে আমি আমার সমস্যা বুঝিয়েছি।"
   }
  ],
  "practice": [
   {
    "q": "Das ist der Mann, ___ ich geholfen habe.",
    "options": [
     "den",
     "dem",
     "der"
    ],
    "answer": 1,
    "explain": "helfen Dativ নেয়, maskulin Dativ Relativpronomen dem।"
   },
   {
    "q": "Die Frau, mit ___ ich spreche, ist meine Chefin.",
    "options": [
     "die",
     "der",
     "den"
    ],
    "answer": 1,
    "explain": "mit + Dativ, feminin Dativ হলো der।"
   },
   {
    "q": "Das sind die Kinder, ___ ich ein Buch gebe.",
    "options": [
     "die",
     "denen",
     "den"
    ],
    "answer": 1,
    "explain": "Plural Dativ Relativpronomen হলো denen।"
   },
   {
    "q": "Die Stadt, in ___ ich lebe, ist klein.",
    "options": [
     "der",
     "die",
     "dem"
    ],
    "answer": 0,
    "explain": "অবস্থান বোঝালে in + Dativ, feminin Dativ der।"
   },
   {
    "q": "Der Freund, für ___ ich das Geschenk kaufe, hat Geburtstag.",
    "options": [
     "dem",
     "den",
     "der"
    ],
    "answer": 1,
    "explain": "für + Akkusativ, maskulin Akkusativ den।"
   },
   {
    "q": "Das Haus, in ___ wir wohnen, hat einen Garten.",
    "options": [
     "dem",
     "das",
     "den"
    ],
    "answer": 0,
    "explain": "in + Dativ, neutral Dativ dem।"
   }
  ]
 },
 {
  "id": "b1-plusquamperfekt",
  "title": "Plusquamperfekt",
  "chapter": "Kapitel 7 · Zwischenmenschliches",
  "intro": [
   "অতীতে দুটি ঘটনার মধ্যে যেটি **আগে** ঘটেছে, সেটির জন্য **Plusquamperfekt** হয়।",
   "গঠন: **hatte/war + Partizip II**। haben-verb-এ hatte, sein-verb-এ war।",
   "প্রায়ই **nachdem**-এর সঙ্গে আসে: **Nachdem er gegessen hatte, ging er spazieren.**"
  ],
  "tables": [
   {
    "title": "গঠন",
    "head": [
     "verb ধরন",
     "Plusquamperfekt",
     "উদাহরণ"
    ],
    "rows": [
     [
      "haben-verb",
      "hatte + Partizip II",
      "Er hatte schon gegessen."
     ],
     [
      "sein-verb",
      "war + Partizip II",
      "Sie war schon gegangen."
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Nachdem ich meine Hausaufgaben gemacht hatte, sah ich fern.",
    "bn": "বাড়ির কাজ শেষ করার পর আমি টিভি দেখলাম।"
   },
   {
    "de": "Er war schon gegangen, als ich ankam.",
    "bn": "আমি পৌঁছানোর আগেই সে চলে গিয়েছিল।"
   },
   {
    "de": "Wir hatten das Essen schon bestellt.",
    "bn": "আমরা আগেই খাবার অর্ডার করেছিলাম।"
   },
   {
    "de": "Sie war müde, weil sie schlecht geschlafen hatte.",
    "bn": "সে ক্লান্ত ছিল, কারণ সে খারাপ ঘুমিয়েছিল।"
   },
   {
    "de": "Nachdem der Film geendet hatte, gingen wir nach Hause.",
    "bn": "সিনেমা শেষ হওয়ার পর আমরা বাড়ি গেলাম।"
   },
   {
    "de": "Ich hatte meinen Schlüssel vergessen.",
    "bn": "আমি আমার চাবি ভুলে গিয়েছিলাম।"
   }
  ],
  "practice": [
   {
    "q": "Nachdem er gegessen ___, ging er spazieren.",
    "options": [
     "hatte",
     "hat",
     "ist"
    ],
    "answer": 0,
    "explain": "আগের ঘটনায় Plusquamperfekt: hatte gegessen।"
   },
   {
    "q": "Sie ___ schon gegangen, als ich kam.",
    "options": [
     "hatte",
     "war",
     "ist"
    ],
    "answer": 1,
    "explain": "gehen sein-verb, তাই war gegangen।"
   },
   {
    "q": "Wir ___ das Ticket schon gekauft.",
    "options": [
     "hatten",
     "waren",
     "sind"
    ],
    "answer": 0,
    "explain": "kaufen haben-verb: hatten gekauft।"
   },
   {
    "q": "Er war müde, weil er viel gearbeitet ___.",
    "options": [
     "hatte",
     "war",
     "hat"
    ],
    "answer": 0,
    "explain": "আগের কারণ বোঝাতে hatte gearbeitet।"
   }
  ]
 },
 {
  "id": "b1-temporalsaetze",
  "title": "Temporalsätze: bevor / bis / nachdem / seitdem / während",
  "chapter": "Kapitel 7 · Zwischenmenschliches",
  "intro": [
   "সময়ের সম্পর্ক বোঝাতে এই শব্দগুলো ব্যবহৃত হয় এবং সবগুলোতেই verb বাক্যের শেষে যায়।",
   "**bevor** = আগে, **bis** = পর্যন্ত, **nachdem** = পরে, **seitdem** = তখন থেকে, **während** = চলাকালীন / যখন।",
   "**nachdem**-এর পর সাধারণত এক ধাপ আগের tense হয়: মূল বাক্য Präteritum হলে nachdem-অংশে Plusquamperfekt।"
  ],
  "tables": [
   {
    "title": "অর্থ",
    "head": [
     "শব্দ",
     "অর্থ",
     "সময়ের সম্পর্ক"
    ],
    "rows": [
     [
      "bevor",
      "আগে",
      "একটি ঘটনা অন্যের আগে"
     ],
     [
      "bis",
      "পর্যন্ত",
      "শেষ সীমা"
     ],
     [
      "nachdem",
      "পরে",
      "একটি ঘটনা অন্যের পরে"
     ],
     [
      "seitdem",
      "তখন থেকে",
      "শুরু থেকে এখনো"
     ],
     [
      "während",
      "চলাকালীন",
      "একই সময়ে"
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Bevor ich schlafen gehe, lese ich ein Buch.",
    "bn": "ঘুমাতে যাওয়ার আগে আমি বই পড়ি।"
   },
   {
    "de": "Warte hier, bis ich zurückkomme.",
    "bn": "আমি ফিরে আসা পর্যন্ত এখানে অপেক্ষা করো।"
   },
   {
    "de": "Nachdem wir gegessen hatten, tranken wir Tee.",
    "bn": "খাওয়ার পর আমরা চা পান করলাম।"
   },
   {
    "de": "Seitdem er in Berlin lebt, spricht er besser Deutsch.",
    "bn": "বার্লিনে থাকা শুরু করার পর থেকে সে ভালো জার্মান বলে।"
   },
   {
    "de": "Während ich koche, hört sie Musik.",
    "bn": "আমি রান্না করার সময় সে গান শোনে।"
   },
   {
    "de": "Bevor du gehst, schließ bitte die Tür.",
    "bn": "যাওয়ার আগে দরজাটা বন্ধ করো।"
   }
  ],
  "practice": [
   {
    "q": "___ ich schlafen gehe, putze ich die Zähne.",
    "options": [
     "Bevor",
     "Bis",
     "Seitdem"
    ],
    "answer": 0,
    "explain": "আগে বোঝাতে bevor হয়।"
   },
   {
    "q": "Warte, ___ der Bus kommt.",
    "options": [
     "während",
     "bis",
     "nachdem"
    ],
    "answer": 1,
    "explain": "পর্যন্ত বোঝাতে bis হয়।"
   },
   {
    "q": "Nachdem er angekommen ___, rief er mich an.",
    "options": [
     "war",
     "ist",
     "hat"
    ],
    "answer": 0,
    "explain": "nachdem-এর পর Plusquamperfekt: war angekommen।"
   },
   {
    "q": "___ ich arbeite, höre ich keine Musik.",
    "options": [
     "Während",
     "Bis",
     "Bevor"
    ],
    "answer": 0,
    "explain": "একই সময়ে দুটি কাজ: während।"
   }
  ]
 },
 {
  "id": "b1-brauchen-zu",
  "title": "nicht / nur brauchen zu",
  "chapter": "Kapitel 8 · Gesundheit",
  "intro": [
   "**nicht brauchen zu + infinitive** মানে করার দরকার নেই। যেমন: **Du brauchst nicht zu kommen.**",
   "**nur brauchen zu** মানে শুধু করলেই হবে: **Du brauchst nur anzurufen.**",
   "trennbares Verb হলে zu মাঝখানে বসে: **aufzuräumen, anzurufen**।"
  ],
  "tables": [
   {
    "title": "গঠন",
    "head": [
     "রূপ",
     "অর্থ",
     "উদাহরণ"
    ],
    "rows": [
     [
      "nicht brauchen zu",
      "দরকার নেই",
      "Du brauchst nicht zu warten."
     ],
     [
      "nur brauchen zu",
      "শুধু করলেই হবে",
      "Du brauchst nur zu fragen."
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Du brauchst heute nicht zu arbeiten.",
    "bn": "আজ তোমার কাজ করার দরকার নেই।"
   },
   {
    "de": "Sie braucht keine Medikamente zu nehmen.",
    "bn": "তার ওষুধ খাওয়ার দরকার নেই।"
   },
   {
    "de": "Ihr braucht nur zu klingeln.",
    "bn": "তোমাদের শুধু বেল বাজালেই হবে।"
   },
   {
    "de": "Er braucht nicht früh aufzustehen.",
    "bn": "তার ভোরে ওঠার দরকার নেই।"
   },
   {
    "de": "Wir brauchen nicht zu kochen, wir gehen ins Restaurant.",
    "bn": "আমাদের রান্নার দরকার নেই, আমরা রেস্তোরাঁয় যাচ্ছি।"
   },
   {
    "de": "Du brauchst nur deinen Namen zu schreiben.",
    "bn": "তোমাকে শুধু তোমার নাম লিখলেই হবে।"
   }
  ],
  "practice": [
   {
    "q": "Du brauchst nicht ___ .",
    "options": [
     "kommen",
     "zu kommen",
     "gekommen"
    ],
    "answer": 1,
    "explain": "brauchen-এর পর zu + infinitive হয়।"
   },
   {
    "q": "Ihr braucht nur ___ .",
    "options": [
     "anzurufen",
     "anrufen zu",
     "zu anrufen"
    ],
    "answer": 0,
    "explain": "trennbares Verb-এ zu মাঝখানে: anzurufen।"
   },
   {
    "q": "Sie braucht keine Angst ___ haben.",
    "options": [
     "zu",
     "—",
     "gehabt"
    ],
    "answer": 0,
    "explain": "brauchen zu haben গঠন হয়।"
   },
   {
    "q": "কোন বাক্যের অর্থ ‘আসার দরকার নেই’?",
    "options": [
     "Du darfst nicht kommen.",
     "Du brauchst nicht zu kommen.",
     "Du kannst nicht kommen."
    ],
    "answer": 1,
    "explain": "nicht brauchen zu মানে দরকার নেই।"
   }
  ]
 },
 {
  "id": "b1-reflexivpronomen",
  "title": "Reflexivpronomen: Akkusativ / Dativ",
  "chapter": "Kapitel 8 · Gesundheit",
  "intro": [
   "কাজটি নিজের ওপর ফিরে এলে Reflexivpronomen হয়: **Ich wasche mich.**",
   "বাক্যে আরেকটি Akkusativ-বস্তু থাকলে Reflexivpronomen হয় Dativ: **Ich wasche mir die Hände.**",
   "ich/du-তে mich/mir ও dich/dir আলাদা, কিন্তু er/sie/es এবং sie (Plural)-তে দুই Kasus-এই **sich**।"
  ],
  "tables": [
   {
    "title": "Reflexivpronomen",
    "head": [
     "Person",
     "Akkusativ",
     "Dativ"
    ],
    "rows": [
     [
      "ich",
      "mich",
      "mir"
     ],
     [
      "du",
      "dich",
      "dir"
     ],
     [
      "er/sie/es",
      "sich",
      "sich"
     ],
     [
      "wir",
      "uns",
      "uns"
     ],
     [
      "ihr",
      "euch",
      "euch"
     ],
     [
      "sie/Sie",
      "sich",
      "sich"
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Ich wasche mich jeden Morgen.",
    "bn": "আমি প্রতিদিন সকালে নিজেকে ধুই / গোসল করি।"
   },
   {
    "de": "Er wäscht sich die Hände.",
    "bn": "সে তার হাত ধোয়।"
   },
   {
    "de": "Wir treffen uns um acht Uhr.",
    "bn": "আমরা আটটায় দেখা করি।"
   },
   {
    "de": "Sie kauft sich ein neues Kleid.",
    "bn": "সে নিজের জন্য নতুন পোশাক কেনে।"
   },
   {
    "de": "Freust du dich auf den Urlaub?",
    "bn": "তুমি কি ছুটির অপেক্ষায় খুশি?"
   },
   {
    "de": "Ich merke mir die neuen Wörter.",
    "bn": "আমি নতুন শব্দগুলো মনে রাখি।"
   }
  ],
  "practice": [
   {
    "q": "Ich wasche ___ die Hände.",
    "options": [
     "mich",
     "mir",
     "sich"
    ],
    "answer": 1,
    "explain": "die Hände Akkusativ, তাই Reflexivpronomen Dativ: mir।"
   },
   {
    "q": "Er wäscht ___ jeden Tag.",
    "options": [
     "ihm",
     "sich",
     "ihn"
    ],
    "answer": 1,
    "explain": "er-এর Reflexivpronomen sich।"
   },
   {
    "q": "Wir treffen ___ morgen.",
    "options": [
     "uns",
     "euch",
     "sich"
    ],
    "answer": 0,
    "explain": "wir-এর Reflexivpronomen uns।"
   },
   {
    "q": "Kaufst du ___ ein neues Handy?",
    "options": [
     "dich",
     "dir",
     "sich"
    ],
    "answer": 1,
    "explain": "ein Handy Akkusativ, তাই dir (Dativ)।"
   }
  ]
 },
 {
  "id": "b1-zweiteilige-konnektoren",
  "title": "Zweiteilige Konnektoren",
  "chapter": "Kapitel 8 · Gesundheit",
  "intro": [
   "কিছু সংযোজক জোড়ায় আসে: **sowohl ... als auch** (দুটোই), **entweder ... oder** (হয় ... নয়তো), **weder ... noch** (না ... না)।",
   "**nicht nur ... sondern auch** মানে শুধু ... নয়, ...ও। **zwar ... aber** মানে ঠিকই ... কিন্তু।",
   "entweder বাক্যের শুরুতে এলে verb দ্বিতীয় জায়গায় থাকে: **Entweder kommst du mit, oder du bleibst hier.**"
  ],
  "tables": [
   {
    "title": "জোড়া সংযোজক",
    "head": [
     "গঠন",
     "অর্থ"
    ],
    "rows": [
     [
      "sowohl ... als auch",
      "দুটোই / এবং"
     ],
     [
      "entweder ... oder",
      "হয় ... নয়তো"
     ],
     [
      "weder ... noch",
      "না ... না (কোনোটাই নয়)"
     ],
     [
      "nicht nur ... sondern auch",
      "শুধু ... নয়, ...ও"
     ],
     [
      "zwar ... aber",
      "ঠিকই ... কিন্তু"
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Er spricht sowohl Deutsch als auch Englisch.",
    "bn": "সে জার্মান ও ইংরেজি দুটোই বলে।"
   },
   {
    "de": "Entweder fahren wir mit dem Bus oder wir gehen zu Fuß.",
    "bn": "হয় আমরা বাসে যাব, নয়তো হেঁটে যাব।"
   },
   {
    "de": "Sie trinkt weder Kaffee noch Tee.",
    "bn": "সে কফিও খায় না, চাও খায় না।"
   },
   {
    "de": "Das Essen ist nicht nur lecker, sondern auch gesund.",
    "bn": "খাবারটি শুধু মজাই নয়, স্বাস্থ্যকরও।"
   },
   {
    "de": "Das Zimmer ist zwar klein, aber sehr hell.",
    "bn": "ঘরটি ছোট ঠিকই, কিন্তু খুব আলোকিত।"
   },
   {
    "de": "Ich habe weder Zeit noch Geld.",
    "bn": "আমার সময়ও নেই, টাকাও নেই।"
   }
  ],
  "practice": [
   {
    "q": "Er spricht sowohl Deutsch ___ Englisch.",
    "options": [
     "als auch",
     "oder",
     "noch"
    ],
    "answer": 0,
    "explain": "sowohl-এর জোড়া als auch।"
   },
   {
    "q": "Sie isst weder Fleisch ___ Fisch.",
    "options": [
     "als auch",
     "noch",
     "aber"
    ],
    "answer": 1,
    "explain": "weder-এর জোড়া noch।"
   },
   {
    "q": "Entweder du hilfst mir, ___ ich mache es allein.",
    "options": [
     "oder",
     "noch",
     "sondern"
    ],
    "answer": 0,
    "explain": "entweder-এর জোড়া oder।"
   },
   {
    "q": "Das ist nicht nur billig, ___ auch gut.",
    "options": [
     "sondern",
     "weder",
     "zwar"
    ],
    "answer": 0,
    "explain": "nicht nur-এর জোড়া sondern auch।"
   }
  ]
 },
 {
  "id": "b1-stellung-nicht",
  "title": "Stellung von nicht",
  "chapter": "Kapitel 9 · Kunststücke",
  "intro": [
   "**nicht** সাধারণত যেই অংশকে অস্বীকার করে, তার ঠিক আগে বসে। Adjektiv, Adverb বা Präposition-অংশের আগে: **nicht gut, nicht heute, nicht in Berlin**।",
   "Partizip, infinitive বা trennbares Verb-এর উপসর্গের আগেও nicht বসে: **Er kommt heute nicht mit.**",
   "Nomen-এর আগে সাধারণত **kein** হয়, nicht নয়: **Das ist kein Problem.** কিন্তু নির্দিষ্ট Artikel থাকলে nicht: **Das ist nicht mein Buch.**"
  ],
  "tables": [
   {
    "title": "nicht কোথায় বসে",
    "head": [
     "অংশ",
     "উদাহরণ"
    ],
    "rows": [
     [
      "Adjektiv-এর আগে",
      "Das ist nicht wichtig."
     ],
     [
      "সময়/জায়গার আগে",
      "Er kommt nicht morgen."
     ],
     [
      "Präposition-অংশের আগে",
      "Sie wohnt nicht in Berlin."
     ],
     [
      "বাক্যের শেষ অংশের আগে",
      "Ich habe ihn nicht gesehen."
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Ich verstehe das nicht.",
    "bn": "আমি এটা বুঝি না।"
   },
   {
    "de": "Er kommt heute nicht.",
    "bn": "সে আজ আসছে না।"
   },
   {
    "de": "Das ist nicht mein Handy.",
    "bn": "এটি আমার ফোন নয়।"
   },
   {
    "de": "Sie wohnt nicht mehr in Dhaka.",
    "bn": "সে আর ঢাকায় থাকে না।"
   },
   {
    "de": "Wir haben den Film nicht gesehen.",
    "bn": "আমরা সিনেমাটি দেখিনি।"
   },
   {
    "de": "Er steht am Sonntag nicht früh auf.",
    "bn": "রবিবার সে ভোরে ওঠে না।"
   }
  ],
  "practice": [
   {
    "q": "Das ist ___ Problem.",
    "options": [
     "nicht",
     "kein",
     "keine"
    ],
    "answer": 1,
    "explain": "অনির্দিষ্ট Nomen-এর অস্বীকারে kein হয়।"
   },
   {
    "q": "Er kommt heute ___ mit.",
    "options": [
     "nicht",
     "kein",
     "nichts"
    ],
    "answer": 0,
    "explain": "trennbares Verb-এর উপসর্গের আগে nicht বসে।"
   },
   {
    "q": "Sie wohnt ___ in Berlin.",
    "options": [
     "kein",
     "nicht",
     "nichts"
    ],
    "answer": 1,
    "explain": "Präposition-অংশের আগে nicht হয়।"
   },
   {
    "q": "Das ist ___ mein Buch.",
    "options": [
     "kein",
     "nicht",
     "keine"
    ],
    "answer": 1,
    "explain": "mein থাকলে nicht হয়: nicht mein Buch।"
   }
  ]
 },
 {
  "id": "b1-adjektivdeklination-ohne-artikel",
  "title": "Adjektivdeklination ohne Artikel",
  "chapter": "Kapitel 9 · Kunststücke",
  "intro": [
   "Artikel না থাকলে Adjektiv নিজেই Artikel-এর মতো ending নেয়: **guter Wein, kaltes Wasser, frische Milch**।",
   "Plural-এও একই নিয়ম: **neue Bücher, alte Häuser**।",
   "শুধু Genitiv maskulin/neutral-এ ending হয় **-en**: **trotz kalten Wetters**।"
  ],
  "tables": [
   {
    "title": "Ending (Artikel ছাড়া)",
    "head": [
     "Kasus",
     "maskulin",
     "feminin",
     "neutral",
     "Plural"
    ],
    "rows": [
     [
      "Nominativ",
      "guter Wein",
      "frische Milch",
      "kaltes Wasser",
      "neue Bücher"
     ],
     [
      "Akkusativ",
      "guten Wein",
      "frische Milch",
      "kaltes Wasser",
      "neue Bücher"
     ],
     [
      "Dativ",
      "gutem Wein",
      "frischer Milch",
      "kaltem Wasser",
      "neuen Büchern"
     ],
     [
      "Genitiv",
      "guten Weins",
      "frischer Milch",
      "kalten Wassers",
      "neuer Bücher"
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Ich trinke gern kaltes Wasser.",
    "bn": "আমি ঠান্ডা পানি পান করতে পছন্দ করি।"
   },
   {
    "de": "Frisches Brot schmeckt gut.",
    "bn": "তাজা রুটি খেতে ভালো লাগে।"
   },
   {
    "de": "Sie kauft neue Bücher.",
    "bn": "সে নতুন বই কেনে।"
   },
   {
    "de": "Mit gutem Essen beginnt ein schöner Abend.",
    "bn": "ভালো খাবার দিয়ে সুন্দর সন্ধ্যা শুরু হয়।"
   },
   {
    "de": "Er mag starke Musik.",
    "bn": "সে জোরালো গান পছন্দ করে।"
   },
   {
    "de": "Trotz schlechten Wetters gehen wir spazieren.",
    "bn": "খারাপ আবহাওয়া সত্ত্বেও আমরা হাঁটতে যাই।"
   }
  ],
  "practice": [
   {
    "q": "Ich möchte ___ Wasser.",
    "options": [
     "kaltes",
     "kalter",
     "kalten"
    ],
    "answer": 0,
    "explain": "neutral Akkusativ, Artikel ছাড়া: kaltes Wasser।"
   },
   {
    "q": "___ Wein ist teuer.",
    "options": [
     "Guter",
     "Gutes",
     "Gute"
    ],
    "answer": 0,
    "explain": "maskulin Nominativ: guter Wein।"
   },
   {
    "q": "Sie trinkt Kaffee mit ___ Milch.",
    "options": [
     "frischer",
     "frische",
     "frischem"
    ],
    "answer": 0,
    "explain": "mit + Dativ feminin: mit frischer Milch।"
   },
   {
    "q": "Er kauft ___ Bücher.",
    "options": [
     "neue",
     "neuen",
     "neuer"
    ],
    "answer": 0,
    "explain": "Plural Akkusativ, Artikel ছাড়া: neue Bücher।"
   }
  ]
 },
 {
  "id": "b1-passiv",
  "title": "Passiv: Präsens / Präteritum / Perfekt",
  "chapter": "Kapitel 10 · Miteinander",
  "intro": [
   "**Passiv**-এ কাজটি গুরুত্বপূর্ণ, কে করছে তা নয়। গঠন: **werden + Partizip II**।",
   "Präsens: **wird gebaut**, Präteritum: **wurde gebaut**, Perfekt: **ist gebaut worden**। মনে রাখো, Perfekt-এ geworden নয়, **worden** হয়।",
   "কাজটি কে করেছে বলতে চাইলে **von + Dativ** হয়: **Das Haus wurde von einer Firma gebaut.**"
  ],
  "tables": [
   {
    "title": "Passiv-এর রূপ",
    "head": [
     "সময়",
     "গঠন",
     "উদাহরণ"
    ],
    "rows": [
     [
      "Präsens",
      "wird + Partizip II",
      "Das Haus wird gebaut."
     ],
     [
      "Präteritum",
      "wurde + Partizip II",
      "Das Haus wurde gebaut."
     ],
     [
      "Perfekt",
      "ist + Partizip II + worden",
      "Das Haus ist gebaut worden."
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Das Zimmer wird jeden Tag geputzt.",
    "bn": "ঘরটি প্রতিদিন পরিষ্কার করা হয়।"
   },
   {
    "de": "Die Brücke wurde 1990 gebaut.",
    "bn": "সেতুটি ১৯৯০ সালে তৈরি করা হয়েছিল।"
   },
   {
    "de": "Der Brief ist schon geschrieben worden.",
    "bn": "চিঠিটি ইতিমধ্যে লেখা হয়ে গেছে।"
   },
   {
    "de": "Hier wird Deutsch gesprochen.",
    "bn": "এখানে জার্মান বলা হয়।"
   },
   {
    "de": "Das Auto wurde von einem Mechaniker repariert.",
    "bn": "গাড়িটি একজন মেকানিক দ্বারা মেরামত করা হয়েছিল।"
   },
   {
    "de": "Die Fenster werden geöffnet.",
    "bn": "জানালাগুলো খোলা হচ্ছে।"
   }
  ],
  "practice": [
   {
    "q": "Das Haus ___ gerade gebaut.",
    "options": [
     "wird",
     "ist",
     "hat"
    ],
    "answer": 0,
    "explain": "Passiv Präsens: wird gebaut।"
   },
   {
    "q": "Die Schule ___ letztes Jahr gebaut.",
    "options": [
     "wird",
     "wurde",
     "worden"
    ],
    "answer": 1,
    "explain": "Passiv Präteritum: wurde gebaut।"
   },
   {
    "q": "Der Brief ist schon geschrieben ___ .",
    "options": [
     "geworden",
     "worden",
     "werden"
    ],
    "answer": 1,
    "explain": "Passiv Perfekt-এ worden হয়।"
   },
   {
    "q": "Das Essen wird ___ meiner Mutter gekocht.",
    "options": [
     "von",
     "mit",
     "durch den"
    ],
    "answer": 0,
    "explain": "কাজ যে করেছে: von + Dativ।"
   }
  ]
 },
 {
  "id": "b1-passiv-modal",
  "title": "Passiv mit Modalverb",
  "chapter": "Kapitel 10 · Miteinander",
  "intro": [
   "Modalverb থাকলে Passiv-এর গঠন: **Modalverb + Partizip II + werden**। যেমন: **Das Auto muss repariert werden.**",
   "অতীতে Modalverb-এর Präteritum হয়: **Das musste gemacht werden.**",
   "Modalverb দ্বিতীয় জায়গায় থাকে, আর Partizip II ও werden বাক্যের শেষে যায়।"
  ],
  "tables": [
   {
    "title": "গঠন",
    "head": [
     "সময়",
     "উদাহরণ",
     "অর্থ"
    ],
    "rows": [
     [
      "Präsens",
      "Das muss gemacht werden.",
      "এটা করা উচিত/করতেই হবে।"
     ],
     [
      "Präteritum",
      "Das musste gemacht werden.",
      "এটা করতে হয়েছিল।"
     ],
     [
      "Präsens",
      "Hier darf nicht geraucht werden.",
      "এখানে ধূমপান করা যাবে না।"
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Das Fahrrad muss repariert werden.",
    "bn": "সাইকেলটি মেরামত করতে হবে।"
   },
   {
    "de": "Die Hausaufgaben müssen heute gemacht werden.",
    "bn": "বাড়ির কাজ আজই করতে হবে।"
   },
   {
    "de": "Hier darf nicht geparkt werden.",
    "bn": "এখানে পার্ক করা যাবে না।"
   },
   {
    "de": "Der Text soll übersetzt werden.",
    "bn": "লেখাটি অনুবাদ করা উচিত।"
   },
   {
    "de": "Das Problem konnte schnell gelöst werden.",
    "bn": "সমস্যাটি দ্রুত সমাধান করা গিয়েছিল।"
   },
   {
    "de": "Die Tickets können online gekauft werden.",
    "bn": "টিকিট অনলাইনে কেনা যায়।"
   }
  ],
  "practice": [
   {
    "q": "Das Auto muss repariert ___ .",
    "options": [
     "werden",
     "wird",
     "worden"
    ],
    "answer": 0,
    "explain": "Modalverb + Partizip II + werden হয়।"
   },
   {
    "q": "Hier ___ nicht geraucht werden.",
    "options": [
     "darf",
     "dürfen",
     "gedurft"
    ],
    "answer": 0,
    "explain": "Modalverb দ্বিতীয় জায়গায়: darf।"
   },
   {
    "q": "Die Arbeit musste gestern gemacht ___ .",
    "options": [
     "werden",
     "wurde",
     "worden"
    ],
    "answer": 0,
    "explain": "শেষে Partizip II + werden থাকে।"
   },
   {
    "q": "Die Bücher können hier ___ werden.",
    "options": [
     "kaufen",
     "gekauft",
     "kauft"
    ],
    "answer": 1,
    "explain": "Passiv-এ Partizip II হয়: gekauft।"
   }
  ]
 },
 {
  "id": "b1-artikel-als-pronomen",
  "title": "Artikel als Pronomen + irgendein-",
  "chapter": "Kapitel 11 · Stadt, Land, Fluss",
  "intro": [
   "নির্দিষ্ট Artikel একা দাঁড়িয়ে Pronomen-এর কাজ করতে পারে: **Welches Buch nimmst du? — Das da.**",
   "মানুষ বা জিনিসের দিকে ইশারা করে বলা যায়: **Der ist neu. Den kenne ich.**",
   "**irgendein-** মানে কোনো একটি (অনির্দিষ্ট): irgendein Mann, irgendeine Frau, irgendein Kind। একইভাবে **irgendetwas, irgendwo, irgendwann**।"
  ],
  "tables": [
   {
    "title": "Artikel als Pronomen",
    "head": [
     "Kasus",
     "maskulin",
     "feminin",
     "neutral",
     "Plural"
    ],
    "rows": [
     [
      "Nominativ",
      "der",
      "die",
      "das",
      "die"
     ],
     [
      "Akkusativ",
      "den",
      "die",
      "das",
      "die"
     ],
     [
      "Dativ",
      "dem",
      "der",
      "dem",
      "denen"
     ]
    ]
   },
   {
    "title": "irgend-",
    "head": [
     "শব্দ",
     "অর্থ"
    ],
    "rows": [
     [
      "irgendein Mann",
      "কোনো একজন লোক"
     ],
     [
      "irgendetwas",
      "কিছু একটা"
     ],
     [
      "irgendwo",
      "কোথাও"
     ],
     [
      "irgendwann",
      "কখনো / কোনো এক সময়"
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Welcher Stuhl ist frei? — Der da ist frei.",
    "bn": "কোন চেয়ারটি খালি? — ওইটি খালি।"
   },
   {
    "de": "Kennst du den Mann? — Ja, den kenne ich.",
    "bn": "তুমি কি লোকটিকে চেনো? — হ্যাঁ, তাকে চিনি।"
   },
   {
    "de": "Irgendein Kind hat das Fenster geöffnet.",
    "bn": "কোনো একটি শিশু জানালাটি খুলেছে।"
   },
   {
    "de": "Hast du irgendeine Idee?",
    "bn": "তোমার কি কোনো ধারণা আছে?"
   },
   {
    "de": "Ich habe irgendetwas vergessen.",
    "bn": "আমি কিছু একটা ভুলে গেছি।"
   },
   {
    "de": "Wir treffen uns irgendwann nächste Woche.",
    "bn": "আগামী সপ্তাহে কোনো এক সময় আমরা দেখা করব।"
   }
  ],
  "practice": [
   {
    "q": "Welches Buch nimmst du? — ___ da.",
    "options": [
     "Das",
     "Der",
     "Den"
    ],
    "answer": 0,
    "explain": "das Buch neutral, তাই das da।"
   },
   {
    "q": "Kennst du die Frau? — Ja, ___ kenne ich.",
    "options": [
     "die",
     "der",
     "das"
    ],
    "answer": 0,
    "explain": "feminin Akkusativ Pronomen: die।"
   },
   {
    "q": "___ Mann hat angerufen.",
    "options": [
     "Irgendein",
     "Irgendeine",
     "Irgendetwas"
    ],
    "answer": 0,
    "explain": "maskulin Nominativ: irgendein Mann।"
   },
   {
    "q": "Ich habe ___ vergessen.",
    "options": [
     "irgendwo",
     "irgendetwas",
     "irgendwann"
    ],
    "answer": 1,
    "explain": "জিনিস বোঝাতে irgendetwas হয়।"
   }
  ]
 },
 {
  "id": "b1-adjektive-als-nomen",
  "title": "Adjektive als Nomen",
  "chapter": "Kapitel 11 · Stadt, Land, Fluss",
  "intro": [
   "Adjektiv বা Partizip Nomen হিসেবে ব্যবহার হলে বড় হাতের হয়, কিন্তু ending Adjektiv-এর মতোই থাকে: **der Kranke, ein Kranker, die Kranken**।",
   "মানুষ বোঝালে maskulin/feminin অনুযায়ী রূপ হয়: **der Deutsche, die Deutsche**।",
   "neutral রূপে বিমূর্ত অর্থ হয়: **das Gute, alles Neue, nichts Besonderes**।"
  ],
  "tables": [
   {
    "title": "উদাহরণ",
    "head": [
     "রূপ",
     "maskulin",
     "feminin",
     "Plural"
    ],
    "rows": [
     [
      "bestimmter Artikel",
      "der Kranke",
      "die Kranke",
      "die Kranken"
     ],
     [
      "unbestimmter Artikel",
      "ein Kranker",
      "eine Kranke",
      "—"
     ],
     [
      "ohne Artikel",
      "—",
      "—",
      "Kranke"
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Der Kranke muss im Bett bleiben.",
    "bn": "অসুস্থ ব্যক্তিকে বিছানায় থাকতে হবে।"
   },
   {
    "de": "Ein Fremder hat nach dir gefragt.",
    "bn": "একজন অপরিচিত ব্যক্তি তোমার খোঁজ করেছে।"
   },
   {
    "de": "Die Jugendlichen treffen sich im Park.",
    "bn": "তরুণরা পার্কে মিলিত হয়।"
   },
   {
    "de": "Ich wünsche dir alles Gute!",
    "bn": "তোমার জন্য সব ভালো কামনা করি!"
   },
   {
    "de": "Das ist nichts Neues für mich.",
    "bn": "এটা আমার জন্য নতুন কিছু নয়।"
   },
   {
    "de": "Sie hilft den Armen in ihrer Stadt.",
    "bn": "সে তার শহরের গরিবদের সাহায্য করে।"
   }
  ],
  "practice": [
   {
    "q": "___ muss zum Arzt gehen.",
    "options": [
     "Der Kranke",
     "Der Krank",
     "Krank der"
    ],
    "answer": 0,
    "explain": "Adjektiv als Nomen বড় হাতের: der Kranke।"
   },
   {
    "q": "Ein ___ hat mich gefragt.",
    "options": [
     "Fremder",
     "Fremde",
     "Fremden"
    ],
    "answer": 0,
    "explain": "maskulin Nominativ, ein-এর পর -er: ein Fremder।"
   },
   {
    "q": "Ich wünsche dir alles ___ !",
    "options": [
     "Gute",
     "Guter",
     "Guten"
    ],
    "answer": 0,
    "explain": "alles-এর পর neutral রূপ: alles Gute।"
   },
   {
    "q": "Sie spricht mit den ___ .",
    "options": [
     "Jugendlichen",
     "Jugendliche",
     "Jugendlicher"
    ],
    "answer": 0,
    "explain": "Dativ Plural: den Jugendlichen।"
   }
  ]
 },
 {
  "id": "b1-relativ-was-wo",
  "title": "Relativsätze: was / wo",
  "chapter": "Kapitel 11 · Stadt, Land, Fluss",
  "intro": [
   "**alles, etwas, nichts, viel**-এর পর Relativpronomen হয় **was**: **Alles, was er sagt, ist wahr.**",
   "Superlativ-এর পরেও was হয়: **Das Beste, was ich kenne, ist ...**",
   "জায়গা বোঝালে **wo** ব্যবহার করা যায়: **Die Stadt, wo ich geboren bin, ist klein.**"
  ],
  "tables": [
   {
    "title": "was / wo কখন",
    "head": [
     "আগের শব্দ",
     "Relativpronomen",
     "উদাহরণ"
    ],
    "rows": [
     [
      "alles / etwas / nichts",
      "was",
      "nichts, was ich weiß"
     ],
     [
      "Superlativ",
      "was",
      "das Schönste, was es gibt"
     ],
     [
      "জায়গা",
      "wo",
      "das Dorf, wo ich lebe"
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Alles, was du sagst, verstehe ich.",
    "bn": "তুমি যা বলো, সব আমি বুঝি।"
   },
   {
    "de": "Das ist das Beste, was ich je gegessen habe.",
    "bn": "এটি সবচেয়ে ভালো খাবার, যা আমি কখনো খেয়েছি।"
   },
   {
    "de": "Die Stadt, wo Rafik geboren ist, liegt am Fluss.",
    "bn": "যে শহরে রফিকের জন্ম, তা নদীর পাশে।"
   },
   {
    "de": "Er erzählt etwas, was niemand glaubt.",
    "bn": "সে এমন কিছু বলে, যা কেউ বিশ্বাস করে না।"
   },
   {
    "de": "Das Hotel, wo wir übernachtet haben, war günstig.",
    "bn": "যে হোটেলে আমরা রাত কাটিয়েছি, তা সস্তা ছিল।"
   },
   {
    "de": "Ich weiß nichts, was dir helfen könnte.",
    "bn": "আমি এমন কিছু জানি না, যা তোমাকে সাহায্য করতে পারে।"
   }
  ],
  "practice": [
   {
    "q": "Alles, ___ er sagt, ist interessant.",
    "options": [
     "was",
     "das",
     "wo"
    ],
    "answer": 0,
    "explain": "alles-এর পর was হয়।"
   },
   {
    "q": "Die Stadt, ___ ich lebe, ist groß.",
    "options": [
     "was",
     "wo",
     "die"
    ],
    "answer": 1,
    "explain": "জায়গা বোঝাতে wo ব্যবহার করা যায়।"
   },
   {
    "q": "Das ist das Schönste, ___ ich gesehen habe.",
    "options": [
     "was",
     "wo",
     "der"
    ],
    "answer": 0,
    "explain": "Superlativ-এর পর was হয়।"
   },
   {
    "q": "Er sagt etwas, ___ ich nicht verstehe.",
    "options": [
     "wo",
     "was",
     "dem"
    ],
    "answer": 1,
    "explain": "etwas-এর পর was হয়।"
   }
  ]
 },
 {
  "id": "b1-je-desto",
  "title": "je ... desto / umso",
  "chapter": "Kapitel 12 · Geld regiert die Welt?",
  "intro": [
   "**je ... desto** দিয়ে বোঝায় একটি বাড়লে অন্যটিও বাড়ে বা কমে: **Je mehr ich übe, desto besser spreche ich.**",
   "দুই অংশেই Komparativ থাকে। je-অংশে verb শেষে, desto-অংশে verb দ্বিতীয় জায়গায়।",
   "desto-এর বদলে **umso**-ও বলা যায়, অর্থ একই।"
  ],
  "tables": [
   {
    "title": "গঠন",
    "head": [
     "je-অংশ",
     "desto-অংশ"
    ],
    "rows": [
     [
      "Je mehr ich lerne,",
      "desto besser werde ich."
     ],
     [
      "Je früher wir gehen,",
      "desto früher kommen wir an."
     ],
     [
      "Je teurer das Auto ist,",
      "umso weniger kaufe ich es."
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Je mehr du übst, desto besser sprichst du Deutsch.",
    "bn": "তুমি যত বেশি অনুশীলন করবে, তত ভালো জার্মান বলবে।"
   },
   {
    "de": "Je früher wir losfahren, desto früher sind wir da.",
    "bn": "আমরা যত আগে রওনা হব, তত আগে পৌঁছাব।"
   },
   {
    "de": "Je länger ich warte, desto nervöser werde ich.",
    "bn": "আমি যত বেশি অপেক্ষা করি, তত বেশি অস্থির হই।"
   },
   {
    "de": "Je mehr Geld er verdient, umso mehr gibt er aus.",
    "bn": "সে যত বেশি টাকা আয় করে, তত বেশি খরচ করে।"
   },
   {
    "de": "Je kälter es wird, desto dicker ziehe ich mich an.",
    "bn": "যত ঠান্ডা হয়, তত মোটা পোশাক পরি।"
   },
   {
    "de": "Je öfter ich das Wort höre, desto besser merke ich es mir.",
    "bn": "শব্দটি যত বেশি শুনি, তত ভালো মনে থাকে।"
   }
  ],
  "practice": [
   {
    "q": "Je mehr ich lerne, ___ besser werde ich.",
    "options": [
     "desto",
     "weil",
     "obwohl"
    ],
    "answer": 0,
    "explain": "je-এর জোড়া desto বা umso।"
   },
   {
    "q": "Je früher wir gehen, desto früher ___ wir an.",
    "options": [
     "kommen",
     "ankommen",
     "gekommen"
    ],
    "answer": 0,
    "explain": "desto-অংশে verb দ্বিতীয় জায়গায়: kommen wir an।"
   },
   {
    "q": "Je ___ du übst, desto besser sprichst du.",
    "options": [
     "mehr",
     "viel",
     "meiste"
    ],
    "answer": 0,
    "explain": "Komparativ লাগবে: je mehr।"
   },
   {
    "q": "Je länger der Film dauert, ___ müder werde ich.",
    "options": [
     "umso",
     "je",
     "als"
    ],
    "answer": 0,
    "explain": "desto-এর বদলে umso হয়।"
   }
  ]
 },
 {
  "id": "b1-partizip-als-adjektiv",
  "title": "Partizip I / II als Adjektiv",
  "chapter": "Kapitel 12 · Geld regiert die Welt?",
  "intro": [
   "**Partizip I** হয় infinitive + **-d** দিয়ে এবং চলমান কাজ বোঝায়: **das lachende Kind** মানে হাসতে থাকা শিশু।",
   "**Partizip II** Adjektiv হলে শেষ হয়ে যাওয়া বা Passiv অর্থ বোঝায়: **das geöffnete Fenster** মানে খোলা জানালা।",
   "দুটোতেই Nomen-এর আগে সাধারণ Adjektiv ending যোগ হয়।"
  ],
  "tables": [
   {
    "title": "Partizip I বনাম II",
    "head": [
     "রূপ",
     "গঠন",
     "অর্থ",
     "উদাহরণ"
    ],
    "rows": [
     [
      "Partizip I",
      "infinitive + d",
      "চলমান, সক্রিয়",
      "der spielende Hund"
     ],
     [
      "Partizip II",
      "Partizip II",
      "শেষ / Passiv",
      "das gekochte Ei"
     ]
    ]
   }
  ],
  "examples": [
   {
    "de": "Das lachende Kind spielt im Garten.",
    "bn": "হাসতে থাকা শিশুটি বাগানে খেলছে।"
   },
   {
    "de": "Die geöffnete Tür ist aus Holz.",
    "bn": "খোলা দরজাটি কাঠের।"
   },
   {
    "de": "Der bellende Hund ist laut.",
    "bn": "ঘেউ ঘেউ করতে থাকা কুকুরটি জোরে শব্দ করছে।"
   },
   {
    "de": "Ich esse gern gekochte Eier.",
    "bn": "আমি সেদ্ধ ডিম খেতে পছন্দ করি।"
   },
   {
    "de": "Die arbeitenden Menschen sind müde.",
    "bn": "কাজ করতে থাকা মানুষগুলো ক্লান্ত।"
   },
   {
    "de": "Das geschriebene Wort bleibt.",
    "bn": "লেখা শব্দ থেকে যায়।"
   }
  ],
  "practice": [
   {
    "q": "Das ___ Kind lacht.",
    "options": [
     "lachende",
     "gelachte",
     "lachen"
    ],
    "answer": 0,
    "explain": "চলমান কাজে Partizip I: lachende।"
   },
   {
    "q": "Die ___ Tür ist offen.",
    "options": [
     "öffnende",
     "geöffnete",
     "öffnen"
    ],
    "answer": 1,
    "explain": "শেষ হওয়া অবস্থায় Partizip II: geöffnete।"
   },
   {
    "q": "Ich mag ___ Eier.",
    "options": [
     "gekochte",
     "kochende",
     "kochen"
    ],
    "answer": 0,
    "explain": "সেদ্ধ ডিম: gekochte Eier।"
   },
   {
    "q": "Der ___ Mann liest Zeitung.",
    "options": [
     "sitzende",
     "gesessene",
     "sitzen"
    ],
    "answer": 0,
    "explain": "বসে থাকা চলমান অবস্থা: sitzende।"
   }
  ]
 }
];

// Extra practice questions: each topic's bank totals 14 questions;
// app.js samples 4 at random per attempt (options shuffled), so
// practice restarts fresh and is never the same twice.
const PRACTICE_BANK_A1 = {
  "w-fragen-sein": [
    { q: "___ beginnt der Kurs? — Um neun Uhr. (কখন)", options: ["Wann", "Wo", "Wer"], answer: 0, explain: "সময় জানতে চাইলে wann: Wann beginnt der Kurs?" },
    { q: "___ wohnt deine Schwester? — In Khulna. (কোথায়)", options: ["Was", "Wo", "Wie"], answer: 1, explain: "জায়গা জানতে চাইলে wo: Wo wohnt deine Schwester?" },
    { q: "Ihr ___ neu hier, oder?", options: ["sind", "ist", "seid"], answer: 2, explain: "ihr-এর সাথে sein-এর রূপ seid: Ihr seid neu hier." },
    { q: "Frau Ahmed, ___ Sie Lehrerin? (আপনি)", options: ["Sind", "Seid", "Bist"], answer: 0, explain: "Sie (আপনি)-এর সাথে sind: Sind Sie Lehrerin?" },
    { q: "কোন বাক্যটা ঠিক?", options: ["Woher du kommst?", "Woher kommst du?", "Kommst woher du?"], answer: 1, explain: "W-Frage-তে প্রথমে প্রশ্নের শব্দ, তারপর verb: Woher kommst du?" },
    { q: "“Was machst du?” মানে কী?", options: ["তুমি কোথায় থাকো?", "তুমি কে?", "তুমি কী করো?"], answer: 2, explain: "was মানে কী, machst মানে করো: তুমি কী করো?" },
    { q: "Wer ist das? — ___", options: ["Das ist mein Bruder.", "Ich bin gut.", "Aus Dhaka."], answer: 0, explain: "wer দিয়ে মানুষ কে জানতে চাওয়া হয়: Das ist mein Bruder." },
    { q: "Wie geht es dir? — ___", options: ["Ich heiße Rafik.", "Mir geht es gut.", "Ich wohne hier."], answer: 1, explain: "কেমন আছো জিজ্ঞেস করলে উত্তর: Mir geht es gut." },
    { q: "Warum lernst du Deutsch? — ___", options: ["Um neun Uhr.", "In der Schule.", "Ich möchte in Berlin arbeiten."], answer: 2, explain: "warum মানে কেন, তাই উত্তরে কারণ থাকবে: Ich möchte in Berlin arbeiten." },
    { q: "Wir ___ heute zu Hause. (আমরা আছি)", options: ["sind", "seid", "bin"], answer: 0, explain: "wir-এর সাথে sind: Wir sind heute zu Hause." },
  ],
  "personalpronomen-praesens": [
    { q: "Ich ___ heute meine Hausaufgaben. (machen)", options: ["machst", "mache", "macht"], answer: 1, explain: "ich-এর ending -e: ich mache।" },
    { q: "Ihr ___ am Samstag Fußball. (spielen)", options: ["spielt", "spiele", "spielen"], answer: 0, explain: "ihr-এর ending -t: ihr spielt।" },
    { q: "Sie (তারা) ___ in einer Bank. (arbeiten)", options: ["arbeitet", "arbeitest", "arbeiten"], answer: 2, explain: "sie (তারা)-এর ending -en: sie arbeiten।" },
    { q: "Du ___ morgen nach Dhaka. (fahren)", options: ["fahrst", "fährst", "fahrt"], answer: 1, explain: "fahren-এ du-এর রূপে a → ä হয়: du fährst।" },
    { q: "Er ___ gern Reis. (essen)", options: ["isst", "esst", "esse"], answer: 0, explain: "essen-এ e → i হয়: er isst।" },
    { q: "Du ___ jeden Tag die Zeitung. (lesen)", options: ["lest", "lese", "liest"], answer: 2, explain: "lesen-এ e → ie হয়: du liest।" },
    { q: "Ich ___ ein bisschen Deutsch. (sprechen)", options: ["sprichst", "spreche", "spricht"], answer: 1, explain: "vowel বদল শুধু du আর er/sie/es-এ; ich spreche-তে বদল হয় না।" },
    { q: "Maria wohnt hier. ___ lernt Deutsch. (সে, মেয়ে)", options: ["Sie", "Er", "Es"], answer: 0, explain: "Maria মেয়ে, তাই pronoun sie: Sie lernt Deutsch." },
    { q: "কোন বাক্যটা ঠিক?", options: ["Wir lernt Deutsch.", "Wir lernen Deutsch.", "Wir lerne Deutsch."], answer: 1, explain: "wir-এর ending -en: Wir lernen Deutsch." },
    { q: "Du ___ den Lehrer gut. (sehen)", options: ["sehe", "seht", "siehst"], answer: 2, explain: "sehen-এ e → ie হয়: du siehst।" },
  ],
  "artikel-plural": [
    { q: "___ Tisch ist groß.", options: ["Der", "Die", "Das"], answer: 0, explain: "Tisch-এর article der: der Tisch।" },
    { q: "___ Lampe ist neu.", options: ["Der", "Das", "Die"], answer: 2, explain: "Lampe-এর article die: die Lampe।" },
    { q: "___ Fenster ist offen.", options: ["Die", "Das", "Der"], answer: 1, explain: "Fenster-এর article das: das Fenster।" },
    { q: "Plural: das Buch → ___", options: ["die Bücher", "die Buchs", "die Buchen"], answer: 0, explain: "Buch-এর plural die Bücher (-er আর umlaut)।" },
    { q: "Plural: die Frau → ___", options: ["die Fraus", "die Frauen", "die Fräuen"], answer: 1, explain: "Frau-এর plural die Frauen (-en)।" },
    { q: "Plural: der Lehrer → ___", options: ["die Lehrers", "die Lehreren", "die Lehrer"], answer: 2, explain: "Lehrer-এর plural-এ কোনো বদল হয় না: die Lehrer।" },
    { q: "Plural: die Stadt → ___", options: ["die Städte", "die Stadten", "die Stadts"], answer: 0, explain: "Stadt-এর plural die Städte (-e আর umlaut)।" },
    { q: "Plural: das Kind → ___", options: ["die Kinds", "die Kinder", "die Kindes"], answer: 1, explain: "Kind-এর plural die Kinder (-er)।" },
    { q: "কোনটা ঠিক? (কুকুরটা ছোট)", options: ["Die Hund ist klein.", "Das Hund ist klein.", "Der Hund ist klein."], answer: 2, explain: "Hund-এর article der: Der Hund ist klein." },
    { q: "Plural: der Apfel → ___", options: ["die Äpfel", "die Apfels", "die Apfelen"], answer: 0, explain: "Apfel-এর plural die Äpfel (শুধু umlaut আসে)।" },
  ],
  "artikel-alle-typen": [
    { q: "Das ist ___ Auto. (ein, das Auto)", options: ["einen", "ein", "eine"], answer: 1, explain: "Auto neutrum, Nominativ-এ ein Auto।" },
    { q: "Ich kaufe ___ Lampe. (ein, die Lampe, Akkusativ)", options: ["eine", "einen", "einem"], answer: 0, explain: "Lampe feminin, Akkusativ-এও eine থাকে।" },
    { q: "Er hilft ___ Frau. (die Frau, Dativ)", options: ["die", "den", "der"], answer: 2, explain: "Feminin Dativ-এ die → der: Er hilft der Frau." },
    { q: "Ich spreche mit ___ Lehrer. (der Lehrer, Dativ)", options: ["den", "dem", "der"], answer: 1, explain: "Maskulin Dativ dem: mit dem Lehrer।" },
    { q: "___ Mann ist mein Vater. (এই লোকটা)", options: ["Dieses", "Diese", "Dieser"], answer: 2, explain: "Mann maskulin, Nominativ: Dieser Mann ...।" },
    { q: "Ich nehme ___ Bus. (এই বাসটা, der Bus, Akkusativ)", options: ["diesen", "dieser", "diesem"], answer: 0, explain: "Maskulin Akkusativ-এ diesen: Ich nehme diesen Bus." },
    { q: "___ Tasche ist deine? — Die rote. (কোন ব্যাগটা, die Tasche)", options: ["Welcher", "Welche", "Welchen"], answer: 1, explain: "Tasche feminin, Nominativ: Welche Tasche ...?" },
    { q: "Wir treffen uns ___ Montag. (an + dem)", options: ["im", "vom", "am"], answer: 2, explain: "an + dem = am: am Montag।" },
    { q: "Ich komme gerade ___ Büro. (von + dem, das Büro)", options: ["vom", "zum", "beim"], answer: 0, explain: "von + dem = vom: Ich komme vom Büro." },
    { q: "Sie hat ___ Bruder. (kein, der Bruder, Akkusativ)", options: ["kein", "keinen", "keinem"], answer: 1, explain: "Maskulin Akkusativ-এ keinen: Sie hat keinen Bruder." },
  ],
  "pronomen-tabelle": [
    { q: "Kannst du ___ helfen? (আমাকে)", options: ["mich", "mir", "ich"], answer: 1, explain: "helfen Dativ verb, তাই mir: Kannst du mir helfen?" },
    { q: "Ich kenne ___ gut. (তাকে, ছেলেকে)", options: ["ihn", "ihm", "er"], answer: 0, explain: "kennen-এর object Akkusativ: Ich kenne ihn." },
    { q: "Das Geschenk ist für ___. (তোমার জন্য)", options: ["dir", "du", "dich"], answer: 2, explain: "für-এর পরে Akkusativ: für dich।" },
    { q: "Wir geben ___ das Buch. (তাকে, মেয়েকে)", options: ["sie", "ihr", "ihre"], answer: 1, explain: "geben-এ যাকে দেওয়া হয় সে Dativ: Wir geben ihr das Buch." },
    { q: "Das ist ___ Tasche. (তার, মেয়ের)", options: ["ihre", "sein", "eure"], answer: 0, explain: "sie (মেয়ে)-এর possessive ihr, Tasche feminin বলে ihre Tasche।" },
    { q: "Sie (তারা) kommen mit ___. (আমাদের সাথে)", options: ["wir", "uns", "unser"], answer: 1, explain: "mit-এর পরে Dativ, wir-এর Dativ uns: mit uns।" },
    { q: "Ich sehe ___ jeden Tag. (আপনাকে)", options: ["Ihnen", "Sie", "Ihr"], answer: 1, explain: "sehen-এর object Akkusativ, Sie-এর Akkusativ-ও Sie: Ich sehe Sie." },
    { q: "Können Sie ___ bitte helfen? (আমাদের)", options: ["wir", "unser", "uns"], answer: 2, explain: "helfen Dativ verb, wir-এর Dativ uns: Können Sie uns helfen?" },
    { q: "___ ist mein Freund. (সে, ছেলে — subject)", options: ["Ihn", "Er", "Ihm"], answer: 1, explain: "Subject Nominativ-এ er: Er ist mein Freund." },
    { q: "Das Auto gehört ___. (তাদের)", options: ["ihnen", "sie", "ihr"], answer: 0, explain: "gehören Dativ verb, sie (তারা)-এর Dativ ihnen: Das Auto gehört ihnen." },
  ],
  "possessivartikel": [
    { q: "Das ist ___ Vater. (আমার)", options: ["meine", "mein", "meinen"], answer: 1, explain: "Vater maskulin, Nominativ-এ mein Vater।" },
    { q: "Ich rufe ___ Vater an. (আমার, Akkusativ)", options: ["mein", "meine", "meinen"], answer: 2, explain: "Maskulin Akkusativ-এ meinen: Ich rufe meinen Vater an." },
    { q: "___ Schwester wohnt in Dhaka. (তার, মেয়ের)", options: ["Ihre", "Ihr", "Ihren"], answer: 0, explain: "Schwester feminin, তাই ihre Schwester।" },
    { q: "Wo sind ___ Bücher? (তোমার, plural)", options: ["dein", "deine", "deinen"], answer: 1, explain: "Plural Nominativ-এ deine: deine Bücher।" },
    { q: "Das ist ___ Mutter. (তোমাদের)", options: ["euer", "euren", "eure"], answer: 2, explain: "euer-এর পরে ending বসলে মাঝের e পড়ে যায়: eure Mutter।" },
    { q: "Wir besuchen ___ Großeltern. (আমাদের)", options: ["unsere", "unser", "unserem"], answer: 0, explain: "Großeltern plural, Akkusativ-এ unsere।" },
    { q: "Ist das ___ Tasche, Frau Ahmed? (আপনার)", options: ["Ihr", "Ihre", "Ihren"], answer: 1, explain: "Tasche feminin, তাই Ihre Tasche।" },
    { q: "Er sucht ___ Schlüssel. (তার, ছেলের, der Schlüssel, Akkusativ)", options: ["sein", "seine", "seinen"], answer: 2, explain: "Maskulin Akkusativ-এ seinen: Er sucht seinen Schlüssel." },
    { q: "“mein Bruder” মানে কী?", options: ["আমার ভাই", "তোমার ভাই", "তার ভাই"], answer: 0, explain: "mein মানে আমার: mein Bruder = আমার ভাই।" },
    { q: "Kinder, wo ist ___ Lehrer? (তোমাদের, der Lehrer)", options: ["eure", "euer", "euren"], answer: 1, explain: "Lehrer maskulin, Nominativ-এ euer Lehrer।" },
  ],
  "akkusativ-kein-nicht": [
    { q: "Ich trinke ___ Kaffee. (ein, der Kaffee, Akkusativ)", options: ["ein", "einem", "einen"], answer: 2, explain: "Kaffee maskulin, Akkusativ-এ einen Kaffee।" },
    { q: "Sie kauft ___ Tasche. (die Tasche)", options: ["die", "der", "den"], answer: 0, explain: "Feminin Akkusativ-এ die-ই থাকে: Sie kauft die Tasche." },
    { q: "Wir lesen ___ Buch. (das Buch)", options: ["den", "das", "dem"], answer: 1, explain: "Neutrum Akkusativ-এ das-ই থাকে: Wir lesen das Buch." },
    { q: "Ich habe ___ Geld. (নেই, das Geld)", options: ["nicht", "keinen", "kein"], answer: 2, explain: "Geld neutrum noun, তাই kein Geld।" },
    { q: "Das ist ___ gut. (না)", options: ["nicht", "kein", "keine"], answer: 0, explain: "adjective না করতে nicht: Das ist nicht gut." },
    { q: "Er hat ___ Auto. (নেই, das Auto)", options: ["keinen", "kein", "nicht"], answer: 1, explain: "Auto neutrum noun, তাই kein Auto।" },
    { q: "Ich kenne den Mann ___. (না)", options: ["kein", "keinen", "nicht"], answer: 2, explain: "verb না করতে nicht: Ich kenne den Mann nicht." },
    { q: "Sie hat ___ Bruder. (নেই, der Bruder)", options: ["keinen", "kein", "keine"], answer: 0, explain: "Maskulin Akkusativ-এ keinen Bruder।" },
    { q: "কোন বাক্যটা ঠিক? (আমার সময় নেই)", options: ["Ich habe nicht Zeit.", "Ich habe keine Zeit.", "Ich habe kein Zeit."], answer: 1, explain: "Zeit feminin noun, তাই keine Zeit।" },
    { q: "Wen siehst du? — Ich sehe ___ Lehrer. (der Lehrer)", options: ["der", "dem", "den"], answer: 2, explain: "wen দিয়ে Akkusativ বোঝায়, maskulin-এ den Lehrer।" },
  ],
  "akkusativpraepositionen": [
    { q: "Ich gehe ___ die Stadt. (শহরের মধ্য দিয়ে)", options: ["durch", "für", "ohne"], answer: 0, explain: "মধ্য দিয়ে বোঝাতে durch + Akkusativ: durch die Stadt।" },
    { q: "Das Geschenk ist ___ meine Mutter. (জন্য)", options: ["gegen", "für", "um"], answer: 1, explain: "কার জন্য বোঝাতে für: für meine Mutter।" },
    { q: "Ich fahre nicht ___ dich. (তোমাকে ছাড়া)", options: ["mit", "für", "ohne"], answer: 2, explain: "ছাড়া বোঝাতে ohne + Akkusativ: ohne dich।" },
    { q: "Wir sitzen ___ den Tisch. (টেবিলের চারপাশে)", options: ["um", "durch", "gegen"], answer: 0, explain: "চারপাশে বোঝাতে um + Akkusativ: um den Tisch।" },
    { q: "Hast du ein Mittel ___ Kopfschmerzen? (মাথাব্যথার ওষুধ)", options: ["für", "gegen", "ohne"], answer: 1, explain: "সমস্যার ওষুধ বোঝাতে gegen: ein Mittel gegen Kopfschmerzen।" },
    { q: "Er fährt ___ einen Baum. (গাছে ধাক্কা খায়)", options: ["durch", "um", "gegen"], answer: 2, explain: "গায়ে ঠেকে/ধাক্কা বোঝাতে gegen: gegen einen Baum।" },
    { q: "Der Zug kommt ___ acht Uhr an. (ঠিক আটটায়)", options: ["um", "am", "im"], answer: 0, explain: "ঘড়ির সময়ের আগে um: um acht Uhr।" },
    { q: "কোন বাক্যটা ঠিক? (আমি তোমার জন্য অপেক্ষা করি)", options: ["Ich warte für dich.", "Ich warte auf dich.", "Ich warte gegen dich."], answer: 1, explain: "warten-এর সাথে auf + Akkusativ হয়: Ich warte auf dich. für এখানে হয় না।" },
  ],
  "modalverben": [
    { q: "Du ___ sehr gut schwimmen. (পারো)", options: ["kann", "kannst", "könnt"], answer: 1, explain: "du-এর সাথে kannst: Du kannst gut schwimmen." },
    { q: "Sie (সে, মেয়ে) ___ heute arbeiten. (বাধ্য)", options: ["muss", "musst", "müssen"], answer: 0, explain: "ich আর er/sie/es-এর রূপ একই: sie muss।" },
    { q: "Hier ___ man nicht rauchen. (অনুমতি নেই)", options: ["will", "soll", "darf"], answer: 2, explain: "অনুমতি বোঝাতে dürfen: Hier darf man nicht rauchen." },
    { q: "Wir ___ morgen früh aufstehen. (উচিত/বলা হয়েছে)", options: ["sollen", "sollt", "soll"], answer: 0, explain: "wir-এর সাথে sollen: Wir sollen früh aufstehen." },
    { q: "Ihr ___ nach Hause gehen. (চাও)", options: ["will", "wollt", "wollen"], answer: 1, explain: "ihr-এর সাথে wollt: Ihr wollt nach Hause gehen." },
    { q: "কোন বাক্যটা ঠিক?", options: ["Ich kann Deutsch spreche.", "Ich Deutsch kann sprechen.", "Ich kann Deutsch sprechen."], answer: 2, explain: "modalverb দ্বিতীয় জায়গায়, মূল verb infinitive হয়ে শেষে: Ich kann Deutsch sprechen." },
    { q: "Möchtest du einen Tee? — Ja, gern. এখানে möchtest মানে কী?", options: ["তুমি কি চাও?", "তুমি কি পারো?", "তোমাকে কি হতেই হবে?"], answer: 0, explain: "möchten মানে ভদ্রভাবে চাওয়া: Möchtest du ...? = তুমি কি চাও?" },
    { q: "Er ___ heute nicht kommen, er ist krank. (পারে না)", options: ["kannst", "kann", "können"], answer: 1, explain: "er-এর সাথে kann: Er kann nicht kommen." },
    { q: "Ich muss jetzt ___. (gehen)", options: ["gehe", "geht", "gehen"], answer: 2, explain: "Modalverb-এর পরে মূল verb infinitive: Ich muss gehen." },
    { q: "___ du mir helfen? (পারবে কি)", options: ["Kannst", "Kann", "Könnt"], answer: 0, explain: "du-এর সাথে kannst, প্রশ্নে verb আগে: Kannst du mir helfen?" },
  ],
  "trennbare-verben": [
    { q: "Wir kaufen im Supermarkt ___. (einkaufen)", options: ["kaufen", "ein", "auf"], answer: 1, explain: "einkaufen-এর prefix ein শেষে যায়: Wir kaufen ... ein." },
    { q: "Er sieht am Abend ___. (fernsehen)", options: ["fern", "sehen", "an"], answer: 0, explain: "fernsehen-এর prefix fern শেষে: Er sieht ... fern." },
    { q: "Kommst du morgen ___? (mitkommen, সাথে আসবে)", options: ["kommen", "auf", "mit"], answer: 2, explain: "mitkommen-এর prefix mit শেষে: Kommst du ... mit?" },
    { q: "Der Unterricht fängt um 9 Uhr ___. (anfangen)", options: ["fangen", "an", "ein"], answer: 1, explain: "anfangen-এর prefix an শেষে: Der Unterricht fängt ... an." },
    { q: "Ich möchte dich morgen ___. (anrufen)", options: ["anrufen", "rufe an", "anrufe"], answer: 0, explain: "Modalverb থাকলে verb ভাঙে না, পুরোটা infinitive শেষে: anrufen।" },
    { q: "কোন বাক্যটা ঠিক? (আমি ৭টায় উঠি)", options: ["Ich aufstehe um 7 Uhr.", "Ich stehe um 7 Uhr auf.", "Ich stehe auf um 7 Uhr."], answer: 1, explain: "prefix একদম শেষে যায়: Ich stehe um 7 Uhr auf." },
    { q: "Mach bitte die Tür ___. (zumachen, বন্ধ করো)", options: ["auf", "machen", "zu"], answer: 2, explain: "zumachen-এর prefix zu শেষে: Mach die Tür zu." },
    { q: "Sie lädt ihre Freunde ___. (einladen, দাওয়াত দেয়)", options: ["ein", "laden", "an"], answer: 0, explain: "einladen-এর prefix ein শেষে: Sie lädt ihre Freunde ein." },
    { q: "“Ich rufe dich an.” মানে কী?", options: ["আমি তোমাকে ডাকি।", "আমি তোমাকে ফোন করি।", "আমি তোমার কাছে আসি।"], answer: 1, explain: "anrufen মানে ফোন করা: Ich rufe dich an." },
    { q: "Wann fährst du ___? (abfahren, রওনা দাও)", options: ["fahren", "auf", "ab"], answer: 2, explain: "abfahren-এর prefix ab শেষে: Wann fährst du ab?" },
  ],
  "perfekt": [
    { q: "Sie ___ gestern einen Kuchen gemacht.", options: ["ist", "hat", "sind"], answer: 1, explain: "machen-এর সাথে haben: Sie hat einen Kuchen gemacht." },
    { q: "Ich ___ um 7 Uhr aufgestanden.", options: ["bin", "habe", "hat"], answer: 0, explain: "aufstehen অবস্থা বদল, তাই sein: Ich bin aufgestanden." },
    { q: "Partizip II: machen → ___", options: ["gemachen", "macht", "gemacht"], answer: 2, explain: "নিয়মিত verb: ge- + mach + -t = gemacht।" },
    { q: "Partizip II: sprechen → ___", options: ["gesprecht", "gesprochen", "sprechen"], answer: 1, explain: "অনিয়মিত verb: sprechen → gesprochen।" },
    { q: "Wir haben den Lehrer ___. (besuchen)", options: ["besucht", "gebesucht", "besuchen"], answer: 0, explain: "be- দিয়ে শুরু verb-এ ge- হয় না: besucht।" },
    { q: "Er ist zu Hause ___. (bleiben)", options: ["gebleibt", "bleibt", "geblieben"], answer: 2, explain: "bleiben-এর Partizip II geblieben, সাথে sein: Er ist geblieben." },
    { q: "Ich habe im Supermarkt ___. (einkaufen)", options: ["eingekauft", "gekauft ein", "einkauft"], answer: 0, explain: "Trennbare verb-এ ge- মাঝখানে: eingekauft।" },
    { q: "কোন বাক্যটা ঠিক? (আমি বার্লিনে গেছি)", options: ["Ich habe nach Berlin gegangen.", "Ich bin nach Berlin gegangen.", "Ich bin nach Berlin gehen."], answer: 1, explain: "gehen চলাচল, তাই sein + gegangen: Ich bin nach Berlin gegangen." },
    { q: "Hast du schon ___? (essen)", options: ["geesst", "essen", "gegessen"], answer: 2, explain: "essen-এর Partizip II gegessen।" },
    { q: "Sie hat lange mit ihrer Mutter ___. (telefonieren)", options: ["telefoniert", "getelefoniert", "telefonieren"], answer: 0, explain: "-ieren verb-এ ge- হয় না: telefoniert।" },
  ],
  "praeteritum-war-hatte": [
    { q: "Du ___ gestern nicht in der Schule. (sein, অতীত)", options: ["bist", "warst", "wart"], answer: 1, explain: "du-এর সাথে warst: Du warst nicht in der Schule." },
    { q: "Ihr ___ gestern im Park. (sein, অতীত)", options: ["wart", "waren", "war"], answer: 0, explain: "ihr-এর সাথে wart: Ihr wart im Park." },
    { q: "Ich ___ gestern viel Arbeit. (haben, অতীত)", options: ["habe", "hatten", "hatte"], answer: 2, explain: "haben-এর Präteritum hatte: Ich hatte viel Arbeit." },
    { q: "Wir ___ gestern keine Zeit. (haben, অতীত)", options: ["hatte", "hatten", "habt"], answer: 1, explain: "wir-এর সাথে hatten: Wir hatten keine Zeit." },
    { q: "Er ___ als Kind sehr klein. (sein, অতীত)", options: ["war", "ist", "waren"], answer: 0, explain: "er-এর সাথে war: Er war sehr klein." },
    { q: "“Ich hatte ein Auto.” মানে কী?", options: ["আমার একটা গাড়ি আছে।", "আমার একটা গাড়ি চাই।", "আমার একটা গাড়ি ছিল।"], answer: 2, explain: "hatte অতীত: আমার একটা গাড়ি ছিল।" },
    { q: "Sie (তারা) ___ gestern müde. (sein, অতীত)", options: ["war", "waren", "wart"], answer: 1, explain: "sie (তারা)-এর সাথে waren: Sie waren müde." },
    { q: "Früher ___ ich nicht gut Deutsch sprechen. (können, অতীত)", options: ["konnte", "kann", "könnte gern"], answer: 0, explain: "können-এর Präteritum konnte: Früher konnte ich nicht gut Deutsch sprechen." },
    { q: "Gestern ___ ich früh aufstehen. (müssen, অতীত)", options: ["muss", "musst", "musste"], answer: 2, explain: "müssen-এর Präteritum musste: Gestern musste ich früh aufstehen." },
    { q: "কোনটা বর্তমান, অতীত নয়?", options: ["Ich war krank.", "Ich habe Zeit.", "Ich hatte Zeit."], answer: 1, explain: "habe বর্তমান (আমার আছে), war আর hatte অতীত।" },
  ],
  "dativ-verben": [
    { q: "Ich antworte ___ Lehrer. (der Lehrer)", options: ["dem", "den", "der"], answer: 0, explain: "antworten Dativ verb, maskulin Dativ dem: Ich antworte dem Lehrer." },
    { q: "Die Suppe schmeckt ___. (আমার ভালো লাগে)", options: ["mich", "mir", "ich"], answer: 1, explain: "schmecken Dativ verb: Die Suppe schmeckt mir." },
    { q: "Das Fahrrad gehört ___ Kind. (das Kind)", options: ["das", "den", "dem"], answer: 2, explain: "gehören Dativ verb, neutrum Dativ dem: Das Fahrrad gehört dem Kind." },
    { q: "Ich glaube ___. (তোমাকে বিশ্বাস করি)", options: ["dich", "dir", "du"], answer: 1, explain: "glauben Dativ verb: Ich glaube dir." },
    { q: "Wir gratulieren ___ Frau. (die Frau)", options: ["der", "die", "den"], answer: 0, explain: "gratulieren Dativ verb, feminin Dativ der: Wir gratulieren der Frau." },
    { q: "Hörst du ___ zu? (আমার কথা মন দিয়ে শোনো)", options: ["mich", "ich", "mir"], answer: 2, explain: "zuhören Dativ verb: Hörst du mir zu?" },
    { q: "Er gibt ___ Frauen die Bücher. (die Frauen, plural)", options: ["die", "den", "dem"], answer: 1, explain: "Plural Dativ den, Frauen আগে থেকেই -n দিয়ে শেষ, তাই আর -n নয়: den Frauen।" },
    { q: "Der Kopf tut ___ weh. (আমার মাথা ব্যথা করে)", options: ["mir", "mich", "mein"], answer: 0, explain: "wehtun Dativ verb: Der Kopf tut mir weh." },
    { q: "কোন বাক্যটা ঠিক? (আমি তাকে সাহায্য করি, ছেলেকে)", options: ["Ich helfe ihn.", "Ich helfe er.", "Ich helfe ihm."], answer: 2, explain: "helfen Dativ verb, er-এর Dativ ihm: Ich helfe ihm." },
    { q: "Das Kleid passt ___ gut. (তাকে, মেয়েকে মানায়)", options: ["sie", "ihr", "ihre"], answer: 1, explain: "passen Dativ verb, sie (মেয়ে)-এর Dativ ihr: Das Kleid passt ihr gut." },
  ],
  "dativpraepositionen": [
    { q: "Ich komme ___ Bangladesch. (দেশ থেকে)", options: ["aus", "von", "bei"], answer: 0, explain: "দেশ/শহর থেকে এলে aus: Ich komme aus Bangladesch." },
    { q: "Der Tisch ist ___ Holz. (কাঠের তৈরি)", options: ["mit", "aus", "nach"], answer: 1, explain: "কী দিয়ে তৈরি বোঝাতে aus: Der Tisch ist aus Holz." },
    { q: "Ich arbeite ___ einer Bank. (ব্যাংকে চাকরি করি)", options: ["zu", "nach", "bei"], answer: 2, explain: "প্রতিষ্ঠানে কাজ করা বোঝাতে bei: Ich arbeite bei einer Bank." },
    { q: "Ich schreibe ___ einem Stift. (কলম দিয়ে)", options: ["mit", "ohne", "aus"], answer: 0, explain: "জিনিস দিয়ে বোঝাতে mit + Dativ: mit einem Stift।" },
    { q: "Nach dem Essen gehe ich ___ Hause. (বাসায়)", options: ["bei", "nach", "zu"], answer: 1, explain: "বাসায় যাওয়া nach Hause — এইটা মুখস্থ রাখো।" },
    { q: "Ich wohne ___ 2024 in Dhaka. (২০২৪ সাল থেকে)", options: ["von", "aus", "seit"], answer: 2, explain: "কোনো সময় থেকে এখনো চলছে বোঝাতে seit: seit 2024।" },
    { q: "Das Buch ist ___ meinem Lehrer. (শিক্ষকের কাছ থেকে পেয়েছি)", options: ["von", "aus", "seit"], answer: 0, explain: "কারো কাছ থেকে পাওয়া বোঝাতে von: von meinem Lehrer।" },
    { q: "Wir gehen ___ Fuß zur Schule. (পায়ে হেঁটে)", options: ["mit", "zu", "nach"], answer: 1, explain: "পায়ে হেঁটে zu Fuß — যানবাহনে mit, হাঁটলে zu Fuß।" },
  ],
  "wechselpraepositionen": [
    { q: "Die Lampe steht neben ___ Bett. (das Bett, Wo?)", options: ["das", "dem", "den"], answer: 1, explain: "Wo? স্থির → Dativ, neutrum dem: neben dem Bett।" },
    { q: "Stell die Lampe neben ___ Bett! (das Bett, Wohin?)", options: ["das", "dem", "der"], answer: 0, explain: "Wohin? রাখা হচ্ছে → Akkusativ: neben das Bett।" },
    { q: "Der Hund liegt vor ___ Tür. (die Tür, Wo?)", options: ["die", "den", "der"], answer: 2, explain: "Wo? → Dativ, feminin der: vor der Tür।" },
    { q: "Ich hänge das Bild an ___ Wand. (die Wand, Wohin?)", options: ["der", "die", "den"], answer: 1, explain: "ঝোলানো হচ্ছে, চলাচল → Akkusativ: an die Wand।" },
    { q: "Wir sitzen ___ Tisch und essen. (an + dem)", options: ["am", "im", "ans"], answer: 0, explain: "an + dem = am: Wir sitzen am Tisch." },
    { q: "Die Kinder spielen hinter ___ Haus. (das Haus, Wo?)", options: ["das", "den", "dem"], answer: 2, explain: "Wo? → Dativ, neutrum dem: hinter dem Haus।" },
    { q: "Er stellt den Stuhl zwischen ___ Tisch und die Tür. (der Tisch, Wohin?)", options: ["dem", "den", "der"], answer: 1, explain: "Wohin? রাখা হচ্ছে → Akkusativ, maskulin den: zwischen den Tisch und die Tür।" },
    { q: "Ich gehe ___ den Markt. (বাজারে যাচ্ছি, খোলা জায়গা)", options: ["auf", "an", "über"], answer: 0, explain: "খোলা জায়গায় যাওয়া auf + Akkusativ: auf den Markt।" },
  ],
  "komparativ-superlativ": [
    { q: "Mein Zimmer ist ___ als dein Zimmer. (klein)", options: ["kleiner", "kleinsten", "am kleinsten"], answer: 0, explain: "দুইটার তুলনায় Komparativ + als: kleiner als।" },
    { q: "Heute ist es ___ als gestern. (warm)", options: ["warmer", "wärmer", "am wärmsten"], answer: 1, explain: "warm → wärmer (umlaut আসে)।" },
    { q: "Dieses Buch ist ___ als das andere. (gut, ভালো)", options: ["guter", "am besten", "besser"], answer: 2, explain: "gut-এর Komparativ অনিয়মিত: besser।" },
    { q: "Von allen Schülern lernt sie am ___. (gut)", options: ["besten", "besser", "gutsten"], answer: 0, explain: "gut-এর Superlativ am besten।" },
    { q: "Ich esse ___ Reis als Brot. (viel)", options: ["vieler", "mehr", "am meisten"], answer: 1, explain: "viel-এর Komparativ mehr।" },
    { q: "Er ist so groß ___ ich. (সমান লম্বা)", options: ["als", "so", "wie"], answer: 2, explain: "সমান বোঝাতে so ... wie: so groß wie ich।" },
    { q: "Dieses Buch ist am ___. (interessant)", options: ["interessantesten", "interessanter", "interessant"], answer: 0, explain: "Superlativ: am interessantesten।" },
    { q: "Meine Schwester ist ___ als ich. (jung)", options: ["junger", "jünger", "am jüngsten"], answer: 1, explain: "jung → jünger (umlaut আসে)।" },
    { q: "“am liebsten” মানে কী?", options: ["সবচেয়ে কম পছন্দ", "একটু বেশি পছন্দ", "সবচেয়ে বেশি পছন্দ করে"], answer: 2, explain: "gern → lieber → am liebsten: সবচেয়ে বেশি পছন্দ করে।" },
    { q: "Der Bus ist ___ als das Fahrrad. (schnell)", options: ["schneller", "schnellsten", "am schnellsten"], answer: 0, explain: "দুইটার তুলনায় Komparativ: schneller als।" },
  ],
  "imperativ": [
    { q: "___ bitte Deutsch! (lernen, du)", options: ["Lernst", "Lern", "Lernt"], answer: 1, explain: "du Imperativ-এ ending থাকে না: Lern!" },
    { q: "___ das Buch bitte! (lesen, du)", options: ["Lies", "Les", "Lest"], answer: 0, explain: "e → ie বদল থাকে: Lies!" },
    { q: "___ bitte langsam! (fahren, du)", options: ["Fährst", "Fährt", "Fahr"], answer: 2, explain: "a → ä বদল Imperativ-এ থাকে না: Fahr!" },
    { q: "___ bitte hier! (warten, ihr)", options: ["Warte", "Wartet", "Warten Sie"], answer: 1, explain: "ihr Imperativ: Wartet! (ihr শব্দটা বাদ)।" },
    { q: "___ Sie bitte herein! (kommen, Sie)", options: ["Kommen", "Komm", "Kommt"], answer: 0, explain: "Sie Imperativ: infinitive + Sie — Kommen Sie!" },
    { q: "___ früh ___! (aufstehen, du)", options: ["Stehst ... auf", "Aufsteh ...", "Steh ... auf"], answer: 2, explain: "Trennbare verb-এ prefix শেষে: Steh früh auf!" },
    { q: "___ mich heute Abend ___! (anrufen, du)", options: ["Rufst ... an", "Ruf ... an", "Anruf ..."], answer: 1, explain: "du Imperativ ruf, prefix an শেষে: Ruf mich an!" },
    { q: "___ mir bitte! (helfen, du)", options: ["Hilf", "Helf", "Helft"], answer: 0, explain: "helfen-এ e → i বদল থাকে: Hilf mir!" },
    { q: "Kinder, ___ bitte leise! (sein, ihr)", options: ["Sei", "Sind", "Seid"], answer: 2, explain: "ihr-এর Imperativ seid: Seid bitte leise!" },
    { q: "___ bitte ruhig! (sein, du)", options: ["Bist", "Sei", "Seid"], answer: 1, explain: "du-এর Imperativ sei: Sei bitte ruhig!" },
  ],
  "nebensaetze": [
    { q: "Ich lerne Deutsch, weil ich in Deutschland ___ . (arbeiten, চাই)", options: ["will arbeiten", "arbeiten will", "ich will arbeiten"], answer: 1, explain: "weil-এর বাক্যে modalverb শেষে: weil ich ... arbeiten will." },
    { q: "Er sagt, dass er heute keine Zeit ___.", options: ["hat", "er hat", "haben"], answer: 0, explain: "dass-এর বাক্যে verb শেষে: dass er ... keine Zeit hat." },
    { q: "Wenn es regnet, ___ ich zu Hause.", options: ["ich bleibe", "bleiben", "bleibe"], answer: 2, explain: "wenn-এর অংশ আগে এলে পরের অংশে verb আগে আসে: bleibe ich।" },
    { q: "Ich bleibe im Bett, weil ich ___ bin.", options: ["krank", "bin krank", "ich krank"], answer: 0, explain: "weil-এর বাক্যে bin শেষে: weil ich krank bin." },
    { q: "কোন বাক্যটা ঠিক?", options: ["Ich glaube, dass er kommt heute.", "Ich glaube, dass er heute kommt.", "Ich glaube, dass kommt er heute."], answer: 1, explain: "dass-এর বাক্যে verb একদম শেষে: dass er heute kommt." },
    { q: "___ ich Zeit habe, besuche ich dich. (যদি)", options: ["Weil", "Dass", "Wenn"], answer: 2, explain: "যদি বোঝাতে wenn: Wenn ich Zeit habe, ..." },
    { q: "Sie lernt viel, ___ sie die Prüfung bestehen will. (কারণ)", options: ["weil", "dass", "wenn"], answer: 0, explain: "কারণ বোঝাতে weil।" },
    { q: "“wenn” মানে কী?", options: ["কারণ", "যদি/যখন", "যে"], answer: 1, explain: "wenn মানে যদি/যখন: Wenn ich Zeit habe, komme ich." },
    { q: "Wenn du müde ___, schlaf ein bisschen.", options: ["ist", "sein", "bist"], answer: 2, explain: "wenn-এর বাক্যে verb শেষে, du-এর সাথে bist: Wenn du müde bist, ..." },
    { q: "Er freut sich, dass du hier ___.", options: ["bist", "du bist", "ist"], answer: 0, explain: "dass-এর বাক্যে verb শেষে: dass du hier bist." },
  ],
  "reflexive-verben": [
    { q: "Sie (সে, মেয়ে) freut ___ über das Geschenk.", options: ["mich", "sich", "dich"], answer: 1, explain: "er/sie/es-এর reflexive sich: Sie freut sich." },
    { q: "Ihr trefft ___ morgen im Park.", options: ["euch", "sich", "uns"], answer: 0, explain: "ihr-এর reflexive euch: Ihr trefft euch." },
    { q: "Ich fühle ___ heute gut.", options: ["dich", "sich", "mich"], answer: 2, explain: "ich-এর reflexive mich: Ich fühle mich gut." },
    { q: "Sie (তারা) interessieren ___ für Fußball.", options: ["uns", "sich", "euch"], answer: 1, explain: "sie (তারা)-এর reflexive sich: Sie interessieren sich." },
    { q: "Setz ___ bitte! (বসো, du)", options: ["dich", "sich", "mich"], answer: 0, explain: "du-এর reflexive dich: Setz dich!" },
    { q: "Wir freuen ___ auf den Urlaub.", options: ["sich", "euch", "uns"], answer: 2, explain: "wir-এর reflexive uns: Wir freuen uns." },
    { q: "Er ärgert ___ über den Bus.", options: ["mich", "sich", "dich"], answer: 1, explain: "er-এর reflexive sich: Er ärgert sich." },
    { q: "“Ich interessiere mich für Musik.” মানে কী?", options: ["আমি গানে আগ্রহী।", "আমি গান শুনি।", "আমি গান গাই।"], answer: 0, explain: "sich interessieren für মানে আগ্রহী হওয়া: আমি গানে আগ্রহী।" },
    { q: "Fühlen Sie ___ gut? (আপনি)", options: ["dich", "euch", "sich"], answer: 2, explain: "Sie-এর reflexive sich: Fühlen Sie sich gut?" },
    { q: "Du musst ___ beeilen. (তাড়াতাড়ি করো)", options: ["sich", "dich", "mich"], answer: 1, explain: "du-এর reflexive dich: Du musst dich beeilen." },
  ],
  "infinitiv-mit-zu": [
    { q: "Ich versuche, jeden Tag Deutsch ___. (sprechen)", options: ["zu sprechen", "sprechen zu", "gesprochen"], answer: 0, explain: "versuchen-এর পরে zu + infinitive শেষে: zu sprechen।" },
    { q: "Er vergisst immer, die Tür ___. (schließen)", options: ["schließen zu", "zu schließen", "geschlossen"], answer: 1, explain: "vergessen-এর পরে zu schließen।" },
    { q: "Sie beginnt, ein Buch ___. (lesen)", options: ["liest", "gelesen", "zu lesen"], answer: 2, explain: "beginnen-এর পরে zu lesen।" },
    { q: "Ich habe Lust, heute ins Kino ___. (gehen)", options: ["zu gehen", "gehen zu", "gegangen"], answer: 0, explain: "Lust haben-এর পরে zu gehen।" },
    { q: "Ich kann heute nicht ___. (kommen)", options: ["zu kommen", "kommen", "gekommen"], answer: 1, explain: "Modalverb-এর পরে zu লাগে না: Ich kann nicht kommen." },
    { q: "Es ist gesund, viel Wasser ___. (trinken)", options: ["trinken zu", "getrunken", "zu trinken"], answer: 2, explain: "es ist gesund-এর পরে zu trinken।" },
    { q: "Ich habe keine Zeit, heute ___. (einkaufen)", options: ["einzukaufen", "zu einkaufen", "einkaufen zu"], answer: 0, explain: "Trennbare verb-এ zu মাঝখানে: einzukaufen।" },
    { q: "কোন বাক্যটা ঠিক? (আমি জার্মান শিখতে চাই — wollen দিয়ে)", options: ["Ich will Deutsch zu lernen.", "Ich will Deutsch lernen.", "Ich will zu Deutsch lernen."], answer: 1, explain: "wollen modalverb, এর পরে zu লাগে না: Ich will Deutsch lernen." },
    { q: "Er hat Angst, allein nach Hause ___. (gehen)", options: ["gehen zu", "gegangen", "zu gehen"], answer: 2, explain: "Angst haben-এর পরে zu gehen।" },
    { q: "Vergiss nicht, mich ___. (anrufen)", options: ["anzurufen", "zu anrufen", "anrufen zu"], answer: 0, explain: "Trennbare verb-এ zu মাঝখানে: anzurufen।" },
  ],
  "konjunktiv-ii": [
    { q: "Du ___ gern nach Dhaka reisen, oder? (চাইতে)", options: ["würde", "würdest", "würden"], answer: 1, explain: "du-এর সাথে würdest: Du würdest gern reisen." },
    { q: "Ich ___ gern ein Wasser, bitte. (চাই)", options: ["hätte", "hatte", "habe gern"], answer: 0, explain: "কিছু চাইতে hätte gern: Ich hätte gern ein Wasser." },
    { q: "___ du mir bitte helfen? (ভদ্রভাবে, du)", options: ["Konntest", "Können", "Könntest"], answer: 2, explain: "ভদ্র অনুরোধে könntest: Könntest du mir helfen?" },
    { q: "Sie (তারা) ___ gern in Berlin wohnen.", options: ["würde", "würden", "würdest"], answer: 1, explain: "sie (তারা)-এর সাথে würden: Sie würden gern wohnen." },
    { q: "“Ich hätte gern einen Kaffee.” কখন বলবে?", options: ["ক্যাফেতে কফি চাইতে", "কফি খাওয়া শেষ হলে", "কফি বানাতে বললে"], answer: 0, explain: "hätte gern দিয়ে ভদ্রভাবে কিছু চাওয়া হয়।" },
    { q: "Er ___ gern ein Auto kaufen. (চাইতো)", options: ["würden", "würdest", "würde"], answer: 2, explain: "er-এর সাথে würde: Er würde gern ein Auto kaufen." },
    { q: "Wir ___ gern zwei Tickets. (চাই)", options: ["hätten", "hätte", "hatten"], answer: 0, explain: "wir-এর সাথে hätten gern: Wir hätten gern zwei Tickets." },
    { q: "কোনটা সবচেয়ে ভদ্র অনুরোধ?", options: ["Hilf mir!", "Könnten Sie mir helfen?", "Sie helfen mir."], answer: 1, explain: "Könnten Sie ...? সবচেয়ে ভদ্র শোনায়।" },
    { q: "Ich würde gern Deutsch ___. (lernen)", options: ["lerne", "gelernt", "lernen"], answer: 2, explain: "würde-এর পরে মূল verb infinitive শেষে: lernen।" },
    { q: "Ihr ___ gern mitkommen, oder? (চাইতে)", options: ["würdet", "würde", "würden"], answer: 0, explain: "ihr-এর সাথে würdet: Ihr würdet gern mitkommen." },
  ],
};

const PRACTICE_BANK_A2 = {
"a2-perfekt-vertiefung":[
{q:"Gestern ___ wir ins Kino gegangen.",options:["sind","haben","ist"],answer:0,explain:"gehen = জায়গা বদল, তাই sein: Wir sind gegangen।"},
{q:"Sie hat einen Brief ___.",options:["geschreibt","geschrieben","geschriebt"],answer:1,explain:"schreiben অনিয়মিত: geschrieben।"},
{q:"Wir haben im Markt ___.",options:["einkauft","eingekauft","geeinkauft"],answer:1,explain:"Trennbare verb-এ ge- মাঝখানে: ein-ge-kauft।"},
{q:"Er hat uns gestern ___.",options:["gebesucht","besuchten","besucht"],answer:2,explain:"be- দিয়ে শুরু, ge- নেই: besucht।"},
{q:"Ich habe lange mit ihr ___.",options:["telefoniert","getelefoniert","telefonieren"],answer:0,explain:"-ieren verb-এ ge- নেই: telefoniert।"},
{q:"Sie ___ zu Hause geblieben.",options:["hat","haben","ist"],answer:2,explain:"bleiben-এর সঙ্গে sein বসে: Sie ist geblieben।"},
{q:"Hast du schon Tee ___?",options:["getrinkt","getrunken","trinkte"],answer:1,explain:"trinken অনিয়মিত: getrunken।"},
{q:"Das Kind ist schnell ___.",options:["eingeschlaft","schlafenge","eingeschlafen"],answer:2,explain:"einschlafen → eingeschlafen, সঙ্গে sein।"},
{q:"Ich habe meinen Schlüssel ___.",options:["verloren","geverloren","verlierte"],answer:0,explain:"ver- দিয়ে শুরু, ge- নেই: verloren।"},
{q:"Wann ___ du gekommen?",options:["hast","bist","ist"],answer:1,explain:"kommen-এর সঙ্গে sein: du bist gekommen।"}],
"a2-weil-genitiv-name":[
{q:"Ich bleibe zu Hause, weil ich lernen ___.",options:["muss","müssen","musst"],answer:0,explain:"weil-বাক্যে verb শেষে: ich muss।"},
{q:"Er isst viel, denn er ___ Hunger.",options:["haben","hat","habe"],answer:1,explain:"denn-এর পরে verb দ্বিতীয় জায়গায়: er hat।"},
{q:"Das ist ___ Fahrrad.",options:["Tanvir","Tanvirs","Tanviren"],answer:1,explain:"নামের শেষে -s: Tanvirs Fahrrad।"},
{q:"Wir gehen ins Bett, ___ wir müde sind.",options:["denn","aber","weil"],answer:2,explain:"verb (sind) শেষে, তাই weil।"},
{q:"Sie lernt viel, ___ sie will die Prüfung bestehen.",options:["weil","denn","dass"],answer:1,explain:"verb (will) দ্বিতীয় জায়গায়, তাই denn।"},
{q:"Das ist ___ Auto. (Hans)",options:["Hanss","Hansen","Hans'"],answer:2,explain:"নাম s দিয়ে শেষ হলে শুধু apostrophe: Hans' Auto।"},
{q:"Er freut sich, weil er ein Geschenk ___.",options:["bekommen hat","hat bekommen","bekommen haben"],answer:0,explain:"weil-বাক্যে Perfekt-এর haben একদম শেষে: bekommen hat।"},
{q:"Wo ist ___ Handy?",options:["Rafik","Rafiks","Rafiken"],answer:1,explain:"রফিকের মোবাইল = Rafiks Handy।"},
{q:"Welcher Satz mit weil ist richtig?",options:["Ich komme nicht, weil ich bin krank.","Ich komme nicht, weil ich krank bin.","Ich komme nicht, weil krank ich bin."],answer:1,explain:"weil-এর পরে verb শেষে: weil ich krank bin।"},
{q:"Welcher Satz mit denn ist richtig?",options:["Ich trinke Tee, denn ich bin müde.","Ich trinke Tee, denn ich müde bin.","Ich trinke Tee, denn bin ich müde."],answer:0,explain:"denn-এর পরে সাধারণ বাক্য: denn ich bin müde।"}],
"a2-modal-praeteritum":[
{q:"Als Kind ___ ich nicht allein schwimmen gehen.",options:["durfte","durften","darfst"],answer:0,explain:"অতীতে অনুমতি ছিল না: ich durfte nicht।"},
{q:"Wir ___ um neun Uhr da sein.",options:["sollte","sollten","sollt"],answer:1,explain:"wir-এর সঙ্গে sollten।"},
{q:"Er ___ früher keine Milch.",options:["mochten","mag","mochte"],answer:2,explain:"mögen-এর Präteritum: er mochte।"},
{q:"Wir ___ den Weg nicht finden.",options:["konnten","konnte","können"],answer:0,explain:"wir konnten = আমরা পারিনি।"},
{q:"Sie ___ gestern zum Arzt gehen.",options:["mussten","muss","musste"],answer:2,explain:"sie (একজন) musste।"},
{q:"Ihr ___ nach Hause gehen.",options:["wollte","wolltet","wollen"],answer:1,explain:"ihr-এর form wolltet।"},
{q:"___ du gestern kommen?",options:["Konnte","Kannst","Konntest"],answer:2,explain:"du-এর Präteritum: konntest।"},
{q:"___ ich mehr üben?",options:["Sollte","Solltest","Sollten"],answer:0,explain:"ich sollte = আমার করা উচিত ছিল/কথা ছিল।"},
{q:"Wir ___ den Film sehr.",options:["mochte","mögen","mochten"],answer:2,explain:"wir mochten = আমাদের পছন্দ হয়েছিল।"},
{q:"Die Schüler ___ lange warten.",options:["musste","mussten","müssen"],answer:1,explain:"Plural subject, তাই mussten।"}],
"a2-possessiv-dativ":[
{q:"Ich spreche mit ___ Vater.",options:["meinem","meiner","meinen"],answer:0,explain:"der Vater maskulin, Dativ-এ meinem।"},
{q:"Wohnst du bei ___ Schwester?",options:["deinem","deiner","deinen"],answer:1,explain:"die Schwester feminin, bei + Dativ: deiner। — Dativ-এ possessive-এর এই ending মনে রাখো।"},
{q:"Wir danken ___ Eltern.",options:["unserem","unserer","unseren"],answer:2,explain:"Plural Dativ-এ unseren।"},
{q:"Ihr spielt mit ___ Freunden.",options:["euren","eurem","eurer"],answer:0,explain:"euer-এর Dativ Plural: euren (মাঝের e পড়ে যায়)।"},
{q:"Er liest ___ Kind eine Geschichte vor.",options:["seiner","seinen","seinem"],answer:2,explain:"das Kind neutral, Dativ-এ seinem।"},
{q:"Sie hilft ___ Tochter.",options:["ihrem","ihrer","ihren"],answer:1,explain:"die Tochter feminin, helfen + Dativ: ihrer। — Dativ-এ possessive-এর এই ending মনে রাখো।"},
{q:"Sprechen Sie mit ___ Lehrer?",options:["Ihrer","Ihren","Ihrem"],answer:2,explain:"der Lehrer maskulin, formal: Ihrem। — Dativ-এ possessive-এর এই ending মনে রাখো।"},
{q:"Ich gebe ___ Kindern Geld.",options:["meinen","meinem","meiner"],answer:0,explain:"Plural Dativ-এ meinen Kindern।"},
{q:"Hast du ___ Mutter geholfen?",options:["deinem","deiner","deinen"],answer:1,explain:"die Mutter feminin, Dativ-এ deiner।"},
{q:"Vor ___ Haus steht ein Baum.",options:["unserer","unseren","unserem"],answer:2,explain:"das Haus neutral, অবস্থান = Dativ: unserem।"}],
"a2-komparativ":[
{q:"Mein Vater ist ___ als meine Mutter.",options:["alt","älter","ältesten"],answer:1,explain:"als থাকলে Komparativ: älter।"},
{q:"Der Bus ist ___ als das Fahrrad.",options:["schneller","schnell","schnellsten"],answer:0,explain:"schnell → schneller। — তুলনায় এই form ব্যবহার হয়।"},
{q:"Er ist so alt ___ ich.",options:["als","denn","wie"],answer:2,explain:"so ... wie = সমান তুলনা।"},
{q:"Ich trinke ___ Tee als Kaffee.",options:["gern","lieber","liebsten"],answer:1,explain:"gern-এর Komparativ: lieber।"},
{q:"Sylhet ist ___ als Dhaka.",options:["klein","kleinsten","kleiner"],answer:2,explain:"klein → kleiner। — তুলনায় এই form ব্যবহার হয়।"},
{q:"Das Handy ist ___ als das Buch.",options:["teurer","teuer","teuersten"],answer:0,explain:"teuer → teurer (দাম বেশি)।"},
{q:"Sie spricht ___ Englisch als ich.",options:["guter","besser","gut"],answer:1,explain:"gut → besser, অনিয়মিত।"},
{q:"Er arbeitet ___ als ich.",options:["viel","meisten","mehr"],answer:2,explain:"viel → mehr। — তুলনায় এই form ব্যবহার হয়।"},
{q:"Im Winter ist es ___ als im Sommer.",options:["kälter","kalt","kältesten"],answer:0,explain:"kalt → kälter, umlaut আসে।"},
{q:"Der Berg ist ___ als das Haus.",options:["hocher","höher","hochsten"],answer:1,explain:"hoch → höher, অনিয়মিত।"}],
"a2-superlativ-dass":[
{q:"Dhaka ist die ___ Stadt in Bangladesch.",options:["größer","größte","am größten"],answer:1,explain:"Noun-এর আগে article সহ: die größte Stadt।"},
{q:"Er spielt ___ Fußball in der Klasse.",options:["der beste","besser","am besten"],answer:2,explain:"Verb-এর সঙ্গে am besten।"},
{q:"Ich denke, dass das Wetter morgen gut ___.",options:["wird","werden","wirst"],answer:0,explain:"dass-বাক্যে verb শেষে: das Wetter wird।"},
{q:"Sie sagt, dass sie morgen arbeiten ___.",options:["müssen","muss","musst"],answer:1,explain:"sie muss, dass-বাক্যের শেষে।"},
{q:"___ esse ich Reis.",options:["Der liebste","Am liebsten","Lieber"],answer:1,explain:"সবচেয়ে পছন্দ = am liebsten।"},
{q:"Das ist die ___ Blume im Garten.",options:["schöner","am schönsten","schönste"],answer:2,explain:"die schönste Blume — noun-এর আগে -ste।"},
{q:"Von allen hat er ___ Geld.",options:["am meisten","mehr","meist"],answer:0,explain:"সবার মধ্যে সবচেয়ে বেশি = am meisten।"},
{q:"Ich glaube, dass sie schon ___.",options:["ist angekommen","angekommen sind","angekommen ist"],answer:2,explain:"dass-বাক্যে Perfekt-এর ist শেষে: angekommen ist।"},
{q:"Er ist der ___ Läufer.",options:["schnellsten","schnellste","schneller"],answer:1,explain:"der schnellste Läufer। — সবার মধ্যে সবচেয়ে বোঝাতে এই form।"},
{q:"Sie arbeitet ___ von allen.",options:["die fleißigste","fleißiger","am fleißigsten"],answer:2,explain:"Verb-এর সঙ্গে am ...-sten: am fleißigsten।"}],
"a2-reflexive-verben":[
{q:"Er freut ___ über das Geschenk.",options:["mich","sich","dich"],answer:1,explain:"er/sie-এর সঙ্গে sich।"},
{q:"Wir erinnern ___ an den Urlaub.",options:["uns","sich","euch"],answer:0,explain:"wir-এর সঙ্গে uns।"},
{q:"Trefft ihr ___ morgen?",options:["uns","sich","euch"],answer:2,explain:"ihr-এর সঙ্গে euch।"},
{q:"Ich wasche ___ die Hände.",options:["mich","mir","mein"],answer:1,explain:"শরীরের অংশ থাকলে Dativ: mir die Hände।"},
{q:"Ziehst du ___ schnell an?",options:["dich","dir","sich"],answer:0,explain:"sich anziehen, du-এর সঙ্গে dich।"},
{q:"Sie ärgern ___ über den Lärm. (Plural)",options:["uns","euch","sich"],answer:2,explain:"sie (Plural)-এর সঙ্গে sich।"},
{q:"Ich interessiere ___ für Musik.",options:["mir","mich","sich"],answer:1,explain:"sich interessieren, ich-এর সঙ্গে mich।"},
{q:"Tanvir und Rafik treffen ___ im Park.",options:["sich","uns","euch"],answer:0,explain:"দুজন মিলে দেখা করে: sie treffen sich।"},
{q:"Putzst du ___ die Zähne?",options:["dich","dein","dir"],answer:2,explain:"শরীরের অংশের সঙ্গে Dativ: dir die Zähne।"},
{q:"Wir freuen ___ auf morgen.",options:["sich","uns","euch"],answer:1,explain:"wir-এর সঙ্গে uns: wir freuen uns।"}],
"a2-wenn":[
{q:"Wenn du Zeit ___, ruf mich an.",options:["hast","hat","haben"],answer:0,explain:"wenn-বাক্যে verb শেষে: du hast।"},
{q:"Wenn ich müde bin, ___ ich früh ins Bett.",options:["gehen","gehe","gehst"],answer:1,explain:"wenn-বাক্যের পরে মূল verb আগে: gehe ich।"},
{q:"Ich freue mich, wenn er ___.",options:["kommen","kommst","kommt"],answer:2,explain:"er kommt, verb শেষে।"},
{q:"Wenn wir in Dhaka ___, besuchen wir dich.",options:["sind","ist","seid"],answer:0,explain:"wir sind, wenn-বাক্যের শেষে।"},
{q:"Wenn ich gut Deutsch sprechen ___, arbeite ich in Deutschland.",options:["können","kann","kannst"],answer:1,explain:"ich kann, verb শেষে।"},
{q:"Wenn die Kinder spielen, ___ sie laut.",options:["ist","seid","sind"],answer:2,explain:"মূল বাক্যে verb আগে: sind sie।"},
{q:"Sie lernt, wenn sie Zeit ___.",options:["hat","haben","hast"],answer:0,explain:"sie hat, verb শেষে।"},
{q:"Welcher Satz ist richtig?",options:["Wenn es regnet, ich bleibe zu Hause.","Wenn es regnet, bleibe ich zu Hause.","Wenn regnet es, bleibe ich zu Hause."],answer:1,explain:"wenn-বাক্যের পরে verb সবার আগে: bleibe ich।"},
{q:"Wenn du krank ___, geh zum Arzt.",options:["ist","bist","sind"],answer:1,explain:"du bist, wenn-বাক্যের শেষে।"},
{q:"Wenn du kommst, ___ wir zusammen essen.",options:["kann","könnt","können"],answer:2,explain:"মূল বাক্যে verb আগে: können wir।"}],
"a2-adjektiv-bestimmter-artikel":[
{q:"Ich kenne den ___ Mann.",options:["alten","alte","alter"],answer:0,explain:"Akkusativ maskulin: den alten Mann। — der/die/das-এর পরে adjective-এর ending।"},
{q:"Wir besuchen die ___ Stadt.",options:["schönen","schöne","schöner"],answer:1,explain:"Akkusativ feminin: die schöne Stadt। — der/die/das-এর পরে adjective-এর ending।"},
{q:"Sie hilft dem ___ Kind.",options:["kleine","kleiner","kleinen"],answer:2,explain:"Dativ neutral: dem kleinen Kind। — der/die/das-এর পরে adjective-এর ending।"},
{q:"Die ___ Bücher sind hier.",options:["neuen","neue","neuer"],answer:0,explain:"Plural-এ সবসময় -en: die neuen Bücher।"},
{q:"Er spricht mit der ___ Frau.",options:["junge","jungen","junger"],answer:1,explain:"Dativ feminin: der jungen Frau। — der/die/das-এর পরে adjective-এর ending।"},
{q:"Sie kauft das ___ Haus.",options:["großen","großer","große"],answer:2,explain:"Akkusativ neutral: das große Haus। — der/die/das-এর পরে adjective-এর ending।"},
{q:"Wir nehmen den ___ Zug.",options:["schnellen","schnelle","schneller"],answer:0,explain:"Akkusativ maskulin: den schnellen Zug। — der/die/das-এর পরে adjective-এর ending।"},
{q:"Der ___ Mann sitzt dort.",options:["alten","alte","alter"],answer:1,explain:"Nominativ maskulin: der alte Mann। — der/die/das-এর পরে adjective-এর ending।"},
{q:"Er gibt den ___ Kindern Wasser.",options:["kleine","kleiner","kleinen"],answer:2,explain:"Dativ Plural: den kleinen Kindern। — der/die/das-এর পরে adjective-এর ending।"},
{q:"Ich esse die ___ Suppe.",options:["heiße","heißen","heißer"],answer:0,explain:"Akkusativ feminin-এ -e: die heiße Suppe।"}],
"a2-ohne-mit-koennte":[
{q:"Er geht ohne ___ Bruder in die Stadt.",options:["meinen","meinem","meiner"],answer:0,explain:"ohne + Akkusativ maskulin: ohne meinen Bruder। — preposition অনুযায়ী case ঠিক হয়।"},
{q:"Wir fahren mit ___ Bahn.",options:["den","der","die"],answer:1,explain:"mit + Dativ, die Bahn → mit der Bahn। — preposition অনুযায়ী case ঠিক হয়।"},
{q:"Ohne ___ gehe ich nicht.",options:["dir","du","dich"],answer:2,explain:"ohne + Akkusativ pronoun: ohne dich। — preposition অনুযায়ী case ঠিক হয়।"},
{q:"Kommst du mit ___ zum Markt?",options:["mir","mich","ich"],answer:0,explain:"mit + Dativ pronoun: mit mir। — preposition অনুযায়ী case ঠিক হয়।"},
{q:"Sie arbeitet ___ einer Bank.",options:["mit","bei","ohne"],answer:1,explain:"প্রতিষ্ঠানে চাকরি = bei + Dativ।"},
{q:"Ihr ___ mehr üben. (পরামর্শ)",options:["könnte","könntest","könntet"],answer:2,explain:"ihr-এর সঙ্গে könntet — ভদ্র পরামর্শ।"},
{q:"Ich kann ohne ___ nichts kaufen.",options:["Geld","ein Geld","dem Geld"],answer:0,explain:"ohne Geld — article লাগে না।"},
{q:"Er schreibt mit ___ Stift.",options:["einen","einem","einer"],answer:1,explain:"mit-এর পরে Dativ: mit einem Stift।"}],
"a2-werden":[
{q:"Ich ___ später Lehrer.",options:["werde","wirst","wird"],answer:0,explain:"ich werde = আমি হবো।"},
{q:"Ihr ___ bald fertig.",options:["werden","werdet","wird"],answer:1,explain:"ihr werdet। — werden-এর form subject অনুযায়ী বদলায়।"},
{q:"Sie ___ morgen kommen. (Plural)",options:["wird","werdet","werden"],answer:2,explain:"sie (Plural) werden + Infinitive = ভবিষ্যৎ।"},
{q:"Es ___ heute warm.",options:["wird","werden","wirst"],answer:0,explain:"আবহাওয়া বদলে es wird।"},
{q:"Du ___ bestimmt gut Deutsch sprechen.",options:["wird","wirst","werden"],answer:1,explain:"du wirst। — werden-এর form subject অনুযায়ী বদলায়।"},
{q:"Wir ___ alle älter.",options:["wird","werdet","werden"],answer:2,explain:"wir werden। — werden-এর form subject অনুযায়ী বদলায়।"},
{q:"___ Sie morgen kommen?",options:["Werden","Wird","Wirst"],answer:0,explain:"formal Sie-এর সঙ্গে werden।"},
{q:"Ich werde dich morgen ___.",options:["anrufe","anrufen","angerufen"],answer:1,explain:"werden + Infinitive শেষে: anrufen।"},
{q:"Morgen wird es ___.",options:["regnet","geregnet","regnen"],answer:2,explain:"wird + Infinitive: regnen। — werden-এর form subject অনুযায়ী বদলায়।"},
{q:"Nusrat will Ärztin ___.",options:["werden","wird","wirst"],answer:0,explain:"Modalverb-এর পরে Infinitive: werden।"}],
"a2-adjektiv-unbestimmter-artikel":[
{q:"Das ist eine ___ Frau.",options:["schöne","schönen","schöner"],answer:0,explain:"Nominativ feminin: eine schöne Frau। — ein/eine-এর পরে adjective-এর ending।"},
{q:"Ein ___ Kind spielt im Garten.",options:["kleine","kleines","kleinen"],answer:1,explain:"Nominativ neutral: ein kleines Kind। — ein/eine-এর পরে adjective-এর ending।"},
{q:"Sie hilft einem ___ Mann.",options:["alte","alter","alten"],answer:2,explain:"Dativ maskulin: einem alten Mann। — ein/eine-এর পরে adjective-এর ending।"},
{q:"Er wohnt in einer ___ Wohnung.",options:["neuen","neue","neuer"],answer:0,explain:"Dativ feminin: einer neuen Wohnung। — ein/eine-এর পরে adjective-এর ending।"},
{q:"Ich trinke einen ___ Tee.",options:["heißer","heißen","heiße"],answer:1,explain:"Akkusativ maskulin: einen heißen Tee। — ein/eine-এর পরে adjective-এর ending।"},
{q:"Sie hat keine ___ Kinder.",options:["kleine","kleiner","kleinen"],answer:2,explain:"keine-এর পরে Plural-এ -en: keine kleinen Kinder।"},
{q:"Er ist ein ___ Lehrer.",options:["guter","gute","guten"],answer:0,explain:"Nominativ maskulin: ein guter Lehrer। — ein/eine-এর পরে adjective-এর ending।"},
{q:"Ich lese ein ___ Buch.",options:["interessante","interessantes","interessanten"],answer:1,explain:"Akkusativ neutral: ein interessantes Buch। — ein/eine-এর পরে adjective-এর ending।"},
{q:"Ich lerne mit meinen ___ Freunden.",options:["neue","neuer","neuen"],answer:2,explain:"meine-এর পরে Dativ Plural-এ -en: meinen neuen Freunden।"},
{q:"Sie spricht mit einem ___ Mädchen.",options:["kleinen","kleine","kleiner"],answer:0,explain:"das Mädchen neutral, Dativ-এ einem kleinen Mädchen।"}],
"a2-indirekte-fragen":[
{q:"Weißt du, ob er morgen arbeiten ___?",options:["kann","können","kannst"],answer:0,explain:"ob-বাক্যে verb শেষে: er kann।"},
{q:"Wissen Sie, wo der Bahnhof ___?",options:["sind","ist","bist"],answer:1,explain:"verb শেষে: wo der Bahnhof ist।"},
{q:"Er fragt, wann der Kurs ___.",options:["beginnen","beginnst","beginnt"],answer:2,explain:"der Kurs beginnt, verb শেষে।"},
{q:"Sie fragt, warum er so spät ___.",options:["kommt","kommen","kommst"],answer:0,explain:"er kommt, verb শেষে।"},
{q:"(হ্যাঁ/না প্রশ্ন) Ich weiß nicht, ___ er kommt.",options:["dass","ob","wenn"],answer:1,explain:"হ্যাঁ/না প্রশ্নের indirect form-এ ob।"},
{q:"Weißt du, wie viel das ___?",options:["kosten","kostest","kostet"],answer:2,explain:"das kostet, verb শেষে।"},
{q:"Er fragt, woher sie ___.",options:["kommt","kommen","kommst"],answer:0,explain:"sie kommt, verb শেষে।"},
{q:"Ich weiß nicht, ob sie schon ___.",options:["ist angekommen","angekommen ist","angekommen sind"],answer:1,explain:"ob-বাক্যে Perfekt-এর ist শেষে।"},
{q:"Weißt du, wer das ___?",options:["sind","bist","ist"],answer:2,explain:"wer das ist — verb শেষে।"},
{q:"Welcher Satz ist richtig?",options:["Kannst du mir sagen, wo wohnt er?","Kannst du mir sagen, wo er wohnt?","Kannst du mir sagen, wo er wohnen?"],answer:1,explain:"indirect প্রশ্নে verb শেষে: wo er wohnt।"}],
"a2-ortsangaben":[
{q:"Sie geht ___ Lehrerin.",options:["zur","zum","nach der"],answer:0,explain:"মানুষের কাছে zu + der = zur Lehrerin।"},
{q:"Wir gehen ___ Stadt.",options:["in der","in die","nach der"],answer:1,explain:"ভিতরে ঢোকা = in + Akkusativ: in die Stadt।"},
{q:"Ich warte ___ Bahnhof.",options:["an den","nach dem","am"],answer:2,explain:"অবস্থান = an + Dativ: am Bahnhof।"},
{q:"(উৎস) Sie kommt ___ Khulna.",options:["aus","bei","zu"],answer:0,explain:"উৎস/জন্মস্থান বোঝালে aus।"},
{q:"Sie kommt gerade ___ Arzt.",options:["aus dem","vom","bei dem"],answer:1,explain:"কারো কাছ থেকে ফেরা = von + dem = vom Arzt।"},
{q:"(খালার বাড়িতে) Heute Abend bin ich ___ meiner Tante.",options:["mit","zu","bei"],answer:2,explain:"কারো বাড়িতে থাকা = bei + Dativ।"},
{q:"Der Bus fährt ___ Stadt.",options:["durch die","durch der","bei die"],answer:0,explain:"ভিতর দিয়ে = durch + Akkusativ: durch die Stadt।"},
{q:"Ich gehe jetzt ___ Hause.",options:["zu","nach","in"],answer:1,explain:"বাড়ির দিকে যাওয়া = nach Hause।"}],
"a2-sollte":[
{q:"Ihr ___ mehr schlafen.",options:["solltet","sollte","sollten"],answer:0,explain:"ihr solltet। — পরামর্শে sollte-এর এই form।"},
{q:"Sie ___ früher kommen. (Plural)",options:["sollte","sollten","solltest"],answer:1,explain:"sie (Plural) sollten। — পরামর্শে sollte-এর এই form।"},
{q:"___ wir früher losfahren?",options:["Sollte","Solltest","Sollten"],answer:2,explain:"wir sollten — পরামর্শের প্রশ্ন।"},
{q:"Du ___ nicht so viel Handy schauen.",options:["solltest","sollte","sollten"],answer:0,explain:"du solltest nicht। — পরামর্শে sollte-এর এই form।"},
{q:"Er ___ mehr Wasser trinken.",options:["solltest","sollte","solltet"],answer:1,explain:"er sollte। — পরামর্শে sollte-এর এই form।"},
{q:"Du solltest jeden Tag Deutsch ___.",options:["übst","geübt","üben"],answer:2,explain:"sollte + Infinitive শেষে: üben।"},
{q:"Wir ___ pünktlich sein.",options:["sollten","sollte","solltest"],answer:0,explain:"wir sollten। — পরামর্শে sollte-এর এই form।"},
{q:"(formal, একজনকে) Sie ___ sich ausruhen.",options:["sollte","sollten","solltest"],answer:1,explain:"formal Sie-এর সঙ্গে sollten।"},
{q:"Nusrat ___ sich ausruhen, sie ist müde.",options:["solltest","solltet","sollte"],answer:2,explain:"Nusrat = sie, তাই sollte।"},
{q:"Welcher Satz ist richtig?",options:["Du solltest mehr schlafen.","Du solltest schlafen mehr.","Du mehr schlafen solltest."],answer:0,explain:"solltest দ্বিতীয় জায়গায়, Infinitive শেষে।"}],
"a2-was-fuer-ein":[
{q:"Was für ___ Arbeit suchst du?",options:["eine","ein","einen"],answer:0,explain:"die Arbeit feminin: was für eine Arbeit। — noun-এর gender অনুযায়ী ein বদলায়।"},
{q:"Was für ___ Buch liest du?",options:["eine","ein","einen"],answer:1,explain:"das Buch neutral: was für ein Buch। — noun-এর gender অনুযায়ী ein বদলায়।"},
{q:"Was für ___ Lehrer hast du?",options:["ein","eine","einen"],answer:2,explain:"Akkusativ maskulin: was für einen Lehrer। — noun-এর gender অনুযায়ী ein বদলায়।"},
{q:"Was für ___ sind das?",options:["Leute","ein Leute","einen Leute"],answer:0,explain:"Plural-এ ein থাকে না: Was für Leute?"},
{q:"Was für ___ Wetter ist das!",options:["eine","ein","einen"],answer:1,explain:"das Wetter neutral: was für ein Wetter। — noun-এর gender অনুযায়ী ein বদলায়।"},
{q:"Was für ___ Stadt ist Dhaka?",options:["ein","einen","eine"],answer:2,explain:"die Stadt feminin: was für eine Stadt। — noun-এর gender অনুযায়ী ein বদলায়।"},
{q:"Was für ___ Film siehst du gern?",options:["einen","ein","eine"],answer:0,explain:"Akkusativ maskulin: was für einen Film। — noun-এর gender অনুযায়ী ein বদলায়।"},
{q:"Was für ___ Auto hat er?",options:["eine","ein","einen"],answer:1,explain:"das Auto neutral: was für ein Auto। — noun-এর gender অনুযায়ী ein বদলায়।"},
{q:"Was für ___ gibt es hier?",options:["ein Kurse","eine Kurse","Kurse"],answer:2,explain:"Plural-এ ein নেই: Was für Kurse?"},
{q:"Er fragt, was für ein Geschenk sie ___.",options:["will","wollen","willst"],answer:0,explain:"indirect প্রশ্নে verb শেষে: sie will।"}],
"a2-deshalb-trotzdem":[
{q:"Er ist müde, deshalb ___ er früh.",options:["schläft","schlafen","schläfst"],answer:0,explain:"deshalb-এর পরে verb আগে: schläft er।"},
{q:"(তবুও) Es ist kalt, ___ gehe ich spazieren.",options:["deshalb","trotzdem","weil"],answer:1,explain:"বাধা সত্ত্বেও = trotzdem।"},
{q:"(তাই) Ich bin krank, ___ bleibe ich zu Hause.",options:["trotzdem","weil","deshalb"],answer:2,explain:"কারণের ফল = deshalb।"},
{q:"Er hat wenig Zeit, trotzdem ___ er mir.",options:["hilft","helfen","hilfst"],answer:0,explain:"trotzdem-এর পরে verb আগে: hilft er।"},
{q:"Wir haben Hunger, deshalb ___ wir etwas.",options:["isst","essen","esst"],answer:1,explain:"deshalb essen wir — verb দ্বিতীয় জায়গায়।"},
{q:"Deutsch ist schwer, trotzdem ___ ich weiter.",options:["lernt","lernen","lerne"],answer:2,explain:"trotzdem lerne ich। — এর পরে verb দ্বিতীয় জায়গায় থাকে।"},
{q:"Du bist krank, deshalb ___ du zu Hause bleiben.",options:["solltest","sollte","sollten"],answer:0,explain:"deshalb solltest du — verb আগে।"},
{q:"Welcher Satz mit deshalb ist richtig?",options:["Es regnet, deshalb ich bleibe zu Hause.","Es regnet, deshalb bleibe ich zu Hause.","Es regnet, deshalb zu Hause ich bleibe."],answer:1,explain:"deshalb-এর পরে verb দ্বিতীয় জায়গায়: bleibe ich।"},
{q:"Welcher Satz mit trotzdem ist richtig?",options:["Ich bin müde, trotzdem ich lerne weiter.","Ich bin müde, trotzdem weiter ich lerne.","Ich bin müde, trotzdem lerne ich weiter."],answer:2,explain:"trotzdem-এর পরে verb আগে: lerne ich।"},
{q:"Ich habe keine Zeit, deshalb ___ ich nicht kommen.",options:["kann","können","kannst"],answer:0,explain:"deshalb kann ich — verb আগে।"}],
"a2-verben-dativ-akkusativ":[
{q:"Ich gebe ___ . (das Buch, ihm)",options:["es ihm","ihm es","es ihn"],answer:0,explain:"দুটোই pronoun হলে Akkusativ আগে: es ihm।"},
{q:"Er gibt ___ . (die Tasche, ihr)",options:["ihr sie","sie ihr","sie sie"],answer:1,explain:"Akkusativ pronoun আগে: sie ihr।"},
{q:"Sie schenkt ___ eine Uhr.",options:["die Mutter","den Mutter","der Mutter"],answer:2,explain:"কাকে = Dativ: der Mutter।"},
{q:"Kannst du ___ den Weg zeigen?",options:["mir","mich","mein"],answer:0,explain:"কাকে দেখাবে = Dativ: mir।"},
{q:"Ich gebe ___ dem Mann. (das Buch)",options:["ihn","es","sie"],answer:1,explain:"das Buch = es, pronoun আগে বসে।"},
{q:"Sie schickt ___ die Fotos.",options:["ihn","er","ihm"],answer:2,explain:"কাকে পাঠায় = Dativ: ihm।"},
{q:"Er erklärt ___ die Aufgabe.",options:["den Kindern","die Kinder","der Kinder"],answer:0,explain:"Plural Dativ: den Kindern। — কাকে = Dativ, কী = Akkusativ।"},
{q:"Bringst du ___ Wasser?",options:["wir","uns","unser"],answer:1,explain:"কাদের জন্য = Dativ: uns।"},
{q:"Kannst du ___ geben? (die Regel, mir)",options:["mir sie","sie mich","sie mir"],answer:2,explain:"দুটো pronoun: Akkusativ আগে — sie mir।"},
{q:"Ich zeige ___ die Stadt.",options:["einem Freund","einen Freund","ein Freund"],answer:0,explain:"কাকে = Dativ maskulin: einem Freund।"}],
"a2-wechselpraepositionen":[
{q:"Stell die Flasche bitte in ___ Kühlschrank!",options:["den","dem","der"],answer:0,explain:"Wohin? রাখছি = Akkusativ: in den Kühlschrank।"},
{q:"Die Flasche steht ___ Kühlschrank.",options:["ins","im","am"],answer:1,explain:"Wo? অবস্থান = Dativ: im Kühlschrank।"},
{q:"Die Katze liegt unter ___ Bett.",options:["den","das","dem"],answer:2,explain:"Wo? Dativ neutral: unter dem Bett। — Wo হলে Dativ, Wohin হলে Akkusativ।"},
{q:"Setz dich zwischen Rafik und ___!",options:["mich","mir","ich"],answer:0,explain:"Wohin? Akkusativ: zwischen Rafik und mich। — Wo হলে Dativ, Wohin হলে Akkusativ।"},
{q:"Er stellt das Fahrrad hinter ___ Haus.",options:["dem","das","den"],answer:1,explain:"Wohin? Akkusativ neutral: hinter das Haus। — Wo হলে Dativ, Wohin হলে Akkusativ।"},
{q:"Das Fahrrad steht vor ___ Haus.",options:["das","den","dem"],answer:2,explain:"Wo? Dativ neutral: vor dem Haus। — Wo হলে Dativ, Wohin হলে Akkusativ।"},
{q:"Das Bild hängt an ___ Wand.",options:["der","die","den"],answer:0,explain:"Wo? ঝুলে আছে = Dativ: an der Wand।"},
{q:"Setz dich auf ___ Stuhl!",options:["dem","den","der"],answer:1,explain:"Wohin? বসছি = Akkusativ: auf den Stuhl।"}],
"a2-als-wenn":[
{q:"(একবার, অতীতে) ___ wir in Sylhet ankamen, regnete es.",options:["Als","Wenn","Weil"],answer:0,explain:"অতীতে একবারের ঘটনা = als।"},
{q:"___ ich müde bin, trinke ich Tee.",options:["Als","Wenn","Dass"],answer:1,explain:"বর্তমানে বারবার = wenn।"},
{q:"Immer ___ er Zeit hatte, las er ein Buch.",options:["als","weil","wenn"],answer:2,explain:"অতীতে বারবার হলেও wenn।"},
{q:"Als sie ein Kind ___, spielte sie draußen.",options:["war","waren","bist"],answer:0,explain:"als-বাক্যে verb শেষে: sie war।"},
{q:"Als ich ankam, ___ er schon da.",options:["waren","war","warst"],answer:1,explain:"als-বাক্যের পরে মূল verb আগে: war er।"},
{q:"Wenn du morgen kommst, ___ wir zusammen.",options:["isst","esst","essen"],answer:2,explain:"wenn-বাক্যের পরে verb আগে: essen wir।"},
{q:"Als er die Prüfung ___, freute er sich sehr.",options:["bestand","besteht","bestehen"],answer:0,explain:"অতীতের একবারের ঘটনা, verb শেষে: bestand।"},
{q:"(প্রতিদিন) ___ ich nach Hause komme, esse ich.",options:["Als","Wenn","Ob"],answer:1,explain:"প্রতিদিনের অভ্যাস = wenn।"},
{q:"Ich freue mich, wenn du mich ___.",options:["besuchen","besucht","besuchst"],answer:2,explain:"du besuchst, verb শেষে।"},
{q:"Welcher Satz ist richtig?",options:["Als ich klein war, wohnte ich in Khulna.","Als ich war klein, wohnte ich in Khulna.","Als ich klein war, ich wohnte in Khulna."],answer:0,explain:"als-বাক্যে verb শেষে, মূল বাক্যে verb আগে।"}],
"a2-konjunktiv2-wuerde":[
{q:"Ich ___ gern nach Deutschland reisen.",options:["würde","würdest","würden"],answer:0,explain:"ich würde + Infinitive = ইচ্ছা।"},
{q:"___ du bitte das Fenster öffnen?",options:["Würde","Würdest","Würden"],answer:1,explain:"du-এর সঙ্গে würdest — ভদ্র অনুরোধ।"},
{q:"Wenn ich mehr Geld ___, würde ich ein Auto kaufen.",options:["hätten","hättest","hätte"],answer:2,explain:"ich hätte = থাকত (কল্পনা)।"},
{q:"An deiner Stelle ___ ich vorsichtig.",options:["wäre","wären","wärst"],answer:0,explain:"তোমার জায়গায় হলে = wäre ich।"},
{q:"Wir ___ gern helfen.",options:["würde","würden","würdest"],answer:1,explain:"wir würden। — ইচ্ছা/কল্পনায় Konjunktiv II-এর form।"},
{q:"Sie ___ gern mehr Zeit für ihre Familie.",options:["hätten","hättest","hätte"],answer:2,explain:"sie hätte gern = সে চাইত।"},
{q:"Ich würde gern in Berlin ___.",options:["wohnen","wohne","gewohnt"],answer:0,explain:"würde + Infinitive শেষে: wohnen।"},
{q:"Sie ___ gern hier. (Plural)",options:["wäre","wären","wärst"],answer:1,explain:"sie (Plural) wären। — ইচ্ছা/কল্পনায় Konjunktiv II-এর form।"},
{q:"___ du Zeit für mich?",options:["Hätte","Hätten","Hättest"],answer:2,explain:"du-এর সঙ্গে hättest — ভদ্র প্রশ্ন।"},
{q:"Er ___ gern Arzt werden.",options:["würde","würdest","würden"],answer:0,explain:"er würde gern = সে হতে চাইত।"}],
"a2-verben-mit-praepositionen":[
{q:"Die Kinder haben Angst ___ dem Hund.",options:["vor","für","auf"],answer:0,explain:"Angst haben vor + Dativ। — verb-এর সঙ্গে এই preposition মুখস্থ রাখো।"},
{q:"Er nimmt ___ einem Deutschkurs teil.",options:["in","an","für"],answer:1,explain:"teilnehmen an + Dativ। — verb-এর সঙ্গে এই preposition মুখস্থ রাখো।"},
{q:"Sie fragt ___ dem Weg zum Bahnhof.",options:["über","für","nach"],answer:2,explain:"fragen nach + Dativ = খোঁজ করা।"},
{q:"Erinnerst du dich ___ unseren Lehrer?",options:["an","über","von"],answer:0,explain:"sich erinnern an + Akkusativ। — verb-এর সঙ্গে এই preposition মুখস্থ রাখো।"},
{q:"Wir sprechen ___ den Film.",options:["mit","über","für"],answer:1,explain:"বিষয়ে কথা = sprechen über + Akkusativ।"},
{q:"Ich spreche ___ meiner Mutter.",options:["über","von","mit"],answer:2,explain:"কারো সঙ্গে কথা = sprechen mit + Dativ।"},
{q:"(ইতিমধ্যে পেয়েছে) Sie freut sich ___ das Geschenk.",options:["über","auf","für"],answer:0,explain:"পাওয়া জিনিসে খুশি = sich freuen über।"},
{q:"___ sprecht ihr? — Über den Kurs.",options:["Mit wem","Worüber","Wofür"],answer:1,explain:"জিনিস/বিষয় হলে wo + preposition: worüber।"}],
"a2-indefinitpronomen":[
{q:"(কেউ একজন) ___ hat angerufen.",options:["Jemand","Niemand","Alles"],answer:0,explain:"jemand = কেউ একজন।"},
{q:"(কেউ না) ___ kennt die Antwort.",options:["Jemand","Niemand","Nichts"],answer:1,explain:"niemand = কেউ না।"},
{q:"(সবকিছু) Er hat ___ verstanden.",options:["nichts","jemand","alles"],answer:2,explain:"alles = সবকিছু।"},
{q:"(কিছুই না) Ich habe heute ___ gegessen.",options:["nichts","alles","jemand"],answer:0,explain:"nichts = কিছুই না।"},
{q:"Hast du einen Stift? — Ja, ich habe ___.",options:["eine","einen","eins"],answer:1,explain:"der Stift maskulin Akkusativ: einen। — আগের noun-এর gender/case অনুযায়ী form।"},
{q:"Hast du ein Handy? — Ja, ich habe ___.",options:["eine","einen","eins"],answer:2,explain:"das Handy neutral: eins। — আগের noun-এর gender/case অনুযায়ী form।"},
{q:"Hast du ___ geholfen? (কাউকে)",options:["jemandem","jemanden","jemand"],answer:0,explain:"helfen-এর পরে Dativ, তাই jemandem।"},
{q:"Ich habe mit ___ gesprochen. (কারো সঙ্গে না)",options:["niemanden","niemandem","niemand"],answer:1,explain:"mit-এর পরে Dativ, তাই niemandem।"},
{q:"Kennst du einen guten Lehrer? — Ja, ___ arbeitet hier.",options:["eine","eines","einer"],answer:2,explain:"der Lehrer maskulin Nominativ: einer। — আগের noun-এর gender/case অনুযায়ী form।"},
{q:"(সবকিছু) ___ ist gut.",options:["Alles","Nichts","Jemand"],answer:0,explain:"alles = সবকিছু, Nominativ-এ Alles।"}],
"a2-waehrend-bevor-nachdem":[
{q:"Während ich ___, hört er Musik.",options:["koche","kochen","kochst"],answer:0,explain:"während-বাক্যে verb শেষে: ich koche।"},
{q:"Bevor du gehst, ___ mich an!",options:["ruft","ruf","rufen"],answer:1,explain:"bevor-বাক্যের পরে মূল verb আগে: ruf mich an।"},
{q:"Nachdem sie angekommen ___, rief sie ihre Mutter an.",options:["waren","bist","war"],answer:2,explain:"nachdem-এ Plusquamperfekt: angekommen war।"},
{q:"(একই সময়ে) ___ er lernt, hört er Musik.",options:["Während","Bevor","Nachdem"],answer:0,explain:"দুটি কাজ একই সময়ে = während।"},
{q:"(আগে) ___ der Kurs beginnt, trinke ich einen Tee.",options:["Während","Bevor","Nachdem"],answer:1,explain:"কোর্স শুরুর আগে = bevor।"},
{q:"Nachdem er seine Hausaufgaben gemacht ___, spielte er Fußball.",options:["hatten","hast","hatte"],answer:2,explain:"nachdem-এ Plusquamperfekt: gemacht hatte।"},
{q:"Während es ___, blieben wir zu Hause.",options:["regnete","regnet","regen"],answer:0,explain:"অতীতে während-বাক্যে verb শেষে: regnete।"},
{q:"Bevor du ins Bett ___, putz dir die Zähne.",options:["gehen","gehst","geht"],answer:1,explain:"du gehst, bevor-বাক্যের শেষে।"},
{q:"Nachdem ich gegessen hatte, ___ ich spazieren.",options:["gehen","gehst","ging"],answer:2,explain:"nachdem-বাক্যের পরে মূল verb আগে: ging ich।"},
{q:"Welcher Satz ist richtig?",options:["Während ich koche, hört Rafik Musik.","Während ich koche, Rafik hört Musik.","Während koche ich, hört Rafik Musik."],answer:0,explain:"während-বাক্যে verb শেষে, মূল বাক্যে verb আগে।"}],
"a2-relativsaetze":[
{q:"Das ist der Mann, ___ in Dhaka wohnt.",options:["der","den","die"],answer:0,explain:"der Mann, Relativsatz-এ subject = der।"},
{q:"Das ist der Mann, ___ ich kenne.",options:["der","den","die"],answer:1,explain:"Relativsatz-এ object = Akkusativ den।"},
{q:"Die Frau, ___ ich gestern gesehen habe, ist nett.",options:["der","den","die"],answer:2,explain:"die Frau feminin, Akkusativ-এও die।"},
{q:"Das Buch, ___ auf dem Tisch liegt, ist neu.",options:["das","den","die"],answer:0,explain:"das Buch neutral, subject = das। — Relativpronomen noun-এর gender অনুযায়ী হয়।"},
{q:"Die Kinder, ___ im Park spielen, sind laut.",options:["den","die","das"],answer:1,explain:"Plural subject = die। — Relativpronomen noun-এর gender অনুযায়ী হয়।"},
{q:"Ich suche einen Kurs, ___ ich online machen kann.",options:["der","das","den"],answer:2,explain:"der Kurs, object = Akkusativ den। — Relativpronomen noun-এর gender অনুযায়ী হয়।"},
{q:"Das ist der Lehrer, der uns ___.",options:["hilft","helfen","hilfst"],answer:0,explain:"Relativsatz-এ verb শেষে: der uns hilft।"},
{q:"Wo ist die Tasche, ___ ich gekauft habe?",options:["der","die","den"],answer:1,explain:"die Tasche feminin, Akkusativ-এ die।"},
{q:"Das Kind, ___ sie kennt, ist hier.",options:["den","die","das"],answer:2,explain:"das Kind neutral, object = das। — Relativpronomen noun-এর gender অনুযায়ী হয়।"},
{q:"Die Leute, ___ wir treffen, sind nett.",options:["die","den","der"],answer:0,explain:"Plural object = die। — Relativpronomen noun-এর gender অনুযায়ী হয়।"}]
};

const PRACTICE_BANK_B1 = {
"b1-infinitiv-mit-zu":[
{q:"Sie hat Angst, allein nach Hause ___ .",options:["zu gehen","gegangen","gehen zu"],answer:0,explain:"Angst haben-এর পর zu + infinitive হয়: zu gehen।"},
{q:"Es ist verboten, hier ___ .",options:["geraucht","zu rauchen","rauchen zu"],answer:1,explain:"Es ist verboten-এর পর zu + infinitive হয়।"},
{q:"Ich hoffe, dich bald ___ .",options:["wiedersehen zu","zu wiedersehen","wiederzusehen"],answer:2,explain:"trennbares Verb-এ zu মাঝখানে বসে: wiederzusehen।"},
{q:"___ ist sehr gesund.",options:["Schwimmen das","Zu schwimmen das","Das Schwimmen"],answer:2,explain:"infinitive Nomen হলে das + বড় হাতের শব্দ: das Schwimmen।"},
{q:"Hast du Lust, mit mir ins Kino ___ ?",options:["gekommen","zu kommen","kommen zu"],answer:1,explain:"Lust haben-এর পর zu + infinitive হয়।"},
{q:"Sie vergisst oft, die Tür ___ .",options:["abzuschließen","zu abschließen","abschließen zu"],answer:0,explain:"trennbares Verb abschließen-এ zu মাঝখানে: abzuschließen।"},
{q:"Es ist schwer, den Text ohne Wörterbuch ___ .",options:["zu verstehen","verstanden","verstehen zu"],answer:0,explain:"Es ist schwer-এর পর zu + infinitive হয়।"},
{q:"Wir planen, nächsten Monat ___ .",options:["umzuziehen","umziehen zu","zu umziehen"],answer:0,explain:"umziehen trennbares Verb, তাই umzuziehen।"},
{q:"Er hat keine Zeit, mit uns ___ .",options:["zu essen","essen zu","gegessen"],answer:0,explain:"keine Zeit haben-এর পর zu + infinitive হয়।"},
{q:"Sie beginnt jeden Morgen um sechs ___ .",options:["zu arbeiten","gearbeitet","arbeiten zu"],answer:0,explain:"beginnen-এর পর zu + infinitive হয়।"}
],
"b1-da-weil-obwohl":[
{q:"Obwohl es schneit, ___ wir mit dem Auto.",options:["gefahren","fahren","wir fahren"],answer:1,explain:"obwohl-অংশের পর মূল বাক্যে verb দ্বিতীয় জায়গায় থাকে।"},
{q:"Er geht zur Arbeit, obwohl er ___ .",options:["krank ist","ist krank","krank sein"],answer:0,explain:"obwohl-এর পর verb বাক্যের শেষে যায়।"},
{q:"Warum lernst du Deutsch? — Weil ich in Deutschland ___ .",options:["möchte arbeiten","arbeiten möchten","arbeiten möchte"],answer:2,explain:"weil-এর পর Modalverb শেষে থাকে: arbeiten möchte।"},
{q:"Da der Bus nicht kommt, ___ wir ein Taxi.",options:["genommen","nehmen","wir nehmen"],answer:1,explain:"da-অংশের পর মূল বাক্যে verb দ্বিতীয় জায়গায় থাকে।"},
{q:"Sie lächelt, obwohl sie ___ .",options:["traurig ist","ist traurig","traurig sein"],answer:0,explain:"obwohl-এর পর verb শেষে: traurig ist।"},
{q:"___ sie krank ist, geht sie zur Arbeit.",options:["Weil","Deshalb","Obwohl"],answer:2,explain:"অসুস্থ সত্ত্বেও কাজে যাওয়া বৈপরীত্য, তাই obwohl।"},
{q:"Ich nehme einen Regenschirm mit, weil es ___ .",options:["Regen","regnet","regnen"],answer:1,explain:"weil-এর পর verb শেষে, es-এর সঙ্গে regnet।"},
{q:"Da ich morgen früh aufstehen muss, ___ ich heute früh ins Bett.",options:["gehe","ich gehe","gegangen"],answer:0,explain:"da-অংশের পর মূল বাক্যে verb দ্বিতীয় জায়গায়: gehe ich।"},
{q:"Obwohl der Film lang war, ___ ich ihn interessant.",options:["ich fand","interessant fand ich","fand"],answer:2,explain:"obwohl-অংশের পর verb দ্বিতীয় জায়গায় থাকে।"},
{q:"___ das Wetter schlecht ist, machen wir einen Ausflug.",options:["Darum","Obwohl","Weil"],answer:1,explain:"খারাপ আবহাওয়া সত্ত্বেও বেড়ানো বৈপরীত্য, তাই obwohl।"}
],
"b1-lassen":[
{q:"Wir lassen unsere Wohnung neu ___ .",options:["streichen","gestrichen","zu streichen"],answer:0,explain:"lassen-এর পর infinitive হয়, zu ছাড়া।"},
{q:"Ihr ___ euch die Haare schneiden.",options:["lasst","lassen","lässt"],answer:0,explain:"ihr-এর সঙ্গে lassen-এর রূপ lasst।"},
{q:"Lass mich bitte ___ !",options:["ausgeredet","ausreden","zu ausreden"],answer:1,explain:"lassen-এর পর infinitive: ausreden।"},
{q:"Er lässt sich beim Arzt ___ .",options:["untersuchen","untersucht","zu untersuchen"],answer:0,explain:"কাউকে দিয়ে পরীক্ষা করানো: lässt sich untersuchen।"},
{q:"Die Mutter lässt das Kind allein zur Schule ___ .",options:["geht","gegangen","gehen"],answer:2,explain:"lassen-এর পর infinitive: gehen।"},
{q:"Ich lasse mir beim Friseur die Haare ___ .",options:["gewaschen","waschen","wäscht"],answer:1,explain:"lassen + infinitive, zu ছাড়া।"},
{q:"Sie lassen ihr neues Haus ___ .",options:["bauen","gebaut","zu bauen"],answer:0,explain:"অন্য কাউকে দিয়ে বাড়ি বানানো: lassen bauen।"},
{q:"Du lässt deine Tasche hier ___ .",options:["liegt","gelegen","liegen"],answer:2,explain:"liegen lassen মানে রেখে যাওয়া, infinitive হয়।"},
{q:"Der Chef lässt die Mitarbeiter heute früher nach Hause ___ .",options:["gegangen","gehen","geht"],answer:1,explain:"lassen-এর পর infinitive: gehen।"},
{q:"„Lass mich schlafen!“ মানে কী?",options:["আমাকে ঘুমাতে দাও!","আমাকে ঘুম পাড়িয়ে দাও!","আমি ঘুমাতে যাই!"],answer:0,explain:"lassen দিয়ে অনুমতি বোঝায়: আমাকে ঘুমাতে দাও।"}
],
"b1-genitiv-wegen-trotz":[
{q:"Wegen des starken ___ bleiben die Fenster geschlossen.",options:["Windes","Winden","Wind"],answer:0,explain:"maskulin Genitiv-এ Nomen-এর শেষে -es হয়: des Windes।"},
{q:"Trotz ___ Angst spricht sie vor der Klasse.",options:["meinen","meiner","meine"],answer:1,explain:"trotz + Genitiv feminin: trotz meiner Angst।"},
{q:"Während des langen ___ hat er geschlafen.",options:["Film","Films","Filmen"],answer:1,explain:"maskulin Genitiv: des Films।"},
{q:"Statt ___ Tasse Tee trinkt er Kaffee.",options:["eine","einem","einer"],answer:2,explain:"statt + Genitiv feminin: statt einer Tasse।"},
{q:"Das Zimmer ___ Kindes ist hell.",options:["den","des","der"],answer:1,explain:"neutral Genitiv Artikel হলো des।"},
{q:"Wegen ___ Staus kommt er zu spät.",options:["des","dem","das"],answer:0,explain:"লেখায় wegen + Genitiv: wegen des Staus।"},
{q:"Die Meinung ___ Lehrers ist wichtig.",options:["der","den","des"],answer:2,explain:"maskulin Genitiv Artikel হলো des।"},
{q:"Während ___ Reise hat sie viele Fotos gemacht.",options:["den","der","die"],answer:1,explain:"während + Genitiv feminin: während der Reise।"}
],
"b1-deshalb-sodass":[
{q:"Sie spricht deutlich, ___ alle sie verstehen.",options:["weil","sodass","obwohl"],answer:1,explain:"ফল বোঝাতে sodass, আর verb শেষে থাকে।"},
{q:"Er war so müde, ___ er sofort einschlief.",options:["dass","deshalb","weil"],answer:0,explain:"so ... dass গঠনে দ্বিতীয় অংশ dass দিয়ে শুরু হয়।"},
{q:"Das Wetter ist schlecht, deshalb ___ wir zu Hause.",options:["bleibt","geblieben","bleiben"],answer:2,explain:"deshalb-এর পর verb দ্বিতীয় জায়গায়: bleiben wir।"},
{q:"Ich habe wenig Geld, darum ___ ich jeden Monat etwas.",options:["gespart","spare","sparen"],answer:1,explain:"darum-এর পর verb দ্বিতীয় জায়গায় থাকে।"},
{q:"Sie lernt fleißig, sodass sie die Prüfung ___ .",options:["besteht","bestehen","bestanden"],answer:0,explain:"sodass-এর পর verb শেষে, sie-এর সঙ্গে besteht।"},
{q:"Der Koffer ist so schwer, dass ich ihn nicht ___ kann.",options:["trage","getragen","tragen"],answer:2,explain:"Modalverb kann-এর আগে infinitive: tragen।"},
{q:"Er hat den Bus verpasst, deshalb ___ er zu spät.",options:["gekommen","kommt","kommen"],answer:1,explain:"deshalb-এর পর verb দ্বিতীয় জায়গায়: kommt er।"},
{q:"Sprich bitte langsam, ___ ich dich gut verstehe.",options:["sodass","obwohl","weil"],answer:0,explain:"ফল বোঝাতে sodass ব্যবহার হয়।"},
{q:"Es ist hier so laut, dass man nichts ___ .",options:["hören","gehört","hört"],answer:2,explain:"dass-এর পর verb শেষে, man-এর সঙ্গে hört।"},
{q:"Sie war krank, darum ___ sie nicht zur Arbeit.",options:["gegangen","ging","gehen"],answer:1,explain:"darum-এর পর verb দ্বিতীয় জায়গায়: ging sie।"}
],
"b1-praeteritum":[
{q:"Gestern ___ er erst um zehn Uhr nach Hause.",options:["gekommen","kam","kommt"],answer:1,explain:"kommen-এর Präteritum হলো kam।"},
{q:"Als Kind ___ sie jeden Tag ihre Großmutter.",options:["besuchte","besucht","besuchen"],answer:0,explain:"regelmäßige verb-এ Präteritum-এ -te হয়: besuchte।"},
{q:"Wir ___ gestern einen interessanten Film.",options:["sehen","gesehen","sahen"],answer:2,explain:"sehen-এর Präteritum: sah, wir sahen।"},
{q:"Er ___ mir gestern ein Buch.",options:["gegeben","gab","gibt"],answer:1,explain:"geben-এর Präteritum হলো gab।"},
{q:"Früher ___ meine Familie in einem kleinen Dorf.",options:["wohnte","wohnt","gewohnt"],answer:0,explain:"wohnen-এর Präteritum: wohnte।"},
{q:"Sie ___ gestern nicht zur Arbeit kommen.",options:["kann","können","konnte"],answer:2,explain:"können-এর Präteritum হলো konnte।"},
{q:"Ich ___ gestern einen langen Brief.",options:["geschrieben","schrieb","schreibe"],answer:1,explain:"schreiben-এর Präteritum হলো schrieb।"},
{q:"Wir ___ am Wochenende nach Berlin.",options:["fuhren","fahren","gefahren"],answer:0,explain:"fahren-এর Präteritum: fuhr, wir fuhren।"},
{q:"Er ___ gestern lange arbeiten.",options:["muss","müssen","musste"],answer:2,explain:"müssen-এর Präteritum হলো musste।"},
{q:"Sie ___ die Antwort nicht.",options:["gewusst","wusste","weiß"],answer:1,explain:"wissen-এর Präteritum হলো wusste।"}
],
"b1-zeitangaben":[
{q:"Seit ___ Woche bin ich krank.",options:["einem","einer","eine"],answer:1,explain:"seit + Dativ feminin: seit einer Woche।"},
{q:"Vor ___ Monat habe ich die Prüfung gemacht.",options:["einem","einen","eines"],answer:0,explain:"vor + Dativ maskulin: vor einem Monat।"},
{q:"Während ___ Prüfung darf man nicht sprechen.",options:["die","den","der"],answer:2,explain:"während + Genitiv feminin: während der Prüfung।"},
{q:"Innerhalb ___ Tages bekommst du eine Antwort.",options:["einen","eines","einem"],answer:1,explain:"innerhalb + Genitiv maskulin: innerhalb eines Tages।"},
{q:"Außerhalb ___ Dorfes gibt es einen See.",options:["des","dem","das"],answer:0,explain:"außerhalb + Genitiv neutral: außerhalb des Dorfes।"},
{q:"Du musst die Aufgabe bis ___ Freitag abgeben.",options:["nächster","nächstem","nächsten"],answer:2,explain:"bis + Akkusativ maskulin: bis nächsten Freitag।"},
{q:"Ab ___ Woche arbeite ich in einer neuen Firma.",options:["nächsten","nächster","nächste"],answer:1,explain:"ab + Dativ feminin: ab nächster Woche।"},
{q:"Seit ___ Jahr wohnen wir in dieser Stadt.",options:["letztem","letztes","letzten"],answer:0,explain:"seit + Dativ neutral: seit letztem Jahr।"}
],
"b1-konjunktiv2-irreal":[
{q:"Wenn ich du ___ , würde ich früher lernen.",options:["wäre","bin","war"],answer:0,explain:"অবাস্তব শর্তে sein-এর Konjunktiv II হলো wäre।"},
{q:"Wenn wir mehr Zeit hätten, ___ wir dich besuchen.",options:["werden","wurden","würden"],answer:2,explain:"würde + infinitive হয়, wir-এর সঙ্গে würden।"},
{q:"Wenn sie besser Deutsch könnte, ___ sie sich bewerben.",options:["wurde","würde","wird"],answer:1,explain:"অবাস্তব ফলে würde + infinitive হয়।"},
{q:"Wenn er früher losgefahren wäre, ___ er pünktlich angekommen.",options:["wäre","hätte","ist"],answer:0,explain:"ankommen sein-verb, তাই wäre + Partizip II।"},
{q:"Wenn ich das gewusst hätte, ___ ich dich angerufen.",options:["wäre","habe","hätte"],answer:2,explain:"অতীতের অবাস্তব ফলে hätte + Partizip II হয়।"},
{q:"Wenn es morgen schneien würde, ___ wir zu Hause.",options:["geblieben","blieben","bleiben"],answer:1,explain:"bleiben-এর Konjunktiv II হলো blieben।"},
{q:"Wenn du mir helfen würdest, ___ ich mich sehr freuen.",options:["würde","werde","wurde"],answer:0,explain:"würde + infinitive: würde mich freuen।"},
{q:"Wenn sie reich wäre, ___ sie um die Welt reisen.",options:["wird","wurde","würde"],answer:2,explain:"অবাস্তব ফলে würde + infinitive হয়।"},
{q:"Wenn er nicht so müde wäre, ___ er noch arbeiten.",options:["konnte","könnte","kann"],answer:1,explain:"können-এর Konjunktiv II হলো könnte।"},
{q:"Wenn wir gestern Zeit gehabt hätten, ___ wir dich besucht.",options:["hätten","wären","haben"],answer:0,explain:"অতীতের অবাস্তব ফলে hätten + Partizip II হয়।"}
],
"b1-pronominaladverbien":[
{q:"Er träumt ___ einem eigenen Haus.",options:["an","auf","von"],answer:2,explain:"träumen von + Dativ হয়।"},
{q:"Sie hat Angst ___ großen Hunden.",options:["über","vor","für"],answer:1,explain:"Angst haben vor + Dativ হয়।"},
{q:"Denkst du oft an deine Mutter? — Ja, ich denke oft ___ .",options:["an sie","daran","woran"],answer:0,explain:"মানুষের ক্ষেত্রে da- হয় না: an sie।"},
{q:"Der Bus kommt gleich. Ich warte schon lange ___ .",options:["worauf","auf sie","darauf"],answer:2,explain:"জিনিসের বদলে da + auf: darauf।"},
{q:"Wer kümmert sich um die Kinder? — Die Großmutter kümmert sich ___ .",options:["worum","um sie","darauf"],answer:1,explain:"মানুষের ক্ষেত্রে Präposition + Pronomen: um sie।"},
{q:"___ fragt er? — Nach dem Preis.",options:["Wonach","Wofür","Worüber"],answer:0,explain:"fragen nach, প্রশ্নে wonach হয়।"},
{q:"Erinnerst du dich an den Urlaub? — Ja, ich erinnere mich gern ___ .",options:["woran","davon","daran"],answer:2,explain:"sich erinnern an, জিনিসের বদলে daran।"},
{q:"Morgen ist das Konzert. Ich freue mich schon sehr ___ .",options:["davon","darauf","dafür"],answer:1,explain:"ভবিষ্যতের ঘটনার অপেক্ষায় sich freuen auf, তাই darauf।"}
],
"b1-adjektivdeklination-komparativ":[
{q:"Ich möchte ein ___ Handy kaufen.",options:["besseres","bessere","besten"],answer:0,explain:"neutral Akkusativ, ein-Artikel: ein besseres Handy।"},
{q:"Das ist die ___ Straße der Stadt.",options:["längere","lang","längste"],answer:2,explain:"Superlativ vor Nomen: die längste Straße।"},
{q:"Er fährt mit einem ___ Auto.",options:["kleinsten","kleineren","kleinere"],answer:1,explain:"Dativ neutral, ein-Artikel: mit einem kleineren Auto।"},
{q:"Sie erzählt eine ___ Geschichte.",options:["interessantere","interessanteres","interessantesten"],answer:0,explain:"feminin Akkusativ: eine interessantere Geschichte।"},
{q:"Das ist mein ___ Bruder.",options:["älteste","älteren","ältester"],answer:2,explain:"maskulin Nominativ, mein-এর পর -er: mein ältester Bruder।"},
{q:"Wir wohnen jetzt in einem ___ Zimmer.",options:["größten","größeren","größere"],answer:1,explain:"Dativ neutral: in einem größeren Zimmer।"},
{q:"___ Leute fahren mit dem Bus zur Arbeit.",options:["Die meisten","Die mehr","Die vielsten"],answer:0,explain:"viel-এর Superlativ হলো meiste: die meisten Leute।"},
{q:"Das ist das ___ Gebäude der Stadt.",options:["höhere","hochste","höchste"],answer:2,explain:"hoch-এর Superlativ অনিয়মিত: höchste।"},
{q:"Ich brauche einen ___ Computer.",options:["schnellsten","schnelleren","schnellere"],answer:1,explain:"maskulin Akkusativ: einen schnelleren Computer।"},
{q:"Wo ist die ___ Haltestelle?",options:["nächste","nähere","naheste"],answer:0,explain:"nah-এর Superlativ হলো nächste।"}
],
"b1-damit-um-zu":[
{q:"Ich trinke viel Wasser, um nicht durstig ___ .",options:["geworden","zu werden","werden zu"],answer:1,explain:"um ... zu + infinitive: zu werden।"},
{q:"Er lernt Deutsch, um später in Deutschland ___ .",options:["zu studieren","studieren zu","studiert"],answer:0,explain:"একই কর্তা হলে um ... zu হয়।"},
{q:"Sie schreibt alles auf, damit sie nichts ___ .",options:["vergessen","zu vergessen","vergisst"],answer:2,explain:"damit-এর পর verb শেষে: vergisst।"},
{q:"Ich gebe dir meine Nummer, damit du mich ___ kannst.",options:["angerufen","anrufen","anrufst"],answer:1,explain:"Modalverb kannst-এর আগে infinitive: anrufen।"},
{q:"Wir gehen früh los, um den Zug nicht ___ .",options:["zu verpassen","verpassen zu","verpasst"],answer:0,explain:"um ... zu + infinitive: zu verpassen।"},
{q:"Er spricht laut, damit ihn alle gut ___ .",options:["zu hören","gehört","hören"],answer:2,explain:"damit-এর পর verb শেষে, alle-এর সঙ্গে hören।"},
{q:"Sie spart Geld, um sich ein Fahrrad ___ .",options:["gekauft","zu kaufen","kaufen zu"],answer:1,explain:"একই কর্তা হলে um ... zu হয়।"},
{q:"Ich erkläre es langsam, damit du es gut ___ .",options:["verstehst","verstehen","zu verstehen"],answer:0,explain:"কর্তা আলাদা, তাই damit, verb শেষে।"},
{q:"Er trainiert jeden Tag, um stärker ___ .",options:["werden zu","geworden","zu werden"],answer:2,explain:"um ... zu + infinitive: zu werden।"},
{q:"Die Mutter kocht, damit die Kinder etwas Warmes ___ .",options:["gegessen","essen","zu essen"],answer:1,explain:"damit-এর পর verb শেষে, Kinder-এর সঙ্গে essen।"}
],
"b1-futur1":[
{q:"Du ___ die Prüfung bestimmt bestehen.",options:["wirst","werdet","werden"],answer:0,explain:"du-এর সঙ্গে werden-এর রূপ wirst।"},
{q:"Ihr ___ morgen früh losfahren.",options:["wirst","wird","werdet"],answer:2,explain:"ihr-এর সঙ্গে werden-এর রূপ werdet।"},
{q:"Sie ___ nächstes Jahr nach Deutschland ziehen.",options:["werdet","werden","wird"],answer:1,explain:"sie (Plural)-এর সঙ্গে werden হয়।"},
{q:"Es ___ morgen den ganzen Tag schneien.",options:["wird","werden","werdet"],answer:0,explain:"es-এর সঙ্গে wird + infinitive হয়।"},
{q:"Ich werde dich morgen Abend ___ .",options:["anrufst","angerufen","anrufen"],answer:2,explain:"werden-এর পর infinitive শেষে থাকে: anrufen।"},
{q:"Er ist nicht zu Hause. Er wird wohl noch im Büro ___ .",options:["war","sein","ist"],answer:1,explain:"wohl থাকলে অনুমান বোঝায়: wird wohl ... sein।"},
{q:"Wir werden nächstes Jahr in eine größere Wohnung ___ .",options:["umziehen","umgezogen","ziehen um"],answer:0,explain:"werden-এর পর infinitive: umziehen।"},
{q:"___ du mir morgen helfen?",options:["Werdet","Werden","Wirst"],answer:2,explain:"du-এর সঙ্গে wirst হয়।"},
{q:"Das Wetter wird am Wochenende besser ___ .",options:["war","sein","ist"],answer:1,explain:"wird + infinitive: wird besser sein।"},
{q:"Sie ___ bald eine neue Arbeit finden.",options:["wird","werden","werdet"],answer:0,explain:"sie (একজন)-এর সঙ্গে wird হয়।"}
],
"b1-n-deklination":[
{q:"Ich kenne den neuen ___ aus Italien.",options:["Tourist","Tourists","Touristen"],answer:2,explain:"der Tourist n-Deklination: den Touristen।"},
{q:"Sie spricht mit einem ___ aus Polen.",options:["Kolleges","Kollegen","Kollege"],answer:1,explain:"der Kollege, Dativ-এ dem/einem Kollegen।"},
{q:"Das ist das Auto meines ___ .",options:["Nachbarn","Nachbar","Nachbars"],answer:0,explain:"der Nachbar, Genitiv-এ des/meines Nachbarn।"},
{q:"Wir helfen dem alten ___ .",options:["Mensch","Mensches","Menschen"],answer:2,explain:"der Mensch, Dativ-এ dem Menschen।"},
{q:"Kennst du den ___ dort?",options:["Junges","Jungen","Junge"],answer:1,explain:"der Junge n-Deklination: den Jungen।"},
{q:"Er fragt den ___ nach dem Weg.",options:["Polizisten","Polizist","Polizists"],answer:0,explain:"der Polizist, Akkusativ-এ den Polizisten।"},
{q:"Die Meinung des ___ ist wichtig.",options:["Journalist","Journalists","Journalisten"],answer:2,explain:"der Journalist, Genitiv-এ des Journalisten।"},
{q:"Sie gibt dem ___ das Geld zurück.",options:["Kundes","Kunden","Kunde"],answer:1,explain:"der Kunde, Dativ-এ dem Kunden।"},
{q:"Ich sehe den ___ dort am Eingang.",options:["Herrn","Herr","Herren"],answer:0,explain:"ব্যতিক্রম: der Herr → den Herrn।"},
{q:"Ich habe den ___ des Mannes vergessen.",options:["Name","Namens","Namen"],answer:2,explain:"der Name, Akkusativ-এ den Namen।"}
],
"b1-relativsaetze-dativ-praeposition":[
{q:"Das sind die Freunde, ___ ich vertraue.",options:["den","denen","die"],answer:1,explain:"Plural Dativ-এ Relativpronomen হয় denen।"},
{q:"Das Kind, mit ___ ich spiele, ist fünf Jahre alt.",options:["dem","der","den"],answer:0,explain:"mit + Dativ, neutral: mit dem।"},
{q:"Die Lehrerin, ___ ich gedankt habe, ist sehr nett.",options:["die","denen","der"],answer:2,explain:"danken Dativ নেয়, feminin Dativ হলো der।"},
{q:"Der Kollege, von ___ ich dir erzählt habe, kommt morgen.",options:["den","dem","der"],answer:1,explain:"von + Dativ, maskulin: von dem।"},
{q:"Die Leute, mit ___ wir gefahren sind, waren freundlich.",options:["denen","die","der"],answer:0,explain:"mit + Dativ Plural: mit denen।"},
{q:"Das Zimmer, in ___ ich schlafe, ist klein.",options:["der","das","dem"],answer:2,explain:"in + Dativ (অবস্থান), neutral: in dem।"},
{q:"Die Frau, für ___ ich Blumen kaufe, hat Geburtstag.",options:["denen","die","der"],answer:1,explain:"für + Akkusativ, feminin: für die।"},
{q:"Der Mann, bei ___ ich wohne, ist mein Onkel.",options:["dem","der","den"],answer:0,explain:"bei + Dativ, maskulin: bei dem।"}
],
"b1-plusquamperfekt":[
{q:"Nachdem sie aufgestanden ___ , frühstückte sie.",options:["war","hatte","ist"],answer:0,explain:"aufstehen sein-verb, Plusquamperfekt-এ war হয়।"},
{q:"Er hatte schon ___ , als ich nach Hause kam.",options:["essen","isst","gegessen"],answer:2,explain:"hatte + Partizip II: hatte gegessen।"},
{q:"Wir waren schon ___ , als der Film begann.",options:["kommen an","angekommen","ankommen"],answer:1,explain:"war + Partizip II: waren angekommen।"},
{q:"Sie war müde, weil sie lange ___ hatte.",options:["gearbeitet","arbeiten","arbeitet"],answer:0,explain:"Partizip II আগে, hatte শেষে: gearbeitet hatte।"},
{q:"Nachdem ich den Brief geschrieben ___ , ging ich zur Post.",options:["war","habe","hatte"],answer:2,explain:"schreiben haben-verb, তাই hatte হয়।"},
{q:"Er kam zu spät, weil er den Bus ___ hatte.",options:["verpasstet","verpasst","verpassen"],answer:1,explain:"hatte + Partizip II: verpasst hatte।"},
{q:"Nachdem der Zug abgefahren ___ , gingen wir nach Hause.",options:["war","hatte","ist"],answer:0,explain:"abfahren sein-verb, তাই war হয়।"},
{q:"Ich hatte meine Hausaufgaben schon ___ , als er anrief.",options:["machen","mache","gemacht"],answer:2,explain:"hatte + Partizip II: hatte gemacht।"},
{q:"Sie waren schon nach Hause ___ , als es dunkel wurde.",options:["geht","gegangen","gehen"],answer:1,explain:"waren + Partizip II: waren gegangen।"},
{q:"Er hatte das Buch schon ___ , bevor er den Film sah.",options:["gelesen","lesen","liest"],answer:0,explain:"hatte + Partizip II: hatte gelesen।"}
],
"b1-temporalsaetze":[
{q:"___ er Sport macht, fühlt er sich viel besser.",options:["Bis","Seitdem","Bevor"],answer:1,explain:"তখন থেকে বোঝাতে seitdem হয়।"},
{q:"Warte hier, bis ich ___ .",options:["zurückkomme","zurückkommen","zurückgekommen"],answer:0,explain:"bis-এর পর verb শেষে: zurückkomme।"},
{q:"Nachdem wir angekommen waren, ___ wir ins Hotel.",options:["wir gingen","gegangen","gingen"],answer:2,explain:"nachdem-অংশের পর মূল বাক্যে verb দ্বিতীয় জায়গায় থাকে।"},
{q:"Während ich lerne, ___ mein Handy aus.",options:["sein","ist","ich ist"],answer:1,explain:"während-অংশের পর verb দ্বিতীয় জায়গায়: ist mein Handy।"},
{q:"Bevor ich ins Bett gehe, ___ ich noch ein Buch.",options:["lese","ich lese","gelesen"],answer:0,explain:"bevor-অংশের পর মূল বাক্যে verb দ্বিতীয় জায়গায় থাকে।"},
{q:"Er arbeitet, bis er müde ___ .",options:["sein","gewesen","ist"],answer:2,explain:"bis-এর পর verb শেষে: müde ist।"},
{q:"Seitdem sie in Berlin wohnt, ___ sie besser Deutsch.",options:["gesprochen","spricht","sie spricht"],answer:1,explain:"seitdem-অংশের পর verb দ্বিতীয় জায়গায় থাকে।"},
{q:"Nachdem er gegessen hatte, ___ er spazieren.",options:["ging","er ging","gegangen"],answer:0,explain:"nachdem-অংশের পর verb দ্বিতীয় জায়গায়: ging er।"},
{q:"___ du das Haus verlässt, schließ bitte die Tür ab.",options:["Bis","Seitdem","Bevor"],answer:2,explain:"আগে বোঝাতে bevor হয়।"},
{q:"Während wir warteten, ___ wir Tee.",options:["getrunken","tranken","wir tranken"],answer:1,explain:"während-অংশের পর verb দ্বিতীয় জায়গায় থাকে।"}
],
"b1-brauchen-zu":[
{q:"Du brauchst mir nicht ___ .",options:["geholfen","zu helfen","helfen zu"],answer:1,explain:"nicht brauchen zu + infinitive মানে দরকার নেই।"},
{q:"Sie braucht nur kurz ___ .",options:["anzurufen","zu anrufen","anrufen zu"],answer:0,explain:"trennbares Verb-এ zu মাঝখানে: anzurufen।"},
{q:"Ihr braucht keine Tickets ___ .",options:["kaufen zu","gekauft","zu kaufen"],answer:2,explain:"keine ... brauchen zu মানে কেনার দরকার নেই।"},
{q:"Wir brauchen heute nicht ___ .",options:["einkaufen zu","einzukaufen","zu einkaufen"],answer:1,explain:"einkaufen trennbares Verb, তাই einzukaufen।"},
{q:"Du brauchst nur hier ___ .",options:["zu unterschreiben","unterschreiben zu","unterschrieben"],answer:0,explain:"nur brauchen zu মানে শুধু করলেই হবে।"},
{q:"Er braucht keine Medikamente ___ .",options:["nehmen zu","genommen","zu nehmen"],answer:2,explain:"brauchen zu + infinitive হয়।"},
{q:"Ihr braucht nur auf den Knopf ___ .",options:["gedrückt","zu drücken","drücken zu"],answer:1,explain:"nur brauchen zu + infinitive হয়।"},
{q:"Er braucht das nicht ___ .",options:["zu machen","machen zu","gemacht"],answer:0,explain:"nicht brauchen zu মানে করার দরকার নেই।"},
{q:"„Du brauchst nur zu klingeln.“ মানে কী?",options:["তোমার বেল বাজানোর দরকার নেই।","তুমি বেল বাজাতে পারো না।","তোমাকে শুধু বেল বাজালেই হবে।"],answer:2,explain:"nur brauchen zu মানে শুধু করলেই হবে।"},
{q:"Sie braucht nicht ___ .",options:["mitkommen zu","mitzukommen","zu mitkommen"],answer:1,explain:"mitkommen trennbares Verb, তাই mitzukommen।"}
],
"b1-reflexivpronomen":[
{q:"Ich freue ___ auf den Urlaub.",options:["mir","sich","mich"],answer:2,explain:"sich freuen auf-এ ich-এর Reflexivpronomen mich।"},
{q:"Du musst ___ beeilen, der Zug kommt gleich.",options:["sich","dich","dir"],answer:1,explain:"sich beeilen-এ du-এর রূপ dich।"},
{q:"Ich merke ___ die neuen Wörter.",options:["mir","mich","sich"],answer:0,explain:"আরেকটি Akkusativ-বস্তু থাকলে Reflexivpronomen Dativ: mir।"},
{q:"Du wäschst ___ die Hände.",options:["dich","sich","dir"],answer:2,explain:"die Hände Akkusativ, তাই Reflexivpronomen Dativ: dir।"},
{q:"Freust du ___ auf das Wochenende?",options:["sich","dich","dir"],answer:1,explain:"du-এর Reflexivpronomen Akkusativ হলো dich।"},
{q:"Wir freuen ___ über dein Geschenk.",options:["uns","euch","sich"],answer:0,explain:"wir-এর Reflexivpronomen হলো uns।"},
{q:"Ihr müsst ___ beeilen.",options:["uns","sich","euch"],answer:2,explain:"ihr-এর Reflexivpronomen হলো euch।"},
{q:"Sie treffen ___ morgen im Park.",options:["euch","sich","uns"],answer:1,explain:"sie (Plural)-এর Reflexivpronomen হলো sich।"},
{q:"Er interessiert ___ für Geschichte.",options:["sich","mich","dich"],answer:0,explain:"er-এর Reflexivpronomen হলো sich।"},
{q:"Ich setze ___ auf den Stuhl.",options:["mir","sich","mich"],answer:2,explain:"sich setzen-এ ich-এর রূপ mich।"}
],
"b1-zweiteilige-konnektoren":[
{q:"Er trinkt sowohl Tee ___ Kaffee.",options:["noch","als auch","oder"],answer:1,explain:"sowohl ... als auch মানে দুটোই।"},
{q:"Sie hat weder Hunger ___ Durst.",options:["noch","oder","als auch"],answer:0,explain:"weder ... noch মানে না ... না।"},
{q:"Entweder wir gehen jetzt, ___ wir bleiben hier.",options:["noch","aber","oder"],answer:2,explain:"entweder ... oder মানে হয় ... নয়তো।"},
{q:"Er ist nicht nur klug, ___ auch sehr freundlich.",options:["oder","sondern","aber"],answer:1,explain:"nicht nur ... sondern auch মানে শুধু নয়, ...ও।"},
{q:"Das Zimmer ist zwar klein, ___ sehr gemütlich.",options:["aber","sondern","noch"],answer:0,explain:"zwar ... aber মানে ঠিকই ... কিন্তু।"},
{q:"Sie spricht sowohl Französisch ___ Spanisch.",options:["noch","aber","als auch"],answer:2,explain:"sowohl ... als auch জোড়ায় আসে।"},
{q:"Ich habe weder einen Hund ___ eine Katze.",options:["sondern","noch","oder"],answer:1,explain:"weder ... noch মানে কোনোটিই না।"},
{q:"Entweder du kommst mit, ___ du bleibst zu Hause.",options:["oder","noch","als auch"],answer:0,explain:"entweder ... oder জোড়ায় আসে।"},
{q:"Das Essen ist zwar teuer, ___ sehr lecker.",options:["sondern","oder","aber"],answer:2,explain:"zwar ... aber দিয়ে বৈপরীত্য বোঝায়।"},
{q:"Entweder ___ wir mit dem Bus, oder wir gehen zu Fuß.",options:["gefahren","fahren","wir fahren"],answer:1,explain:"entweder শুরুতে এলে verb দ্বিতীয় জায়গায় থাকে।"}
],
"b1-stellung-nicht":[
{q:"Das ist ___ gut.",options:["keine","nicht","kein"],answer:1,explain:"Adjektiv-এর আগে nicht বসে।"},
{q:"Er ist ___ mein Bruder.",options:["nicht","kein","keinen"],answer:0,explain:"নির্দিষ্ট Artikel/possessiv থাকলে nicht হয়।"},
{q:"Sie kommt heute ___ .",options:["kein","keine","nicht"],answer:2,explain:"verb অস্বীকার করতে nicht বাক্যের শেষে থাকে।"},
{q:"Wir haben den Film noch ___ gesehen.",options:["keine","nicht","kein"],answer:1,explain:"noch nicht মানে এখনো না, Partizip-এর আগে বসে।"},
{q:"Das ist ___ Auto.",options:["kein","nicht","keinen"],answer:0,explain:"Nomen-এর আগে সাধারণত kein হয়।"},
{q:"Er steht sonntags ___ früh auf.",options:["kein","keine","nicht"],answer:2,explain:"nicht, trennbares Verb-এর উপসর্গ auf-এর আগে বসে।"},
{q:"Ich wohne ___ mehr in Dhaka.",options:["keine","nicht","kein"],answer:1,explain:"nicht mehr মানে আর না।"},
{q:"Sie fährt ___ mit dem Bus, sondern mit dem Zug.",options:["nicht","kein","keine"],answer:0,explain:"Präposition-অংশের আগে nicht বসে।"},
{q:"Das Buch ist ___ interessant.",options:["kein","keine","nicht"],answer:2,explain:"Adjektiv-এর আগে nicht হয়।"},
{q:"Er ruft heute ___ an.",options:["keine","nicht","kein"],answer:1,explain:"nicht, উপসর্গ an-এর আগে বসে।"}
],
"b1-adjektivdeklination-ohne-artikel":[
{q:"___ Kaffee schmeckt sehr gut.",options:["Starkes","Starker","Starke"],answer:1,explain:"Artikel ছাড়া maskulin Nominativ-এ -er: starker Kaffee।"},
{q:"Ich trinke gern ___ Tee.",options:["heißen","heißer","heißes"],answer:0,explain:"Artikel ছাড়া maskulin Akkusativ-এ -en: heißen Tee।"},
{q:"___ Brot liegt auf dem Tisch.",options:["Frische","Frischer","Frisches"],answer:2,explain:"Artikel ছাড়া neutral Nominativ-এ -es: frisches Brot।"},
{q:"Sie kauft ___ Blumen.",options:["schönes","schöne","schöner"],answer:1,explain:"Artikel ছাড়া Plural Akkusativ-এ -e: schöne Blumen।"},
{q:"Mit ___ Musik beginnt der Abend.",options:["schöner","schöne","schönes"],answer:0,explain:"Artikel ছাড়া feminin Dativ-এ -er: mit schöner Musik।"},
{q:"Er arbeitet gern mit ___ Leuten.",options:["nette","netter","netten"],answer:2,explain:"Artikel ছাড়া Plural Dativ-এ -en: mit netten Leuten।"},
{q:"Trotz ___ Wetters gehen wir spazieren.",options:["kalter","kalten","kaltes"],answer:1,explain:"Genitiv neutral-এ Artikel ছাড়া ending -en: kalten Wetters।"},
{q:"___ Kinder spielen im Garten.",options:["Kleine","Kleiner","Kleines"],answer:0,explain:"Artikel ছাড়া Plural Nominativ-এ -e: kleine Kinder।"},
{q:"Ich mag ___ Musik.",options:["lauter","lautes","laute"],answer:2,explain:"Artikel ছাড়া feminin Akkusativ-এ -e: laute Musik।"},
{q:"Sie trinkt Kaffee ohne ___ Zucker.",options:["weißes","weißen","weißer"],answer:1,explain:"ohne + Akkusativ maskulin, Artikel ছাড়া -en: weißen Zucker।"}
],
"b1-passiv":[
{q:"Die Fenster ___ jeden Tag geöffnet.",options:["werden","wird","wurde"],answer:0,explain:"Plural Passiv Präsens: werden geöffnet।"},
{q:"Das Museum ___ im Jahr 1900 gebaut.",options:["wird","werden","wurde"],answer:2,explain:"Passiv Präteritum: wurde gebaut।"},
{q:"Die Briefe sind schon geschrieben ___ .",options:["werden","worden","geworden"],answer:1,explain:"Passiv Perfekt-এ worden হয়, geworden নয়।"},
{q:"Hier ___ Deutsch gesprochen.",options:["wird","werden","wurden"],answer:0,explain:"Passiv Präsens: wird gesprochen।"},
{q:"Das Auto ist schon repariert ___ .",options:["geworden","wurde","worden"],answer:2,explain:"ist + Partizip II + worden হলো Passiv Perfekt।"},
{q:"Die Häuser ___ letztes Jahr gebaut.",options:["wird","wurden","wurde"],answer:1,explain:"Plural Passiv Präteritum: wurden gebaut।"},
{q:"Der Kuchen wird von meiner Schwester ___ .",options:["gebacken","backt","backen"],answer:0,explain:"Passiv-এ Partizip II হয়: wird gebacken।"},
{q:"Das Zimmer wurde gestern ___ .",options:["putzt","putzen","geputzt"],answer:2,explain:"wurde + Partizip II: wurde geputzt।"},
{q:"Die Tickets sind online gekauft ___ .",options:["werden","worden","geworden"],answer:1,explain:"Passiv Perfekt-এ worden ব্যবহার হয়।"},
{q:"Das Essen ___ jeden Tag frisch gekocht.",options:["wird","werden","wurden"],answer:0,explain:"neutral Singular Passiv Präsens: wird gekocht।"}
],
"b1-passiv-modal":[
{q:"Die Hausaufgaben müssen heute gemacht ___ .",options:["werden","wird","worden"],answer:0,explain:"Modalverb + Partizip II + werden হয়।"},
{q:"Hier darf nicht ___ werden.",options:["parken","parkt","geparkt"],answer:2,explain:"Partizip II + werden: geparkt werden।"},
{q:"Das Problem kann schnell gelöst ___ .",options:["worden","werden","wird"],answer:1,explain:"kann + Partizip II + werden হয়।"},
{q:"Der Text soll bis morgen übersetzt ___ .",options:["werden","wird","worden"],answer:0,explain:"soll + Partizip II + werden হয়।"},
{q:"Die Tür muss geschlossen ___ .",options:["wird","worden","werden"],answer:2,explain:"Modalverb থাকলে শেষে werden থাকে।"},
{q:"Gestern musste das Auto repariert ___ .",options:["worden","werden","wird"],answer:1,explain:"অতীতে Modalverb-এর Präteritum, শেষে werden।"},
{q:"Hier ___ keine Fotos gemacht werden.",options:["dürfen","darf","darfst"],answer:0,explain:"Fotos Plural, তাই dürfen হয়।"},
{q:"Die Bücher müssen zurückgegeben ___ .",options:["wird","worden","werden"],answer:2,explain:"müssen + Partizip II + werden হয়।"},
{q:"Das Fenster ___ gestern nicht geöffnet werden.",options:["können","konnte","kann"],answer:1,explain:"gestern থাকায় Modalverb-এর Präteritum: konnte।"},
{q:"Hier darf nicht geraucht ___ .",options:["werden","wird","worden"],answer:0,explain:"darf + Partizip II + werden হয়।"}
],
"b1-artikel-als-pronomen":[
{q:"Welches Auto nimmst du? — ___ da.",options:["Die","Das","Der"],answer:1,explain:"das Auto neutral, তাই das da।"},
{q:"Kennst du den Lehrer? — Ja, ___ kenne ich.",options:["den","der","dem"],answer:0,explain:"maskulin Akkusativ Pronomen হলো den।"},
{q:"Gefällt dir die Tasche? — Ja, ___ gefällt mir sehr.",options:["der","den","die"],answer:2,explain:"feminin Nominativ Pronomen হলো die।"},
{q:"Hast du ___ Idee?",options:["irgendetwas","irgendeine","irgendein"],answer:1,explain:"die Idee feminin, তাই irgendeine।"},
{q:"___ hat angerufen, aber ich weiß nicht, wer.",options:["Irgendjemand","Irgendetwas","Irgendwo"],answer:0,explain:"অজানা মানুষ বোঝাতে irgendjemand হয়।"},
{q:"Ich habe ___ gesehen, aber ich weiß nicht, was.",options:["irgendjemand","irgendwann","irgendetwas"],answer:2,explain:"অজানা জিনিস বোঝাতে irgendetwas হয়।"},
{q:"Wir treffen uns ___ nächste Woche.",options:["irgendetwas","irgendwann","irgendwo"],answer:1,explain:"অনির্দিষ্ট সময় বোঝাতে irgendwann হয়।"},
{q:"Er wohnt ___ in Berlin.",options:["irgendwo","irgendwann","irgendjemand"],answer:0,explain:"অনির্দিষ্ট জায়গা বোঝাতে irgendwo হয়।"},
{q:"Welchen Film möchtest du sehen? — ___ da.",options:["Der","Das","Den"],answer:2,explain:"maskulin Akkusativ: den da।"},
{q:"Mit welcher Frau sprichst du? — Mit ___ da.",options:["den","der","die"],answer:1,explain:"mit + Dativ feminin: mit der।"}
],
"b1-adjektive-als-nomen":[
{q:"Ein ___ wartet beim Arzt.",options:["Kranke","Kranken","Kranker"],answer:2,explain:"ein-এর পর maskulin Nominativ-এ -er: ein Kranker।"},
{q:"Die ___ muss im Bett bleiben.",options:["Kranken","Kranke","Kranker"],answer:1,explain:"feminin Nominativ: die Kranke।"},
{q:"Sie hilft den ___ im Krankenhaus.",options:["Kranken","Kranke","Kranker"],answer:0,explain:"Plural Dativ-এ ending -en: den Kranken।"},
{q:"Ich wünsche dir viel ___ !",options:["Gute","Guter","Gutes"],answer:2,explain:"viel-এর পর neutral রূপ: viel Gutes।"},
{q:"Ich habe etwas ___ gekauft.",options:["Besonderer","Besonderes","Besondere"],answer:1,explain:"etwas-এর পর neutral রূপ -es: etwas Besonderes।"},
{q:"Der ___ kommt aus Deutschland.",options:["Deutsche","Deutscher","Deutschen"],answer:0,explain:"bestimmter Artikel-এর পর -e: der Deutsche।"},
{q:"Eine ___ hat mich nach dem Weg gefragt.",options:["Fremder","Fremden","Fremde"],answer:2,explain:"feminin Nominativ: eine Fremde।"},
{q:"Er spricht mit einem ___ .",options:["Deutscher","Deutschen","Deutsche"],answer:1,explain:"Dativ maskulin, ein-এর পর -en: einem Deutschen।"},
{q:"Die ___ haben oft viel Erfahrung.",options:["Alten","Alte","Alter"],answer:0,explain:"Plural Nominativ: die Alten।"},
{q:"___ spielen im Park Fußball.",options:["Der Jugendliche","Ein Jugendlicher","Die Jugendlichen"],answer:2,explain:"spielen Plural verb, তাই die Jugendlichen।"}
],
"b1-relativ-was-wo":[
{q:"Nichts, ___ er sagt, ist wahr.",options:["wo","was","das"],answer:1,explain:"nichts-এর পর Relativpronomen হয় was।"},
{q:"Das ist das Interessanteste, ___ ich gelesen habe.",options:["was","das","wo"],answer:0,explain:"Superlativ-এর পর was হয়।"},
{q:"Die Stadt, ___ ich geboren bin, ist klein.",options:["was","die","wo"],answer:2,explain:"জায়গা বোঝালে wo ব্যবহার করা যায়।"},
{q:"Er erzählt etwas, ___ niemand versteht.",options:["wo","was","das"],answer:1,explain:"etwas-এর পর was হয়।"},
{q:"Das Hotel, ___ wir geschlafen haben, war ruhig.",options:["wo","was","das"],answer:0,explain:"জায়গা বোঝাতে wo হয়।"},
{q:"Alles, ___ du brauchst, ist hier.",options:["das","wo","was"],answer:2,explain:"alles-এর পর was হয়।"},
{q:"Das Land, ___ er lebt, ist weit weg.",options:["das","wo","was"],answer:1,explain:"জায়গা বোঝালে wo ব্যবহার হয়।"},
{q:"Ich weiß nichts, ___ dir helfen kann.",options:["was","das","wo"],answer:0,explain:"nichts-এর পর was হয়।"},
{q:"Der Ort, ___ wir uns getroffen haben, ist schön.",options:["was","der","wo"],answer:2,explain:"জায়গা বোঝাতে wo হয়।"},
{q:"Vieles, ___ sie sagt, ist richtig.",options:["wo","was","das"],answer:1,explain:"vieles-এর পর was হয়।"}
],
"b1-je-desto":[
{q:"Je mehr du liest, desto ___ weißt du.",options:["meiste","mehr","viel"],answer:1,explain:"দুই অংশেই Komparativ থাকে: je mehr, desto mehr।"},
{q:"Je kälter es ist, desto ___ ziehe ich mich an.",options:["wärmer","warm","wärmste"],answer:0,explain:"desto-অংশে Komparativ: wärmer।"},
{q:"Je ___ wir losfahren, desto früher sind wir da.",options:["früh","früheste","früher"],answer:2,explain:"je-অংশেও Komparativ থাকে: je früher।"},
{q:"Je länger ich warte, desto ___ werde ich.",options:["ungeduldigste","ungeduldiger","ungeduldig"],answer:1,explain:"desto-অংশে Komparativ হয়।"},
{q:"Je mehr Geld er verdient, umso mehr ___ er aus.",options:["gibt","er gibt","gegeben"],answer:0,explain:"umso-অংশে verb দ্বিতীয় জায়গায় থাকে।"},
{q:"Je öfter ich übe, desto besser ___ ich Deutsch.",options:["ich spreche","gesprochen","spreche"],answer:2,explain:"desto-অংশে verb দ্বিতীয় জায়গায়: spreche ich।"},
{q:"Je ___ der Film ist, desto langweiliger wird er.",options:["längste","länger","lang"],answer:1,explain:"je-অংশে Komparativ: je länger।"},
{q:"Je früher du aufstehst, desto mehr Zeit ___ du.",options:["hast","du hast","gehabt"],answer:0,explain:"desto-অংশে verb দ্বিতীয় জায়গায় থাকে।"},
{q:"Je mehr ich lerne, umso ___ verstehe ich.",options:["gut","beste","besser"],answer:2,explain:"umso-অংশে Komparativ: besser।"},
{q:"Je ___ es regnet, desto nasser werden die Straßen.",options:["stärkste","stärker","stark"],answer:1,explain:"je-অংশে Komparativ: je stärker।"}
],
"b1-partizip-als-adjektiv":[
{q:"Die ___ Frau singt ein Lied.",options:["singende","gesungene","singen"],answer:0,explain:"চলমান কাজ বোঝাতে Partizip I: singende।"},
{q:"Das ___ Fenster ist offen.",options:["öffnende","öffnen","geöffnete"],answer:2,explain:"শেষ হয়ে যাওয়া কাজে Partizip II: geöffnete।"},
{q:"Ich esse gern ___ Kartoffeln.",options:["kochen","gekochte","kochende"],answer:1,explain:"রান্না করা আলু: gekochte Kartoffeln।"},
{q:"Die ___ Kinder spielen draußen.",options:["lachenden","gelachten","lachen"],answer:0,explain:"Plural Nominativ, Partizip I: die lachenden Kinder।"},
{q:"Ein ___ Brief liegt auf dem Tisch.",options:["schreibender","schreiben","geschriebener"],answer:2,explain:"maskulin Nominativ, ein-এর পর -er: ein geschriebener Brief।"},
{q:"Die ___ Tür ist geschlossen.",options:["schließen","geschlossene","schließende"],answer:1,explain:"বন্ধ করা দরজা: die geschlossene Tür।"},
{q:"Der ___ Zug kommt aus Berlin.",options:["ankommende","angekommene","ankommen"],answer:0,explain:"আসতে থাকা ট্রেন: der ankommende Zug।"},
{q:"Sie kauft ___ Blumen.",options:["schneidende","schneiden","geschnittene"],answer:2,explain:"কাটা ফুল: geschnittene Blumen।"},
{q:"Das ___ Baby schläft ruhig.",options:["schlafen","schlafende","geschlafene"],answer:1,explain:"ঘুমাতে থাকা শিশু: das schlafende Baby।"},
{q:"Die ___ Menschen warten auf den Bus.",options:["wartenden","gewarteten","warten"],answer:0,explain:"Plural Nominativ, Partizip I: die wartenden Menschen।"}
]
};

// Level segments: A1 topics get level:"A1" here so the original topic
// objects (and their saved-progress ids) stay untouched above.
const withBank = (topics, bank, level) => topics.map((t) => ({
  ...t, level,
  practice: [...t.practice, ...(bank[t.id] || [])],
}));
export const GRAMMAR_LEVELS = {
  A1: withBank(GRAMMAR_A1, PRACTICE_BANK_A1, "A1"),
  A2: withBank(GRAMMAR_A2, PRACTICE_BANK_A2, "A2"),
  B1: withBank(GRAMMAR_B1, PRACTICE_BANK_B1, "B1"),
};

// Kept for import compatibility; all levels are built now.
export const GRAMMAR_COMING_SOON = { A2: [], B1: [] };

// Flat list of every built topic (sanitize / done-set checks).
export const GRAMMAR = [
  ...GRAMMAR_LEVELS.A1,
  ...GRAMMAR_LEVELS.A2,
  ...GRAMMAR_LEVELS.B1,
];
