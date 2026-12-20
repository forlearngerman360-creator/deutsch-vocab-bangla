// Grammar section data — level segments A1 / A2 / B1.
// A1: 20 topics serial in Netzwerk neu A1 chapter progression (sequence
// reference only; every explanation here is original, written in simple
// Bengali for this site — no book text is copied).
// A2 / B1: segments exist as "শীঘ্রই আসছে" placeholders for now — only the
// planned topic names (Netzwerk neu A2/B1 progression) are listed below,
// no lessons yet. When built, A2/B1 topic ids will be namespaced a2-*/b1-*;
// A1 ids stay the original un-namespaced ids so saved progress keeps working.
// Grammar terms (verb, article, Nominativ, Akkusativ, Dativ ...) stay as-is
// per AL's preference; German examples always carry a Bengali translation.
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
      { de: "Wer bist du? — Ich bin Al.", bn: "তুমি কে? — আমি আল।" },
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
      "সাতটা preposition-এর পরে সবসময় **Dativ** হয়: **aus** (থেকে/ভিতর থেকে), **bei** (কাছে/কোনো জায়গায় কাজে), **mit** (সাথে/দিয়ে), **nach** (দিকে/পরে), **seit** (থেকে — সময় ধরে), **von** (থেকে/কারো), **zu** (দিকে/কাছে)। এই সাতটা একসাথে মুখস্থ করে ফেলো।",
      "**aus** বনাম **von**: aus মানে কোনো জায়গার **ভিতর থেকে** বের হওয়া বা কোথা থেকে এসেছো (Ich komme **aus** Bangladesch; Er kommt **aus** dem Haus)। von মানে কোনো জায়গা/মানুষ **থেকে** সাধারণভাবে (Ich komme **von** der Arbeit; ein Brief **von** meiner Mutter)।",
      "**nach** বনাম **zu**: দেশ/শহরের নামের আগে **nach** (nach Berlin, nach Hause — বাড়িতে)। মানুষ বা নির্দিষ্ট জায়গার (article-সহ) আগে **zu** (zum Arzt, zur Schule, zu meiner Freundin)। আর **bei** মানে কারো কাছে/কোনো জায়গায় থাকা: Ich bin **bei** der Bank (ব্যাংকে কাজে গেছি — ভিতরে নাও হতে পারি; ভিতরে বোঝাতে in der Bank)।",
    ],
    tables: [
      {
        title: "সাতটা Dativpräpositionen",
        head: ["Preposition", "বাংলা অর্থ", "উদাহরণ"],
        rows: [
          ["aus", "থেকে (ভিতর থেকে / উৎস)", "Ich komme aus Bangladesch."],
          ["bei", "কাছে / কোনো জায়গায়", "Ich bin bei meiner Freundin."],
          ["mit", "সাথে / দিয়ে", "Ich fahre mit dem Bus."],
          ["nach", "দিকে (শহর/দেশ) / পরে", "Wir fahren nach Berlin."],
          ["seit", "থেকে (সময় ধরে চলছে)", "Ich lerne seit einem Jahr Deutsch."],
          ["von", "থেকে / কারো", "Der Brief ist von meiner Mutter."],
          ["zu", "দিকে / কারো কাছে", "Ich gehe zum Arzt."],
        ],
      },
    ],
    examples: [
      { de: "Ich komme aus Bangladesch.", bn: "আমি বাংলাদেশ থেকে এসেছি।" },
      { de: "Ich fahre mit dem Bus zur Schule.", bn: "আমি বাসে করে স্কুলে যাই।" },
      { de: "Nach dem Essen trinke ich Tee.", bn: "খাওয়ার পরে আমি চা খাই।" },
      { de: "Seit einem Monat lerne ich Deutsch.", bn: "এক মাস ধরে আমি জার্মান শিখছি।" },
      { de: "Ich bin bei der Bank.", bn: "আমি ব্যাংকে গেছি (কাজে)।" },
      { de: "Er kommt von der Arbeit.", bn: "সে কাজ থেকে আসছে।" },
    ],
    practice: [
      { q: "Ich fahre ___ dem Bus. (দিয়ে)", options: ["mit", "nach", "seit"], answer: 0, explain: "যানবাহন দিয়ে বোঝাতে mit: mit dem Bus।" },
      { q: "Wir fahren ___ Berlin. (শহরের দিকে)", options: ["zu", "nach", "bei"], answer: 1, explain: "শহরের নামের আগে nach: nach Berlin।" },
      { q: "Ich gehe ___ Arzt. (zu + dem)", options: ["zur", "zum", "von"], answer: 1, explain: "zu + dem = zum: Ich gehe zum Arzt." },
      { q: "Ich lerne ___ einem Jahr Deutsch. (এক বছর ধরে)", options: ["von", "aus", "seit"], answer: 2, explain: "সময় ধরে চলছে বোঝাতে seit: seit einem Jahr।" },
    ],
  },
  {
    id: "wechselpraepositionen",
    title: "Wechselpräpositionen — Wo? Dativ, Wohin? Akkusativ",
    chapter: "Kapitel 8–9 · Wohnen",
    intro: [
      "নয়টা preposition আছে যেগুলো কখনো Dativ, কখনো Akkusativ নেয় — তাই নাম **Wechselpräpositionen** (বদলানো preposition): **in, an, auf, unter, über, vor, hinter, neben, zwischen**।",
      "নিয়মটা এক লাইনে: **Wo?** (কোথায় আছে — স্থির) হলে **Dativ**, **Wohin?** (কোথায় যাচ্ছে — চলাচল) হলে **Akkusativ**। Das Buch liegt **auf dem Tisch** (বইটা টেবিলের উপর আছে — Wo? Dativ)। Ich lege das Buch **auf den Tisch** (আমি বইটা টেবিলের উপর রাখছি — Wohin? Akkusativ)।",
      "অর্থগুলো: **in** (ভিতরে), **an** (পাশে লেগে/কিনারায়), **auf** (উপরে — ছুঁয়ে), **unter** (নিচে), **über** (উপরে — না ছুঁয়ে), **vor** (সামনে), **hinter** (পিছনে), **neben** (পাশে), **zwischen** (মাঝখানে)।",
    ],
    tables: [
      {
        title: "নয়টা Wechselpräpositionen",
        head: ["Preposition", "বাংলা", "Wo? (Dativ)", "Wohin? (Akkusativ)"],
        rows: [
          ["in", "ভিতরে", "in der Schule", "in die Schule"],
          ["an", "কিনারায় / লেগে", "an der Wand", "an die Wand"],
          ["auf", "উপরে (ছুঁয়ে)", "auf dem Tisch", "auf den Tisch"],
          ["unter", "নিচে", "unter dem Tisch", "unter den Tisch"],
          ["über", "উপরে (না ছুঁয়ে)", "über dem Tisch", "über den Tisch"],
          ["vor", "সামনে", "vor dem Haus", "vor das Haus"],
          ["hinter", "পিছনে", "hinter dem Haus", "hinter das Haus"],
          ["neben", "পাশে", "neben dem Bett", "neben das Bett"],
          ["zwischen", "মাঝখানে", "zwischen den Häusern", "zwischen die Häuser"],
        ],
      },
    ],
    examples: [
      { de: "Das Buch liegt auf dem Tisch.", bn: "বইটা টেবিলের উপর আছে। (Wo? → Dativ)" },
      { de: "Ich lege das Buch auf den Tisch.", bn: "আমি বইটা টেবিলের উপর রাখছি। (Wohin? → Akkusativ)" },
      { de: "Die Katze ist unter dem Bett.", bn: "বিড়ালটা বিছানার নিচে আছে।" },
      { de: "Wir gehen in die Schule.", bn: "আমরা স্কুলের ভিতরে যাচ্ছি। (Wohin? → Akkusativ)" },
      { de: "Das Bild hängt an der Wand.", bn: "ছবিটা দেয়ালে ঝুলছে।" },
      { de: "Er stellt den Stuhl neben das Fenster.", bn: "সে চেয়ারটা জানালার পাশে রাখছে।" },
    ],
    practice: [
      { q: "Das Buch liegt auf ___ Tisch. (Wo? der Tisch)", options: ["den", "dem", "der"], answer: 1, explain: "Wo? স্থির অবস্থা → Dativ: auf dem Tisch।" },
      { q: "Ich lege das Buch auf ___ Tisch. (Wohin?)", options: ["dem", "den", "das"], answer: 1, explain: "Wohin? চলাচল → Akkusativ: auf den Tisch।" },
      { q: "Wir gehen in ___ Schule. (die Schule, Wohin?)", options: ["der", "die", "den"], answer: 1, explain: "Wohin? → Akkusativ, feminin die-ই থাকে: in die Schule।" },
      { q: "Die Katze ist unter ___ Bett. (das Bett, Wo?)", options: ["das", "dem", "den"], answer: 1, explain: "Wo? → Dativ, neutrum dem: unter dem Bett।" },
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

// Level segments: A1 topics get level:"A1" here so the original topic
// objects (and their saved-progress ids) stay untouched above.
// A2/B1 are empty for now (placeholder segments, topic names below).
export const GRAMMAR_LEVELS = {
  A1: GRAMMAR_A1.map((t) => ({ ...t, level: "A1" })),
  A2: [],
  B1: [],
};

// Planned A2/B1 topic names only (Netzwerk neu A2/B1 progression) — shown
// inside the "শীঘ্রই আসছে" placeholder segments. No lessons yet.
export const GRAMMAR_COMING_SOON = {
  A2: [
    "Perfekt vertiefung",
    "Präteritum: Modalverben ও häufige Verben",
    "Dativ ও Akkusativ Pronomen",
    "Wechselpräpositionen vertiefung (stellen/stehen, legen/liegen)",
    "Komparativ ও Superlativ: wie / als",
    "Nebensätze: weil, dass, wenn, ob",
    "Infinitiv mit zu",
    "Reflexive Verben",
    "Imperativ vertiefung",
    "Konjunktiv II: würde, hätte, wäre, könnte",
    "Passiv Präsens",
    "Relativsätze intro",
    "Genitiv intro",
    "Adjektivdeklination intro",
    "Futur I: werden + Infinitiv",
    "Verben mit Präpositionen",
    "Indirekte Fragen",
    "während, bevor, nachdem",
    "deshalb / trotzdem / sonst",
    "Präpositionen vertiefung (bis, ab, gegenüber, entlang)",
  ],
  B1: [
    "Plusquamperfekt",
    "Passiv vertiefung (wurde, mit Modalverben)",
    "Konjunktiv II Vergangenheit",
    "Relativsätze mit Präpositionen",
    "Genitiv ও Genitivpräpositionen (wegen, trotz, während)",
    "Adjektivdeklination komplett",
    "Partizip als Adjektiv",
    "obwohl / trotzdem",
    "damit ও um...zu",
    "je...desto",
    "lassen",
    "Verben mit Dativ ও Akkusativ",
    "Nomen-Verb-Verbindungen",
    "Indirekte Rede intro",
    "Futur II",
    "Doppelkonjunktionen (entweder...oder, sowohl...als auch)",
    "Nominalisierung",
    "Modalverben: Vermutung (muss wohl, dürfte)",
    "Nebensätze der Zeit vertiefung (als/wenn, seitdem, sobald)",
    "da-/wo-Komposita (darauf, worauf)",
  ],
};

// Flat list of every built topic (sanitize / done-set checks).
export const GRAMMAR = [...GRAMMAR_LEVELS.A1];
