// A1 COURSE curriculum for the Learning Path.
// A literal course, not a word list: every lesson TEACHES first in simple
// Bengali (explanation -> examples -> dialogue -> new words -> guided
// practice -> production), and only unit-end checkpoints test.
// Sequencing follows standard A1 progression (Goethe A1 / Netzwerk neu):
// greetings & self-introduction first, articles introduced gently after
// learners already know some nouns, cases/Perfekt only much later.
// Grammar terms (verb, article, plural) stay as-is per AL's preference.

const T = (title, body, examples) => ({ type: "teach", title, body, examples });
const D = (title, lines, note) => ({ type: "dialogue", title, lines, note });
const W = () => ({ type: "words" });
const P = (questions) => ({ type: "practice", questions });
const Q = (q, options, answer, explain) => ({ q, options, answer, explain });
const S = (prompt, answer, answerBn, note) => ({ type: "produce", prompt, answer, answerBn, note });

export const COURSE = [
  {
    id: "hallo", icon: "👋", title: "Hallo! পরিচয় ও শুভেচ্ছা", topics: ["Menschen"],
    lessons: [
      { id: "gruss", title: "Hallo! শুভেচ্ছা জানাই", goal: "জার্মানে hello বলতে আর নিজের নাম বলতে পারবে", wordCount: 8, steps: [
        T("প্রথম কথা: Hallo!",
          "জার্মান শেখা শুরু করি সবচেয়ে সহজ জায়গা থেকে — শুভেচ্ছা। বন্ধুকে দেখলে বলো <b>Hallo!</b> সকালে বলো <b>Guten Morgen!</b> (শুভ সকাল), দিনে <b>Guten Tag!</b> (শুভ দিন), সন্ধ্যায় <b>Guten Abend!</b> (শুভ সন্ধ্যা)। বিদায়ের সময় <b>Auf Wiedersehen!</b> বা বন্ধুদের <b>Tschüss!</b>",
          [["Hallo! Guten Morgen!", "হ্যালো! শুভ সকাল!"], ["Guten Tag! Auf Wiedersehen!", "শুভ দিন! আবার দেখা হবে!"]]),
        T("আমার নাম...",
          "নিজের নাম বলতে জার্মানে বলে <b>Ich heiße ...</b> — মানে \"আমার নাম ...\"। কারো নাম জানতে চাইলে প্রশ্ন: <b>Wie heißt du?</b> (তোমার নাম কী?)। এখানে <b>ich</b> মানে আমি, <b>du</b> মানে তুমি।",
          [["Ich heiße Al.", "আমার নাম আল।"], ["Wie heißt du?", "তোমার নাম কী?"]]),
        D("প্রথম দেখা", [
          ["Tia", "Hallo! Ich heiße Tia. Wie heißt du?", "হ্যালো! আমার নাম টিয়া। তোমার নাম কী?"],
          ["তুমি", "Hallo Tia! Ich heiße Al.", "হ্যালো টিয়া! আমার নাম আল।"],
          ["Tia", "Freut mich, Al!", "তোমার সাথে পরিচিত হয়ে খুশি হলাম, আল!"],
        ], "মুখে মুখে দুইবার বলো — নিজের নাম বসিয়ে।"),
        W(),
        P([
          Q("সকালে কাউকে কী বলবে?", ["Guten Abend!", "Guten Morgen!", "Tschüss!"], 1, "সকালে <b>Guten Morgen!</b>"),
          Q("“আমার নাম আল” জার্মানে কোনটা?", ["Wie heißt du?", "Ich heiße Al.", "Hallo Al!"], 1, "<b>Ich heiße</b> + নাম।"),
          Q("বন্ধুকে বিদায় জানাতে কোনটা?", ["Tschüss!", "Guten Tag!", "Freut mich!"], 0, "বন্ধুদের বিদায় = <b>Tschüss!</b>"),
        ]),
        S("এবার নিজে বলো: শুভেচ্ছা জানিয়ে নিজের নাম বলো।",
          "Hallo! Ich heiße Al.", "হ্যালো! আমার নাম আল।", "নিজের আসল নাম বসিয়ে জোরে বলো।"),
      ]},
      { id: "herkunft", title: "আমি কোথা থেকে এসেছি", goal: "দেশ আর ভাষা নিয়ে বলতে পারবে", wordCount: 10, steps: [
        T("Ich komme aus...",
          "কোথা থেকে এসেছো বলতে: <b>Ich komme aus Bangladesch.</b> (আমি বাংলাদেশ থেকে এসেছি)। প্রশ্নটা হলো <b>Woher kommst du?</b> (তুমি কোথা থেকে এসেছো?)। <b>aus</b> মানে \"থেকে\"।",
          [["Woher kommst du?", "তুমি কোথা থেকে এসেছো?"], ["Ich komme aus Bangladesch.", "আমি বাংলাদেশ থেকে এসেছি।"]]),
        T("আমি বাংলায় কথা বলি",
          "কোন ভাষায় কথা বলো: <b>Ich spreche Bengali.</b> (আমি বাংলায় কথা বলি)। আর এখন তুমি শিখছো: <b>Ich lerne Deutsch.</b> (আমি জার্মান শিখছি)। <b>sprechen</b> = কথা বলা, <b>lernen</b> = শেখা।",
          [["Ich spreche Bengali und ein bisschen Deutsch.", "আমি বাংলা আর একটু জার্মান বলি।"],
           ["Ich lerne Deutsch.", "আমি জার্মান শিখছি।"]]),
        D("পরিচয় পুরোটা", [
          ["Tia", "Woher kommst du, Al?", "আল, তুমি কোথা থেকে এসেছো?"],
          ["তুমি", "Ich komme aus Bangladesch. Ich spreche Bengali.", "আমি বাংলাদেশ থেকে এসেছি। আমি বাংলায় কথা বলি।"],
          ["Tia", "Und du lernst Deutsch. Super!", "আর তুমি জার্মান শিখছো। দারুণ!"],
        ]),
        W(),
        P([
          Q("“তুমি কোথা থেকে এসেছো?” কোনটা?", ["Wie heißt du?", "Woher kommst du?", "Was lernst du?"], 1, "<b>Woher</b> = কোথা থেকে।"),
          Q("“আমি জার্মান শিখছি” কোনটা?", ["Ich spreche Deutsch.", "Ich komme aus Deutsch.", "Ich lerne Deutsch."], 2, "<b>lernen</b> = শেখা।"),
        ]),
        S("নিজের পরিচয় তিন লাইনে বলো: নাম, দেশ, ভাষা।",
          "Hallo! Ich heiße Al. Ich komme aus Bangladesch. Ich spreche Bengali.",
          "হ্যালো! আমার নাম আল। আমি বাংলাদেশ থেকে এসেছি। আমি বাংলায় কথা বলি।"),
      ]},
      { id: "sein", title: "sein — “হওয়া” verb টা", goal: "ich bin, du bist, er/sie ist ব্যবহার করতে পারবে", wordCount: 14, steps: [
        T("একটা জরুরি verb: sein",
          "জার্মানে \"হওয়া/আছি\" বোঝাতে verb টা হলো <b>sein</b>। কিন্তু কে বলছে তার উপর রূপ বদলে যায়: <b>ich bin</b> (আমি হই/আছি), <b>du bist</b> (তুমি হও), <b>er/sie ist</b> (সে হয়)। এই তিনটা এখন মুখস্থ করে ফেলো, সারাজীবন লাগবে।",
          [["Ich bin Al.", "আমি আল।"], ["Du bist mein Freund.", "তুমি আমার বন্ধু।"], ["Sie ist Lehrerin.", "তিনি শিক্ষিকা।"]]),
        T("কেমন আছো?",
          "কেমন আছো জিজ্ঞেস করতে: <b>Wie geht es dir?</b> উত্তর: <b>Mir geht es gut.</b> (আমি ভালো আছি), বা <b>Es geht.</b> (চলছে আরকি)। ধন্যবাদ জানাতে <b>danke</b>।",
          [["Wie geht es dir?", "তুমি কেমন আছো?"], ["Mir geht es gut, danke!", "আমি ভালো আছি, ধন্যবাদ!"]]),
        D("কেমন আছো?", [
          ["Tia", "Hallo Al! Wie geht es dir?", "হ্যালো আল! কেমন আছো?"],
          ["তুমি", "Mir geht es gut, danke. Und dir?", "আমি ভালো আছি, ধন্যবাদ। আর তুমি?"],
          ["Tia", "Auch gut, danke!", "আমিও ভালো, ধন্যবাদ!"],
        ]),
        W(),
        P([
          Q("Ich ___ Al.", ["bist", "bin", "ist"], 1, "<b>ich bin</b> — আমি হই।"),
          Q("Sie ___ Lehrerin.", ["bin", "bist", "ist"], 2, "<b>er/sie ist</b>।"),
          Q("Du ___ mein Freund.", ["bist", "bin", "ist"], 0, "<b>du bist</b>।"),
        ]),
        S("বলো তো: তুমি ছাত্র/ছাত্রী, আর তুমি ভালো আছো।",
          "Ich bin Student. Mir geht es gut.", "আমি ছাত্র। আমি ভালো আছি।"),
      ]},
    ],
  },
  {
    id: "zahlen", icon: "🔢", title: "সংখ্যা, রং ও প্রশ্ন", topics: ["Wörter"], basicsOnly: true,
    lessons: [
      { id: "zahlen-1", title: "১ থেকে ২০ পর্যন্ত সংখ্যা", goal: "সংখ্যা বলতে আর বয়স বলতে পারবে", wordCount: 14, steps: [
        T("সংখ্যা শিখি",
          "প্রথমে ১-১০: <b>eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn</b>। তারপর ১১ <b>elf</b>, ১২ <b>zwölf</b>, এরপর সহজ: ১৩ <b>dreizehn</b> (drei+zehn), ১৪ <b>vierzehn</b>... ২০ হলো <b>zwanzig</b>।",
          [["eins, zwei, drei", "এক, দুই, তিন"], ["zwanzig", "বিশ"]]),
        T("বয়স বলা",
          "বয়স জিজ্ঞেস করতে: <b>Wie alt bist du?</b> (তোমার বয়স কত?)। উত্তর: <b>Ich bin zwanzig Jahre alt.</b> (আমার বয়স বিশ বছর)। <b>Jahre</b> মানে বছর।",
          [["Wie alt bist du?", "তোমার বয়স কত?"], ["Ich bin zwanzig Jahre alt.", "আমার বয়স বিশ বছর।"]]),
        W(),
        P([
          Q("“সাত” জার্মানে কোনটা?", ["sechs", "sieben", "acht"], 1, "<b>sieben</b> = সাত।"),
          Q("“আমার বয়স বিশ বছর” কোনটা?", ["Ich bin zwanzig Jahre alt.", "Ich heiße zwanzig.", "Wie alt bist du?"], 0, "<b>Ich bin ... Jahre alt.</b>"),
        ]),
        S("নিজের বয়স জার্মানে বলো।", "Ich bin zwanzig Jahre alt.", "আমার বয়স বিশ বছর।", "নিজের আসল বয়সের সংখ্যা বসাও।"),
      ]},
      { id: "farben", title: "রং আর প্রশ্নের শব্দ", goal: "রং বলতে আর wer/was/wo দিয়ে প্রশ্ন করতে পারবে", wordCount: 12, steps: [
        T("রং",
          "রংগুলো: <b>rot</b> লাল, <b>blau</b> নীল, <b>grün</b> সবুজ, <b>gelb</b> হলুদ, <b>schwarz</b> কালো, <b>weiß</b> সাদা। Tia সবুজ: <b>Tia ist grün.</b>",
          [["Tia ist grün.", "টিয়া সবুজ।"], ["Das Auto ist rot.", "গাড়িটা লাল।"]]),
        T("প্রশ্নের শব্দ",
          "প্রশ্ন করতে এই শব্দগুলো লাগে: <b>wer</b> কে, <b>was</b> কী, <b>wo</b> কোথায়, <b>wann</b> কখন, <b>warum</b> কেন, <b>wie</b> কীভাবে/কেমন। যেমন: <b>Wo ist Tia?</b> (টিয়া কোথায়?)",
          [["Wer ist das?", "ওটা কে?"], ["Was ist das?", "এটা কী?"], ["Wo wohnst du?", "তুমি কোথায় থাকো?"]]),
        W(),
        P([
          Q("“কোথায়” কোনটা?", ["wer", "was", "wo"], 2, "<b>wo</b> = কোথায়।"),
          Q("“টিয়া সবুজ” কোনটা?", ["Tia ist grün.", "Tia ist rot.", "Wo ist Tia?"], 0, "<b>grün</b> = সবুজ।"),
        ]),
        S("তোমার প্রিয় রং জার্মানে বলো।", "Meine Lieblingsfarbe ist grün.", "আমার প্রিয় রং সবুজ।"),
      ]},
    ],
  },
  {
    id: "familie", icon: "👨‍👩‍👧", title: "পরিবার", topics: ["Familie"],
    lessons: [
      { id: "familie-1", title: "আমার পরিবার", goal: "পরিবারের সদস্যদের পরিচয় দিতে পারবে", wordCount: 12, steps: [
        T("পরিবারের মানুষ",
          "<b>die Mutter</b> মা, <b>der Vater</b> বাবা, <b>die Schwester</b> বোন, <b>der Bruder</b> ভাই, <b>das Kind</b> বাচ্চা। খেয়াল করো — প্রতিটা শব্দের আগে <b>der/die/das</b> একটা করে আছে। এটা নিয়ে পরের lesson-এ বিস্তারিত শিখবো, এখন শুধু চোখে দেখে রাখো।",
          [["Das ist meine Mutter.", "ইনি আমার মা।"], ["Das ist mein Bruder.", "এটা আমার ভাই।"]]),
        T("mein আর meine — আমার",
          "\"আমার\" বলতে কখনো <b>mein</b>, কখনো <b>meine</b> হয়। <b>mein Vater</b> (আমার বাবা), কিন্তু <b>meine Mutter</b> (আমার মা)। কেন বদলায়, সেটাও article-এর গল্প — পরের lesson-এই বুঝবে।",
          [["mein Vater, mein Bruder", "আমার বাবা, আমার ভাই"], ["meine Mutter, meine Schwester", "আমার মা, আমার বোন"]]),
        D("পরিবারের ছবি", [
          ["Tia", "Wer ist das?", "ওটা কে?"],
          ["তুমি", "Das ist meine Mutter. Und das ist mein Vater.", "ইনি আমার মা। আর ইনি আমার বাবা।"],
          ["Tia", "Hast du Geschwister?", "তোমার ভাইবোন আছে?"],
          ["তুমি", "Ja, ich habe eine Schwester.", "হ্যাঁ, আমার একটা বোন আছে।"],
        ]),
        W(),
        P([
          Q("“আমার মা” কোনটা?", ["mein Mutter", "meine Mutter", "mein Vater"], 1, "<b>meine Mutter</b>।"),
          Q("“ইনি আমার বাবা” কোনটা?", ["Das ist mein Vater.", "Das ist meine Vater.", "Wer ist mein Vater?"], 0, "<b>mein Vater</b>।"),
        ]),
        S("তোমার পরিবারের দুজনকে পরিচয় করিয়ে দাও।",
          "Das ist meine Mutter. Das ist mein Bruder.", "ইনি আমার মা। এটা আমার ভাই।"),
      ]},
      { id: "artikel", title: "der, die, das — article-এর গল্প", goal: "বুঝবে কেন জার্মানে তিনটা article, আর শব্দ article সহ শিখবে", wordCount: 13, steps: [
        T("একটা বড় কথা: article",
          "ইংরেজিতে \"the\" একটাই। কিন্তু জার্মানে \"the\"-এর জায়গায় <b>তিনটা</b> শব্দ আছে: <b>der, die, das</b>। প্রতিটা noun-এর নিজের একটা article থাকে — <b>der Vater</b>, <b>die Mutter</b>, <b>das Kind</b>। কোন শব্দের কোনটা, তার সহজ নিয়ম সবসময় নেই। তাই জার্মান শেখার সোনার নিয়ম: <b>শব্দ কখনো একা শিখবে না, article সহ শিখবে</b> — শুধু \"Vater\" না, \"der Vater\"।",
          [["der Vater — বাবা", "der = পুংলিঙ্গের article"], ["die Mutter — মা", "die = স্ত্রীলিঙ্গের article"], ["das Kind — বাচ্চা", "das = ক্লীবলিঙ্গের article"]]),
        T("তাহলে mein/meine কেন বদলায়?",
          "এবার আগের রহস্য পরিষ্কার: <b>der</b> আর <b>das</b> শব্দের আগে \"আমার\" = <b>mein</b> (mein Vater, mein Kind), আর <b>die</b> শব্দের আগে \"আমার\" = <b>meine</b> (meine Mutter)। Article জানলেই এটা সহজ!",
          [["mein Vater (der)", "আমার বাবা"], ["meine Mutter (die)", "আমার মা"], ["mein Kind (das)", "আমার বাচ্চা"]]),
        T("রঙ দিয়ে মনে রাখো",
          "এই website-এ article-এর রং ঠিক করা আছে: <b>der = নীল</b>, <b>die = লাল</b>, <b>das = সবুজ</b>। চোখে রং দেখতে দেখতে মাথায় গেঁথে যাবে কোন শব্দের কোন article।",
          [["der Bruder", "ভাই (নীল)"], ["die Schwester", "বোন (লাল)"], ["das Baby", "শিশু (সবুজ)"]]),
        W(),
        P([
          Q("Mutter-এর article কোনটা?", ["der", "die", "das"], 1, "<b>die Mutter</b>।"),
          Q("Kind-এর article কোনটা?", ["der", "die", "das"], 2, "<b>das Kind</b>।"),
          Q("“আমার বোন” কোনটা?", ["mein Schwester", "meine Schwester"], 1, "die Schwester, তাই <b>meine</b>।"),
          Q("জার্মান শব্দ শেখার সোনার নিয়ম কোনটা?", ["শুধু শব্দ মুখস্থ করা", "article সহ শেখা"], 1, "সবসময় <b>article সহ</b>!"),
        ]),
        S("পরিবারের তিনজনকে article সহ বলো।",
          "der Vater, die Mutter, das Kind", "বাবা, মা, বাচ্চা", "জোরে জোরে তিনবার বলো।"),
      ]},
      { id: "haben", title: "haben — “আছে” বলা", goal: "ich habe দিয়ে কী আছে বলতে পারবে", wordCount: 12, steps: [
        T("আমার আছে: ich habe",
          "\"আমার আছে\" বলতে verb <b>haben</b>: <b>ich habe</b> (আমার আছে), <b>du hast</b> (তোমার আছে), <b>er/sie hat</b> (তার আছে)। যেমন: <b>Ich habe einen Bruder.</b> (আমার একটা ভাই আছে)।",
          [["Ich habe eine Schwester.", "আমার একটা বোন আছে।"], ["Hast du Geschwister?", "তোমার ভাইবোন আছে?"]]),
        T("ein, eine — একটা",
          "\"একটা\" বলতেও article-এর খেলা: der/das শব্দের আগে <b>ein</b> (ein Bruder, ein Kind), die শব্দের আগে <b>eine</b> (eine Schwester)। mein/meine-এর মতোই নিয়ম!",
          [["ein Bruder, ein Kind", "একটা ভাই, একটা বাচ্চা"], ["eine Schwester, eine Mutter", "একটা বোন, একজন মা"]]),
        D("ভাইবোন আছে?", [
          ["Tia", "Hast du Geschwister, Al?", "আল, তোমার ভাইবোন আছে?"],
          ["তুমি", "Ja, ich habe einen Bruder und eine Schwester.", "হ্যাঁ, আমার একটা ভাই আর একটা বোন আছে।"],
          ["Tia", "Ich habe keine Geschwister.", "আমার কোনো ভাইবোন নেই।"],
        ], "<b>keine</b> মানে \"নেই/না\" — পরে আরও শিখবো।"),
        W(),
        P([
          Q("Ich ___ einen Bruder.", ["hast", "habe", "hat"], 1, "<b>ich habe</b>।"),
          Q("“একটা বোন” কোনটা?", ["ein Schwester", "eine Schwester"], 1, "die Schwester → <b>eine</b>।"),
        ]),
        S("তোমার ভাইবোন আছে কিনা জার্মানে বলো।",
          "Ich habe einen Bruder.", "আমার একটা ভাই আছে।", "না থাকলে: Ich habe keine Geschwister."),
      ]},
    ],
  },

  {
    id: "mein-tag", icon: "🌅", title: "আমার দিন", topics: ["Mein Tag", "Zeit"],
    lessons: [
      { id: "uhrzeit", title: "কয়টায়? সময় বলা", goal: "ঘড়ির সময় আর দিনের অংশ বলতে পারবে", wordCount: 12, steps: [
        T("সময় জিজ্ঞেস করা",
          "কয়টা বাজে জানতে: <b>Wie viel Uhr ist es?</b> উত্তর: <b>Es ist sieben Uhr.</b> (সাতটা বাজে)। \"সাতটায়\" বলতে <b>um sieben Uhr</b> — সময়ের আগে <b>um</b> বসে।",
          [["Wie viel Uhr ist es?", "কয়টা বাজে?"], ["Ich stehe um sechs Uhr auf.", "আমি ছয়টায় উঠি।"]]),
        T("দিনের অংশ",
          "<b>der Morgen</b> সকাল, <b>der Mittag</b> দুপুর, <b>der Abend</b> সন্ধ্যা, <b>die Nacht</b> রাত। \"সকালে\" বলতে <b>am Morgen</b>, \"রাতে\" <b>in der Nacht</b>।",
          [["Am Morgen trinke ich Tee.", "সকালে আমি চা খাই।"], ["Am Abend lerne ich Deutsch.", "সন্ধ্যায় আমি জার্মান শিখি।"]]),
        W(),
        P([
          Q("“সাতটায়” কোনটা?", ["am sieben Uhr", "um sieben Uhr", "in sieben Uhr"], 1, "সময়ের আগে <b>um</b>।"),
          Q("“কয়টা বাজে?” কোনটা?", ["Wie viel Uhr ist es?", "Wie alt bist du?", "Wann ist es?"], 0, "<b>Wie viel Uhr ist es?</b>"),
        ]),
        S("তুমি কয়টায় ওঠো, বলো।", "Ich stehe um sechs Uhr auf.", "আমি ছয়টায় উঠি।"),
      ]},
      { id: "tagesablauf", title: "আমার প্রতিদিন", goal: "প্রতিদিনের কাজ ধাপে ধাপে বলতে পারবে", wordCount: 12, steps: [
        T("verb দুই নম্বর জায়গায়",
          "জার্মান বাক্যের একটা বড় নিয়ম: সাধারণ বাক্যে <b>verb থাকে দুই নম্বর জায়গায়</b>। <b>Ich lerne heute Deutsch.</b> — এখানে lerne দুই নম্বরে। সময়টা আগে আনলেও verb দুই নম্বরেই থাকে: <b>Heute lerne ich Deutsch.</b>",
          [["Ich lerne heute Deutsch.", "আমি আজ জার্মান শিখি।"], ["Heute lerne ich Deutsch.", "আজ আমি জার্মান শিখি।"]]),
        T("প্রথমে, তারপর",
          "কাজের ক্রম বলতে: <b>zuerst</b> প্রথমে, <b>dann</b> তারপর, <b>danach</b> এরপর। <b>Zuerst frühstücke ich, dann arbeite ich.</b>",
          [["Zuerst dusche ich, dann frühstücke ich.", "প্রথমে গোসল করি, তারপর সকালের খাবার খাই।"]]),
        D("Tia-র দিন", [
          ["Tia", "Ich stehe um sechs Uhr auf. Dann frühstücke ich.", "আমি ছয়টায় উঠি। তারপর সকালের খাবার খাই।"],
          ["তুমি", "Und wann lernst du Deutsch?", "আর তুমি কখন জার্মান শেখো?"],
          ["Tia", "Am Abend lerne ich Deutsch.", "সন্ধ্যায় আমি জার্মান শিখি।"],
        ]),
        W(),
        P([
          Q("কোন বাক্যটা ঠিক?", ["Heute ich lerne Deutsch.", "Heute lerne ich Deutsch."], 1, "verb দুই নম্বর জায়গায়: <b>Heute lerne ich...</b>"),
          Q("“তারপর” কোনটা?", ["zuerst", "dann", "heute"], 1, "<b>dann</b> = তারপর।"),
        ]),
        S("তোমার সকাল তিন বাক্যে বলো।",
          "Ich stehe um sechs Uhr auf. Dann frühstücke ich. Danach lerne ich Deutsch.",
          "আমি ছয়টায় উঠি। তারপর সকালের খাবার খাই। এরপর জার্মান শিখি।"),
      ]},
      { id: "modal", title: "পারি আর করতে হবে", goal: "können আর müssen দিয়ে বলতে পারবে", wordCount: 13, steps: [
        T("আমি পারি: ich kann",
          "\"পারা\" বোঝাতে <b>können</b>: <b>ich kann</b> (আমি পারি), <b>du kannst</b> (তুমি পারো)। আসল কাজের verb টা বাক্যের <b>একেবারে শেষে</b> যায়: <b>Ich kann Deutsch sprechen.</b> (আমি জার্মান বলতে পারি)।",
          [["Ich kann Deutsch sprechen.", "আমি জার্মান বলতে পারি।"], ["Kannst du mir helfen?", "তুমি কি আমাকে সাহায্য করতে পারো?"]]),
        T("করতে হবে: ich muss",
          "\"করতে হবে\" বোঝাতে <b>müssen</b>: <b>ich muss</b>, <b>du musst</b>। এখানেও আসল verb শেষে: <b>Ich muss heute lernen.</b> (আজ আমাকে পড়তে হবে)।",
          [["Ich muss heute arbeiten.", "আজ আমাকে কাজ করতে হবে।"], ["Du musst schlafen.", "তোমাকে ঘুমাতে হবে।"]]),
        W(),
        P([
          Q("Ich ___ Deutsch sprechen.", ["kann", "kannst", "muss"], 0, "<b>ich kann</b>।"),
          Q("“আজ আমাকে পড়তে হবে” কোনটা?", ["Ich muss heute lernen.", "Ich lernen heute muss.", "Heute muss lernen ich."], 0, "muss দুই নম্বরে, lernen শেষে।"),
        ]),
        S("তুমি কী পারো আর কী করতে হবে, দুই বাক্যে বলো।",
          "Ich kann ein bisschen Deutsch sprechen. Ich muss jeden Tag lernen.",
          "আমি একটু জার্মান বলতে পারি। আমাকে প্রতিদিন পড়তে হবে।"),
      ]},
    ],
  },
  {
    id: "essen", icon: "🍞", title: "খাবার ও পানীয়", topics: ["Essen und Trinken"],
    lessons: [
      { id: "essen-1", title: "আমি কী খাই", goal: "খাবার-পানীয়ের নাম আর পছন্দ বলতে পারবে", wordCount: 14, steps: [
        T("খাবারের শব্দ, article সহ",
          "খাবারও article সহ শিখবো: <b>der Reis</b> ভাত, <b>das Brot</b> রুটি, <b>die Suppe</b> স্যুপ, <b>der Tee</b> চা। পছন্দ হলে <b>gern</b> যোগ করো: <b>Ich esse gern Reis.</b> (আমি ভাত খেতে পছন্দ করি)।",
          [["Ich esse gern Reis.", "আমি ভাত খেতে পছন্দ করি।"], ["Ich trinke gern Tee.", "আমি চা খেতে পছন্দ করি।"]]),
        D("সকালের খাবার", [
          ["Tia", "Was isst du gern?", "তুমি কী খেতে পছন্দ করো?"],
          ["তুমি", "Ich esse gern Reis und trinke gern Tee.", "আমি ভাত খেতে আর চা খেতে পছন্দ করি।"],
          ["Tia", "Guten Appetit!", "খাবার উপভোগ করো!"],
        ], "খাওয়ার আগে জার্মানরা বলে <b>Guten Appetit!</b>"),
        W(),
        P([
          Q("“আমি ভাত খেতে পছন্দ করি” কোনটা?", ["Ich esse gern Reis.", "Ich trinke gern Reis.", "Reis esse ich gern nicht."], 0, "<b>essen</b> = খাওয়া, <b>gern</b> = পছন্দ করে।"),
          Q("Reis-এর article কোনটা?", ["der", "die", "das"], 0, "<b>der Reis</b>।"),
        ]),
        S("তোমার পছন্দের খাবার আর পানীয় বলো।",
          "Ich esse gern Reis. Ich trinke gern Tee.", "আমি ভাত খেতে পছন্দ করি। আমি চা খেতে পছন্দ করি।"),
      ]},
      { id: "moechte", title: "আমি চাই — ich möchte", goal: "ভদ্রভাবে খাবার চাইতে পারবে", wordCount: 14, steps: [
        T("ভদ্রভাবে চাওয়া",
          "দোকানে বা restaurant-এ কিছু চাইতে সবচেয়ে ভদ্র উপায়: <b>Ich möchte ...</b> (আমি ... চাই)। শেষে <b>bitte</b> (অনুগ্রহ করে) যোগ করলে আরও ভদ্র।",
          [["Ich möchte einen Tee, bitte.", "আমি একটা চা চাই, অনুগ্রহ করে।"],
           ["Ich möchte eine Suppe.", "আমি একটা স্যুপ চাই।"]]),
        T("einen খেয়াল করো",
          "আগে শিখেছিলে <b>ein Tee</b> (একটা চা)। কিন্তু \"আমি চাই\" বাক্যে der-শব্দের ein বদলে <b>einen</b> হয়ে যায়: <b>Ich möchte einen Tee.</b> die আর das শব্দে বদলায় না: eine Suppe, ein Brot। আজ শুধু এই একটা বদল মনে রাখো।",
          [["der Tee → Ich möchte einen Tee.", "চা চাই"], ["die Suppe → Ich möchte eine Suppe.", "স্যুপ চাই"], ["das Brot → Ich möchte ein Brot.", "রুটি চাই"]]),
        D("Café-তে", [
          ["Kellner", "Guten Tag! Was möchten Sie?", "শুভ দিন! আপনি কী চান?"],
          ["তুমি", "Ich möchte einen Tee und ein Brot, bitte.", "আমি একটা চা আর একটা রুটি চাই, অনুগ্রহ করে।"],
          ["Kellner", "Gern! Einen Moment, bitte.", "অবশ্যই! এক মুহূর্ত, অনুগ্রহ করে।"],
        ], "<b>Sie</b> মানে আপনি — অপরিচিত মানুষকে সম্মান করে বলা হয়।"),
        W(),
        P([
          Q("Ich möchte ___ Tee. (der Tee)", ["ein", "einen", "eine"], 1, "der-শব্দ চাইলে <b>einen</b>।"),
          Q("Ich möchte ___ Suppe. (die Suppe)", ["einen", "ein", "eine"], 2, "die-শব্দে <b>eine</b>-ই থাকে।"),
        ]),
        S("Café-তে নিজের order টা বলো।",
          "Ich möchte einen Kaffee und ein Brot, bitte.", "আমি একটা কফি আর একটা রুটি চাই, অনুগ্রহ করে।"),
      ]},
      { id: "akkusativ", title: "der থেকে den", goal: "কেনা/দেখার বাক্যে der→den বদলটা বুঝবে", wordCount: 12, steps: [
        T("ছোট্ট একটা বদল",
          "আপেলটা সামনে থাকলে <b>der Apfel</b>। কিন্তু \"আমি আপেলটা কিনি\" বললে হয় <b>Ich kaufe den Apfel.</b> — শুধু <b>der বদলে den</b> হয়। die আর das একই থাকে: <b>Ich kaufe die Banane. Ich esse das Brot.</b> ভয়ের কিছু নেই, আজ শুধু এই বদলটাই।",
          [["der Apfel → Ich kaufe den Apfel.", "আমি আপেলটা কিনি।"],
           ["die Banane → Ich kaufe die Banane.", "আমি কলাটা কিনি।"],
           ["das Brot → Ich esse das Brot.", "আমি রুটিটা খাই।"]]),
        W(),
        P([
          Q("Ich kaufe ___ Apfel. (der Apfel)", ["der", "den", "das"], 1, "কিনলে <b>den Apfel</b>।"),
          Q("Ich esse ___ Brot. (das Brot)", ["den", "die", "das"], 2, "das বদলায় না।"),
          Q("Siehst du ___ Banane? (die Banane)", ["den", "die", "der"], 1, "die বদলায় না।"),
        ]),
        S("বাজার থেকে তিনটা জিনিস কেনার বাক্য বলো।",
          "Ich kaufe den Apfel, die Banane und das Brot.", "আমি আপেল, কলা আর রুটি কিনি।"),
      ]},
      { id: "restaurant", title: "Restaurant-এ", goal: "order করা আর bill চাইতে পারবে", wordCount: 10, steps: [
        T("স্বাদ আর bill",
          "খাবার ভালো লাগলে: <b>Es schmeckt gut.</b> (খেতে ভালো)। খাওয়া শেষে bill চাইতে: <b>Die Rechnung, bitte.</b> (bill টা দিন, অনুগ্রহ করে)।",
          [["Schmeckt es dir?", "তোমার খেতে ভালো লাগছে?"], ["Ja, es schmeckt sehr gut!", "হ্যাঁ, খুব ভালো লাগছে!"]]),
        D("Restaurant-এ পুরোটা", [
          ["Kellner", "Guten Abend! Was möchten Sie?", "শুভ সন্ধ্যা! আপনি কী চান?"],
          ["তুমি", "Ich möchte die Suppe und einen Tee, bitte.", "আমি স্যুপ আর একটা চা চাই, অনুগ্রহ করে।"],
          ["Kellner", "Schmeckt es Ihnen?", "আপনার খেতে ভালো লাগছে?"],
          ["তুমি", "Ja, sehr gut! Die Rechnung, bitte.", "হ্যাঁ, খুব ভালো! Bill টা দিন, অনুগ্রহ করে।"],
        ]),
        W(),
        P([
          Q("Bill চাইতে কোনটা বলবে?", ["Die Rechnung, bitte.", "Guten Appetit!", "Es schmeckt gut."], 0, "<b>Die Rechnung, bitte.</b>"),
        ]),
        S("Restaurant-এ order থেকে bill পর্যন্ত নিজে বলো।",
          "Ich möchte die Suppe, bitte. Es schmeckt gut. Die Rechnung, bitte.",
          "আমি স্যুপ চাই। খেতে ভালো। Bill টা দিন।"),
      ]},
    ],
  },

  {
    id: "wohnen", icon: "🏠", title: "বাসা", topics: ["Wohnen"],
    lessons: [
      { id: "zimmer", title: "আমার ঘর", goal: "বাসা আর ঘরের বর্ণনা দিতে পারবে", wordCount: 14, steps: [
        T("বাসার শব্দ",
          "<b>das Haus</b> বাড়ি, <b>die Wohnung</b> ফ্ল্যাট/বাসা, <b>das Zimmer</b> ঘর, <b>die Küche</b> রান্নাঘর। \"আমি থাকি\" বলতে <b>Ich wohne in Dhaka.</b> (আমি ঢাকায় থাকি)।",
          [["Ich wohne in einer Wohnung.", "আমি একটা ফ্ল্যাটে থাকি।"], ["Mein Zimmer ist klein, aber schön.", "আমার ঘর ছোট, কিন্তু সুন্দর।"]]),
        T("es gibt — আছে",
          "কোনো জায়গায় কিছু আছে বলতে: <b>Es gibt ...</b> যেমন <b>In meiner Wohnung gibt es eine Küche.</b> (আমার বাসায় একটা রান্নাঘর আছে)।",
          [["Hier gibt es ein Bett und einen Tisch.", "এখানে একটা বিছানা আর একটা টেবিল আছে।"]]),
        W(),
        P([
          Q("“আমি ঢাকায় থাকি” কোনটা?", ["Ich wohne in Dhaka.", "Ich komme Dhaka.", "Ich bin Dhaka."], 0, "<b>wohnen in</b> + জায়গা।"),
          Q("“এখানে একটা টেবিল আছে” কোনটা?", ["Hier ist ein Tisch gibt.", "Hier gibt es einen Tisch."], 1, "<b>Es gibt</b> = আছে।"),
        ]),
        S("তোমার ঘর নিয়ে দুই বাক্য বলো।",
          "Mein Zimmer ist klein. Es gibt ein Bett und einen Tisch.",
          "আমার ঘর ছোট। একটা বিছানা আর একটা টেবিল আছে।"),
      ]},
      { id: "position", title: "জিনিসটা কোথায়?", goal: "auf/neben/unter দিয়ে অবস্থান বলতে পারবে", wordCount: 14, steps: [
        T("উপরে, পাশে, নিচে",
          "জিনিস কোথায় আছে বলতে তৈরি অংশগুলো মনে রাখো: <b>auf dem Tisch</b> টেবিলের উপরে, <b>neben dem Bett</b> বিছানার পাশে, <b>unter dem Stuhl</b> চেয়ারের নিচে, <b>im Zimmer</b> ঘরে।",
          [["Das Buch ist auf dem Tisch.", "বইটা টেবিলের উপরে আছে।"],
           ["Die Lampe ist neben dem Bett.", "বাতিটা বিছানার পাশে আছে।"]]),
        D("বইটা কোথায়?", [
          ["Tia", "Wo ist mein Buch?", "আমার বইটা কোথায়?"],
          ["তুমি", "Das Buch ist auf dem Tisch.", "বইটা টেবিলের উপরে আছে।"],
          ["Tia", "Ah, danke!", "আহ, ধন্যবাদ!"],
        ]),
        W(),
        P([
          Q("Das Buch ist ___ dem Tisch. (উপরে)", ["auf", "unter", "neben"], 0, "<b>auf</b> = উপরে।"),
          Q("“বিছানার পাশে” কোনটা?", ["unter dem Bett", "neben dem Bett", "auf dem Bett"], 1, "<b>neben</b> = পাশে।"),
        ]),
        S("তোমার ঘরের দুইটা জিনিস কোথায় আছে বলো।",
          "Das Buch ist auf dem Tisch. Die Lampe ist neben dem Bett.",
          "বইটা টেবিলের উপরে। বাতিটা বিছানার পাশে।"),
      ]},
      { id: "wohnung-suchen", title: "বাসা খুঁজছি", goal: "বাসা খোঁজা আর দাম নিয়ে বলতে পারবে", wordCount: 10, steps: [
        T("বাসা খোঁজা",
          "<b>Ich suche eine Wohnung.</b> (আমি একটা বাসা খুঁজছি)। দাম বেশি হলে <b>zu teuer</b> (খুব দামি), ছোট হলে <b>zu klein</b>। <b>zu</b> মানে এখানে \"খুব বেশি\"।",
          [["Die Wohnung hat drei Zimmer.", "বাসাটায় তিনটা ঘর আছে।"], ["Sie ist zu teuer.", "এটা খুব দামি।"]]),
        W(),
        P([
          Q("“আমি একটা বাসা খুঁজছি” কোনটা?", ["Ich suche eine Wohnung.", "Ich wohne eine Wohnung.", "Ich habe Wohnung suche."], 0, "<b>suchen</b> = খোঁজা।"),
        ]),
        S("তুমি কেমন বাসা চাও বলো।",
          "Ich suche eine Wohnung mit zwei Zimmern. Sie ist nicht zu teuer.",
          "আমি দুই ঘরের বাসা খুঁজছি। এটা খুব দামি না।"),
      ]},
    ],
  },
  {
    id: "stadt", icon: "🚌", title: "শহর ও যাতায়াত", topics: ["Stadt und Verkehr", "Stadt"],
    lessons: [
      { id: "stadt-1", title: "শহরের জায়গা", goal: "শহরের জায়গা চিনতে আর ein/eine বলতে পারবে", wordCount: 14, steps: [
        T("একটা স্কুল, একটা station",
          "শহরের জায়গা: <b>die Schule</b> স্কুল, <b>der Bahnhof</b> station, <b>das Café</b> ক্যাফে। \"একটা\" বলতে der/das-এ <b>ein</b>, die-তে <b>eine</b>: ein Bahnhof, eine Schule, ein Café। \"না, এটা স্কুল না\" বলতে <b>keine Schule</b>।",
          [["Das ist ein Bahnhof.", "এটা একটা station।"], ["Ist das eine Schule?", "এটা কি একটা স্কুল?"],
           ["Nein, das ist keine Schule.", "না, এটা স্কুল না।"]]),
        W(),
        P([
          Q("Das ist ___ Schule. (die Schule)", ["ein", "eine", "einen"], 1, "die → <b>eine</b>।"),
          Q("“এটা স্কুল না” কোনটা?", ["Das ist keine Schule.", "Das ist nicht Schule ein."], 0, "<b>keine</b> = না/নেই।"),
        ]),
        S("তোমার এলাকার দুইটা জায়গার নাম বলো।",
          "Hier gibt es eine Schule und einen Markt.", "এখানে একটা স্কুল আর একটা বাজার আছে।"),
      ]},
      { id: "wo", title: "কোথায়? Wo?", goal: "জায়গা কোথায় জিজ্ঞেস করতে পারবে", wordCount: 14, steps: [
        T("Wo ist...?",
          "কোথায় জিজ্ঞেস করতে: <b>Wo ist der Bahnhof?</b> (station টা কোথায়?)। উত্তর: <b>hier</b> এখানে, <b>dort</b> ওখানে, <b>links</b> বামে, <b>rechts</b> ডানে, <b>in der Nähe</b> কাছেই।",
          [["Wo ist die Schule?", "স্কুলটা কোথায়?"], ["Die Schule ist dort, links.", "স্কুলটা ওখানে, বামে।"]]),
        D("Station কোথায়?", [
          ["তুমি", "Entschuldigung, wo ist der Bahnhof?", "মাফ করবেন, station টা কোথায়?"],
          ["Tia", "Der Bahnhof ist dort, rechts.", "station টা ওখানে, ডানে।"],
          ["তুমি", "Vielen Dank!", "অনেক ধন্যবাদ!"],
        ], "<b>Entschuldigung</b> = মাফ করবেন — অপরিচিতকে ডাকার ভদ্র উপায়।"),
        W(),
        P([
          Q("“ডানে” কোনটা?", ["links", "rechts", "hier"], 1, "<b>rechts</b> = ডানে।"),
          Q("station কোথায় জিজ্ঞেস করতে কোনটা?", ["Wo ist der Bahnhof?", "Wer ist der Bahnhof?"], 0, "<b>Wo ist...?</b>"),
        ]),
        S("কাছের একটা জায়গা কোথায়, বলো।",
          "Die Schule ist in der Nähe, links.", "স্কুলটা কাছেই, বামে।"),
      ]},
      { id: "verkehr", title: "বাসে, ট্রেনে, হেঁটে", goal: "কীভাবে যাও বলতে পারবে", wordCount: 12, steps: [
        T("mit dem Bus",
          "যানবাহনে যাওয়া বলতে তৈরি অংশ: <b>mit dem Bus</b> বাসে করে, <b>mit dem Zug</b> ট্রেনে করে, <b>mit dem Fahrrad</b> সাইকেলে। হেঁটে গেলে <b>zu Fuß</b>।",
          [["Ich fahre mit dem Bus.", "আমি বাসে যাই।"], ["Ich gehe zu Fuß.", "আমি হেঁটে যাই।"]]),
        W(),
        P([
          Q("“আমি বাসে যাই” কোনটা?", ["Ich fahre mit dem Bus.", "Ich gehe mit dem Bus Fuß."], 0, "<b>mit dem Bus fahren</b>।"),
          Q("“হেঁটে” কোনটা?", ["mit dem Zug", "zu Fuß"], 1, "<b>zu Fuß</b> = হেঁটে।"),
        ]),
        S("তুমি স্কুলে/কাজে কীভাবে যাও বলো।",
          "Ich fahre mit dem Bus zur Schule.", "আমি বাসে করে স্কুলে যাই।"),
      ]},
    ],
  },
  {
    id: "einkaufen", icon: "🛒", title: "কেনাকাটা", topics: ["Einkaufen"],
    lessons: [
      { id: "preis", title: "দাম কত?", goal: "দাম জিজ্ঞেস করতে আর সংখ্যা বুঝতে পারবে", wordCount: 16, steps: [
        T("Was kostet das?",
          "দাম জানতে: <b>Was kostet das?</b> (এটার দাম কত?)। উত্তর: <b>Das kostet zwei Euro.</b> (দুই euro)। বড় সংখ্যা: ৩০ <b>dreißig</b>, ৪০ <b>vierzig</b>, ৫০ <b>fünfzig</b>, ১০০ <b>hundert</b>।",
          [["Was kostet das?", "এটার দাম কত?"], ["Das kostet fünf Euro.", "এটার দাম পাঁচ euro।"]]),
        T("হ্যাঁ/না প্রশ্নে verb আগে",
          "হ্যাঁ বা না দিয়ে উত্তর দেওয়া যায় এমন প্রশ্নে verb সবার আগে আসে: <b>Haben Sie Reis?</b> (আপনার কাছে চাল আছে?)। <b>Sie</b> মানে আপনি।",
          [["Haben Sie Brot?", "আপনার কাছে রুটি আছে?"], ["Ja, hier bitte.", "হ্যাঁ, এই নিন।"]]),
        D("বাজারে", [
          ["তুমি", "Guten Tag! Haben Sie Äpfel?", "শুভ দিন! আপনার কাছে আপেল আছে?"],
          ["Verkäufer", "Ja. Ein Kilo kostet drei Euro.", "হ্যাঁ। এক কেজির দাম তিন euro।"],
          ["তুমি", "Ein Kilo, bitte.", "এক কেজি দিন, অনুগ্রহ করে।"],
        ]),
        W(),
        P([
          Q("“দাম কত?” কোনটা?", ["Was kostet das?", "Wie viel Uhr ist es?"], 0, "<b>Was kostet das?</b>"),
          Q("কোন প্রশ্নটা ঠিক?", ["Sie haben Reis?", "Haben Sie Reis?"], 1, "হ্যাঁ/না প্রশ্নে verb আগে।"),
        ]),
        S("দোকানে দাম জিজ্ঞেস করে একটা জিনিস কেনো।",
          "Was kostet das? Ein Kilo, bitte.", "দাম কত? এক কেজি দিন।"),
      ]},
      { id: "geschaeft", title: "দোকানে", goal: "দোকানে কথা বলতে পারবে", wordCount: 16, steps: [
        T("টাকা আর ক্যাশ",
          "<b>das Geld</b> টাকা, <b>die Kasse</b> ক্যাশ কাউন্টার, <b>bezahlen</b> টাকা দেওয়া। \"আমি এটা নেব\" = <b>Ich nehme das.</b> ধন্যবাদের উত্তরে <b>Gern geschehen</b> (স্বাগতম)।",
          [["Ich nehme das, bitte.", "আমি এটা নেব, অনুগ্রহ করে।"], ["Wo ist die Kasse?", "ক্যাশ কাউন্টার কোথায়?"]]),
        W(),
        P([
          Q("“আমি এটা নেব” কোনটা?", ["Ich nehme das.", "Ich suche das nehme."], 0, "<b>Ich nehme das.</b>"),
        ]),
        S("দোকানদারের সাথে তিন লাইন বলো।",
          "Guten Tag! Ich nehme das, bitte. Vielen Dank!",
          "শুভ দিন! আমি এটা নেব। অনেক ধন্যবাদ!"),
      ]},
    ],
  },
  {
    id: "beruf", icon: "🎓", title: "কাজ ও পড়াশোনা", topics: ["Studium und Beruf"],
    lessons: [
      { id: "beruf-1", title: "তুমি কী করো?", goal: "পেশা আর পড়াশোনা নিয়ে বলতে পারবে", wordCount: 16, steps: [
        T("পেশা বলা",
          "পেশা জিজ্ঞেস করতে: <b>Was bist du von Beruf?</b> উত্তর: <b>Ich bin Student.</b> (আমি ছাত্র) / <b>Ich bin Studentin.</b> (আমি ছাত্রী)। কাজ করলে: <b>Ich arbeite als Lehrer.</b> (আমি শিক্ষক হিসেবে কাজ করি)।",
          [["Was bist du von Beruf?", "তুমি পেশায় কী?"], ["Ich studiere Deutsch.", "আমি জার্মান পড়ি।"]]),
        D("নতুন সহপাঠী", [
          ["Tia", "Was machst du, Al?", "আল, তুমি কী করো?"],
          ["তুমি", "Ich bin Student. Ich lerne Deutsch.", "আমি ছাত্র। আমি জার্মান শিখি।"],
          ["Tia", "Ich bin Lehrerin!", "আমি শিক্ষিকা!"],
        ]),
        W(),
        P([
          Q("“আমি ছাত্র” কোনটা?", ["Ich bin Student.", "Ich habe Student.", "Ich arbeite Student."], 0, "<b>Ich bin</b> + পেশা।"),
          Q("“আমি জার্মান পড়ি” কোনটা?", ["Ich studiere Deutsch.", "Ich bin Deutsch."], 0, "<b>studieren</b> = বিশ্ববিদ্যালয়ে পড়া।"),
        ]),
        S("তোমার পড়াশোনা/কাজ নিয়ে দুই বাক্য বলো।",
          "Ich bin Student. Ich lerne Deutsch.", "আমি ছাত্র। আমি জার্মান শিখি।"),
      ]},
      { id: "wo-wohin", title: "কোথায় আছি, কোথায় যাচ্ছি", goal: "wo আর wohin-এর পার্থক্য বুঝবে", wordCount: 18, steps: [
        T("Wo? বনাম Wohin?",
          "<b>Wo?</b> = কোথায় আছি। <b>Wohin?</b> = কোথায় যাচ্ছি। <b>Ich bin in der Schule.</b> (আমি স্কুলে আছি) কিন্তু <b>Ich gehe in die Schule.</b> (আমি স্কুলে যাচ্ছি)। in der বদলে in die — যাওয়ার বেলায় বদলায়।",
          [["Wo bist du? — Ich bin in der Schule.", "তুমি কোথায়? — আমি স্কুলে আছি।"],
           ["Wohin gehst du? — Ich gehe in die Schule.", "তুমি কোথায় যাচ্ছো? — আমি স্কুলে যাচ্ছি।"]]),
        T("nach, zu — যাওয়ার শব্দ",
          "শহর/দেশে গেলে <b>nach</b>: nach Berlin, nach Deutschland। মানুষের কাছে বা কাজে গেলে <b>zu</b>: <b>zur Arbeit</b> কাজে, <b>zum Arzt</b> ডাক্তারের কাছে।",
          [["Ich fahre nach Berlin.", "আমি বার্লিন যাচ্ছি।"], ["Ich gehe zur Arbeit.", "আমি কাজে যাচ্ছি।"]]),
        W(),
        P([
          Q("“তুমি কোথায় যাচ্ছো?” কোনটা?", ["Wo gehst du?", "Wohin gehst du?"], 1, "যাওয়া = <b>wohin</b>।"),
          Q("Ich gehe ___ Schule. (যাচ্ছি)", ["in der", "in die"], 1, "যাওয়ার বেলায় <b>in die</b>।"),
          Q("Ich fahre ___ Berlin.", ["nach", "zu", "in der"], 0, "শহরে গেলে <b>nach</b>।"),
        ]),
        S("তুমি কোথায় পড়ো/কাজ করো আর কীভাবে যাও বলো।",
          "Ich lerne in der Schule. Ich fahre mit dem Bus in die Schule.",
          "আমি স্কুলে পড়ি। আমি বাসে করে স্কুলে যাই।"),
      ]},
    ],
  },

  {
    id: "wetter", icon: "🌦️", title: "আবহাওয়া ও প্রকৃতি", topics: ["Wetter und Natur"],
    lessons: [
      { id: "wetter-1", title: "আজ আবহাওয়া কেমন?", goal: "আবহাওয়া নিয়ে বলতে পারবে", wordCount: 15, steps: [
        T("Es regnet — বৃষ্টি হচ্ছে",
          "আবহাওয়ার বাক্য <b>es</b> দিয়ে শুরু হয়: <b>Es regnet.</b> (বৃষ্টি হচ্ছে), <b>Es ist kalt.</b> (ঠান্ডা), <b>Es ist sonnig.</b> (রোদ আছে)। <b>die Sonne</b> সূর্য, <b>der Regen</b> বৃষ্টি।",
          [["Wie ist das Wetter heute?", "আজ আবহাওয়া কেমন?"], ["Es regnet. Es ist kalt.", "বৃষ্টি হচ্ছে। ঠান্ডা।"]]),
        D("আবহাওয়া", [
          ["Tia", "Wie ist das Wetter in Dhaka?", "ঢাকায় আবহাওয়া কেমন?"],
          ["তুমি", "Es ist warm und sonnig.", "গরম আর রোদ আছে।"],
        ]),
        W(),
        P([
          Q("“বৃষ্টি হচ্ছে” কোনটা?", ["Es regnet.", "Es ist Regen.", "Regen ist es."], 0, "<b>Es regnet.</b>"),
          Q("“ঠান্ডা” কোনটা?", ["warm", "kalt", "sonnig"], 1, "<b>kalt</b> = ঠান্ডা।"),
        ]),
        S("আজকের আবহাওয়া জার্মানে বলো।", "Heute ist es sonnig und warm.", "আজ রোদ আছে আর গরম।"),
      ]},
    ],
  },
  {
    id: "koerper", icon: "💪", title: "শরীর ও স্বাস্থ্য", topics: ["Körper und Gesundheit"],
    lessons: [
      { id: "koerper-1", title: "আমার মাথা ব্যথা করছে", goal: "শরীরের অংশ আর ব্যথা বলতে পারবে", wordCount: 12, steps: [
        T("শরীরের অংশ, article সহ",
          "<b>der Kopf</b> মাথা, <b>die Hand</b> হাত, <b>das Bein</b> পা, <b>das Auge</b> চোখ। ব্যথা হলে: <b>Mein Kopf tut weh.</b> (আমার মাথা ব্যথা করছে)।",
          [["Mein Kopf tut weh.", "আমার মাথা ব্যথা করছে।"], ["Mir geht es nicht gut.", "আমি ভালো বোধ করছি না।"]]),
        W(),
        P([
          Q("Kopf-এর article কোনটা?", ["der", "die", "das"], 0, "<b>der Kopf</b>।"),
          Q("“আমার মাথা ব্যথা করছে” কোনটা?", ["Mein Kopf tut weh.", "Ich habe Kopf weh."], 0, "<b>tut weh</b> = ব্যথা করে।"),
        ]),
        S("শরীরের তিনটা অংশ article সহ বলো।", "der Kopf, die Hand, das Bein", "মাথা, হাত, পা"),
      ]},
      { id: "arzt", title: "ডাক্তারের কাছে", goal: "অসুস্থতার কথা ডাক্তারকে বলতে পারবে", wordCount: 9, steps: [
        T("ডাক্তার যা জিজ্ঞেস করেন",
          "<b>Was fehlt Ihnen?</b> (আপনার কী হয়েছে?) — <b>Ich bin krank.</b> (আমি অসুস্থ) / <b>Ich habe Fieber.</b> (আমার জ্বর)। কবে থেকে: <b>Seit gestern.</b> (গতকাল থেকে)। পরামর্শ: <b>Du musst schlafen.</b> (তোমাকে ঘুমাতে হবে), <b>Trink Wasser!</b> (পানি খাও!)।",
          [["Seit wann sind Sie krank?", "কবে থেকে আপনি অসুস্থ?"], ["Seit gestern. Ich habe Fieber.", "গতকাল থেকে। আমার জ্বর।"]]),
        D("ডাক্তারের কাছে", [
          ["Arzt", "Was fehlt Ihnen?", "আপনার কী হয়েছে?"],
          ["তুমি", "Ich bin krank. Mein Kopf tut weh.", "আমি অসুস্থ। আমার মাথা ব্যথা করছে।"],
          ["Arzt", "Sie müssen schlafen und Wasser trinken.", "আপনাকে ঘুমাতে হবে আর পানি খেতে হবে।"],
        ]),
        W(),
        P([
          Q("“আমার জ্বর” কোনটা?", ["Ich bin Fieber.", "Ich habe Fieber."], 1, "<b>Ich habe Fieber.</b>"),
          Q("“পানি খাও!” কোনটা?", ["Trink Wasser!", "Du trinkst Wasser?"], 0, "বন্ধুকে সরাসরি বললে verb আগে: <b>Trink Wasser!</b>"),
        ]),
        S("ডাক্তারকে তোমার সমস্যা তিন বাক্যে বলো।",
          "Ich bin krank. Ich habe Fieber. Mein Kopf tut weh.",
          "আমি অসুস্থ। আমার জ্বর। আমার মাথা ব্যথা করছে।"),
      ]},
    ],
  },
  {
    id: "kleidung", icon: "👕", title: "পোশাক", topics: ["Kleidung"],
    lessons: [
      { id: "kleidung-1", title: "লাল জ্যাকেটটা", goal: "পোশাক, রং আর মাপ বলতে পারবে", wordCount: 14, steps: [
        T("পোশাকের শব্দ",
          "<b>die Jacke</b> জ্যাকেট, <b>der Pullover</b> সোয়েটার, <b>das Hemd</b> শার্ট। মাপ বড় হলে <b>zu groß</b>, ছোট হলে <b>zu klein</b>। পছন্দ হলে: <b>Die Jacke gefällt mir.</b> (জ্যাকেটটা আমার পছন্দ হয়েছে)।",
          [["Die Jacke ist rot.", "জ্যাকেটটা লাল।"], ["Der Pullover ist zu klein.", "সোয়েটারটা খুব ছোট।"],
           ["Die Jacke gefällt mir.", "জ্যাকেটটা আমার পছন্দ হয়েছে।"]]),
        T("কোনটা? এইটা!",
          "<b>Welcher Pullover?</b> (কোন সোয়েটারটা?) — <b>Dieser Pullover.</b> (এই সোয়েটারটা)। die হলে <b>Welche Jacke? Diese Jacke.</b> das হলে <b>Welches Hemd? Dieses Hemd.</b> article জানলেই সহজ।",
          [["Welche Jacke möchtest du?", "তুমি কোন জ্যাকেটটা চাও?"], ["Diese Jacke, bitte.", "এই জ্যাকেটটা, অনুগ্রহ করে।"]]),
        D("পোশাকের দোকানে", [
          ["তুমি", "Kann ich die Jacke anprobieren?", "আমি কি জ্যাকেটটা পরে দেখতে পারি?"],
          ["Verkäufer", "Ja, gern. Gefällt sie Ihnen?", "হ্যাঁ, অবশ্যই। আপনার পছন্দ হয়েছে?"],
          ["তুমি", "Ja, sie gefällt mir. Ich nehme sie.", "হ্যাঁ, পছন্দ হয়েছে। আমি এটা নেব।"],
        ]),
        W(),
        P([
          Q("___ Jacke möchtest du? (die Jacke)", ["Welcher", "Welche", "Welches"], 1, "die → <b>Welche</b>।"),
          Q("“জ্যাকেটটা আমার পছন্দ হয়েছে” কোনটা?", ["Die Jacke gefällt mir.", "Ich gefalle die Jacke."], 0, "<b>gefällt mir</b> = আমার পছন্দ।"),
        ]),
        S("তোমার পছন্দের পোশাক নিয়ে বলো।",
          "Die Jacke ist rot. Sie gefällt mir.", "জ্যাকেটটা লাল। আমার পছন্দ হয়েছে।"),
      ]},
    ],
  },
  {
    id: "freizeit", icon: "⚽", title: "অবসর", topics: ["Freizeit"],
    lessons: [
      { id: "hobby", title: "আমি পছন্দ করি", goal: "শখ আর পছন্দ-অপছন্দ বলতে পারবে", wordCount: 14, steps: [
        T("gern দিয়ে পছন্দ",
          "কাজটা পছন্দ করে করলে verb-এর পরে <b>gern</b>: <b>Ich spiele gern Fußball.</b> (আমি ফুটবল খেলতে পছন্দ করি)। পছন্দ না হলে <b>nicht gern</b>। দুই বাক্য জোড়া দিতে <b>aber</b> (কিন্তু): <b>Ich tanze gern, aber ich singe nicht gern.</b>",
          [["Was machst du gern?", "তুমি কী করতে পছন্দ করো?"],
           ["Ich höre gern Musik.", "আমি গান শুনতে পছন্দ করি।"]]),
        D("শখ নিয়ে", [
          ["Tia", "Was machst du gern, Al?", "আল, তুমি কী করতে পছন্দ করো?"],
          ["তুমি", "Ich spiele gern Fußball und höre gern Musik.", "আমি ফুটবল খেলতে আর গান শুনতে পছন্দ করি।"],
        ]),
        W(),
        P([
          Q("“আমি গান শুনতে পছন্দ করি” কোনটা?", ["Ich höre gern Musik.", "Ich gern höre Musik."], 0, "verb দুই নম্বরে, <b>gern</b> তার পরে।"),
          Q("“কিন্তু” কোনটা?", ["und", "oder", "aber"], 2, "<b>aber</b> = কিন্তু।"),
        ]),
        S("তোমার দুইটা শখ বলো, একটা aber দিয়ে।",
          "Ich spiele gern Fußball, aber ich tanze nicht gern.",
          "আমি ফুটবল খেলতে পছন্দ করি, কিন্তু নাচতে পছন্দ করি না।"),
      ]},
    ],
  },
  {
    id: "reisen", icon: "✈️", title: "ভ্রমণ", topics: ["Reisen"],
    lessons: [
      { id: "urlaub", title: "ছুটিতে যাচ্ছি", goal: "ভ্রমণের পরিকল্পনা বলতে পারবে", wordCount: 16, steps: [
        T("কোথায় যাচ্ছো?",
          "দেশ/শহরে গেলে <b>nach</b>: nach Berlin। সমুদ্রের ধারে <b>ans Meer</b>, পাহাড়ে <b>in die Berge</b>। <b>Wohin fährst du im Sommer?</b> (গ্রীষ্মে তুমি কোথায় যাচ্ছো?)",
          [["Ich fahre ans Meer.", "আমি সমুদ্রের ধারে যাচ্ছি।"], ["Wir fahren mit dem Zug nach Berlin.", "আমরা ট্রেনে বার্লিন যাচ্ছি।"]]),
        W(),
        P([
          Q("Ich fahre ___ Berlin.", ["nach", "ans", "in die"], 0, "শহরে <b>nach</b>।"),
          Q("“সমুদ্রের ধারে” কোনটা?", ["nach Meer", "ans Meer"], 1, "<b>ans Meer</b>।"),
        ]),
        S("তোমার স্বপ্নের ভ্রমণ বলো।", "Ich fahre mit dem Zug ans Meer.", "আমি ট্রেনে সমুদ্রের ধারে যাচ্ছি।"),
      ]},
      { id: "ticket", title: "Ticket আর hotel", goal: "ticket কিনতে আর hotel-এ ঘর চাইতে পারবে", wordCount: 14, steps: [
        T("Ticket কেনা",
          "<b>Ich möchte ein Ticket nach Berlin.</b> (বার্লিনের একটা ticket চাই)। ট্রেন কখন ছাড়বে: <b>Wann fährt der Zug ab?</b> — <b>Der Zug fährt um neun Uhr ab.</b> (ট্রেন নয়টায় ছাড়ে)। hotel-এ: <b>Ich möchte ein Zimmer für zwei Nächte.</b> (দুই রাতের জন্য একটা ঘর চাই)।",
          [["Wann fährt der Zug ab?", "ট্রেন কখন ছাড়বে?"], ["Ein Ticket nach Berlin, bitte.", "বার্লিনের একটা ticket, অনুগ্রহ করে।"]]),
        D("Station-এ", [
          ["তুমি", "Ein Ticket nach Berlin, bitte.", "বার্লিনের একটা ticket, অনুগ্রহ করে।"],
          ["Verkäufer", "Der Zug fährt um neun Uhr ab.", "ট্রেন নয়টায় ছাড়ে।"],
          ["তুমি", "Vielen Dank!", "অনেক ধন্যবাদ!"],
        ]),
        W(),
        P([
          Q("“ট্রেন কখন ছাড়বে?” কোনটা?", ["Wann fährt der Zug ab?", "Wo fährt der Zug?"], 0, "<b>Wann ... ab?</b>"),
        ]),
        S("ticket কেনার তিন লাইন বলো।",
          "Ein Ticket nach Berlin, bitte. Wann fährt der Zug ab? Vielen Dank!",
          "বার্লিনের ticket দিন। ট্রেন কখন ছাড়বে? অনেক ধন্যবাদ!"),
      ]},
      { id: "perfekt", title: "গতকাল আমি শিখেছি — Perfekt", goal: "গতকালের কাজ বলতে পারবে", wordCount: 11, steps: [
        T("গতকালের কথা: habe + শেষে verb",
          "এবার অতীত! <b>Gestern habe ich Deutsch gelernt.</b> (গতকাল আমি জার্মান শিখেছি)। নিয়মটা সহজ: <b>habe</b> দুই নম্বর জায়গায়, আর আসল verb-এর বিশেষ রূপ (<b>gelernt</b>) একেবারে শেষে। যেমন: <b>Ich habe Reis gegessen.</b> (আমি ভাত খেয়েছি)।",
          [["Gestern habe ich Deutsch gelernt.", "গতকাল আমি জার্মান শিখেছি।"],
           ["Sie hat Musik gehört.", "সে গান শুনেছে।"],
           ["Wir haben Fußball gespielt.", "আমরা ফুটবল খেলেছি।"]]),
        T("যাওয়ার বেলায় bin",
          "যাওয়া-আসার verb হলে habe না, <b>bin</b> আসে: <b>Ich bin nach Hause gegangen.</b> (আমি বাসায় গিয়েছি)। <b>Wir sind mit dem Bus gefahren.</b> (আমরা বাসে গিয়েছি)।",
          [["Er ist nach Berlin gefahren.", "সে বার্লিন গিয়েছে।"], ["Ich bin früh aufgestanden.", "আমি সকালে উঠেছি।"]]),
        D("গতকাল", [
          ["Tia", "Was hast du gestern gemacht?", "তুমি গতকাল কী করেছো?"],
          ["তুমি", "Ich habe Deutsch gelernt und Reis gegessen.", "আমি জার্মান শিখেছি আর ভাত খেয়েছি।"],
        ]),
        W(),
        P([
          Q("Gestern ___ ich Deutsch gelernt.", ["habe", "bin", "hat"], 0, "<b>ich habe ... gelernt</b>।"),
          Q("Ich ___ nach Hause gegangen.", ["habe", "bin"], 1, "যাওয়ার verb-এ <b>bin</b>।"),
          Q("কোন বাক্যটা ঠিক?", ["Ich habe gelernt Deutsch.", "Ich habe Deutsch gelernt."], 1, "gelernt একেবারে শেষে।"),
        ]),
        S("গতকাল তুমি কী করেছো, তিন বাক্যে বলো।",
          "Gestern habe ich Deutsch gelernt. Ich habe Reis gegessen. Ich bin nach Hause gegangen.",
          "গতকাল আমি জার্মান শিখেছি। ভাত খেয়েছি। বাসায় গিয়েছি।"),
      ]},
    ],
  },
  {
    id: "kommunikation", icon: "💬", title: "যোগাযোগ", topics: ["Kommunikation"],
    lessons: [
      { id: "telefon", title: "ফোন আর e-mail", goal: "ফোনে ভদ্রভাবে কথা বলতে পারবে", wordCount: 20, steps: [
        T("বুঝতে না পারলে",
          "সবচেয়ে দরকারি বাক্য: <b>Sprechen Sie bitte langsam.</b> (অনুগ্রহ করে ধীরে বলুন)। আর <b>Können Sie das bitte wiederholen?</b> (আবার বলবেন কি?)। ফোনে: <b>Kann ich bitte Frau Rahman sprechen?</b>",
          [["Sprechen Sie bitte langsam.", "অনুগ্রহ করে ধীরে বলুন।"],
           ["Ich schreibe eine E-Mail.", "আমি একটা e-mail লিখি।"]]),
        W(),
        P([
          Q("বুঝতে না পারলে কোনটা বলবে?", ["Sprechen Sie bitte langsam.", "Ich verstehe alles."], 0, "ধীরে বলতে অনুরোধ করো।"),
        ]),
        S("ফোনে নিজের পরিচয় দিয়ে ধীরে বলতে বলো।",
          "Hallo, ich heiße Al. Sprechen Sie bitte langsam.",
          "হ্যালো, আমার নাম আল। অনুগ্রহ করে ধীরে বলুন।"),
      ]},
    ],
  },
  {
    id: "eigenschaften", icon: "✨", title: "গুণ ও বর্ণনা", topics: ["Eigenschaften"],
    lessons: [
      { id: "adj", title: "কেমন? বর্ণনা দেওয়া", goal: "মানুষ আর জিনিসের বর্ণনা দিতে পারবে", wordCount: 22, steps: [
        T("ভালো, বড়, ছোট",
          "বর্ণনার শব্দ: <b>gut</b> ভালো, <b>groß</b> বড়, <b>klein</b> ছোট, <b>neu</b> নতুন, <b>alt</b> পুরনো/বয়স্ক, <b>schön</b> সুন্দর, <b>müde</b> ক্লান্ত। বাক্য: <b>Das Zimmer ist groß.</b> (ঘরটা বড়)।",
          [["Meine Mutter ist nett.", "আমার মা ভালো মানুষ।"], ["Ich bin müde.", "আমি ক্লান্ত।"]]),
        W(),
        P([
          Q("“আমি ক্লান্ত” কোনটা?", ["Ich bin müde.", "Ich habe müde."], 0, "<b>Ich bin müde.</b>"),
          Q("“বড়” কোনটা?", ["klein", "groß", "neu"], 1, "<b>groß</b> = বড়।"),
        ]),
        S("তোমার ঘর আর মাকে বর্ণনা করো।",
          "Mein Zimmer ist klein, aber schön. Meine Mutter ist nett.",
          "আমার ঘর ছোট, কিন্তু সুন্দর। আমার মা ভালো মানুষ।"),
      ]},
    ],
  },
  {
    id: "verben", icon: "🏃", title: "গুরুত্বপূর্ণ verb", topics: ["Verben"],
    lessons: [
      { id: "verb-formen", title: "verb-এর রূপ", goal: "ich/du/er অনুযায়ী verb বদলাতে পারবে", wordCount: 22, steps: [
        T("ich lerne, du lernst, er lernt",
          "বেশিরভাগ verb-এর শেষ বদলায়: <b>ich lerne</b> (আমি শিখি), <b>du lernst</b> (তুমি শেখো), <b>er/sie lernt</b> (সে শেখে)। শেষে -e, -st, -t — এই ছন্দটা মনে রাখো।",
          [["Ich wohne in Dhaka.", "আমি ঢাকায় থাকি।"], ["Du wohnst in Berlin.", "তুমি বার্লিনে থাকো।"],
           ["Er wohnt in Hamburg.", "সে হামবুর্গে থাকে।"]]),
        W(),
        P([
          Q("Du ___ in Berlin. (wohnen)", ["wohne", "wohnst", "wohnt"], 1, "<b>du wohnst</b> — শেষে -st।"),
          Q("Sie ___ Deutsch. (lernen)", ["lerne", "lernst", "lernt"], 2, "<b>sie lernt</b> — শেষে -t।"),
        ]),
        S("তিনটা verb দিয়ে নিজের কথা বলো।",
          "Ich wohne in Dhaka. Ich lerne Deutsch. Ich spreche Bengali.",
          "আমি ঢাকায় থাকি। আমি জার্মান শিখি। আমি বাংলায় কথা বলি।"),
      ]},
      { id: "trennbar", title: "দুই ভাগের verb", goal: "aufstehen, einkaufen জাতীয় verb ব্যবহার করতে পারবে", wordCount: 21, steps: [
        T("verb দুই ভাগ হয়ে যায়",
          "কিছু verb দুই ভাগ: <b>aufstehen</b> (ঘুম থেকে ওঠা)। বাক্যে প্রথম ভাগ দুই নম্বরে, বাকিটা একেবারে শেষে: <b>Ich stehe um sechs Uhr auf.</b> একইভাবে <b>einkaufen</b> → <b>Ich kaufe am Samstag ein.</b> (শনিবারে কেনাকাটা করি)।",
          [["Ich stehe um sechs Uhr auf.", "আমি ছয়টায় উঠি।"],
           ["Sie sieht am Abend fern.", "সে সন্ধ্যায় টিভি দেখে।"]]),
        W(),
        P([
          Q("কোন বাক্যটা ঠিক?", ["Ich aufstehe um sechs Uhr.", "Ich stehe um sechs Uhr auf."], 1, "auf একেবারে শেষে।"),
        ]),
        S("তোমার সকাল দুই ভাগের verb দিয়ে বলো।",
          "Ich stehe um sechs Uhr auf. Dann kaufe ich ein.",
          "আমি ছয়টায় উঠি। তারপর কেনাকাটা করি।"),
      ]},
    ],
  },
  {
    id: "woerter", icon: "🔤", title: "ছোট কিন্তু জরুরি শব্দ", topics: ["Wörter"], restOnly: true,
    lessons: [
      { id: "kleine-woerter", title: "ছোট শব্দ, বড় কাজ", goal: "und, oder, aber, nicht, auch ব্যবহার করতে পারবে", wordCount: 20, steps: [
        T("জোড়া দেওয়ার শব্দ",
          "<b>und</b> আর, <b>oder</b> অথবা, <b>aber</b> কিন্তু, <b>nicht</b> না, <b>auch</b> ও/ওও, <b>sehr</b> খুব। <b>Ich lerne Deutsch und Englisch.</b> (আমি জার্মান আর ইংরেজি শিখি)।",
          [["Tee oder Kaffee?", "চা, না কফি?"], ["Ich bin auch müde.", "আমিও ক্লান্ত।"]]),
        W(),
        P([
          Q("“চা, না কফি?” কোনটা?", ["Tee und Kaffee?", "Tee oder Kaffee?"], 1, "<b>oder</b> = অথবা/না।"),
          Q("“আমিও ক্লান্ত” কোনটা?", ["Ich bin auch müde.", "Ich bin aber müde."], 0, "<b>auch</b> = ও।"),
        ]),
        S("und আর aber দিয়ে একটা বাক্য বলো।",
          "Ich lerne Deutsch und Englisch, aber Deutsch ist schwer.",
          "আমি জার্মান আর ইংরেজি শিখি, কিন্তু জার্মান কঠিন।"),
      ]},
    ],
  },
];
