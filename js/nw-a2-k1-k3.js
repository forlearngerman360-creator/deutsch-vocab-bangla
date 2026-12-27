// Private Netzwerk-inspired course, A2 Kapitel 1-3. Roadmap, printed pages
// and exercise types follow the factual course structure; every explanation,
// dialogue, name, task text and example below is original. Publisher media
// is streamed from Allango only (asset ids from js/allango-media.js).
const ISBN = "978-3-12-607164-2";
const M = (type, title, desc, id, url = "") => ({ type, title, desc, assetId: `${ISBN}/${id}`, url });
const A = (n, desc, id) => M("audio", `Audio ${n}`, desc, id);
const V = (title, desc, id) => M("video", title, desc, id);
const H = (desc, id) => M("html", "Wortschatz üben", desc, id);
const LK = (title, kap, desc, id) => M("link", title, desc, id,
  `http://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k0${kap}/`);

const seedOf = (s) => [...String(s)].reduce((a, c) => a + c.charCodeAt(0), 0);
// Match game built from the lesson words: Bengali left, German right with
// one decoy, order rotated so the answer is never simply in place.
const matchGame = (words, decoy, step) => {
  const seed = seedOf(step);
  const german = words.map((w) => w[0]);
  const right = [...german.slice(2), ...german.slice(0, 2), decoy];
  const rot = seed % right.length;
  const shuffled = [...right.slice(rot), ...right.slice(0, rot)];
  return { type: "match", title: "🎮 শব্দ মেলাও", instruction: "বাংলা অর্থের সঙ্গে ঠিক জার্মান শব্দ/বাক্যাংশ মেলাও। একটা বাড়তি আছে।",
    left: words.map((w) => w[1]), right: shuffled,
    answers: german.map((g) => shuffled.indexOf(g)) };
};
const listenGame = (examples) => ({
  type: "listen", title: "🎧 শুনে অর্থ বাছো", instruction: "🔊 বাক্যটা শুনে ঠিক বাংলা অর্থ বাছো।",
  items: examples.slice(0, 3).map((ex, i) => {
    const opts = [ex[1], examples[(i + 1) % examples.length][1], examples[(i + 2) % examples.length][1]];
    const rot = i % 3;
    const options = [...opts.slice(rot), ...opts.slice(0, rot)];
    return { say: ex[0], q: "বাক্যটার অর্থ কোনটি?", options, answer: options.indexOf(ex[1]) };
  }) });
const vocabPractice = (words, step) => {
  const i = seedOf(step) % words.length;
  const opts = [words[i][1], words[(i + 1) % words.length][1], words[(i + 2) % words.length][1]];
  const rot = (seedOf(step) + 1) % 3;
  const options = [...opts.slice(rot), ...opts.slice(0, rot)];
  return { q: `“${words[i][0]}” মানে কোনটি?`, options, answer: options.indexOf(words[i][1]) };
};
const FLOWS = {
  listen: (t) => [["আগে অনুমান করো", `${t} নিয়ে শোনার আগে মূল শব্দগুলো দেখে নাও।`], ["শোনো", "প্রথমবার শুধু মূল কথা ধরো, প্রতিটা শব্দ নয়।"], ["আবার শোনো", "দ্বিতীয়বার তথ্যগুলো note করো।"], ["জোরে বলো", "শোনা তথ্য নিজের বাক্যে বলো।"]],
  read: (t) => [["শিরোনাম দেখো", `${t} — আগে বোঝো লেখাটা কী নিয়ে।`], ["দ্রুত পড়ো", "প্রথমবার শুধু মূল কথা খোঁজো।"], ["ধীরে পড়ো", "এবার তথ্য আর নতুন শব্দ দাগ দাও।"], ["নিজে বলো", "পড়া কথা নিজের বাক্যে বলো।"]],
  speak: (t) => [["বাক্য দেখো", `${t}-এর দরকারি বাক্যগুলো পড়ো।`], ["জোরে অনুশীলন", "প্রতিটা বাক্য দুইবার জোরে বলো।"], ["নিজের কথা", "নিজের তথ্য বসিয়ে আবার বলো।"], ["জোড়ায় বলো", "প্রশ্ন–উত্তর দুই ভূমিকাতেই বলো।"]],
  write: (t) => [["পরিকল্পনা করো", `${t} নিয়ে কী লিখবে, আগে ৩টা point note করো।`], ["বাক্য বানাও", "শেখা কাঠামো দিয়ে বাক্য লেখো।"], ["check করো", "verb-এর জায়গা আর বানান দেখো।"], ["জোরে পড়ো", "লেখাটা জোরে পড়ে শোনো।"]],
  grammar: (t) => [["উদাহরণ দেখো", `${t}-এর উদাহরণগুলোতে pattern খোঁজো।`], ["নিয়ম বোঝো", "বাংলা ব্যাখ্যাটা পড়ো, verb কোথায় বসে খেয়াল করো।"], ["game খেলো", "fill/match game দিয়ে নিয়মটা যাচাই করো।"], ["নিজের বাক্য", "নিয়ম দিয়ে নিজের দুইটা বাক্য বলো।"]],
  video: (t) => [["আগে ভাবো", `${t} দেখার আগে কী দেখতে পারো অনুমান করো।`], ["video দেখো", "প্রথমবার শুধু কে কী করছে দেখো।"], ["আবার দেখো", "এবার কথা আর তথ্য ধরো, mark/match game করো।"], ["বলো", "দেখা ঘটনা নিজের বাক্যে বলো।"]],
  pronounce: (t) => [["শোনো", `${t} — শব্দগুলো মন দিয়ে শোনো।`], ["পার্থক্য ধরো", "কোন শব্দে কোন ধ্বনি, mark করো।"], ["জোরে বলো", "শুনে শুনে একইভাবে বলো।"], ["বাক্যে বলো", "শব্দগুলো বাক্যের মধ্যে বলো।"]]
};
const mk = (kap, img) => (step, page, title, d) => {
  const practice = d.practice.length >= 2 ? d.practice : [vocabPractice(d.words, step + kap), ...d.practice];
  const lesson = { id: `nw-a2-k${kap}-${step}`, step, page, title,
    imageKey: img[step] || "circle", goal: d.goal, flow: FLOWS[d.skill || "speak"](d.topic || title),
    scene: d.scene, explain: d.explain, dialogue: d.dialogue, examples: d.examples,
    words: d.words, media: d.media || [],
    games: [matchGame(d.words, d.decoy, step + kap), d.game2 || listenGame(d.examples)],
    practice, canDo: d.canDo };
  if (d.summaryGroups) { lesson.summaryGroups = d.summaryGroups; lesson.grammarNotes = d.grammarNotes; lesson.verbTable = d.verbTable; }
  return lesson;
};

const L1 = mk(1, { "1a": "a2k1", "1c": "circle", "2a": "informal", "2b": "circle", "3a": "writing",
  "3b": "names", "3c": "circle", "4a": "writing", "4c": "map", "4d": "writing", "5": "alphabet",
  "6a": "kitchen", "6b": "informal", "7a": "writing", "7b": "circle", "7c": "writing", "8a": "informal",
  "8b": "circle", "8c": "informal", "9a": "kitchen", "9c": "writing", "9e": "kitchen", "10": "objects",
  "11": "wgdoor", "12": "kitchen", "13": "kitchen", "summary": "a2k1" });

const chapterK1 = {
  id: "nw-a2-k1", level: "A2", kapitel: 1,
  title: "Und was machst du? — আর তুমি কী করো?",
  goals: ["নিজের পরিচয় বিস্তারিত দেওয়া", "অতীতের ঘটনা Perfekt-এ বলা", "নাম + s দিয়ে সম্পর্ক বলা", "দেখা করার plan ও কারণ (weil) বলা", "restaurant-এর homepage বোঝা", "সব ইন্দ্রিয় দিয়ে শব্দ শেখা", "ch ধ্বনির উচ্চারণ"],
  lessons: [
  L1("1a", 8, "কে কী করে? — ছবি ও পরিচয় পড়ো", {
    skill: "read", topic: "পাঁচজনের পরিচয়",
    goal: "পরিচয়ের লেখা পড়ে কে পরিবার, পেশা, ভাষা, বাসা, অবসর নিয়ে বলছে ধরতে পারবে।",
    scene: "পাঁচটা ছবি: বাবার কাঁধে মেয়ে, অফিসে কথা বলা নারী, বাবা-মায়ের সঙ্গে যুবক, শহরের ছাদে যুবক, খেলার মাঠে মেয়েদের দল।",
    explain: "A2-তে পরিচয় শুধু নাম-দেশ নয়: পরিবার, পেশা, ভাষা, বাসা আর অবসর — এই পাঁচটা বিষয়। লেখা পড়ার সময় প্রতিটা বাক্যে খোঁজো কোন বিষয়ের কথা: Kinder/Eltern শুনলে পরিবার, Arbeit/Ausbildung শুনলে পেশা, sprechen/Sprache শুনলে ভাষা, Wohnung/Stadt শুনলে বাসা, gern + খেলা/বই শুনলে অবসর। verb সাধারণত দ্বিতীয় জায়গায় থাকে, তাই বাক্যের শুরুর অংশ বদলালেও verb-এর জায়গা ঠিক থাকে।",
    dialogue: [["Arif", "Ich bin verheiratet und habe eine Tochter.", "আমি বিবাহিত, আমার একটা মেয়ে আছে।"], ["Nadia", "Ich arbeite in einem Büro und habe nette Kollegen.", "আমি অফিসে কাজ করি, সহকর্মীরা ভালো।"], ["Emil", "Ich spreche Deutsch und ein bisschen Englisch.", "আমি জার্মান আর অল্প ইংরেজি বলি।"], ["Sofia", "In der Freizeit spiele ich Fußball.", "অবসরে আমি ফুটবল খেলি।"]],
    examples: [["Meine Eltern leben auf dem Land.", "আমার বাবা-মা গ্রামে থাকেন।"], ["Nach der Schule habe ich eine Ausbildung gemacht.", "স্কুলের পর আমি একটা Ausbildung করেছি।"], ["Unsere Wohnung ist klein, aber schön.", "আমাদের বাসা ছোট, কিন্তু সুন্দর।"], ["Am Wochenende lese ich gern ein Buch.", "সপ্তাহান্তে বই পড়তে পছন্দ করি।"]],
    words: [["verheiratet", "বিবাহিত"], ["die Ausbildung", "পেশাগত প্রশিক্ষণ"], ["die Muttersprache", "মাতৃভাষা"], ["das Apartment", "ছোট ফ্ল্যাট"], ["die Freizeit", "অবসর সময়"], ["geschieden", "বিবাহবিচ্ছেদ হয়েছে"]],
    decoy: "der Bahnhof",
    practice: [{ q: "‘আমি বিবাহিত’ কোনটি?", options: ["Ich bin ledig.", "Ich bin verheiratet.", "Ich bin geschieden."], answer: 1 }],
    canDo: ["পরিচয়ের পাঁচ বিষয় চিনি", "পরিবার ও পেশা নিয়ে বাক্য বলতে পারি"]
  }),
  L1("1c", 8, "বিষয় অনুযায়ী শব্দ জমাও — Wortschatz", {
    skill: "grammar", topic: "বিষয়ভিত্তিক শব্দ",
    goal: "ভাষা, পেশা, পরিবার, অবসর, বাসা — প্রতিটা বিষয়ে শব্দের জাল বানাতে পারবে।",
    scene: "খাতায় পাঁচটা বিষয়ের মাঝখানে গোল দাগ, চারদিকে শব্দের শাখা ছড়িয়ে আছে।",
    explain: "শব্দ একা একা মুখস্থ না করে বিষয় অনুযায়ী জমালে মনে থাকে। যেমন Sprachen-এর চারদিকে: lernen, sprechen, fließend, Muttersprache। প্রতিটা noun article-সহ শেখো (die Sprache, der Beruf), কারণ পরে article বদলাবে। প্রতিটা বিষয়ে অন্তত তিনটা করে নিজের শব্দ যোগ করো — নিজের জীবনের শব্দ সবচেয়ে ভালো মনে থাকে।",
    dialogue: [["Hanna", "Welche Wörter passen zu „Beruf“?", "‘পেশা’ বিষয়ে কোন শব্দ মানায়?"], ["Karim", "Arbeit, Kollege und Ausbildung.", "কাজ, সহকর্মী আর Ausbildung।"], ["Hanna", "Und zu „Sprachen“?", "আর ‘ভাষা’ বিষয়ে?"], ["Karim", "Lernen, sprechen und fließend.", "শেখা, বলা আর সাবলীলভাবে।"]],
    examples: [["Ich spreche fließend Bengali.", "আমি সাবলীলভাবে বাংলা বলি।"], ["Mein Beruf macht mir Spaß.", "আমার পেশা আমার ভালো লাগে।"], ["Wir wohnen in einer kleinen Wohnung.", "আমরা ছোট একটা বাসায় থাকি।"], ["In der Freizeit treffe ich Freunde.", "অবসরে বন্ধুদের সঙ্গে দেখা করি।"]],
    words: [["fließend", "সাবলীলভাবে"], ["der Kollege / die Kollegin", "সহকর্মী"], ["die Wohnung", "বাসা/ফ্ল্যাট"], ["die Sprache", "ভাষা"], ["der Beruf", "পেশা"], ["die Familie", "পরিবার"]],
    decoy: "das Wetter",
    media: [H("Kapitel 1 · Aufgabe 1c", "1864toc19763")],
    game2: { type: "mark", title: "☑️ Mark করো: কোনগুলো ‘ভাষা’ বিষয়ের?", instruction: "Sprachen বিষয়ে মানায় এমন শব্দে tick দাও।", options: ["fließend", "die Muttersprache", "die Küche", "lernen", "der Kollege", "sprechen"], answers: [0, 1, 3, 5] },
    practice: [{ q: "কোন শব্দটা ‘Wohnen’ বিষয়ের?", options: ["die Wohnung", "die Sprache", "der Beruf"], answer: 0 }],
    canDo: ["বিষয় অনুযায়ী শব্দ সাজাতে পারি", "noun article-সহ শিখি"]
  }),
  L1("2a", 9, "শুনে note করো — একজনের পরিচয়", {
    skill: "listen", topic: "শোনা পরিচয়",
    goal: "শুনে পরিবার, বাসা, পেশা, অবসর, ভাষা — কোন বিষয়ে কী বলা হলো note করতে পারবে, আর কোন বিষয়ে কিছু বলা হয়নি তাও ধরতে পারবে।",
    scene: "কানে হেডফোন, সামনে খাতায় পাঁচটা বিষয়ের ঘর, একটা ঘর খালি।",
    explain: "শোনার আগে পাঁচটা বিষয়ের ঘর বানিয়ে নাও। প্রথমবার শুধু টিক দাও কোন বিষয়ে কথা হলো, দ্বিতীয়বার তথ্য লেখো। সব বিষয়ে কথা নাও হতে পারে — খালি ঘরও একটা তথ্য। সংখ্যা আর নাম ধীরে আসে, সেগুলোতে কান রাখো।",
    dialogue: [["Mina", "Ich lebe jetzt in Hamburg und arbeite in einem Krankenhaus.", "আমি এখন হামবুর্গে থাকি, হাসপাতালে কাজ করি।"], ["Omar", "Hast du Kinder?", "তোমার বাচ্চা আছে?"], ["Mina", "Ja, einen Sohn. Er ist fünf.", "হ্যাঁ, একটা ছেলে। ওর বয়স পাঁচ।"], ["Omar", "Und in der Freizeit?", "আর অবসরে?"], ["Mina", "Ich schwimme gern und lese viel.", "সাঁতার আর পড়া পছন্দ করি।"]],
    examples: [["Sie lebt in einer großen Stadt.", "সে বড় শহরে থাকে।"], ["Er hat zwei Kinder.", "তার দুইটা বাচ্চা আছে।"], ["Sie arbeitet als Lehrerin.", "সে শিক্ষিকা হিসেবে কাজ করে।"], ["Er spricht drei Sprachen.", "সে তিনটা ভাষা বলে।"]],
    words: [["das Krankenhaus", "হাসপাতাল"], ["als", "হিসেবে (পেশা)"], ["der Sohn", "ছেলে (সন্তান)"], ["die Tochter", "মেয়ে (সন্তান)"], ["jetzt", "এখন"], ["viel", "অনেক"]],
    decoy: "gestern",
    media: [A("1.01", "Kapitel 1 · Aufgabe 2a", "14816toc19861")],
    practice: [{ q: "শোনার সময় খালি ঘর মানে কী?", options: ["ভুল শুনেছি", "ওই বিষয়ে কিছু বলা হয়নি", "আবার শুনতে হবে না"], answer: 1 }],
    canDo: ["শুনে বিষয় অনুযায়ী note করতে পারি", "কোন বিষয় বাদ গেল ধরতে পারি"]
  }),
  L1("2b", 9, "নিজের পরিচয় দাও — তিনটা বিষয়", {
    skill: "speak", topic: "নিজের পরিচয়",
    goal: "তিনটা বিষয় বেছে নিজের পরিচয় টানা কয়েক বাক্যে দিতে পারবে।",
    scene: "ক্লাসরুমে সবাই ঘুরে ঘুরে একে অপরের সঙ্গে পরিচিত হচ্ছে।",
    explain: "ভালো পরিচয়ে তিনটা বিষয়ই যথেষ্ট: যেমন পরিবার + পেশা + অবসর। প্রতিটা বিষয়ে এক-দুই বাক্য। বাক্যের শুরু বদলে দিলে শুনতে ভালো লাগে: Ich komme aus … / Jetzt lebe ich in … / In der Freizeit … — খেয়াল করো, শুরুতে সময়/জায়গা এলে verb দ্বিতীয় জায়গায় থাকে, তারপর ich। যেমন: In der Freizeit spiele ich Fußball (spiele দ্বিতীয়)।",
    dialogue: [["Yusuf", "Ich heiße Yusuf und komme aus Dhaka.", "আমার নাম ইউসুফ, ঢাকা থেকে এসেছি।"], ["Rita", "Was machst du beruflich?", "পেশায় কী করো?"], ["Yusuf", "Ich lerne Deutsch und möchte eine Ausbildung machen.", "জার্মান শিখছি, Ausbildung করতে চাই।"], ["Rita", "Und in der Freizeit?", "আর অবসরে?"], ["Yusuf", "In der Freizeit spiele ich gern Fußball.", "অবসরে ফুটবল খেলতে পছন্দ করি।"]],
    examples: [["Ich bin ledig und habe keine Kinder.", "আমি অবিবাহিত, বাচ্চা নেই।"], ["Jetzt wohne ich in einer WG.", "এখন আমি WG-তে (ভাগ করা বাসা) থাকি।"], ["Ich habe Deutsch in Dhaka gelernt.", "ঢাকায় জার্মান শিখেছি।"], ["Am Wochenende koche ich gern.", "সপ্তাহান্তে রান্না পছন্দ করি।"]],
    words: [["ledig", "অবিবাহিত"], ["die WG", "ভাগ করা বাসা"], ["beruflich", "পেশাগতভাবে"], ["möchte", "চাই (ভদ্রভাবে)"], ["zusammen", "একসঙ্গে"], ["kennenlernen", "পরিচিত হওয়া"]],
    decoy: "der Zug",
    media: [V("Video 01", "Kapitel 1 · Aufgabe 2b", "949toc19804-1")],
    game2: { type: "speak", title: "🗣️ আমার পরিচয়", instruction: "তিনটা বিষয়ে নিজের পরিচয় জোরে বলো।", items: ["Ich heiße … und komme aus …", "Ich bin … / Ich arbeite als … / Ich lerne …", "In der Freizeit … ich gern …"], checklist: ["তিনটা বিষয় বলেছি", "verb দ্বিতীয় জায়গায় রেখেছি", "টানা বলেছি, থামিনি"] },
    practice: [{ q: "ঠিক বাক্য কোনটি?", options: ["In der Freizeit ich spiele Fußball.", "In der Freizeit spiele ich Fußball.", "In der Freizeit Fußball spiele ich."], answer: 1 }],
    canDo: ["তিন বিষয়ে নিজের পরিচয় দিতে পারি", "বাক্যের শুরু বদলাতে পারি"]
  }),
  L1("3a", 10, "গত বছর কী হলো? — দুইটা লেখা পড়ো", {
    skill: "read", topic: "গত বছরের ঘটনা",
    goal: "অতীতের ঘটনা নিয়ে লেখা পড়ে মূল ঘটনা আর মানানসই শিরোনাম ধরতে পারবে।",
    scene: "দুইটা ছবি: একজনের হাতে সার্টিফিকেট, আরেকজন নতুন শহরে স্যুটকেস নিয়ে।",
    explain: "অতীত বলতে Perfekt: haben/sein + Partizip II বাক্যের শেষে। যেমন: Ich habe viel gelernt. Ich bin nach Berlin gefahren. লেখা পড়ার সময় Partizip II-গুলোতে দাগ দাও — ঘটনাগুলো সেখানেই। শিরোনাম বাছতে আগে প্রতিটা লেখার দুই-তিনটা মূল ঘটনা note করো, তারপর মেলাও; দুইটা শিরোনাম কারও সঙ্গেই মিলবে না, সেটাই স্বাভাবিক।",
    dialogue: [["Sofia", "Letztes Jahr habe ich meine Prüfung bestanden.", "গত বছর পরীক্ষায় পাস করেছি।"], ["Arif", "Und dann?", "তারপর?"], ["Sofia", "Dann bin ich mit Freunden ans Meer gefahren.", "তারপর বন্ধুদের সঙ্গে সমুদ্রে গেছি।"], ["Arif", "Ich bin letztes Jahr umgezogen.", "আমি গত বছর বাসা বদলেছি।"]],
    examples: [["Es ist viel passiert.", "অনেক কিছু ঘটেছে।"], ["Sie hat gute Noten bekommen.", "সে ভালো নম্বর পেয়েছে।"], ["Wir haben ein Fest gefeiert.", "আমরা একটা উৎসব উদ্‌যাপন করেছি।"], ["Er ist in eine neue Stadt gezogen.", "সে নতুন শহরে চলে গেছে।"]],
    words: [["letztes Jahr", "গত বছর"], ["die Prüfung", "পরীক্ষা"], ["bestehen", "পাস করা"], ["umziehen", "বাসা বদলানো"], ["passieren", "ঘটা"], ["die Note", "নম্বর/গ্রেড"]],
    decoy: "morgen",
    practice: [{ q: "‘আমি পরীক্ষায় পাস করেছি’?", options: ["Ich habe die Prüfung bestanden.", "Ich bin die Prüfung bestanden.", "Ich habe die Prüfung bestehe."], answer: 0 }],
    canDo: ["Perfekt বাক্য পড়ে ঘটনা ধরতে পারি", "লেখার শিরোনাম বাছতে পারি"]
  }),
  L1("3b", 10, "সঙ্গীকে বলো — নাম + s (Genitiv)", {
    skill: "speak", topic: "অন্যের ঘটনা বলা",
    goal: "পড়া ঘটনা সঙ্গীকে বলতে পারবে এবং নামের সঙ্গে s যোগ করে সম্পর্ক বলতে পারবে।",
    scene: "দুজন মুখোমুখি বসে একে অপরকে পড়া লেখার কথা বলছে।",
    explain: "কারও জিনিস/সম্পর্ক বলতে নাম + s: Sofias Schwester = সোফিয়ার বোন, Arifs Freund = আরিফের বন্ধু। নামের শেষে s, ß, x বা z থাকলে শুধু apostrophe: Yusuf' Bruder, Fritz' Schwester। খেয়াল করো, এখানে article বসে না: Sofias Schwester (die Sofias Schwester নয়)। অন্যের কথা বলতে er/sie দিয়ে Perfekt: Sie hat … gemacht. Er ist … gefahren.",
    dialogue: [["Nadia", "Was hat Sofia letztes Jahr gemacht?", "সোফিয়া গত বছর কী করেছে?"], ["Karim", "Sie hat ihre Prüfung bestanden. Sofias Bruder hat ein Fest organisiert.", "পরীক্ষায় পাস করেছে। সোফিয়ার ভাই উৎসবের আয়োজন করেছে।"], ["Nadia", "Und Arif?", "আর আরিফ?"], ["Karim", "Arifs Wohnung ist neu. Er ist umgezogen.", "আরিফের বাসা নতুন। সে বাসা বদলেছে।"]],
    examples: [["Hannas Mutter arbeitet im Krankenhaus.", "হান্নার মা হাসপাতালে কাজ করেন।"], ["Das ist Omars Fahrrad.", "এটা ওমরের সাইকেল।"], ["Yusuf' Schwester studiert Medizin.", "ইউসুফের বোন চিকিৎসাবিদ্যা পড়ে।"], ["Mina hat ihre Ausbildung beendet.", "মিনা তার Ausbildung শেষ করেছে।"]],
    words: [["organisieren", "আয়োজন করা"], ["beenden", "শেষ করা"], ["das Fest", "উৎসব"], ["der Bruder", "ভাই"], ["die Schwester", "বোন"], ["neu", "নতুন"]],
    decoy: "alt",
    game2: { type: "fill", title: "✍️ নাম + s বসাও", instruction: "সম্পর্ক বোঝাতে নামের ঠিক রূপ লেখো।", items: [["___ Schwester ist Lehrerin. (Sofia)", "Sofias"], ["Das ist ___ Fahrrad. (Omar)", "Omars"], ["___ Bruder wohnt in Berlin. (Yusuf)", "Yusuf'"], ["___ Mutter kocht sehr gut. (Hanna)", "Hannas"], ["___ Freundin lernt Deutsch. (Karim)", "Karims"]] },
    practice: [{ q: "‘রিতার বোন’ কোনটি?", options: ["die Ritas Schwester", "Ritas Schwester", "Schwester Ritas"], answer: 1 }],
    canDo: ["নাম + s দিয়ে সম্পর্ক বলতে পারি", "অন্যের ঘটনা er/sie দিয়ে বলতে পারি"]
  }),
  L1("3c", 10, "কে কী করেছে? — বাক্য মেলাও", {
    skill: "read", topic: "কে কী করেছে",
    goal: "ঘটনার বাক্য পড়ে কে করেছে তা ঠিকভাবে মেলাতে পারবে।",
    scene: "আটটা ঘটনার কার্ড, পাশে দুইজনের ছবি।",
    explain: "মেলানোর সময় verb-এর সাহায্যকারী অংশ দেখো: hat … gemacht (haben) নাকি ist … gefahren (sein)। তারপর Partizip II-এর অর্থ মেলাও: bestanden = পাস, umgezogen = বাসা বদল, geheiratet = বিয়ে, gefunden = খুঁজে পাওয়া। sein-ওয়ালা verb সাধারণত যাওয়া/আসা/বদল বোঝায়।",
    dialogue: [["Emil", "Wer ist umgezogen?", "কে বাসা বদলেছে?"], ["Hanna", "Arif ist umgezogen. Sofia hat die Prüfung bestanden.", "আরিফ বাসা বদলেছে। সোফিয়া পরীক্ষায় পাস করেছে।"], ["Emil", "Und wer hat geheiratet?", "আর কে বিয়ে করেছে?"], ["Hanna", "Sofias Schwester hat geheiratet.", "সোফিয়ার বোন বিয়ে করেছে।"]],
    examples: [["Er hat sein Studium begonnen.", "সে পড়াশোনা শুরু করেছে।"], ["Sie ist durch Italien gereist.", "সে ইতালি ঘুরে বেড়িয়েছে।"], ["Er hat eine Wohnung gesucht.", "সে বাসা খুঁজেছে।"], ["Sie hat ein neues Hobby gefunden.", "সে নতুন শখ খুঁজে পেয়েছে।"]],
    words: [["beginnen", "শুরু করা"], ["reisen", "ভ্রমণ করা"], ["suchen", "খোঁজা"], ["finden", "খুঁজে পাওয়া"], ["heiraten", "বিয়ে করা"], ["das Studium", "বিশ্ববিদ্যালয়ের পড়াশোনা"]],
    decoy: "schlafen",
    practice: [{ q: "কোন বাক্যে sein লাগবে?", options: ["Er ___ ein Buch gelesen.", "Sie ___ nach Hause gefahren.", "Wir ___ Fußball gespielt."], answer: 1 }],
    canDo: ["ঘটনা কার সঙ্গে মেলে বলতে পারি", "haben/sein আলাদা করতে পারি"]
  }),
  L1("4a", 11, "Perfekt ঝালাই — Partizip II-এর ধরন", {
    skill: "grammar", topic: "Perfekt ও Partizip II",
    goal: "Partizip II-এর সব ধরন (নিয়মিত, -ieren, অনিয়মিত, আলাদা হয়/হয় না এমন verb) সাজাতে পারবে।",
    scene: "বোর্ডে verb-এর টেবিল, প্রতিটা ঘরে উদাহরণ।",
    explain: "Perfekt = haben/sein (দ্বিতীয় জায়গায়) + Partizip II (শেষে)। Partizip II-এর ধরন: ১) নিয়মিত: ge-…-t (gelernt, gereist)। ২) -ieren verb-এ ge- নেই: studiert, organisiert, passiert। ৩) অনিয়মিত: ge-…-en, মাঝের ধ্বনি বদলাতে পারে (gefunden, geschrieben, geholfen)। ৪) আলাদা হয় এমন verb-এ ge- মাঝখানে: eingekauft, kennengelernt, umgezogen। ৫) আলাদা হয় না (be-, ver-, er- দিয়ে শুরু) verb-এ ge- নেই: besucht, beendet, verstanden। sein লাগে যাওয়া-আসা-বদলে: ist gefahren, ist gekommen, ist umgezogen; আর ist passiert, ist geblieben। বাংলায় অতীতের ধরন আলাদা, তাই প্রতিটা verb শেখার সময় Partizip II-সহ শেখো: lernen – hat gelernt।",
    dialogue: [["Karim", "Heißt es „hat studiert“ oder „hat gestudiert“?", "‘hat studiert’ নাকি ‘hat gestudiert’?"], ["Sofia", "„Hat studiert“ – ohne ge-.", "‘Hat studiert’ — ge- ছাড়া।"], ["Karim", "Und „besuchen“?", "আর ‘besuchen’?"], ["Sofia", "„Hat besucht“, auch ohne ge-.", "‘Hat besucht’, সেটাও ge- ছাড়া।"]],
    examples: [["Ich habe Deutsch gelernt.", "আমি জার্মান শিখেছি।"], ["Sie hat in Berlin studiert.", "সে বার্লিনে পড়াশোনা করেছে।"], ["Wir haben Freunde besucht.", "আমরা বন্ধুদের কাছে গেছি।"], ["Er ist früh gekommen.", "সে তাড়াতাড়ি এসেছে।"]],
    words: [["das Partizip II", "অতীতের রূপ (gelernt জাতীয়)"], ["trennbar", "আলাদা হয় এমন (verb)"], ["nicht trennbar", "আলাদা হয় না এমন"], ["das Präfix", "verb-এর আগের অংশ (be-, ein-)"], ["regelmäßig", "নিয়মিত"], ["unregelmäßig", "অনিয়মিত"]],
    decoy: "der Artikel",
    media: [H("Kapitel 1 · Aufgabe 4a, Teil 1", "1865toc19764"), H("Kapitel 1 · Aufgabe 4a, Teil 2", "1866toc19765"), LK("Onlineübung 1, 2", 1, "Kapitel 1 · Aufgabe 4a, c", "1825922778696061556")],
    game2: { type: "table", title: "📋 Partizip II টেবিল", instruction: "প্রতিটা verb-এর Partizip II লেখো।", columns: ["infinitive", "Partizip II"], rows: [{ label: "lernen", cells: ["gelernt"] }, { label: "studieren", cells: ["studiert"] }, { label: "besuchen", cells: ["besucht"] }, { label: "einkaufen", cells: ["eingekauft"] }, { label: "finden", cells: ["gefunden"] }, { label: "umziehen", cells: ["umgezogen"] }] },
    practice: [{ q: "‘organisieren’-এর Partizip II?", options: ["georganisiert", "organisiert", "organisieten"], answer: 1 }, { q: "কোনটি ঠিক?", options: ["Ich habe eingekauft.", "Ich habe geeinkauft.", "Ich bin eingekauft."], answer: 0 }],
    canDo: ["Partizip II-এর পাঁচ ধরন জানি", "verb Partizip II-সহ শিখি"]
  }),
  L1("4c", 11, "শুনে ছবির ক্রম সাজাও — গত বছরের গল্প", {
    skill: "listen", topic: "শোনা গল্পের ক্রম",
    goal: "শুনে ঘটনার ক্রম ধরতে ও Perfekt-এ আবার বলতে পারবে।",
    scene: "চারটা ছবি: পাহাড়ে হাঁটা, শহরে বন্ধুর সঙ্গে দেখা, পার্টি, দৌড় প্রতিযোগিতা।",
    explain: "ক্রম ধরতে সময়ের শব্দ শোনো: zuerst (প্রথমে), dann (তারপর), danach (এরপর), am Ende (শেষে)। মাসের নামও সাহায্য করে: im Januar, im Sommer। শোনার পর ছবি দেখে নিজে বলো: Zuerst ist sie … Dann hat sie …",
    dialogue: [["Rita", "Zuerst bin ich in die Berge gefahren.", "প্রথমে পাহাড়ে গেছি।"], ["Omar", "Und dann?", "তারপর?"], ["Rita", "Dann habe ich eine Freundin in München besucht.", "তারপর মিউনিখে বান্ধবীর কাছে গেছি।"], ["Omar", "Am Ende hast du ein Fest gefeiert, oder?", "শেষে উৎসব করেছ, তাই না?"], ["Rita", "Genau!", "ঠিক!"]],
    examples: [["Zuerst habe ich viel gearbeitet.", "প্রথমে অনেক কাজ করেছি।"], ["Danach bin ich ans Meer gefahren.", "এরপর সমুদ্রে গেছি।"], ["Im Sommer haben wir ein Fest gefeiert.", "গ্রীষ্মে উৎসব করেছি।"], ["Am Ende habe ich einen Marathon gemacht.", "শেষে ম্যারাথন দৌড়েছি।"]],
    words: [["zuerst", "প্রথমে"], ["dann", "তারপর"], ["danach", "এরপর"], ["am Ende", "শেষে"], ["der Berg / die Berge", "পাহাড়"], ["wandern", "পাহাড়ে হাঁটা"]],
    decoy: "vielleicht",
    media: [A("1.02", "Kapitel 1 · Aufgabe 4c", "14817toc19862")],
    practice: [{ q: "‘প্রথমে’ জার্মানে?", options: ["danach", "zuerst", "am Ende"], answer: 1 }],
    canDo: ["শুনে ঘটনার ক্রম সাজাতে পারি", "zuerst/dann/danach ব্যবহার করতে পারি"]
  }),
  L1("4d", 11, "নিজের গত বছর লেখো", {
    skill: "write", topic: "নিজের গত বছর",
    goal: "নিজের (বা কল্পনার) গত বছর নিয়ে Perfekt-এ ছোট লেখা লিখতে পারবে।",
    scene: "খাতায় লেখা শুরু: „Letztes Jahr …“, পাশে ক্যালেন্ডার।",
    explain: "লেখার কাঠামো: শুরুতে Letztes Jahr war … / Es ist viel passiert. তারপর মাস/ঋতু ধরে ঘটনা: Im Januar habe ich … Im Sommer bin ich … শেষে অনুভূতি: Das war toll/schwer. প্রতিটা বাক্যে check করো: haben/sein দ্বিতীয় জায়গায়, Partizip II শেষে। সত্যি ঘটনা না থাকলে কল্পনার বছর লিখলেও চলবে — অনুশীলনটাই আসল।",
    dialogue: [["Hanna", "Was schreibst du?", "কী লিখছ?"], ["Yusuf", "Über mein letztes Jahr. Im März habe ich Deutsch gelernt.", "আমার গত বছর নিয়ে। মার্চে জার্মান শিখেছি।"], ["Hanna", "Und im Sommer?", "আর গ্রীষ্মে?"], ["Yusuf", "Im Sommer bin ich ans Meer gefahren. Das war super.", "গ্রীষ্মে সমুদ্রে গেছি। দারুণ ছিল।"]],
    examples: [["Letztes Jahr war spannend.", "গত বছর রোমাঞ্চকর ছিল।"], ["Im Januar habe ich einen Kurs begonnen.", "জানুয়ারিতে একটা কোর্স শুরু করেছি।"], ["Im Herbst bin ich umgezogen.", "শরতে বাসা বদলেছি।"], ["Das war eine schöne Zeit.", "সেটা সুন্দর সময় ছিল।"]],
    words: [["spannend", "রোমাঞ্চকর"], ["der Herbst", "শরৎ"], ["der Sommer", "গ্রীষ্ম"], ["der Winter", "শীত"], ["der Frühling", "বসন্ত"], ["die Zeit", "সময়"]],
    decoy: "der Montag",
    game2: { type: "write", title: "✍️ আমার গত বছর", instruction: "৫–৭ বাক্যে নিজের বা কল্পনার গত বছর লেখো।", placeholder: "Letztes Jahr …\nIm … habe ich …\nIm Sommer bin ich …\nDas war …", sample: "Letztes Jahr war spannend. Im Januar habe ich Deutsch gelernt. Im Sommer bin ich ans Meer gefahren. Das war super." },
    practice: [{ q: "ঠিক বাক্য কোনটি?", options: ["Im Sommer ich bin gefahren ans Meer.", "Im Sommer bin ich ans Meer gefahren.", "Im Sommer gefahren bin ich ans Meer."], answer: 1 }],
    canDo: ["Perfekt-এ নিজের বছর লিখতে পারি", "ঋতু/মাস দিয়ে ঘটনা সাজাতে পারি"]
  }),
  L1("5", 11, "উচ্চারণ: ch — ich নাকি acht?", {
    skill: "pronounce", topic: "ch ধ্বনি",
    goal: "ch-এর দুই উচ্চারণ (ich-এর মতো নরম, acht-এর মতো গলার ভেতর থেকে) শুনে আলাদা করতে ও বলতে পারবে।",
    scene: "দুইটা শব্দ কার্ড: ich আর acht, মাঝখানে কান আর মুখের ছবি।",
    explain: "ch-এর উচ্চারণ আগের ধ্বনির ওপর নির্ভর করে। a, o, u, au-এর পরে ch গলার ভেতর থেকে ভারী: acht, machen, Buch, auch। অন্য সব জায়গায় (e, i, ä, ö, ü, ei, eu আর ব্যঞ্জনধ্বনির পরে) ch নরম, জিভ সামনে: ich, echt, Kirche, durch, Bücher। বাংলায় এই দুই ধ্বনি নেই, তাই কান দিয়ে আলাদা করা অনুশীলন করো: আগে শোনো, তারপর একইভাবে বলো।",
    dialogue: [["Mina", "Spricht man „Buch“ wie „ich“?", "‘Buch’ কি ‘ich’-এর মতো উচ্চারণ?"], ["Emil", "Nein, wie „acht“. Nach u ist ch hart.", "না, ‘acht’-এর মতো। u-এর পরে ch ভারী।"], ["Mina", "Und „Bücher“?", "আর ‘Bücher’?"], ["Emil", "Wie „ich“, ganz weich.", "‘ich’-এর মতো, একদম নরম।"]],
    examples: [["Ich möchte ein Buch.", "আমি একটা বই চাই।"], ["Wir machen eine Pause.", "আমরা বিরতি নিচ্ছি।"], ["Die Kirche ist alt.", "গির্জাটা পুরনো।"], ["Nach der Arbeit gehe ich nach Hause.", "কাজের পর বাড়ি যাই।"]],
    words: [["echt", "সত্যিই/আসল"], ["die Kirche", "গির্জা"], ["durch", "মধ্য দিয়ে"], ["manchmal", "মাঝে মাঝে"], ["die Hochzeit", "বিয়ে (অনুষ্ঠান)"], ["vielleicht", "হয়তো"]],
    decoy: "die Sprache",
    media: [A("1.03", "Kapitel 1 · Aufgabe 5a", "14818toc19863"), A("1.04", "Kapitel 1 · Aufgabe 5b", "14819toc19864")],
    game2: { type: "mark", title: "☑️ Mark করো: ch নরম (ich-এর মতো) কোনগুলোতে?", instruction: "নরম ch-ওয়ালা শব্দে tick দাও।", options: ["ich", "acht", "echt", "Buch", "Kirche", "machen", "durch", "auch"], answers: [0, 2, 4, 6] },
    practice: [{ q: "‘machen’-এ ch কেমন?", options: ["ich-এর মতো নরম", "acht-এর মতো ভারী", "উচ্চারণ হয় না"], answer: 1 }],
    canDo: ["ch-এর দুই উচ্চারণ আলাদা করতে পারি", "নিয়মটা জানি: a/o/u/au-এর পরে ভারী"]
  }),
  L1("6a", 12, "ছবির message পড়ো — কে কোথায়?", {
    skill: "read", topic: "ছবি ও message",
    goal: "ছবি আর ছোট message পড়ে কে কোথায় আছে, কী করছে বুঝতে পারবে।",
    scene: "ফোনের পর্দায় তিনটা ছবি: পাহাড়ের গ্রাম, পনিরের দোকান, বাজারের ব্যাগ হাতে হাসিমুখ যুবক।",
    explain: "Message-এর ভাষা ছোট হয়: প্রায়ই ich বাদ যায় (Komme morgen zurück = আমি কাল ফিরব)। ছবি দেখে আগে অনুমান করো, তারপর message পড়ে মেলাও। জায়গার নাম আর খাবারের শব্দ ধরলেই মূল কথা পাওয়া যায়।",
    dialogue: [["Arif", "Es ist so schön hier in den Bergen!", "পাহাড়ে এখানে এত সুন্দর!"], ["Nadia", "Wann kommst du zurück?", "কবে ফিরবে?"], ["Arif", "Morgen. Ich habe Spezialitäten gekauft.", "কাল। বিশেষ খাবার কিনেছি।"], ["Nadia", "Toll! Bring etwas mit!", "দারুণ! কিছু নিয়ে এসো!"]],
    examples: [["Morgen fahre ich wieder zurück.", "কাল আবার ফিরে যাব।"], ["Wer kann da Nein sagen?", "এখানে কে না বলতে পারে?"], ["Es gibt Spezialitäten aus der Region.", "এলাকার বিশেষ খাবার আছে।"], ["Wollt ihr morgen Abend kommen?", "তোমরা কাল সন্ধ্যায় আসতে চাও?"]],
    words: [["zurückkommen", "ফিরে আসা"], ["die Spezialität", "বিশেষ খাবার/জিনিস"], ["einladen", "নিমন্ত্রণ করা"], ["mitbringen", "সঙ্গে করে আনা"], ["der Berg", "পাহাড়"], ["kaufen", "কেনা"]],
    decoy: "der Flughafen",
    practice: [{ q: "‘Komme morgen zurück’ মানে?", options: ["কাল ফিরব", "কাল যাব", "আজ ফিরেছি"], answer: 0 }],
    canDo: ["ছবি+message মিলিয়ে বুঝতে পারি", "ছোট message-এর ভাষা চিনি"]
  }),
  L1("6b", 12, "শুনে উত্তর মেলাও — নিমন্ত্রণের জবাব", {
    skill: "listen", topic: "নিমন্ত্রণের উত্তর",
    goal: "শুনে/পড়ে কে আসবে, কে দেরিতে আসবে, কে আসতে পারবে না ধরতে পারবে।",
    scene: "তিনটা ফোনের পর্দা, প্রতিটায় বন্ধুর উত্তর, একটায় ঘড়ির ছবি।",
    explain: "নিমন্ত্রণের তিন ধরনের উত্তর: zusagen (হ্যাঁ বলা: Gern! Ich komme.), später kommen (দেরিতে: Ich kann erst später.), absagen (না বলা: Ich kann leider nicht.). leider শুনলেই বুঝবে না-বাচক উত্তর আসছে। কে কী আনবে জিজ্ঞেস করতে: Kann ich etwas mitbringen?",
    dialogue: [["Sofia", "Kommst du morgen zum Essen?", "কাল খেতে আসবে?"], ["Karim", "Gern! Kann ich etwas mitbringen?", "অবশ্যই! কিছু আনতে পারি?"], ["Hanna", "Ich kann erst später kommen, ich muss arbeiten.", "আমি দেরিতে আসতে পারব, কাজ আছে।"], ["Omar", "Ich kann leider nicht. Ich besuche meine Eltern.", "আমি দুঃখিত, পারব না। বাবা-মায়ের কাছে যাচ্ছি।"]],
    examples: [["Aber sicher! Kein Problem.", "অবশ্যই! কোনো সমস্যা নেই।"], ["Oh, das ist aber schade.", "ওহ, এটা দুঃখের।"], ["Nein, alles ist da. Komm einfach!", "না, সব আছে। শুধু এসো!"], ["Bis morgen Abend!", "কাল সন্ধ্যা পর্যন্ত (দেখা হবে)!"]],
    words: [["leider", "দুঃখিত/আফসোস"], ["erst später", "দেরিতে (পরে)"], ["die Einladung", "নিমন্ত্রণ"], ["schade", "দুঃখের বিষয়"], ["einfach", "শুধু/সহজে"], ["alles da", "সব আছে"]],
    decoy: "der Termin",
    media: [A("1.05", "Kapitel 1 · Aufgabe 6b", "14820toc19865")],
    game2: { type: "listen", title: "🎧 শুনে বাছো: কে কী বলল?", instruction: "🔊 বাক্য শুনে ঠিক অর্থ বাছো।", items: [
      { say: "Ich kann leider nicht kommen, ich muss arbeiten.", q: "সে কী বলছে?", options: ["সে আসতে পারবে না", "সে দেরিতে আসবে", "সে খাবার আনবে"], answer: 0 },
      { say: "Gern! Kann ich einen Salat mitbringen?", q: "সে কী জানতে চায়?", options: ["কোথায় খাবার হবে", "সে সালাদ আনতে পারবে কি না", "কখন শুরু হবে"], answer: 1 },
      { say: "Ich komme erst um acht, ist das okay?", q: "সে কখন আসবে?", options: ["সাতটায়", "আটটার আগে", "আটটায়"], answer: 2 },
      { say: "Alles ist da, komm einfach!", q: "এর মানে কী?", options: ["কিছু আনতে হবে না, শুধু এসো", "খাবার শেষ", "আসা যাবে না"], answer: 0 }] },
    practice: [{ q: "‘leider’ কোন উত্তরে থাকে?", options: ["হ্যাঁ বলায়", "না বলায়", "প্রশ্নে"], answer: 1 }],
    canDo: ["নিমন্ত্রণের তিন উত্তর চিনি", "শুনে কে আসবে ধরতে পারি"]
  }),
  L1("7a", 12, "কারণ মেলাও — weil দিয়ে বাক্য জোড়া", {
    skill: "grammar", topic: "কারণ বলা",
    goal: "মূল বাক্যের সঙ্গে মানানসই কারণ (weil…) মেলাতে পারবে।",
    scene: "পাঁচটা বাক্যের কার্ড আর পাঁচটা কারণের কার্ড টেবিলে ছড়ানো।",
    explain: "কারণ বলতে weil: Ich komme später, weil ich arbeiten muss. খেয়াল করো weil-এর অংশে verb একদম শেষে: …weil ich arbeiten muss (muss শেষে)। মূল বাক্যে verb দ্বিতীয় জায়গায়, weil-অংশে verb শেষে — এই পার্থক্যটাই সবচেয়ে জরুরি।",
    dialogue: [["Mina", "Warum kommst du später?", "দেরিতে আসছ কেন?"], ["Yusuf", "Weil ich noch arbeiten muss.", "কারণ এখনো কাজ করতে হবে।"], ["Mina", "Und warum kommt Hanna nicht?", "আর হান্না আসছে না কেন?"], ["Yusuf", "Weil sie ihre Mutter besucht.", "কারণ সে মায়ের কাছে যাচ্ছে।"]],
    examples: [["Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.", "জার্মান শিখছি, কারণ জার্মানিতে কাজ করতে চাই।"], ["Er bleibt zu Hause, weil er krank ist.", "সে বাড়িতে থাকছে, কারণ অসুস্থ।"], ["Wir kochen zusammen, weil das Spaß macht.", "একসঙ্গে রান্না করি, কারণ মজা হয়।"], ["Sie fährt mit dem Bus, weil ihr Fahrrad kaputt ist.", "বাসে যাচ্ছে, কারণ সাইকেল নষ্ট।"]],
    words: [["weil", "কারণ"], ["warum", "কেন"], ["krank", "অসুস্থ"], ["kaputt", "নষ্ট"], ["der Grund", "কারণ (noun)"], ["besuchen", "দেখা করতে যাওয়া"]],
    decoy: "trotzdem",
    game2: { type: "match", title: "🎮 বাক্য–কারণ মেলাও", instruction: "প্রতিটা বাক্যের মানানসই কারণ বাছো।", left: ["Ich bleibe zu Hause,", "Sie lernt viel,", "Wir fahren mit dem Zug,", "Er kommt nicht,", "Ich esse nichts,"], right: ["weil er krank ist.", "weil ich keinen Hunger habe.", "weil ich müde bin.", "weil sie die Prüfung bestehen möchte.", "weil unser Auto kaputt ist.", "weil es regnet und wir wandern."], answers: [2, 3, 4, 0, 1] },
    practice: [{ q: "ঠিক বাক্য কোনটি?", options: ["Ich komme nicht, weil ich bin krank.", "Ich komme nicht, weil ich krank bin.", "Ich komme nicht, weil krank ich bin."], answer: 1 }],
    canDo: ["weil দিয়ে কারণ বলতে পারি", "weil-অংশে verb শেষে রাখি"]
  }),
  L1("7b", 13, "Nebensatz mit weil — verb শেষে", {
    skill: "grammar", topic: "weil-বাক্যের গঠন",
    goal: "weil-বাক্য নিজে বানাতে পারবে: weil + কে + … + verb শেষে।",
    scene: "বোর্ডে দুইটা বাক্য, verb-গুলো রঙিন দাগে চিহ্নিত, তীর শেষের দিকে।",
    explain: "গঠন: মূল বাক্য, weil + subject + বাকি অংশ + verb (শেষে)। Modalverb থাকলে দুইটা verb-ই শেষে, modalverb সবার শেষে: …weil ich arbeiten muss। Perfekt হলেও তাই: …weil ich ihn lange nicht gesehen habe (habe শেষে)। আলাদা হয় এমন verb weil-অংশে আলাদা হয় না: …weil er um acht Uhr aufsteht। Warum? প্রশ্নের উত্তরে শুধু weil-অংশ বললেও চলে: Warum? — Weil ich müde bin.",
    dialogue: [["Rita", "Warum lernst du Deutsch?", "জার্মান শিখছ কেন?"], ["Karim", "Weil ich eine Ausbildung in Deutschland machen möchte.", "কারণ জার্মানিতে Ausbildung করতে চাই।"], ["Rita", "Warum bist du müde?", "ক্লান্ত কেন?"], ["Karim", "Weil ich gestern lange gearbeitet habe.", "কারণ কাল অনেকক্ষণ কাজ করেছি।"]],
    examples: [["Sie kommt nicht, weil sie ihren Vater besucht.", "সে আসছে না, কারণ বাবার কাছে যাচ্ছে।"], ["Er schreibt den Freunden, weil er sie einladen möchte.", "বন্ধুদের লিখছে, কারণ নিমন্ত্রণ করতে চায়।"], ["Ich freue mich, weil du gekommen bist.", "খুশি হচ্ছি, কারণ তুমি এসেছ।"], ["Wir gehen früh, weil wir morgen früh aufstehen müssen.", "তাড়াতাড়ি যাচ্ছি, কারণ কাল ভোরে উঠতে হবে।"]],
    words: [["der Nebensatz", "অধীন বাক্য (weil-অংশ)"], ["der Hauptsatz", "মূল বাক্য"], ["das Satzende", "বাক্যের শেষ"], ["müde", "ক্লান্ত"], ["lange", "অনেকক্ষণ"], ["aufstehen", "ঘুম থেকে ওঠা"]],
    decoy: "der Artikel",
    media: [V("G-Clip 01", "Kapitel 1 · Aufgabe 7b", "971toc19826"), LK("Onlineübung 3, 4", 1, "Kapitel 1 · Aufgabe 7b, 8b", "17031718559425995661")],
    game2: { type: "fill", title: "✍️ weil-বাক্য শেষ করো", instruction: "শেষে ঠিক verb বসাও।", items: [["Ich bleibe zu Hause, weil ich krank ___. (sein)", "bin"], ["Sie kommt später, weil sie arbeiten ___. (müssen)", "muss"], ["Er ist glücklich, weil er die Prüfung bestanden ___. (haben)", "hat"], ["Wir gehen ins Kino, weil wir einen Film sehen ___. (möchten)", "möchten"], ["Ich lerne viel, weil ich Deutsch sprechen ___. (wollen)", "will"]] },
    practice: [{ q: "কোনটি ঠিক?", options: ["…, weil ich muss arbeiten.", "…, weil ich arbeiten muss.", "…, weil muss ich arbeiten."], answer: 1 }, { q: "‘Warum?’-এর ছোট উত্তর কোনটি হতে পারে?", options: ["Weil ich müde bin.", "Ich weil müde bin.", "Weil bin ich müde."], answer: 0 }],
    canDo: ["weil-বাক্য নিজে বানাতে পারি", "modalverb/Perfekt শেষে রাখতে পারি"]
  }),
  L1("7c", 13, "কারণ লেখো ও Warum প্রশ্ন করো", {
    skill: "write", topic: "কারণ লেখা ও প্রশ্ন",
    goal: "দুইটা বাক্য weil দিয়ে জুড়ে লিখতে ও Warum দিয়ে প্রশ্ন করে উত্তর নিতে পারবে।",
    scene: "খাতায় পাঁচটা Warum প্রশ্ন, পাশে উত্তর লেখার জায়গা।",
    explain: "দুইটা আলাদা বাক্য জুড়তে: Er kommt später. Er muss arbeiten. → Er kommt später, weil er arbeiten muss। খেয়াল করো দ্বিতীয় বাক্যের verb শেষে চলে যায়। প্রশ্ন বানাতে: Warum + verb + কে + …? যেমন: Warum lernst du Deutsch? উত্তর weil দিয়ে।",
    dialogue: [["Omar", "Warum isst du heute nichts?", "আজ কিছু খাচ্ছ না কেন?"], ["Hanna", "Weil ich keinen Hunger habe.", "কারণ ক্ষুধা নেই।"], ["Omar", "Warum gehst du früh nach Hause?", "তাড়াতাড়ি বাড়ি যাচ্ছ কেন?"], ["Hanna", "Weil ich morgen früh arbeiten muss.", "কারণ কাল ভোরে কাজ আছে।"]],
    examples: [["Warum kommst du nicht mit? — Weil ich keine Zeit habe.", "সঙ্গে যাচ্ছ না কেন? — সময় নেই বলে।"], ["Er nimmt den Hund mit, weil er ihn mag.", "কুকুরটা সঙ্গে নিচ্ছে, কারণ পছন্দ করে।"], ["Sie bringt nichts mit, weil alles da ist.", "কিছু আনছে না, কারণ সব আছে।"], ["Ich lade meine Freunde ein, weil ich wieder da bin.", "বন্ধুদের নিমন্ত্রণ করছি, কারণ ফিরে এসেছি।"]],
    words: [["der Hunger", "ক্ষুধা"], ["die Zeit", "সময় (Keine Zeit = সময় নেই)"], ["mitkommen", "সঙ্গে যাওয়া"], ["mögen", "পছন্দ করা"], ["wieder da", "ফিরে এসেছে"], ["früh", "তাড়াতাড়ি/ভোরে"]],
    decoy: "spät",
    game2: { type: "write", title: "✍️ পাঁচটা Warum প্রশ্ন", instruction: "নিজের পাঁচটা Warum প্রশ্ন আর সম্ভাব্য উত্তর লেখো।", placeholder: "Warum lernst du Deutsch? — Weil …\nWarum …? — Weil …", sample: "Warum lernst du Deutsch? — Weil ich in Deutschland arbeiten möchte. Warum bist du müde? — Weil ich lange gearbeitet habe." },
    practice: [{ q: "দুই বাক্য জুড়লে কোনটি ঠিক? ‘Sie bleibt zu Hause. Sie ist krank.’", options: ["Sie bleibt zu Hause, weil sie ist krank.", "Sie bleibt zu Hause, weil sie krank ist.", "Sie bleibt zu Hause, weil ist sie krank."], answer: 1 }],
    canDo: ["weil দিয়ে বাক্য জুড়তে পারি", "Warum প্রশ্ন করে উত্তর নিতে পারি"]
  }),
  L1("8a", 13, "শুনে note করো — ফোনে plan বদল", {
    skill: "listen", topic: "ফোনের plan",
    goal: "শুনে কী, কেন, কখন — এই তিন তথ্য note করতে পারবে।",
    scene: "ফোন কানে মেয়ে, সামনে ক্যালেন্ডারে তারিখে দাগ।",
    explain: "Plan বদলের ফোনে তিনটা তথ্য খোঁজো: Was? (কী হবে), Warum? (কেন বদল), Wann? (কখন)। সময়ের কথা (um sieben, am Samstag) আর weil-কারণে কান রাখো। প্রথমবার মূল কথা, দ্বিতীয়বার তথ্য।",
    dialogue: [["Mina", "Hallo Arif, ich kann am Freitag nicht kommen.", "হ্যালো আরিফ, শুক্রবারে আসতে পারব না।"], ["Arif", "Oh, warum nicht?", "ওহ, কেন নয়?"], ["Mina", "Weil ich arbeiten muss. Geht es am Samstag?", "কাজ আছে বলে। শনিবারে হবে?"], ["Arif", "Ja, am Samstag um sieben ist gut.", "হ্যাঁ, শনিবার সাতটায় ভালো।"]],
    examples: [["Was machen wir am Wochenende?", "সপ্তাহান্তে কী করব?"], ["Geht es auch ein bisschen später?", "একটু দেরিতে হলেও হবে?"], ["Wann geht es los?", "কখন শুরু হবে?"], ["Einverstanden, bis Samstag!", "রাজি, শনিবারে দেখা হবে!"]],
    words: [["der Plan", "পরিকল্পনা"], ["losgehen", "শুরু হওয়া"], ["einverstanden", "রাজি"], ["anrufen", "ফোন করা"], ["der Anruf", "ফোন কল"], ["bisschen", "একটু"]],
    decoy: "das Wetter",
    media: [A("1.06", "Kapitel 1 · Aufgabe 8a", "14821toc19866")],
    game2: { type: "listen", title: "🎧 শুনে বাছো: plan কী?", instruction: "🔊 বাক্য শুনে ঠিক তথ্য বাছো।", items: [
      { say: "Ich kann am Freitag nicht, weil ich arbeiten muss.", q: "সে শুক্রবারে আসতে পারবে না কেন?", options: ["কাজ আছে", "অসুস্থ", "ভ্রমণে যাবে"], answer: 0 },
      { say: "Geht es am Samstag um sieben Uhr?", q: "নতুন সময় কোনটি?", options: ["শুক্রবার সাতটা", "শনিবার সাতটা", "শনিবার আটটা"], answer: 1 },
      { say: "Wir treffen uns vor dem Kino.", q: "কোথায় দেখা হবে?", options: ["ক্যাফেতে", "বাসায়", "সিনেমা হলের সামনে"], answer: 2 },
      { say: "Kann ich meine Schwester mitbringen?", q: "সে কাকে আনতে চায়?", options: ["বোনকে", "বন্ধুকে", "মাকে"], answer: 0 }] },
    practice: [{ q: "‘Geht es am Samstag?’ মানে?", options: ["শনিবারে যাচ্ছ?", "শনিবারে হবে?", "শনিবার কেমন?"], answer: 1 }],
    canDo: ["শুনে কী/কেন/কখন note করতে পারি", "plan বদলের বাক্য চিনি"]
  }),
  L1("8b", 13, "প্রস্তাব, হ্যাঁ, না — দরকারি বাক্য", {
    skill: "speak", topic: "দেখা করার বাক্য",
    goal: "প্রস্তাব দেওয়া, রাজি হওয়া, না বলা, জিজ্ঞেস করা — চার ধরনের বাক্য ব্যবহার করতে পারবে।",
    scene: "বোর্ডে চারটা ঘর: প্রস্তাব, হ্যাঁ, না, প্রশ্ন — প্রতিটায় বাক্য।",
    explain: "দেখা করার বাক্য চার ভাগে শেখো। প্রস্তাব: Gehen wir zusammen ins Kino? Hast du am Samstag Zeit? হ্যাঁ: Ja, gern. Das ist eine gute Idee. না: Schade, da kann ich leider nicht, weil … প্রশ্ন: Wann möchtest du? Geht es auch später? Kann ich etwas mitbringen? প্রতিটা ভাগ থেকে দুইটা করে মুখস্থ করলেই কথা চালানো যায়।",
    dialogue: [["Emil", "Hast du am Samstag Zeit? Gehen wir ins Kino?", "শনিবারে সময় আছে? সিনেমায় যাব?"], ["Sofia", "Oh ja, gern! Wann geht es los?", "হ্যাঁ, অবশ্যই! কখন শুরু?"], ["Emil", "Um acht. Geht das?", "আটটায়। হবে?"], ["Sofia", "Einverstanden. Bis Samstag!", "রাজি। শনিবারে দেখা হবে!"]],
    examples: [["Ich möchte gern, aber ich kann nicht.", "চাই, কিন্তু পারব না।"], ["Das ist eine gute Idee.", "এটা ভালো ধারণা।"], ["Hast du auch Lust?", "তোমারও ইচ্ছা আছে?"], ["Kann ich etwas mitbringen?", "কিছু আনতে পারি?"]],
    words: [["vorschlagen", "প্রস্তাব দেওয়া"], ["zusagen", "হ্যাঁ বলা"], ["absagen", "না বলা"], ["nachfragen", "জিজ্ঞেস করে নেওয়া"], ["die Lust", "ইচ্ছা (Lust haben)"], ["zusammen", "একসঙ্গে"]],
    decoy: "allein",
    game2: { type: "mark", title: "☑️ Mark করো: কোনগুলো প্রস্তাব?", instruction: "প্রস্তাব বোঝায় এমন বাক্যে tick দাও।", options: ["Gehen wir zusammen essen?", "Ja, gern!", "Hast du am Freitag Zeit?", "Schade, ich kann nicht.", "Ich gehe ins Museum. Kommst du mit?", "Einverstanden."], answers: [0, 2, 4] },
    practice: [{ q: "না বলার বাক্য কোনটি?", options: ["Das ist eine gute Idee.", "Schade, da kann ich leider nicht.", "Hast du Zeit?"], answer: 1 }],
    canDo: ["প্রস্তাব/হ্যাঁ/না/প্রশ্ন বলতে পারি", "কারণসহ না বলতে পারি"]
  }),
  L1("8c", 13, "তিনটা দেখা করার plan সাজাও ও বলো", {
    skill: "speak", topic: "plan সাজানো",
    goal: "প্রস্তাব–উত্তর–সময় বদল মিলিয়ে পুরো ছোট কথোপকথন বলতে পারবে।",
    scene: "তিন জোড়া মানুষ ক্যাফে, সিনেমা আর পার্কের ছবির সামনে কথা বলছে।",
    explain: "ভালো কথোপকথনের ধাপ: প্রস্তাব → উত্তর (হ্যাঁ/না/বদল) → সময় ঠিক করা → বিদায় (Bis …!). না শুনলে নতুন প্রস্তাব দাও: Geht es am Sonntag? এভাবে কথা থামে না।",
    dialogue: [["Hanna", "Gehen wir am Freitag ins Konzert?", "শুক্রবারে কনসার্টে যাব?"], ["Karim", "Ich möchte gern, aber ich muss arbeiten. Geht es am Samstag?", "চাই, কিন্তু কাজ আছে। শনিবারে হবে?"], ["Hanna", "Ja, das geht. Um wie viel Uhr?", "হ্যাঁ হবে। কয়টায়?"], ["Karim", "Um sieben vor dem Konzertsaal. Bis Samstag!", "সাতটায় কনসার্ট হলের সামনে। শনিবারে দেখা হবে!"]],
    examples: [["Gehen wir zusammen einen Kaffee trinken?", "একসঙ্গে কফি খেতে যাব?"], ["Ich gehe auf den Flohmarkt. Kommst du mit?", "পুরনো জিনিসের বাজারে যাচ্ছি। সঙ্গে যাবে?"], ["Lernen wir zusammen Deutsch?", "একসঙ্গে জার্মান শিখব?"], ["Machen wir eine Party?", "পার্টি করব?"]],
    words: [["das Konzert", "কনসার্ট"], ["der Flohmarkt", "পুরনো জিনিসের বাজার"], ["die Party", "পার্টি"], ["der Kaffee", "কফি"], ["treffen", "দেখা করা"], ["bis", "পর্যন্ত (Bis Samstag! = শনিবারে দেখা হবে)"]],
    decoy: "gestern",
    game2: { type: "speak", title: "🗣️ তিনটা plan", instruction: "তিনটা আলাদা plan-এর কথোপকথন জোরে বলো (প্রস্তাব, উত্তর, সময়)।", items: ["Gehen wir ins Kino? — Ja, gern. Wann? — Am Samstag um acht.", "Hast du Zeit für einen Kaffee? — Schade, heute nicht. Geht es morgen?", "Kommst du mit in den Park? — Einverstanden. Bis morgen!"], checklist: ["প্রস্তাব দিয়েছি", "সময় বলেছি", "Bis …! দিয়ে শেষ করেছি"] },
    practice: [{ q: "কথা শেষে কোনটি বলা হয়?", options: ["Bis Samstag!", "Seit Samstag!", "Ab Samstag!"], answer: 0 }],
    canDo: ["পুরো plan-কথোপকথন বলতে পারি", "না শুনলে নতুন প্রস্তাব দিতে পারি"]
  }),
  L1("9a", 14, "শুনে বাছো — অন্ধকার restaurant", {
    skill: "listen", topic: "বিশেষ restaurant",
    goal: "শুনে বিশেষ restaurant নিয়ে কোন কথা ঠিক ধরতে ও নিজের মতামত কারণসহ বলতে পারবে।",
    scene: "অন্ধকার ঘরে টেবিল, মোমবাতি নেই, মানুষ হাত দিয়ে খাবার খুঁজছে।",
    explain: "কিছু restaurant-এ পুরো অন্ধকারে খেতে হয় — চোখে দেখা যায় না, তাই শোনা, গন্ধ, স্বাদ আর ছোঁয়া বেশি কাজ করে। শোনার সময় মূল শব্দ ধরো: dunkel (অন্ধকার), sehen (দেখা), schmecken (স্বাদ), riechen (গন্ধ)। মতামত দিতে: Ich möchte gern … , weil … / Ich möchte nicht …, weil …",
    dialogue: [["Rita", "Möchtest du in einem Restaurant ohne Licht essen?", "আলো ছাড়া restaurant-এ খেতে চাও?"], ["Omar", "Ja, gern! Das ist spannend, weil man nichts sieht.", "হ্যাঁ! রোমাঞ্চকর, কারণ কিছু দেখা যায় না।"], ["Rita", "Ich weiß nicht. Ich habe ein bisschen Angst.", "জানি না। একটু ভয় লাগে।"], ["Omar", "Aber das Essen schmeckt dann besser!", "কিন্তু খাবারের স্বাদ তখন ভালো লাগে!"]],
    examples: [["Man kann nichts sehen.", "কিছু দেখা যায় না।"], ["Die anderen Sinne sind sehr aktiv.", "অন্য ইন্দ্রিয়গুলো খুব সক্রিয় থাকে।"], ["Ich möchte das gern probieren.", "এটা চেষ্টা করে দেখতে চাই।"], ["Das ist nichts für mich.", "এটা আমার জন্য নয়।"]],
    words: [["dunkel", "অন্ধকার"], ["das Licht", "আলো"], ["schmecken", "স্বাদ লাগা"], ["riechen", "গন্ধ পাওয়া"], ["der Sinn / die Sinne", "ইন্দ্রিয়"], ["die Angst", "ভয়"]],
    decoy: "hell",
    media: [A("1.07", "Kapitel 1 · Aufgabe 9a", "14822toc19867")],
    game2: { type: "listen", title: "🎧 শুনে বাছো: restaurant নিয়ে কথা", instruction: "🔊 বাক্য শুনে ঠিক অর্থ বাছো।", items: [
      { say: "In diesem Restaurant ist es ganz dunkel.", q: "restaurant-টা কেমন?", options: ["পুরো অন্ধকার", "খুব উজ্জ্বল", "খুব ছোট"], answer: 0 },
      { say: "Man bestellt das Essen an der Rezeption.", q: "খাবার কোথায় অর্ডার করতে হয়?", options: ["টেবিলে", "রিসেপশনে", "রান্নাঘরে"], answer: 1 },
      { say: "Handys muss man ausschalten.", q: "ফোন নিয়ে নিয়ম কী?", options: ["ছবি তোলা যায়", "ফোন বন্ধ রাখতে হয়", "ফোনে কথা বলা যায়"], answer: 1 },
      { say: "Ich finde das spannend, weil man nichts sieht.", q: "সে রোমাঞ্চকর মনে করে কেন?", options: ["খাবার সস্তা বলে", "গান বাজে বলে", "কিছু দেখা যায় না বলে"], answer: 2 }] },
    practice: [{ q: "‘dunkel’-এর উল্টো কোনটি?", options: ["hell", "laut", "warm"], answer: 0 }],
    canDo: ["শুনে মূল তথ্য ধরতে পারি", "weil দিয়ে মতামত দিতে পারি"]
  }),
  L1("9c", 14, "Homepage পড়ো — প্রশ্নের উত্তর মেলাও", {
    skill: "read", topic: "restaurant-এর homepage",
    goal: "FAQ পড়ে প্রশ্নের সঙ্গে উত্তর মেলাতে ও দরকারি তথ্য note করতে পারবে।",
    scene: "কম্পিউটারের পর্দায় restaurant-এর FAQ পাতা, প্রশ্ন আর উত্তর আলাদা ঘরে।",
    explain: "FAQ পড়ার কৌশল: আগে প্রশ্নের মূল শব্দ দাগ দাও (reservieren, bezahlen, mitnehmen), তারপর উত্তরে সেই শব্দ খোঁজো। সব শব্দ বোঝা লাগে না — মূল শব্দ মিললেই উত্তর পাওয়া যায়। তথ্য তিন ভাগে note করো: কেন বিশেষ, আগে-পরে কী করতে হয়, নিয়ম কী।",
    dialogue: [["Nadia", "Wie bekomme ich einen Platz?", "জায়গা পাব কীভাবে?"], ["Arif", "Du musst reservieren, am besten eine Woche vorher.", "রিজার্ভ করতে হবে, সবচেয়ে ভালো এক সপ্তাহ আগে।"], ["Nadia", "Und wie bezahle ich?", "আর টাকা দেব কীভাবে?"], ["Arif", "An der Rezeption, vor dem Essen.", "রিসেপশনে, খাবারের আগে।"]],
    examples: [["Reservieren Sie bitte eine Woche vorher.", "এক সপ্তাহ আগে রিজার্ভ করুন।"], ["Handys und Kameras sind verboten.", "ফোন আর ক্যামেরা নিষেধ।"], ["Der Kellner hilft Ihnen gern.", "ওয়েটার সাহায্য করবেন।"], ["Sie bekommen eine Nachricht vor dem Termin.", "তারিখের আগে বার্তা পাবেন।"]],
    words: [["reservieren", "রিজার্ভ করা"], ["die Rezeption", "রিসেপশন"], ["verboten", "নিষেধ"], ["der Kellner / die Kellnerin", "ওয়েটার"], ["die Speisekarte", "খাবারের তালিকা"], ["die Rechnung", "বিল"]],
    decoy: "erlaubt",
    practice: [{ q: "‘verboten’ মানে?", options: ["অনুমতি আছে", "নিষেধ", "দরকারি"], answer: 1 }],
    canDo: ["FAQ-তে মূল শব্দ ধরে উত্তর খুঁজতে পারি", "তথ্য ভাগ করে note করতে পারি"]
  }),
  L1("9e", 14, "বন্ধুকে message লেখো ও বিশেষ restaurant খোঁজো", {
    skill: "write", topic: "বিশেষ restaurant নিয়ে লেখা",
    goal: "বিশেষ restaurant-এর তথ্য দিয়ে বন্ধুকে ছোট message লিখতে ও নিজের এলাকার বিশেষ restaurant পরিচয় করাতে পারবে।",
    scene: "ফোনে বন্ধুকে message লেখা হচ্ছে, পাশে restaurant-এর ছবি।",
    explain: "Message-এ তিনটা তথ্য দাও: কী বিশেষ, কখন/কীভাবে যাওয়া, নিয়ম। যেমন: Es gibt ein Restaurant ohne Licht. Man muss reservieren. Handys sind verboten. তারপর প্রশ্ন: Möchtest du mitkommen? নিজের এলাকার বিশেষ জায়গা বলতে: Bei uns gibt es … Dort kann man …",
    dialogue: [["Sofia", "Kennst du ein besonderes Restaurant?", "বিশেষ কোনো restaurant চেনো?"], ["Yusuf", "Ja, bei uns gibt es ein Restaurant auf einem Boot.", "হ্যাঁ, আমাদের এখানে নৌকার ওপর restaurant আছে।"], ["Sofia", "Das klingt toll! Ist es teuer?", "দারুণ শোনাচ্ছে! দামি নাকি?"], ["Yusuf", "Ein bisschen, aber das Essen ist sehr gut.", "একটু, কিন্তু খাবার খুব ভালো।"]],
    examples: [["Bei uns gibt es ein Restaurant im Garten.", "আমাদের এখানে বাগানে restaurant আছে।"], ["Dort isst man ohne Schuhe.", "সেখানে জুতা ছাড়া খেতে হয়।"], ["Möchtest du mitkommen?", "সঙ্গে আসতে চাও?"], ["Das musst du probieren!", "এটা চেষ্টা করতেই হবে!"]],
    words: [["besonders", "বিশেষ"], ["das Boot", "নৌকা"], ["teuer", "দামি"], ["probieren", "চেষ্টা করে দেখা"], ["klingen", "শোনানো (Das klingt toll!)"], ["bei uns", "আমাদের এখানে"]],
    decoy: "billig",
    game2: { type: "write", title: "✍️ বন্ধুকে message", instruction: "বিশেষ restaurant নিয়ে বন্ধুকে ৪–৫ বাক্যের message লেখো।", placeholder: "Hallo …!\nEs gibt hier ein besonderes Restaurant. …\nMan muss …\nMöchtest du mitkommen?", sample: "Hallo Mina! Es gibt hier ein Restaurant ohne Licht. Man sieht nichts und muss reservieren. Handys sind verboten. Möchtest du mitkommen?" },
    practice: [{ q: "‘Bei uns gibt es …’ মানে?", options: ["আমাদের কাছে নেই", "আমাদের এখানে আছে", "আমরা যাচ্ছি"], answer: 1 }],
    canDo: ["তথ্য দিয়ে message লিখতে পারি", "নিজের এলাকার জায়গা পরিচয় করাতে পারি"]
  }),
  L1("10", 15, "সব ইন্দ্রিয় দিয়ে শব্দ শেখো — station game", {
    skill: "speak", topic: "ইন্দ্রিয় দিয়ে শেখা",
    goal: "দেখা, ছোঁয়া, শোনা, গন্ধ, স্বাদ — পাঁচ ইন্দ্রিয় দিয়ে শব্দ মনে রাখার কৌশল ব্যবহার করতে পারবে।",
    scene: "ক্লাসরুমে পাঁচটা station: ছবি দেখা, ব্যাগে হাত দিয়ে জিনিস ধরা, চোখ বন্ধ করে শোনা, গন্ধ নেওয়া, স্বাদ নেওয়া।",
    explain: "শব্দ শুধু পড়লে ভুলে যাই, কিন্তু দেখে-ছুঁয়ে-শুনে-গন্ধে-স্বাদে শিখলে মনে থাকে। বাক্য: Ich sehe etwas Rotes. Das fühlt sich weich an. Das riecht wie ein Apfel. Das schmeckt süß. Ich höre Musik. অনুমান করতে: Ich glaube, das ist ein Stift. এক সপ্তাহ পরে আবার check করো কোন শব্দ মনে আছে — কোন ইন্দ্রিয় দিয়ে শেখা শব্দ সবচেয়ে ভালো মনে থাকে দেখো।",
    dialogue: [["Hanna", "Ich sehe etwas Kleines und Rotes. Was ist das?", "ছোট লাল কিছু দেখছি। এটা কী?"], ["Emil", "Ich glaube, das ist ein Stift.", "মনে হয় কলম।"], ["Hanna", "Ja, genau! Und das hier riecht wie ein Apfel.", "হ্যাঁ ঠিক! আর এটার গন্ধ আপেলের মতো।"], ["Emil", "Das schmeckt süß. Das ist Schokolade!", "মিষ্টি স্বাদ। এটা চকলেট!"]],
    examples: [["Schließ die Augen und fühl das!", "চোখ বন্ধ করে ছুঁয়ে দেখো!"], ["Das riecht gut.", "গন্ধটা ভালো।"], ["Das schmeckt sauer.", "টক স্বাদ।"], ["Ich höre ein Lied.", "একটা গান শুনছি।"]],
    words: [["sehen", "দেখা"], ["fühlen", "ছুঁয়ে অনুভব করা"], ["hören", "শোনা"], ["riechen", "গন্ধ পাওয়া"], ["schmecken", "স্বাদ পাওয়া"], ["süß", "মিষ্টি"]],
    decoy: "laufen",
    media: [V("Video 02–03", "Kapitel 1 · Aufgabe 10a", "950toc19805")],
    game2: { type: "mark", title: "☑️ Mark করো: কোনগুলো ইন্দ্রিয়ের verb?", instruction: "ইন্দ্রিয় দিয়ে অনুভব বোঝায় এমন verb-এ tick দাও।", options: ["sehen", "laufen", "riechen", "schmecken", "schreiben", "hören", "fühlen"], answers: [0, 2, 3, 5, 6] },
    practice: [{ q: "‘Das riecht wie ein Apfel’ মানে?", options: ["আপেলের মতো দেখতে", "আপেলের মতো গন্ধ", "আপেলের মতো স্বাদ"], answer: 1 }],
    canDo: ["পাঁচ ইন্দ্রিয়ের verb জানি", "অনুমান করে বলতে পারি: Ich glaube, das ist …"]
  }),
  L1("11", 16, "🎬 Video: কে কে থাকে এই বাসায়?", {
    skill: "video", topic: "WG-র মানুষজন",
    goal: "video দেখে কার পেশা কী, কে কেমন, কার শখ কী ধরতে পারবে।",
    scene: "ভাগ করা বাসার রান্নাঘরে চারজন তরুণ-তরুণী কথা বলছে।",
    explain: "Video দেখার আগে অনুমান করো কে কী করতে পারে। প্রথমবার শুধু মানুষগুলোকে আলাদা করো, দ্বিতীয়বার পেশা (Beruf), স্বভাব (typisch) আর শখ (Hobby) note করো। পেশার শব্দ: Krankenpfleger/in, Student/in, Praktikum। স্বভাব: oft müde, fröhlich, unpünktlich।",
    dialogue: [["Nadia", "Was macht die Frau beruflich?", "মেয়েটা পেশায় কী করে?"], ["Arif", "Sie arbeitet im Krankenhaus und ist oft müde.", "হাসপাতালে কাজ করে, প্রায়ই ক্লান্ত থাকে।"], ["Nadia", "Und der Mann?", "আর ছেলেটা?"], ["Arif", "Er studiert und spielt gern Computerspiele.", "পড়াশোনা করে, কম্পিউটার গেম খেলতে পছন্দ করে।"]],
    examples: [["Sie muss nachts arbeiten.", "তাকে রাতে কাজ করতে হয়।"], ["Er ist oft unpünktlich.", "সে প্রায়ই দেরি করে।"], ["Ihr Hobby ist Klettern.", "তার শখ পাহাড়ে ওঠা।"], ["Er macht ein Praktikum in einem Büro.", "সে অফিসে ইন্টার্নশিপ করছে।"]],
    words: [["der Krankenpfleger / die Krankenpflegerin", "নার্স/সেবক"], ["das Praktikum", "ইন্টার্নশিপ"], ["unpünktlich", "দেরি করে এমন"], ["fröhlich", "হাসিখুশি"], ["klettern", "ওঠা (পাহাড়/দেয়াল)"], ["typisch", "স্বভাবগত/চেনা বৈশিষ্ট্য"]],
    decoy: "der Lehrer",
    media: [V("Video 01", "Kapitel 1 · Aufgabe 11", "949toc19804-2")],
    game2: { type: "mark", title: "☑️ Mark করো: video-তে কী জানলে?", instruction: "দেখা অনুযায়ী tick দাও, আবার দেখে check করো।", options: ["কারও পেশার কথা বলা হয়", "কেউ রাতে কাজ করে", "কেউ পড়াশোনা করে", "কারও বিয়ের কথা বলা হয়", "শখের কথা বলা হয়"], answers: [0, 1, 2, 4] },
    practice: [{ q: "‘unpünktlich’ মানে?", options: ["সময়মতো আসে", "দেরি করে", "তাড়াতাড়ি আসে"], answer: 1 }],
    canDo: ["video থেকে পেশা ও শখ ধরতে পারি", "মানুষের স্বভাব বলতে পারি"]
  }),
  L1("12", 16, "🎬 Video: বিশেষ খাবার নিয়ে এসেছে", {
    skill: "video", topic: "বিশেষ খাবার আনা",
    goal: "video দেখে কে কোথা থেকে কী এনেছে, কার কী ভালো লেগেছে ধরতে পারবে।",
    scene: "টেবিলে নানা এলাকার খাবার, সবাই চেখে দেখছে আর হাসছে।",
    explain: "খাবারের video-তে শব্দ ধরো: mitbringen (নিয়ে আসা), Spezialitäten (বিশেষ খাবার), gefallen (ভালো লাগা — mir gefällt / hat mir gefallen)। কে কোথায় ছিল: in den Bergen, aus Bremen জাতীয় জায়গার কথা note করো।",
    dialogue: [["Karim", "Was hast du mitgebracht?", "কী নিয়ে এসেছ?"], ["Sofia", "Spezialitäten aus meiner Stadt. Probier mal!", "আমার শহরের বিশেষ খাবার। চেখে দেখো!"], ["Karim", "Mmh, das schmeckt gut! Wo warst du?", "ম্ম, স্বাদ ভালো! কোথায় ছিলে?"], ["Sofia", "Ich war in den Bergen und habe Freunde besucht.", "পাহাড়ে ছিলাম, বন্ধুদের কাছে গেছি।"]],
    examples: [["Sie haben Spezialitäten gekauft.", "তারা বিশেষ খাবার কিনেছে।"], ["Der Kaffee am Morgen hat mir gefallen.", "সকালের কফি আমার ভালো লেগেছে।"], ["Zusammen wollen sie Freunde einladen.", "একসঙ্গে বন্ধুদের নিমন্ত্রণ করতে চায়।"], ["Er liebt die Natur.", "সে প্রকৃতি ভালোবাসে।"]],
    words: [["mitbringen", "নিয়ে আসা"], ["gefallen", "ভালো লাগা"], ["die Natur", "প্রকৃতি"], ["probieren", "চেখে দেখা"], ["zusammen", "একসঙ্গে"], ["einladen", "নিমন্ত্রণ করা"]],
    decoy: "verkaufen",
    media: [V("Video 02", "Kapitel 1 · Aufgabe 12", "951toc19806")],
    game2: { type: "mark", title: "☑️ Mark করো: video-তে কী হলো?", instruction: "দেখা অনুযায়ী tick দাও, আবার দেখে check করো।", options: ["কেউ বিশেষ খাবার এনেছে", "কেউ পাহাড়ে ছিল", "বন্ধুদের নিমন্ত্রণের plan হয়", "কেউ রেস্তোরাঁ কিনেছে", "খাবার চেখে দেখা হয়"], answers: [0, 1, 2, 4] },
    practice: [{ q: "‘Das hat mir gefallen’ মানে?", options: ["আমার ভালো লেগেছে", "আমি কিনেছি", "আমি রান্না করেছি"], answer: 0 }],
    canDo: ["video থেকে কে কী এনেছে ধরতে পারি", "gefallen দিয়ে ভালো লাগা বলতে পারি"]
  }),
  L1("13", 16, "🎬 Video: খাবার টেবিলে — কে কী করে?", {
    skill: "video", topic: "খাবারের আয়োজন",
    goal: "video দেখে কে কী করছে ধরতে ও খাবারের স্বাদ নিয়ে মন্তব্য করতে পারবে।",
    scene: "রান্নাঘরে সবাই মিলে টেবিল সাজাচ্ছে: সালাদ ধোয়া, গ্লাস আনা, দরজা খোলা।",
    explain: "কাজের verb ধরো: waschen (ধোয়া), holen (আনা), öffnen (খোলা), fragen nach (খোঁজা/জিজ্ঞেস করা)। স্বাদের মন্তব্য: Das schmeckt scharf/süß. Das sieht lecker aus! Riecht nach Fleisch. নিজের এলাকার বিশেষ খাবার পরিচয় করাতে: … ist eine Spezialität aus … Man isst es mit …",
    dialogue: [["Mina", "Wer wäscht den Salat?", "সালাদ কে ধুচ্ছে?"], ["Omar", "Ich mache das. Holst du die Gläser?", "আমি করছি। গ্লাসগুলো আনবে?"], ["Mina", "Ja. Wo ist das Besteck?", "হ্যাঁ। কাঁটা-চামচ কোথায়?"], ["Omar", "Im Schrank. Das Essen sieht lecker aus!", "আলমারিতে। খাবার দেখতে সুস্বাদু লাগছে!"]],
    examples: [["Sie hat Salat mitgebracht.", "সে সালাদ নিয়ে এসেছে।"], ["Er bringt Käse und Wurst.", "সে পনির আর সসেজ আনছে।"], ["Das schmeckt ein bisschen scharf.", "একটু ঝাল স্বাদ।"], ["Fufu ist eine Spezialität aus Westafrika.", "ফুফু পশ্চিম আফ্রিকার বিশেষ খাবার।"]],
    words: [["der Salat", "সালাদ"], ["das Besteck", "কাঁটা-চামচ-ছুরি"], ["lecker", "সুস্বাদু"], ["scharf", "ঝাল"], ["öffnen", "খোলা"], ["holen", "আনা/নিয়ে আসা"]],
    decoy: "kochen",
    media: [V("Video 03", "Kapitel 1 · Aufgabe 13a", "952toc19807")],
    game2: { type: "mark", title: "☑️ Mark করো: টেবিলে কী হচ্ছে?", instruction: "দেখা অনুযায়ী tick দাও, আবার দেখে check করো।", options: ["কেউ সালাদ ধুচ্ছে", "কেউ গ্লাস আনছে", "কেউ দরজা খুলছে", "কেউ ঘুমাচ্ছে", "স্বাদ নিয়ে মন্তব্য হয়"], answers: [0, 1, 2, 4] },
    practice: [{ q: "‘Das sieht lecker aus!’ মানে?", options: ["খেতে খারাপ", "দেখতে সুস্বাদু লাগছে", "খুব দামি"], answer: 1 }],
    canDo: ["কে কী করছে video থেকে বলতে পারি", "স্বাদের মন্তব্য করতে পারি"]
  }),
  L1("summary", 17, "Kurz und klar — Kapitel 1 সারাংশ", {
    skill: "grammar", topic: "Kapitel 1 ঝালাই",
    goal: "পরিচয়, Perfekt, নাম+s, weil আর দেখা করার বাক্য একবারে ঝালাই করতে পারবে।",
    scene: "খাতায় Kapitel 1-এর সব মূল বাক্য আর grammar টেবিল সাজানো।",
    explain: "পরিচয়: Ich komme aus …, jetzt lebe ich in …, ich bin verheiratet/ledig, ich arbeite als …, in der Freizeit … Perfekt: haben/sein + Partizip II শেষে। নাম+s: Sofias Bruder। weil: verb শেষে। দেখা করা: Gehen wir …? Ja, gern. Schade, ich kann nicht, weil …",
    dialogue: [["A", "Und was machst du jetzt?", "আর এখন কী করছ?"], ["Nadia", "Ich lerne Deutsch, weil ich eine Ausbildung machen möchte.", "জার্মান শিখছি, কারণ Ausbildung করতে চাই।"], ["A", "Was hast du letztes Jahr gemacht?", "গত বছর কী করেছ?"], ["Nadia", "Ich habe viel gearbeitet und bin ans Meer gefahren.", "অনেক কাজ করেছি আর সমুদ্রে গেছি।"]],
    examples: [["Sofias Schwester hat geheiratet.", "সোফিয়ার বোন বিয়ে করেছে।"], ["Ich komme später, weil ich arbeiten muss.", "দেরিতে আসব, কারণ কাজ আছে।"], ["Hast du am Samstag Zeit?", "শনিবারে সময় আছে?"], ["Das schmeckt lecker!", "সুস্বাদু!"]],
    words: [["die Freizeit", "অবসর"], ["die Ausbildung", "পেশাগত প্রশিক্ষণ"], ["weil", "কারণ"], ["leider", "দুঃখিত"], ["die Spezialität", "বিশেষ খাবার"], ["dunkel", "অন্ধকার"]],
    decoy: "der Bahnhof",
    summaryGroups: [
      ["নিজের পরিচয়", [["Ich komme aus Dhaka und lebe jetzt in Hamburg.", "ঢাকা থেকে এসেছি, এখন হামবুর্গে থাকি"], ["Ich bin verheiratet/ledig/geschieden.", "বিবাহিত/অবিবাহিত/বিচ্ছেদ হয়েছে"], ["Ich habe eine Ausbildung gemacht.", "আমি Ausbildung করেছি"], ["Ich arbeite als … / Ich studiere …", "… হিসেবে কাজ করি / … পড়ি"], ["In der Freizeit … ich gern …", "অবসরে … পছন্দ করি"], ["Ich spreche … und habe … gelernt.", "… বলি, … শিখেছি"]]],
      ["দেখা করা", [["Gehen wir zusammen ins Kino?", "একসঙ্গে সিনেমায় যাব?"], ["Hast du am Samstag Zeit?", "শনিবারে সময় আছে?"], ["Ja, gern. Das ist eine gute Idee.", "হ্যাঁ। ভালো ধারণা"], ["Schade, da kann ich leider nicht, weil …", "দুঃখিত, পারব না, কারণ …"], ["Wann geht es los? Geht es auch später?", "কখন শুরু? দেরিতে হবে?"], ["Kann ich etwas mitbringen?", "কিছু আনতে পারি?"]]],
      ["অতীত ও কারণ", [["Letztes Jahr habe ich … gemacht.", "গত বছর … করেছি"], ["Ich bin nach … gefahren.", "… গেছি"], ["Warum? — Weil ich … muss.", "কেন? — কারণ … করতে হবে"], ["Sofias Bruder / Yusuf' Schwester", "সোফিয়ার ভাই / ইউসুফের বোন"]]]
    ],
    grammarNotes: [
      ["Genitiv: নাম + s", "Sofias Schwester, Omars Fahrrad। নামের শেষে s/ß/x/z থাকলে শুধু ': Yusuf' Bruder, Fritz' Schwester। article বসে না।"],
      ["Perfekt", "haben/sein দ্বিতীয় জায়গায়, Partizip II শেষে: Er hat ein Hobby gefunden. Sie ist durch Italien gereist।"],
      ["Partizip II", "নিয়মিত ge-…-t (gelernt); -ieren-এ ge- নেই (studiert); অনিয়মিত ge-…-en (gefunden); আলাদা verb-এ ge- মাঝে (eingekauft); be-/ver- verb-এ ge- নেই (besucht)।"],
      ["Perfekt mit sein", "যাওয়া/আসা/বদল: ist gefahren, ist gekommen, ist umgezogen; আর ist passiert, ist geblieben।"],
      ["Nebensatz mit weil", "weil + subject + … + verb শেষে: …, weil er arbeiten muss / …, weil er lange nicht gesehen hat।"]
    ],
    verbTable: { columns: ["Verb", "present (er/sie)", "Perfekt"], rows: [
      ["lernen", "lernt", "hat gelernt"], ["studieren", "studiert", "hat studiert"],
      ["besuchen", "besucht", "hat besucht"], ["einkaufen", "kauft ein", "hat eingekauft"],
      ["finden", "findet", "hat gefunden"], ["fahren", "fährt", "ist gefahren"],
      ["umziehen", "zieht um", "ist umgezogen"], ["bleiben", "bleibt", "ist geblieben"]] },
    media: [V("Video 01", "Kapitel 1 · শেষে আবার দেখো", "949toc19804-2"), V("Video 02", "Kapitel 1 · শেষে আবার দেখো", "951toc19806"), V("Video 03", "Kapitel 1 · শেষে আবার দেখো", "952toc19807")],
    game2: { type: "fill", title: "🏁 Final fill", instruction: "ঠিক রূপ বসাও।", items: [["Ich ___ letztes Jahr viel gelernt. (haben)", "habe"], ["Sie ___ nach Berlin gefahren. (sein)", "ist"], ["___ Bruder wohnt hier. (Sofia)", "Sofias"], ["Ich komme nicht, weil ich krank ___. (sein)", "bin"], ["Er hat Freunde ___. (besuchen)", "besucht"], ["Wir sind ans Meer ___. (fahren)", "gefahren"]] },
    practice: [{ q: "কোনটি ঠিক?", options: ["Ich habe studiert in Berlin.", "Ich habe in Berlin studiert.", "Ich bin in Berlin studiert."], answer: 1 }, { q: "‘আরিফের বোন’?", options: ["Arifs Schwester", "die Arifs Schwester", "Schwester Arif"], answer: 0 }],
    canDo: ["পরিচয়, অতীত, কারণ বলতে পারি", "Perfekt ও weil-এর গঠন জানি"]
  })
  ]
};

const L2 = mk(2, { "1a": "a2k2", "1c": "circle", "2": "informal", "3a": "writing", "3b": "writing",
  "3c": "office", "4a": "writing", "4b": "informal", "5a": "writing", "5b": "circle", "6a": "alphabet",
  "6b": "alphabet", "7a": "office", "7b": "circle", "7d": "office", "7e": "informal", "8b": "circle",
  "8c": "informal", "9a": "circle", "10a": "office", "11a": "map", "11b": "writing", "11d": "map",
  "12a": "writing", "13b": "kitchen", "14a": "office", "summary": "a2k2" });

const chapterK2 = {
  id: "nw-a2-k2", level: "A2", kapitel: 2,
  title: "Nach der Schulzeit — স্কুলজীবনের পর",
  goals: ["স্কুলের স্মৃতি নিয়ে কথা বলা", "Modalverb-এর Präteritum (musste, konnte…)", "মন্তব্য লেখা ও মতামত বলা", "স্কুলের পরের পথ: Ausbildung, Studium, FSJ", "article ও Possessivartikel Dativ-এ", "জার্মানির স্কুলের ধরন", "e ধ্বনির উচ্চারণ"],
  lessons: [
  L2("1a", 18, "ছবি দেখে অনুমান করো — পুনর্মিলনী", {
    skill: "speak", topic: "পুনর্মিলনীর ছবি",
    goal: "ছবি বর্ণনা করে মানুষ কী করছে, কী উদ্‌যাপন করছে অনুমান করতে পারবে।",
    scene: "বড় হলঘরে অনেক মানুষ: কেউ নাচছে, কেউ খাচ্ছে, কেউ গল্প করছে, দেয়ালে পুরনো ছবি।",
    explain: "ছবি বর্ণনায়: Auf dem Bild sieht man … Ein paar Leute tanzen. Einige essen, andere sprechen. অনুমান করতে: Wahrscheinlich feiern sie … / Vielleicht sprechen sie über die Schulzeit. wahrscheinlich = সম্ভবত, vielleicht = হয়তো — এই দুই শব্দ অনুমানে খুব কাজে লাগে।",
    dialogue: [["Hanna", "Was machen die Leute auf dem Bild?", "ছবিতে মানুষ কী করছে?"], ["Emil", "Ein paar Leute tanzen, andere essen und sprechen.", "কয়েকজন নাচছে, অন্যরা খাচ্ছে আর গল্প করছে।"], ["Hanna", "Was feiern sie wahrscheinlich?", "সম্ভবত কী উদ্‌যাপন করছে?"], ["Emil", "Vielleicht ein Klassentreffen nach vielen Jahren.", "হয়তো অনেক বছর পর ক্লাসের পুনর্মিলনী।"]],
    examples: [["Auf dem Bild sieht man viele Leute.", "ছবিতে অনেক মানুষ দেখা যাচ্ছে।"], ["Sie sprechen wahrscheinlich über früher.", "সম্ভবত আগের দিনের কথা বলছে।"], ["Ein Mann isst, eine Frau tanzt.", "একজন খাচ্ছে, একজন নাচছে।"], ["Das ist wahrscheinlich eine Party.", "এটা সম্ভবত পার্টি।"]],
    words: [["feiern", "উদ্‌যাপন করা"], ["wahrscheinlich", "সম্ভবত"], ["vielleicht", "হয়তো"], ["ein paar", "কয়েকজন/কিছু"], ["die Schulzeit", "স্কুলজীবন"], ["das Treffen", "সাক্ষাৎ/পুনর্মিলনী"]],
    decoy: "der Unterricht",
    practice: [{ q: "অনুমান বোঝাতে কোন শব্দ?", options: ["wahrscheinlich", "gestern", "immer"], answer: 0 }],
    canDo: ["ছবি বর্ণনা করতে পারি", "wahrscheinlich/vielleicht দিয়ে অনুমান করতে পারি"]
  }),
  L2("1c", 18, "শুনে profile পূরণ করো — স্কুলের পর কে কী করল", {
    skill: "listen", topic: "স্কুলের পরের পথ",
    goal: "শুনে কে স্কুলের পর কী করেছে আর এখন কী করে note করতে পারবে।",
    scene: "পাঁচটা profile কার্ড: নাম, স্কুলের পর, এখন — দুইটা ঘর করে।",
    explain: "দুইটা সময় আলাদা রাখো: nach der Schule (স্কুলের পর তখন) আর jetzt (এখন)। অতীতের ঘটনা Perfekt-এ আসবে: Sie hat ein Praktikum gemacht. Jetzt arbeitet sie als … পেশার শব্দ: Verkäufer/in, Krankenpfleger/in, Grafiker/in, Hotelkaufmann/-frau। Studium-এর বিষয়: Informatik, Medizin, Grafik।",
    dialogue: [["Arif", "Was hast du nach der Schule gemacht?", "স্কুলের পর কী করেছ?"], ["Nadia", "Ich habe ein Praktikum in einem Krankenhaus gemacht.", "হাসপাতালে ইন্টার্নশিপ করেছি।"], ["Arif", "Und jetzt?", "আর এখন?"], ["Nadia", "Jetzt mache ich eine Ausbildung zur Krankenpflegerin.", "এখন নার্স হওয়ার Ausbildung করছি।"]],
    examples: [["Nach der Schule ist sie durch Asien gereist.", "স্কুলের পর সে এশিয়া ঘুরেছে।"], ["Jetzt studiert er Informatik.", "এখন সে ইনফরমেটিক্স পড়ে।"], ["Sie arbeitet als Verkäuferin.", "সে বিক্রয়কর্মী হিসেবে কাজ করে।"], ["Er hat als Au-pair in England gearbeitet.", "সে ইংল্যান্ডে Au-pair হিসেবে কাজ করেছে।"]],
    words: [["das Praktikum", "ইন্টার্নশিপ"], ["die Ausbildung", "পেশাগত প্রশিক্ষণ"], ["studieren", "বিশ্ববিদ্যালয়ে পড়া"], ["der Verkäufer / die Verkäuferin", "বিক্রয়কর্মী"], ["reisen", "ভ্রমণ করা"], ["jetzt", "এখন"]],
    decoy: "die Ferien",
    media: [A("1.08", "Kapitel 2 · Aufgabe 1c", "14823toc19868"), A("1.09", "Kapitel 2 · Aufgabe 1c", "14824toc19869"), A("1.10", "Kapitel 2 · Aufgabe 1c", "14825toc19870"), A("1.11", "Kapitel 2 · Aufgabe 1c", "14826toc19871"), A("1.12", "Kapitel 2 · Aufgabe 1c", "14827toc19872"), H("Kapitel 2 · Aufgabe 1c", "1867toc19766")],
    game2: { type: "listen", title: "🎧 শুনে বাছো: স্কুলের পর কী?", instruction: "🔊 বাক্য শুনে ঠিক তথ্য বাছো।", items: [
      { say: "Nach der Schule habe ich ein Praktikum bei einer Zeitung gemacht.", q: "সে স্কুলের পর কী করেছে?", options: ["সংবাদপত্রে ইন্টার্নশিপ", "বিশ্ববিদ্যালয়ে পড়া শুরু", "বিদেশ ভ্রমণ"], answer: 0 },
      { say: "Jetzt studiere ich Medizin in Berlin.", q: "সে এখন কী পড়ে?", options: ["ইনফরমেটিক্স", "চিকিৎসাবিদ্যা", "গ্রাফিক ডিজাইন"], answer: 1 },
      { say: "Zuerst bin ich ein Jahr durch Asien gereist.", q: "সে প্রথমে কী করেছে?", options: ["চাকরি করেছে", "এক বছর এশিয়া ঘুরেছে", "বিয়ে করেছে"], answer: 1 },
      { say: "Heute arbeite ich als Verkäufer in einem Supermarkt.", q: "সে এখন কোথায় কাজ করে?", options: ["হাসপাতালে", "হোটেলে", "সুপারমার্কেটে"], answer: 2 }] },
    practice: [{ q: "‘nach der Schule’ মানে?", options: ["স্কুলের আগে", "স্কুলের পর", "স্কুলে"], answer: 1 }],
    canDo: ["শুনে profile পূরণ করতে পারি", "তখন আর এখন আলাদা করতে পারি"]
  }),
  L2("2", 19, "Interview করো — তোমার স্কুলজীবন", {
    skill: "speak", topic: "স্কুল নিয়ে interview",
    goal: "স্কুল নিয়ে প্রশ্ন করে উত্তর note করে ক্লাসে বলতে পারবে।",
    scene: "দুজন মুখোমুখি, একজনের হাতে প্রশ্নের খাতা।",
    explain: "Interview-এর প্রশ্ন Perfekt-এ: Wo bist du zur Schule gegangen? Wann hast du die Schule abgeschlossen? Was hast du nach der Schule gemacht? Was machst du jetzt? উত্তর note করে অন্যের কথা বলতে er/sie: Er ist in Dhaka zur Schule gegangen. Dann hat er …",
    dialogue: [["Karim", "Wo bist du zur Schule gegangen?", "কোথায় স্কুলে গেছ?"], ["Sofia", "In meiner Heimatstadt. Ich habe die Schule 2020 abgeschlossen.", "নিজের শহরে। ২০২০-এ স্কুল শেষ করেছি।"], ["Karim", "Was hast du danach gemacht?", "তারপর কী করেছ?"], ["Sofia", "Ich habe gearbeitet und Deutsch gelernt.", "কাজ করেছি আর জার্মান শিখেছি।"]],
    examples: [["Wann hast du die Schule abgeschlossen?", "কবে স্কুল শেষ করেছ?"], ["Nach der Schule habe ich eine Reise gemacht.", "স্কুলের পর ভ্রমণ করেছি।"], ["Jetzt lerne ich Deutsch.", "এখন জার্মান শিখছি।"], ["Er ist in einer kleinen Stadt zur Schule gegangen.", "সে ছোট শহরে স্কুলে গেছে।"]],
    words: [["abschließen", "শেষ করা (স্কুল)"], ["der Schulabschluss", "স্কুল শেষের সনদ"], ["danach", "তারপর"], ["die Heimatstadt", "নিজের শহর"], ["zur Schule gehen", "স্কুলে যাওয়া"], ["arbeiten", "কাজ করা"]],
    decoy: "die Pause",
    media: [LK("Onlineübung 1", 2, "Kapitel 2 · Aufgabe 2", "13806097154705341370")],
    game2: { type: "speak", title: "🗣️ Interview", instruction: "প্রশ্নগুলো জোরে বলো, নিজের উত্তরও দাও।", items: ["Wo bist du zur Schule gegangen?", "Wann hast du die Schule abgeschlossen?", "Was hast du nach der Schule gemacht?", "Was machst du jetzt?"], checklist: ["চারটা প্রশ্ন বলেছি", "Perfekt-এ উত্তর দিয়েছি", "অন্যের কথা er/sie দিয়ে বলতে পারি"] },
    practice: [{ q: "‘স্কুল শেষ করেছি’ কোনটি?", options: ["Ich habe die Schule abgeschlossen.", "Ich bin die Schule abgeschlossen.", "Ich habe die Schule abschließe."], answer: 0 }],
    canDo: ["স্কুল নিয়ে interview করতে পারি", "অন্যের উত্তর রিপোর্ট করতে পারি"]
  }),
  L2("3a", 20, "স্কুলের স্মৃতি পড়ো — কোন লেখা কার জবাব?", {
    skill: "read", topic: "স্কুলের স্মৃতির লেখা",
    goal: "ছোট স্মৃতির লেখা পড়ে কোনটা কোনটার জবাব মেলাতে পারবে।",
    scene: "কম্পিউটারের পর্দায় স্কুলের পুরনো ছাত্রদের লেখা, প্রতিটার পাশে ছবি।",
    explain: "স্মৃতির লেখায় অতীতের দুই ধরন মেশানো থাকে: war/hatte (ছিল) আর musste/konnte/wollte (modalverb-এর অতীত)। মেলানোর সময় বিষয় খোঁজো: একই শিক্ষক, একই সমস্যা (ভোরে ওঠা), একই ভালো লাগা (বন্ধু, ছুটি)। মূল শব্দ মিললেই জোড়া পাওয়া যায়।",
    dialogue: [["Mina", "In der Schule musste ich jeden Tag früh aufstehen.", "স্কুলে প্রতিদিন ভোরে উঠতে হতো।"], ["Omar", "Ich auch! Und ich musste mit dem Bus fahren.", "আমাকেও! আর বাসে যেতে হতো।"], ["Mina", "Aber die Ferien waren toll.", "কিন্তু ছুটিগুলো দারুণ ছিল।"], ["Omar", "Ja, wir konnten lange schlafen.", "হ্যাঁ, অনেকক্ষণ ঘুমাতে পারতাম।"]],
    examples: [["Ich wollte immer erwachsen sein.", "সবসময় বড় হতে চাইতাম।"], ["Wir hatten sechs Wochen Sommerferien.", "আমাদের ছয় সপ্তাহ গ্রীষ্মের ছুটি ছিল।"], ["Die Lehrerin war sehr streng.", "শিক্ষিকা খুব কড়া ছিলেন।"], ["Ich hatte viele Freunde.", "আমার অনেক বন্ধু ছিল।"]],
    words: [["die Erinnerung", "স্মৃতি"], ["streng", "কড়া"], ["die Ferien", "ছুটি"], ["erwachsen", "প্রাপ্তবয়স্ক"], ["früh", "ভোরে/তাড়াতাড়ি"], ["der Lehrer / die Lehrerin", "শিক্ষক/শিক্ষিকা"]],
    decoy: "der Beruf",
    practice: [{ q: "‘Die Lehrerin war streng’ মানে?", options: ["শিক্ষিকা ভালো ছিলেন", "শিক্ষিকা কড়া ছিলেন", "শিক্ষিকা নতুন ছিলেন"], answer: 1 }],
    canDo: ["স্মৃতির লেখা পড়ে জোড়া মেলাতে পারি", "war/hatte চিনি"]
  }),
  L2("3b", 20, "Modalverb অতীতে — musste, konnte, wollte", {
    skill: "grammar", topic: "Modalverb-এর Präteritum",
    goal: "লেখায় modalverb-এর অতীত রূপ চিনতে পারবে।",
    scene: "লেখার মধ্যে musste, konnte, wollte শব্দগুলো রঙিন দাগে চিহ্নিত।",
    explain: "Modalverb-এর অতীত Perfekt দিয়ে নয়, এক শব্দেই হয় (Präteritum): müssen → musste, können → konnte, wollen → wollte, dürfen → durfte, sollen → sollte। খেয়াল করো ö/ü চলে যায়: können → konnte (könnte নয়, ওটা অন্য অর্থ)। বাক্যে modalverb দ্বিতীয় জায়গায়, মূল verb infinitive হয়ে শেষে: Ich musste früh aufstehen. Wir konnten lange schlafen.",
    dialogue: [["Yusuf", "Mussten Sie in der Schule eine Uniform tragen?", "স্কুলে ইউনিফর্ম পরতে হতো?"], ["Rita", "Ja, wir mussten eine Uniform tragen.", "হ্যাঁ, পরতে হতো।"], ["Yusuf", "Durften Sie das Handy benutzen?", "ফোন ব্যবহার করা যেত?"], ["Rita", "Nein, das durften wir nicht.", "না, যেত না।"]],
    examples: [["Ich musste viele Hausaufgaben machen.", "অনেক বাড়ির কাজ করতে হতো।"], ["Sie konnte gut Englisch sprechen.", "সে ভালো ইংরেজি বলতে পারত।"], ["Wir wollten immer Fußball spielen.", "আমরা সবসময় ফুটবল খেলতে চাইতাম।"], ["Man durfte keine Fehler machen.", "ভুল করা যেত না।"]],
    words: [["müssen → musste", "করতে হতো"], ["können → konnte", "পারত"], ["wollen → wollte", "চাইত"], ["dürfen → durfte", "অনুমতি ছিল"], ["sollen → sollte", "করার কথা ছিল"], ["die Hausaufgaben", "বাড়ির কাজ"]],
    decoy: "möchten",
    game2: { type: "mark", title: "☑️ Mark করো: কোনগুলো অতীতের modalverb?", instruction: "Präteritum রূপে tick দাও।", options: ["musste", "muss", "konnte", "will", "wollte", "darf", "durfte", "sollte"], answers: [0, 2, 4, 7] },
    practice: [{ q: "‘können’-এর অতীত কোনটি?", options: ["könnte", "konnte", "gekonnt"], answer: 1 }],
    canDo: ["পাঁচ modalverb-এর অতীত চিনি", "infinitive শেষে রাখি"]
  }),
  L2("3c", 20, "Modalverb টেবিল বানাও — সব রূপ", {
    skill: "grammar", topic: "Modalverb-এর সব রূপ",
    goal: "müssen, können, wollen, dürfen, sollen-এর অতীতের সব রূপ (ich–Sie) বানাতে পারবে।",
    scene: "বোর্ডে টেবিল: সারিতে মানুষ, কলামে modalverb।",
    explain: "রূপ বানানো সহজ: মূল অংশ + ending। ich/er/sie একই: ich musste, er musste। du: musstest, wir/sie: mussten, ihr: musstet। একই pattern সবার: konnte/konntest/konnten, wollte/wolltest/wollten, durfte/durftest/durften, sollte/solltest/sollten। war আর hatte-ও একইভাবে: ich war, du warst, wir waren; ich hatte, du hattest, wir hatten।",
    dialogue: [["Emil", "Wie heißt es: „wir müssen“ in der Vergangenheit?", "‘wir müssen’-এর অতীত কী?"], ["Hanna", "„Wir mussten.“ Und „ihr könnt“ heißt „ihr konntet“.", "‘Wir mussten’। আর ‘ihr könnt’ হলো ‘ihr konntet’।"], ["Emil", "Und „du willst“?", "আর ‘du willst’?"], ["Hanna", "„Du wolltest.“", "‘Du wolltest’।"]],
    examples: [["Wir mussten jeden Tag lernen.", "প্রতিদিন পড়তে হতো।"], ["Ihr konntet lange schlafen.", "তোমরা অনেকক্ষণ ঘুমাতে পারতে।"], ["Sie wollten nach Hause gehen.", "তারা বাড়ি যেতে চাইত।"], ["Du durftest nicht zu spät kommen.", "তোমার দেরি করা যেত না।"]],
    words: [["die Vergangenheit", "অতীত"], ["war", "ছিল (sein-এর অতীত)"], ["hatte", "ছিল (haben-এর অতীত)"], ["die Tabelle", "টেবিল"], ["jeden Tag", "প্রতিদিন"], ["zu spät", "দেরি করে"]],
    decoy: "die Zukunft",
    media: [LK("Onlineübung 2", 2, "Kapitel 2 · Aufgabe 3c", "15845401025703708152")],
    game2: { type: "table", title: "📋 Modalverb অতীত টেবিল", instruction: "ঠিক রূপ লেখো।", columns: ["", "müssen", "können", "wollen"], rows: [{ label: "ich", cells: ["musste", "konnte", "wollte"] }, { label: "du", cells: ["musstest", "konntest", "wolltest"] }, { label: "wir", cells: ["mussten", "konnten", "wollten"] }, { label: "ihr", cells: ["musstet", "konntet", "wolltet"] }] },
    practice: [{ q: "‘ihr dürft’-এর অতীত?", options: ["ihr durftet", "ihr dürftet", "ihr durften"], answer: 0 }, { q: "‘wir sind’-এর অতীত?", options: ["wir waren", "wir sind gewesen nur", "wir wart"], answer: 0 }],
    canDo: ["modalverb-এর সব অতীত রূপ বানাতে পারি", "war/hatte ব্যবহার করতে পারি"]
  }),
  L2("4a", 21, "স্কুল নিয়ে প্রশ্ন বানাও — অতীতের modalverb", {
    skill: "write", topic: "স্কুলের প্রশ্ন",
    goal: "Musste st du…? / Konntest du…? জাতীয় প্রশ্ন বানাতে পারবে।",
    scene: "খাতায় প্রশ্নের শুরু: Was…? Wann…? Wie lange…? পাশে বিষয়ের তালিকা।",
    explain: "প্রশ্নে modalverb আগে: Musstest du viele Hausaufgaben machen? Konntest du am Wochenende Sport machen? Durftest du Freunde treffen? Wolltest du …? বিষয়: Schuluniform tragen, Handy benutzen, Fächer wählen, in der Schule essen। Wie lange musstest du lernen? — সময় জানতে Wie lange।",
    dialogue: [["Arif", "Musstest du eine Schuluniform tragen?", "ইউনিফর্ম পরতে হতো?"], ["Nadia", "Ja, jeden Tag. Und du?", "হ্যাঁ, প্রতিদিন। তুমি?"], ["Arif", "Nein, ich konnte meine Kleidung selbst wählen.", "না, নিজের পোশাক নিজে বাছতে পারতাম।"], ["Nadia", "Durftest du das Handy in der Schule benutzen?", "স্কুলে ফোন ব্যবহার করা যেত?"], ["Arif", "Nein, das war verboten.", "না, নিষেধ ছিল।"]],
    examples: [["Wie lange musstest du Hausaufgaben machen?", "কতক্ষণ বাড়ির কাজ করতে হতো?"], ["Konntest du Fächer selbst wählen?", "বিষয় নিজে বাছতে পারতে?"], ["Wolltest du Lehrer werden?", "শিক্ষক হতে চাইতে?"], ["Musztet ihr am Nachmittag in der Schule sein?", "বিকেলে স্কুলে থাকতে হতো?"]],
    words: [["die Schuluniform", "স্কুল ইউনিফর্ম"], ["wählen", "বাছাই করা"], ["das Fach / die Fächer", "বিষয়"], ["benutzen", "ব্যবহার করা"], ["die Kleidung", "পোশাক"], ["selbst", "নিজে"]],
    decoy: "der Stundenplan",
    media: [LK("Onlineübung 3", 2, "Kapitel 2 · Aufgabe 4a", "6802491665547026852")],
    game2: { type: "write", title: "✍️ আমার পাঁচ প্রশ্ন", instruction: "স্কুল নিয়ে অতীতের modalverb দিয়ে পাঁচটা প্রশ্ন লেখো।", placeholder: "Musstest du …?\nKonntest du …?\nDurftest du …?\nWolltest du …?\nWie lange musstest du …?", sample: "Musstest du früh aufstehen? Konntest du Sport machen? Durftest du das Handy benutzen? Wolltest du Lehrer werden? Wie lange musstest du lernen?" },
    practice: [{ q: "ঠিক প্রশ্ন কোনটি?", options: ["Du musstest Hausaufgaben machen?", "Musstest du Hausaufgaben machen?", "Musstest Hausaufgaben du machen?"], answer: 1 }],
    canDo: ["অতীতের modalverb দিয়ে প্রশ্ন বানাতে পারি", "স্কুলের বিষয় নিয়ে প্রশ্ন করতে পারি"]
  }),
  L2("4b", 21, "শুনে অবাক হও — প্রশ্ন করে রিপোর্ট করো", {
    skill: "listen", topic: "অবাক হওয়ার বাক্য",
    goal: "প্রশ্ন করে উত্তর note করে অন্যের কথা বলতে ও অবাক হওয়ার বাক্য ব্যবহার করতে পারবে।",
    scene: "ক্লাসে সবাই ঘুরে ঘুরে প্রশ্ন করছে, কেউ অবাক হয়ে মুখে হাত দিচ্ছে।",
    explain: "অবাক হলে: Echt? Ehrlich? Ach, nee! Ach, komm! রিপোর্ট করতে নাম + musste/konnte: Nadia musste nicht viele Hausaufgaben machen. খেয়াল করো nicht-এর জায়গা: musste nicht … machen।",
    dialogue: [["Karim", "Musstest du am Wochenende lernen?", "সপ্তাহান্তে পড়তে হতো?"], ["Sofia", "Ja, jeden Samstag!", "হ্যাঁ, প্রতি শনিবার!"], ["Karim", "Echt? Das ist viel!", "সত্যি? এটা অনেক!"], ["Sofia", "Und du? Konntest du lange schlafen?", "তুমি? অনেকক্ষণ ঘুমাতে পারতে?"], ["Karim", "Ja, am Sonntag immer.", "হ্যাঁ, রবিবারে সবসময়।"]],
    examples: [["Echt? Das überrascht mich.", "সত্যি? এটা আমাকে অবাক করে।"], ["Ach, nee! Wirklich?", "আরে না! সত্যিই?"], ["Sie musste nicht früh aufstehen.", "তাকে ভোরে উঠতে হতো না।"], ["Er konnte gut Fußball spielen.", "সে ভালো ফুটবল খেলতে পারত।"]],
    words: [["echt", "সত্যি?/আসল"], ["ehrlich", "সত্যি বলতে"], ["überraschen", "অবাক করা"], ["wirklich", "সত্যিই"], ["das Wochenende", "সপ্তাহান্ত"], ["lange schlafen", "অনেকক্ষণ ঘুমানো"]],
    decoy: "langweilig",
    media: [A("1.13", "Kapitel 2 · Aufgabe 4b, c", "14828toc19873")],
    game2: { type: "listen", title: "🎧 শুনে বাছো: স্কুলে কেমন ছিল?", instruction: "🔊 বাক্য শুনে ঠিক তথ্য বাছো।", items: [
      { say: "Ich musste jeden Tag um sechs Uhr aufstehen.", q: "তাকে কয়টায় উঠতে হতো?", options: ["ছয়টায়", "সাতটায়", "আটটায়"], answer: 0 },
      { say: "Wir durften in der Pause Fußball spielen.", q: "বিরতিতে কী করা যেত?", options: ["ফোন ব্যবহার", "ফুটবল খেলা", "বাড়ি যাওয়া"], answer: 1 },
      { say: "Sie konnte sehr gut Mathe, aber Englisch war schwer.", q: "কোন বিষয় কঠিন ছিল?", options: ["গণিত", "ইংরেজি", "খেলা"], answer: 1 },
      { say: "Am Wochenende mussten wir nicht lernen.", q: "সপ্তাহান্তে কী করতে হতো না?", options: ["পড়তে হতো না", "খেলতে হতো না", "ঘুমাতে হতো না"], answer: 0 }] },
    practice: [{ q: "অবাক হওয়ার বাক্য কোনটি?", options: ["Echt?", "Genau.", "Vielleicht."], answer: 0 }],
    canDo: ["প্রশ্ন করে রিপোর্ট করতে পারি", "অবাক হওয়ার বাক্য জানি"]
  }),
  L2("5a", 21, "নিজের স্কুলজীবন লেখো — ভালো ও খারাপ", {
    skill: "write", topic: "নিজের স্কুলজীবনের লেখা",
    goal: "একটা বিষয় বেছে স্কুলজীবন নিয়ে ছোট লেখা লিখতে পারবে।",
    scene: "খাতায় লেখা শুরু, পাশে বিষয়ের তালিকা: বাড়ির কাজ, পোশাক, বিষয়, খেলা, বন্ধু।",
    explain: "বিষয় বাছো: Hausaufgaben, Fächer, Sport, Freunde, Lehrer, Noten, Klassenfahrten। কাঠামো: Ich war in der … Das war super/schwer. Dort habe ich … Wir mussten … Wir konnten … ভালো আর খারাপ দুই দিকই লিখলে লেখা জীবন্ত হয়।",
    dialogue: [["Hanna", "Was war in deiner Schule schön?", "তোমার স্কুলে কী সুন্দর ছিল?"], ["Omar", "Ich war in der Fußballmannschaft. Das war super.", "ফুটবল দলে ছিলাম। দারুণ ছিল।"], ["Hanna", "Und was war nicht so schön?", "আর কী তেমন ভালো ছিল না?"], ["Omar", "Wir mussten jeden Tag viele Hausaufgaben machen.", "প্রতিদিন অনেক বাড়ির কাজ করতে হতো।"]],
    examples: [["Ich war in der Theatergruppe.", "নাটকের দলে ছিলাম।"], ["Dort habe ich viele Freunde gefunden.", "সেখানে অনেক বন্ধু পেয়েছি।"], ["Die Klassenfahrt war toll.", "শিক্ষাসফর দারুণ ছিল।"], ["Mathe war für mich schwer.", "গণিত আমার জন্য কঠিন ছিল।"]],
    words: [["die Mannschaft", "দল (খেলার)"], ["die Klassenfahrt", "শিক্ষাসফর"], ["die Note", "নম্বর"], ["das Projekt", "প্রকল্প"], ["schwer", "কঠিন"], ["toll", "দারুণ"]],
    decoy: "der Beruf",
    media: [V("Video 04–05", "Kapitel 2 · Aufgabe 5a", "953toc19808")],
    game2: { type: "write", title: "✍️ আমার স্কুলজীবন", instruction: "একটা বিষয় বেছে ৫–৬ বাক্য লেখো: ভালো দিক, খারাপ দিক।", placeholder: "Ich war …\nDas war …\nWir mussten …\nWir konnten …", sample: "Ich war in der Fußballmannschaft. Das war super. Wir konnten jeden Freitag spielen. Aber wir mussten auch viel lernen. Mathe war schwer." },
    practice: [{ q: "‘Das war super’ মানে?", options: ["খারাপ ছিল", "দারুণ ছিল", "কঠিন ছিল"], answer: 1 }],
    canDo: ["স্কুলজীবন নিয়ে লিখতে পারি", "ভালো-খারাপ দুই দিক বলতে পারি"]
  }),
  L2("5b", 21, "মন্তব্য লেখো — অন্যের লেখায় জবাব", {
    skill: "write", topic: "মন্তব্য লেখা",
    goal: "অন্যের লেখা পড়ে মানানসই মন্তব্য লিখতে পারবে।",
    scene: "টেবিলে অনেক লেখা ছড়ানো, একজন একটা তুলে পড়ছে আর মন্তব্য লিখছে।",
    explain: "মন্তব্যের বাক্য: Das kann ich gut verstehen. Ich habe auch … Das war bei mir auch so / nicht so. Das kenne ich gut. Das ist interessant, denn ich … Das überrascht mich, weil … খেয়াল করো denn-এর পরে verb দ্বিতীয় জায়গায় (denn ich habe …), কিন্তু weil-এর পরে verb শেষে (weil ich … habe)।",
    dialogue: [["Mina", "Ich habe deinen Text gelesen. Das kann ich gut verstehen.", "তোমার লেখা পড়েছি। ভালো বুঝতে পারছি।"], ["Yusuf", "Wirklich? War es bei dir auch so?", "সত্যি? তোমার ক্ষেত্রেও এমন ছিল?"], ["Mina", "Ja, ich musste auch jeden Tag früh aufstehen.", "হ্যাঁ, আমাকেও প্রতিদিন ভোরে উঠতে হতো।"], ["Yusuf", "Das überrascht mich, weil du jetzt lange schläfst!", "অবাক হচ্ছি, কারণ এখন অনেকক্ষণ ঘুমাও!"]],
    examples: [["Das war bei mir auch so.", "আমার ক্ষেত্রেও এমন ছিল।"], ["Das kenne ich gut.", "এটা আমি ভালো চিনি।"], ["Das ist lustig!", "এটা মজার!"], ["Das ist interessant, denn ich hatte keine Uniform.", "মজার, কারণ আমার ইউনিফর্ম ছিল না।"]],
    words: [["der Kommentar", "মন্তব্য"], ["verstehen", "বোঝা"], ["denn", "কারণ (verb দ্বিতীয় জায়গায়)"], ["lustig", "মজার"], ["schrecklich", "ভয়ংকর/খুব খারাপ"], ["bei mir", "আমার ক্ষেত্রে"]],
    decoy: "der Brief",
    game2: { type: "write", title: "✍️ মন্তব্য লেখো", instruction: "একটা লেখা কল্পনা করে ৩ বাক্যের মন্তব্য লেখো।", placeholder: "Das kann ich gut verstehen. Ich habe auch …\nDas war bei mir …\nDas überrascht mich, weil …", sample: "Das kann ich gut verstehen. Ich musste auch früh aufstehen. Das war bei mir auch so. Aber die Ferien waren toll!" },
    practice: [{ q: "কোনটি ঠিক?", options: ["…, denn ich müde war.", "…, denn ich war müde.", "…, denn war ich müde."], answer: 1 }],
    canDo: ["মন্তব্য লিখতে পারি", "denn আর weil-এর পার্থক্য জানি"]
  }),
  L2("6a", 21, "উচ্চারণ: e — See নাকি danke?", {
    skill: "pronounce", topic: "e ধ্বনি",
    goal: "e-এর দুই উচ্চারণ (লম্বা স্পষ্ট বনাম হালকা অস্পষ্ট) শুনে আলাদা করতে পারবে।",
    scene: "দুইটা শব্দ কার্ড: See আর danke, e অক্ষরে রঙিন দাগ।",
    explain: "জার্মানে e কখনো লম্বা ও স্পষ্ট: See, Weg, sehr, Idee। আবার শব্দের শেষে আর be-/ge- অংশে e হালকা, প্রায় শোনাই যায় না: danke, Schule, heute, Geschichte, Beruf (be- হালকা), Gespräch (ge- হালকা)। শেষের e বাংলার ‘এ’ নয়, অনেক হালকা — মুখ প্রায় বন্ধ রেখে ছোট্ট ধ্বনি।",
    dialogue: [["Rita", "Wie spricht man „Schule“?", "‘Schule’ কীভাবে উচ্চারণ করে?"], ["Emil", "Das e am Ende ist ganz leicht: Schule.", "শেষের e একদম হালকা।"], ["Rita", "Und „See“?", "আর ‘See’?"], ["Emil", "Das e ist lang und klar: See.", "e লম্বা আর স্পষ্ট।"]],
    examples: [["Die Schule ist in der Nähe.", "স্কুল কাছে।"], ["Heute habe ich eine Idee.", "আজ আমার একটা ধারণা আছে।"], ["Der Weg ist lang.", "পথটা লম্বা।"], ["Vielen Dank für das Gespräch.", "কথোপকথনের জন্য ধন্যবাদ।"]],
    words: [["die Idee", "ধারণা"], ["der Weg", "পথ"], ["das Gespräch", "কথোপকথন"], ["die Geschichte", "গল্প/ইতিহাস"], ["heute", "আজ"], ["sehr", "খুব"]],
    decoy: "das Buch",
    media: [A("1.14", "Kapitel 2 · Aufgabe 6a", "14829toc19874"), V("P-Clip 01", "Kapitel 2 · Aufgabe 6a", "973toc19828")],
    game2: { type: "mark", title: "☑️ Mark করো: শেষে/অংশে e হালকা কোনগুলোতে?", instruction: "হালকা e-ওয়ালা শব্দে tick দাও।", options: ["Schule", "See", "danke", "Weg", "heute", "Idee", "Geschichte", "sehr"], answers: [0, 2, 4, 6] },
    practice: [{ q: "শব্দের শেষের e কেমন?", options: ["লম্বা স্পষ্ট", "হালকা অস্পষ্ট", "উচ্চারণ হয় না"], answer: 1 }],
    canDo: ["e-এর দুই উচ্চারণ আলাদা করতে পারি", "শেষের e হালকা বলতে পারি"]
  }),
  L2("6b", 21, "বাক্য জোরে পড়ো — শুনে check করো", {
    skill: "pronounce", topic: "বাক্যে e উচ্চারণ",
    goal: "বাক্যের মধ্যে e-এর হালকা/স্পষ্ট উচ্চারণ ঠিক রাখতে পারবে।",
    scene: "খাতায় তিনটা বাক্য, পাশে হেডফোনের ছবি।",
    explain: "বাক্যে দুর্বল অংশগুলো হালকা হয়: durfte, meine, Freunde, besuchen — শেষের e প্রায় মিলিয়ে যায়। জোর পড়ে মূল শব্দে: SCHUle, FREUNde, WOchenende। আগে নিজে পড়ো, তারপর শুনে মেলাও কোথায় পার্থক্য।",
    dialogue: [["Hanna", "Nach der Schule durfte ich meine Freunde besuchen.", "স্কুলের পর বন্ধুদের কাছে যেতে পারতাম।"], ["Karim", "Ich habe am Nachmittag viele Kurse gemacht.", "বিকেলে অনেক কোর্স করেছি।"], ["Hanna", "Ich musste auch am Wochenende lernen.", "সপ্তাহান্তেও পড়তে হতো।"], ["Karim", "Das war bestimmt anstrengend.", "নিশ্চয়ই ক্লান্তিকর ছিল।"]],
    examples: [["Meine Freunde wohnen in der Nähe.", "বন্ধুরা কাছে থাকে।"], ["Die Geschichte ist interessant.", "গল্পটা মজার।"], ["Heute gehe ich zur Schule.", "আজ স্কুলে যাচ্ছি।"], ["Der Beruf macht mir Spaß.", "পেশাটা ভালো লাগে।"]],
    words: [["der Nachmittag", "বিকেল"], ["das Wochenende", "সপ্তাহান্ত"], ["anstrengend", "ক্লান্তিকর"], ["bestimmt", "নিশ্চয়ই"], ["die Nähe", "কাছে (in der Nähe)"], ["der Kurs", "কোর্স"]],
    decoy: "der Morgen",
    media: [A("1.15", "Kapitel 2 · Aufgabe 6b", "14830toc19875")],
    game2: { type: "speak", title: "🗣️ জোরে পড়ো", instruction: "বাক্যগুলো জোরে পড়ো, শেষের e হালকা রাখো।", items: ["Nach der Schule durfte ich meine Freunde besuchen.", "Ich habe am Nachmittag viele Kurse gemacht.", "Ich musste auch am Wochenende lernen."], checklist: ["শেষের e হালকা বলেছি", "মূল শব্দে জোর দিয়েছি", "শুনে মিলিয়ে দেখেছি"] },
    practice: [{ q: "‘Freunde’-তে জোর কোথায়?", options: ["শেষের e-তে", "FREUN- অংশে", "সমান"], answer: 1 }],
    canDo: ["বাক্যে হালকা e বলতে পারি", "শুনে নিজের উচ্চারণ check করতে পারি"]
  }),
  L2("7a", 22, "ছবি ও শব্দ মেলাও — স্কুলের পরের পথ", {
    skill: "read", topic: "FSJ, Ausbildung, Studium",
    goal: "FSJ, Ausbildung, Studium-এর ছবি ও কাজের শব্দ মেলাতে পারবে।",
    scene: "তিনটা ছবি: হুইলচেয়ারে মানুষকে সাহায্য, বাগানে কাজ, লাইব্রেরিতে পড়া।",
    explain: "স্কুলের পর তিনটা বড় পথ: FSJ (Freiwilliges Soziales Jahr — এক বছর সমাজসেবামূলক কাজ, যেমন হাসপাতালে সাহায্য), Ausbildung (পেশা শেখা, যেমন Gärtner/in), Studium (বিশ্ববিদ্যালয়, যেমন Jura)। শব্দ: Menschen betreuen (মানুষের যত্ন নেওয়া), Geld verdienen (টাকা আয়), Vorlesungen besuchen (লেকচারে যাওয়া), jemandem helfen (কাউকে সাহায্য করা)।",
    dialogue: [["Sofia", "Was macht sie da?", "সে ওখানে কী করছে?"], ["Arif", "Sie macht ein FSJ und betreut Menschen mit Behinderung.", "FSJ করছে, প্রতিবন্ধী মানুষের যত্ন নিচ্ছে।"], ["Sofia", "Und er?", "আর সে?"], ["Arif", "Er macht eine Ausbildung zum Gärtner.", "মালী হওয়ার Ausbildung করছে।"], ["Sofia", "Sie studiert Jura und lernt in der Bibliothek.", "সে আইন পড়ে, লাইব্রেরিতে পড়াশোনা করে।"]],
    examples: [["Ein FSJ dauert ein Jahr.", "FSJ এক বছর চলে।"], ["In der Ausbildung lernt man einen Beruf.", "Ausbildung-এ পেশা শেখা যায়।"], ["An der Universität besucht man Vorlesungen.", "বিশ্ববিদ্যালয়ে লেকচারে যেতে হয়।"], ["Sie hilft einer Familie mit einem Kind.", "সে বাচ্চাসহ এক পরিবারকে সাহায্য করে।"]],
    words: [["das FSJ", "এক বছরের সমাজসেবা"], ["betreuen", "যত্ন নেওয়া"], ["die Behinderung", "প্রতিবন্ধিতা"], ["die Vorlesung", "বিশ্ববিদ্যালয়ের লেকচার"], ["Geld verdienen", "টাকা আয় করা"], ["die Bibliothek", "লাইব্রেরি"]],
    decoy: "die Prüfung",
    practice: [{ q: "FSJ মানে কী?", options: ["এক বছরের সমাজসেবামূলক কাজ", "বিশ্ববিদ্যালয়ের ডিগ্রি", "স্কুলের পরীক্ষা"], answer: 0 }],
    canDo: ["তিনটা পথ আলাদা করতে পারি", "কাজের শব্দ ছবির সঙ্গে মেলাতে পারি"]
  }),
  L2("7b", 22, "Radio শুনে বাছো — স্কুল শেষ, এখন কী?", {
    skill: "listen", topic: "radio অনুষ্ঠান",
    goal: "radio শুনে কে কী করছে ধরতে ও ঠিক/ভুল যাচাই করতে পারবে।",
    scene: "রেডিওর পাশে তিনজনের ছবি, খাতায় ঠিক/ভুলের ঘর।",
    explain: "Radio শোনার আগে ছবি দেখে অনুমান করো কে কী করে। প্রথমবার নাম আর কাজ মেলাও, দ্বিতীয়বার বিস্তারিত: seit wann (কবে থেকে), wo (কোথায়), warum (কেন)। seit + সময়: Seit einem Jahr bin ich fertig. খেয়াল করো seit-এর পরে Dativ: seit einem Jahr, seit zwei Jahren।",
    dialogue: [["Moderator", "Was machst du jetzt nach der Schule?", "স্কুলের পর এখন কী করছ?"], ["Mina", "Seit einem Jahr mache ich ein FSJ im Krankenhaus.", "এক বছর ধরে হাসপাতালে FSJ করছি।"], ["Moderator", "Und du?", "আর তুমি?"], ["Omar", "Ich studiere und wohne nicht mehr bei meinen Eltern.", "পড়াশোনা করি, বাবা-মায়ের সঙ্গে থাকি না।"]],
    examples: [["Seit zwei Jahren arbeite ich hier.", "দুই বছর ধরে এখানে কাজ করি।"], ["Sie wollte eine Pause vom Lernen haben.", "সে পড়াশোনা থেকে বিরতি চাইত।"], ["Meine Eltern zahlen meine Miete.", "বাবা-মা আমার ভাড়া দেন।"], ["Vor zwei Jahren habe ich meinen Job angefangen.", "দুই বছর আগে চাকরি শুরু করেছি।"]],
    words: [["seit", "থেকে (সময় ধরে)"], ["fertig sein", "শেষ হওয়া"], ["die Miete", "বাসা ভাড়া"], ["die Pause", "বিরতি"], ["anfangen", "শুরু করা"], ["zahlen", "টাকা দেওয়া"]],
    decoy: "der Urlaub",
    media: [A("1.16", "Kapitel 2 · Aufgabe 7b, c", "14831toc19876")],
    game2: { type: "listen", title: "🎧 শুনে বাছো: কে কী করে?", instruction: "🔊 বাক্য শুনে ঠিক তথ্য বাছো।", items: [
      { say: "Seit einem Jahr mache ich ein FSJ in einem Kindergarten.", q: "সে কোথায় FSJ করছে?", options: ["হাসপাতালে", "কিন্ডারগার্টেনে", "স্কুলে"], answer: 1 },
      { say: "Ich wollte nach der Schule eine Pause haben und reisen.", q: "সে স্কুলের পর কী চাইত?", options: ["সঙ্গে সঙ্গে চাকরি", "বিরতি আর ভ্রমণ", "আরও পড়াশোনা"], answer: 1 },
      { say: "Meine Eltern zahlen meine Miete, weil ich studiere.", q: "ভাড়া কে দেয়?", options: ["সে নিজে", "বাবা-মা", "বিশ্ববিদ্যালয়"], answer: 1 },
      { say: "Vor zwei Jahren habe ich meine Ausbildung angefangen.", q: "Ausbildung কবে শুরু করেছে?", options: ["এক বছর আগে", "দুই বছর আগে", "এই বছর"], answer: 1 }] },
    practice: [{ q: "‘Seit einem Jahr’ মানে?", options: ["এক বছর আগে", "এক বছর ধরে", "এক বছর পরে"], answer: 1 }],
    canDo: ["radio শুনে তথ্য ধরতে পারি", "seit + Dativ ব্যবহার করতে পারি"]
  }),
  L2("7d", 22, "Article টেবিল — Nominativ, Akkusativ, Dativ", {
    skill: "grammar", topic: "article-এর তিন রূপ",
    goal: "der/das/die, ein/kein/mein-এর Nominativ, Akkusativ, Dativ রূপ সাজাতে পারবে।",
    scene: "বোর্ডে বড় টেবিল: সারিতে der/das/die/plural, কলামে তিন case।",
    explain: "Article case অনুযায়ী বদলায়। Nominativ (কে/কী): der Job, das Jahr, die Schule, die Eltern। Akkusativ (কাকে/কী): den Job, das Jahr, die Schule, die Eltern — শুধু maskulin বদলায়! Dativ (কাকে/কার জন্য, mit/nach/bei-এর পরে): dem Job, dem Jahr, der Schule, den Eltern (plural-এ noun-এও -n: den Eltern, mit Freunden)। ein/kein/mein একই ending নেয়: einen/meinen Job, einem/meinem Jahr, einer/meiner Schule।",
    dialogue: [["Karim", "Heißt es „mit mein Freund“?", "‘mit mein Freund’ হয়?"], ["Sofia", "Nein, „mit meinem Freund“. Mit braucht Dativ.", "না, ‘mit meinem Freund’। mit-এর পরে Dativ।"], ["Karim", "Und „in der Schule“?", "আর ‘in der Schule’?"], ["Sofia", "Ja, die Schule wird zu der Schule im Dativ.", "হ্যাঁ, Dativ-এ die Schule হয়ে যায় der Schule।"]],
    examples: [["Ich sehe den Lehrer.", "শিক্ষককে দেখছি।"], ["Sie hilft der Lehrerin.", "শিক্ষিকাকে সাহায্য করছে।"], ["Wir fahren mit dem Bus.", "বাসে যাচ্ছি।"], ["Er wohnt bei seinen Eltern.", "সে বাবা-মায়ের সঙ্গে থাকে।"]],
    words: [["der Nominativ", "কর্তা রূপ"], ["der Akkusativ", "কর্ম রূপ"], ["der Dativ", "সম্প্রদান রূপ (mit/nach/bei-এর পরে)"], ["der Job", "চাকরি"], ["das Jahr", "বছর"], ["die Eltern", "বাবা-মা"]],
    decoy: "der Genitiv",
    media: [LK("Onlineübung 4", 2, "Kapitel 2 · Aufgabe 7d", "8051690526775880901")],
    game2: { type: "table", title: "📋 Article টেবিল", instruction: "ঠিক article লেখো।", columns: ["noun", "Nominativ", "Akkusativ", "Dativ"], rows: [{ label: "Job (der)", cells: ["der", "den", "dem"] }, { label: "Jahr (das)", cells: ["das", "das", "dem"] }, { label: "Schule (die)", cells: ["die", "die", "der"] }, { label: "Eltern (plural)", cells: ["die", "die", "den"] }] },
    practice: [{ q: "‘mit ___ Bus’ (der Bus)?", options: ["den", "dem", "der"], answer: 1 }, { q: "Akkusativ-এ কোনটি বদলায়?", options: ["শুধু maskulin", "শুধু feminin", "সবগুলো"], answer: 0 }],
    canDo: ["article টেবিল জানি", "mit-এর পরে Dativ ব্যবহার করি"]
  }),
  L2("7e", 22, "Mit wem…? — কার সঙ্গে করো?", {
    skill: "speak", topic: "mit + Dativ প্রশ্ন",
    goal: "Mit wem…? প্রশ্ন করে mit + Dativ-এ উত্তর দিতে পারবে।",
    scene: "চারজন টেবিলে কার্ড টেনে প্রশ্ন-উত্তর করছে।",
    explain: "কার সঙ্গে জানতে: Mit wem gehst du ins Kino? উত্তর: Mit meiner Freundin. Mit seinem Bruder. Possessivartikel Dativ-এ: mit meinem Freund (maskulin/neutrum), mit meiner Freundin (feminin), mit meinen Freunden (plural, noun-এ -n)। wem = কাকে/কার সঙ্গে (Dativ প্রশ্ন)।",
    dialogue: [["Hanna", "Mit wem gehst du ins Kino?", "কার সঙ্গে সিনেমায় যাও?"], ["Emil", "Mit meiner Schwester. Und du?", "বোনের সঙ্গে। তুমি?"], ["Hanna", "Mit meinen Freunden.", "বন্ধুদের সঙ্গে।"], ["Emil", "Mit wem lernst du Deutsch?", "কার সঙ্গে জার্মান শেখো?"], ["Hanna", "Mit meinem Bruder.", "ভাইয়ের সঙ্গে।"]],
    examples: [["Sie fährt mit ihrem Mann in Urlaub.", "স্বামীর সঙ্গে ছুটিতে যাচ্ছে।"], ["Er spielt mit seinen Kindern.", "বাচ্চাদের সঙ্গে খেলছে।"], ["Wir lernen mit unserer Lehrerin.", "শিক্ষিকার সঙ্গে শিখছি।"], ["Gehst du mit deinem Freund spazieren?", "বন্ধুর সঙ্গে হাঁটতে যাও?"]],
    words: [["mit wem", "কার সঙ্গে"], ["mein → meinem/meiner", "আমার (Dativ)"], ["dein → deinem/deiner", "তোমার (Dativ)"], ["ihr → ihrem/ihrer", "তার (মেয়ের, Dativ)"], ["unser → unserem/unserer", "আমাদের (Dativ)"], ["spazieren gehen", "হাঁটতে যাওয়া"]],
    decoy: "ohne wen",
    game2: { type: "fill", title: "✍️ mit + Dativ বসাও", instruction: "ঠিক ending লেখো।", items: [["Ich gehe mit mein___ Freund ins Kino.", "em"], ["Sie lernt mit ihr___ Schwester.", "er"], ["Wir spielen mit unser___ Freunden.", "en"], ["Er fährt mit sein___ Mutter in die Stadt.", "er"], ["Gehst du mit dein___ Bruder spazieren?", "em"]] },
    practice: [{ q: "‘বন্ধুদের সঙ্গে’ কোনটি?", options: ["mit meine Freunde", "mit meinen Freunden", "mit meiner Freunde"], answer: 1 }],
    canDo: ["Mit wem প্রশ্ন করতে পারি", "Possessivartikel Dativ-এ ব্যবহার করি"]
  }),
  L2("8b", 23, "শুনে বাছো — স্কুলের পর কী করা যায়?", {
    skill: "listen", topic: "স্কুলের পরের plan নিয়ে কথা",
    goal: "শুনে কে কী plan করছে, কে কোন মত দিচ্ছে ধরতে পারবে।",
    scene: "তিন বন্ধু ক্যাফেতে বসে ভবিষ্যৎ নিয়ে কথা বলছে।",
    explain: "Plan-এর কথা শুনতে modalverb আর möchte ধরো: Ich möchte eine Pause machen. Man kann eine Reise machen. মতামতের বাক্যও আসবে: Ich finde das gut. Das stimmt. শোনার আগে সম্ভাব্য plan-এর তালিকা ভাবো: Reise, Ausbildung, Studium, Sprachkurs, Job।",
    dialogue: [["Arif", "Was möchtest du nach dem Abschluss machen?", "সনদের পর কী করতে চাও?"], ["Nadia", "Ich möchte erst eine Reise machen und dann studieren.", "প্রথমে ভ্রমণ, তারপর পড়াশোনা।"], ["Karim", "Ich finde eine Pause nicht gut. Ich möchte gleich eine Ausbildung anfangen.", "বিরতি ভালো মনে করি না। সঙ্গে সঙ্গে Ausbildung শুরু করতে চাই।"], ["Nadia", "Das sehe ich anders. Eine Pause ist wichtig.", "আমি অন্যভাবে দেখি। বিরতি জরুরি।"]],
    examples: [["Man kann eine Weltreise machen.", "বিশ্বভ্রমণ করা যায়।"], ["Sie möchte gleich mit dem Studium anfangen.", "সে সঙ্গে সঙ্গে পড়াশোনা শুরু করতে চায়।"], ["Eine Pause finde ich gut.", "বিরতি ভালো মনে করি।"], ["Er möchte Berufserfahrung bekommen.", "সে পেশাগত অভিজ্ঞতা পেতে চায়।"]],
    words: [["der Abschluss", "সনদ/সমাপ্তি"], ["die Weltreise", "বিশ্বভ্রমণ"], ["die Erfahrung", "অভিজ্ঞতা"], ["gleich", "সঙ্গে সঙ্গে"], ["anfangen", "শুরু করা"], ["wichtig", "জরুরি"]],
    decoy: "die Prüfung",
    media: [A("1.17", "Kapitel 2 · Aufgabe 8b", "14832toc19877")],
    game2: { type: "listen", title: "🎧 শুনে বাছো: plan কী?", instruction: "🔊 বাক্য শুনে ঠিক তথ্য বাছো।", items: [
      { say: "Nach der Schule möchte ich ein Jahr reisen.", q: "সে কী করতে চায়?", options: ["এক বছর ভ্রমণ", "সঙ্গে সঙ্গে চাকরি", "আরও স্কুল"], answer: 0 },
      { say: "Ich finde eine Pause nicht gut, man verliert Zeit.", q: "তার মত কী?", options: ["বিরতি ভালো", "বিরতিতে সময় নষ্ট হয়", "ভ্রমণ দামি"], answer: 1 },
      { say: "Sie fängt im September ihre Ausbildung an.", q: "Ausbildung কবে শুরু?", options: ["জুনে", "সেপ্টেম্বরে", "জানুয়ারিতে"], answer: 1 },
      { say: "Er möchte einen Sprachkurs machen und neue Freunde finden.", q: "সে কেন ভাষা কোর্স করতে চায়?", options: ["নতুন বন্ধু পেতে", "টাকা আয় করতে", "বাড়িতে থাকতে"], answer: 0 }] },
    practice: [{ q: "‘gleich anfangen’ মানে?", options: ["দেরিতে শুরু", "সঙ্গে সঙ্গে শুরু", "শেষ করা"], answer: 1 }],
    canDo: ["শুনে plan ধরতে পারি", "মতামতের বাক্য চিনি"]
  }),
  L2("8c", 23, "মতামত বলো — একমত ও ভিন্নমত", {
    skill: "speak", topic: "মতামতের বাক্য",
    goal: "নিজের মতামত বলতে, একমত হতে ও ভিন্নমত দিতে পারবে।",
    scene: "বোর্ডে তিন ঘর: মতামত, একমত, ভিন্নমত — প্রতিটায় বাক্য।",
    explain: "মতামত: Ich finde das gut/schlecht/toll. Das ist meine Meinung. একমত: Das stimmt. Genau. Das ist eine super Idee. ভিন্নমত: Das stimmt nicht. Das sehe ich anders. So einfach ist das nicht. এই বাক্যগুলো মুখস্থ করে নিয়মিত ব্যবহার করো — প্রতিদিনের কথায় লাগে।",
    dialogue: [["Sofia", "Ich finde eine Reise nach der Schule toll.", "স্কুলের পর ভ্রমণ দারুণ মনে করি।"], ["Omar", "Das stimmt. Man sammelt Erfahrungen.", "ঠিক। অভিজ্ঞতা জমে।"], ["Yusuf", "Das sehe ich anders. Eine Reise ist teuer.", "আমি অন্যভাবে দেখি। ভ্রমণ দামি।"], ["Sofia", "So einfach ist das nicht. Man kann auch arbeiten und reisen.", "এত সহজ নয়। কাজ করেও ভ্রমণ করা যায়।"]],
    examples: [["Ich finde das wichtig.", "এটা জরুরি মনে করি।"], ["Genau, das ist richtig.", "ঠিক, এটা সঠিক।"], ["Das sehe ich anders.", "আমি অন্যভাবে দেখি।"], ["Das ist eine super Idee!", "দারুণ ধারণা!"]],
    words: [["die Meinung", "মতামত"], ["stimmen", "ঠিক হওয়া (Das stimmt)"], ["genau", "ঠিক তাই"], ["anders", "অন্যভাবে"], ["sammeln", "জমানো"], ["teuer", "দামি"]],
    decoy: "vielleicht",
    game2: { type: "mark", title: "☑️ Mark করো: কোনগুলো ভিন্নমত?", instruction: "ভিন্নমত বোঝায় এমন বাক্যে tick দাও।", options: ["Das stimmt.", "Das sehe ich anders.", "Genau!", "Das stimmt nicht.", "So einfach ist das nicht.", "Super Idee!"], answers: [1, 3, 4] },
    practice: [{ q: "একমত হওয়ার বাক্য কোনটি?", options: ["Das sehe ich anders.", "Genau, das stimmt.", "So einfach ist das nicht."], answer: 1 }],
    canDo: ["মতামত বলতে পারি", "একমত/ভিন্নমত দিতে পারি"]
  }),
  L2("9a", 23, "তিনটা plan নিয়ে আলোচনা করো", {
    skill: "speak", topic: "plan-এর ভালো-খারাপ",
    goal: "ভাষা কোর্স, বিশ্বভ্রমণ, Ausbildung — তিন plan-এর ভালো-খারাপ দিক নিয়ে কথা বলতে পারবে।",
    scene: "তিনটা কার্ড টেবিলে, প্রতিটায় হাসি আর দুঃখের মুখ।",
    explain: "ভালো দিক: Das ist nützlich für den Beruf. Man findet neue Freunde. খারাপ দিক: Das ist teuer. Man ist viel allein. Keine Pause nach der Schule. আলোচনায় মতামতের বাক্য ব্যবহার করো আর কারণ দাও weil/denn দিয়ে।",
    dialogue: [["Hanna", "Ein Sprachkurs ist nützlich für den Beruf.", "ভাষা কোর্স পেশার জন্য উপকারী।"], ["Karim", "Das stimmt, aber man hat keine Pause.", "ঠিক, কিন্তু বিরতি থাকে না।"], ["Emil", "Eine Weltreise finde ich toll, weil man Erfahrungen sammelt.", "বিশ্বভ্রমণ দারুণ, কারণ অভিজ্ঞতা জমে।"], ["Hanna", "Aber sie ist teuer und man ist viel allein.", "কিন্তু দামি আর অনেক একা থাকতে হয়।"]],
    examples: [["Man bekommt Berufserfahrung.", "পেশাগত অভিজ্ঞতা পাওয়া যায়।"], ["Man verdient Geld und ist unabhängig.", "টাকা আয় হয়, স্বাধীন হওয়া যায়।"], ["Man verliert keine Zeit.", "সময় নষ্ট হয় না।"], ["Man kann Alltag und Stress vergessen.", "দৈনন্দিন জীবন আর চাপ ভুলে যাওয়া যায়।"]],
    words: [["nützlich", "উপকারী"], ["unabhängig", "স্বাধীন"], ["der Stress", "চাপ"], ["allein", "একা"], ["verlieren", "হারানো/নষ্ট করা"], ["der Alltag", "দৈনন্দিন জীবন"]],
    decoy: "die Ferien",
    game2: { type: "speak", title: "🗣️ আলোচনা করো", instruction: "তিন plan নিয়ে ভালো-খারাপ বলে নিজের পছন্দ বলো।", items: ["Ein Sprachkurs ist nützlich, aber …", "Eine Weltreise finde ich …, weil …", "Eine Ausbildung ist gut, denn …", "Ich möchte …, weil …"], checklist: ["ভালো ও খারাপ দিক বলেছি", "মতামতের বাক্য ব্যবহার করেছি", "কারণ দিয়েছি"] },
    practice: [{ q: "‘unabhängig’ মানে?", options: ["নির্ভরশীল", "স্বাধীন", "একা"], answer: 1 }],
    canDo: ["ভালো-খারাপ দিক বলতে পারি", "নিজের plan বেছে কারণ দিতে পারি"]
  }),
  L2("10a", 23, "University বা Ausbildung পরিচয় করাও", {
    skill: "speak", topic: "প্রেজেন্টেশন",
    goal: "একটা university বা Ausbildung নিয়ে ছোট প্রেজেন্টেশন দিতে পারবে।",
    scene: "একজন বোর্ডের সামনে দাঁড়িয়ে, পেছনে university-র ছবি।",
    explain: "University: Die Universität in … gibt es seit … Sie hat … Studenten. Man kann dort … studieren. Sie ist bekannt für … Ausbildung: Die Ausbildung zum/zur … dauert … Jahre. Man macht sie in einem Büro/einer Werkstatt. In der Ausbildung lernt man … সংখ্যা আর তথ্য আগে note করে নাও।",
    dialogue: [["Nadia", "Die Universität in Dhaka gibt es seit 1921.", "ঢাকা বিশ্ববিদ্যালয় ১৯২১ সাল থেকে আছে।"], ["Arif", "Was kann man dort studieren?", "সেখানে কী পড়া যায়?"], ["Nadia", "Man kann zum Beispiel Medizin und Informatik studieren.", "যেমন চিকিৎসাবিদ্যা আর ইনফরমেটিক্স।"], ["Arif", "Und die Ausbildung zur Krankenpflegerin dauert drei Jahre.", "আর নার্সের Ausbildung তিন বছর চলে।"]],
    examples: [["Die Ausbildung zum Koch dauert drei Jahre.", "রাঁধুনির Ausbildung তিন বছর।"], ["Man macht die Ausbildung in einer Werkstatt.", "ওয়ার্কশপে Ausbildung করা হয়।"], ["In der Ausbildung lernt man viel Praktisches.", "Ausbildung-এ অনেক ব্যবহারিক জিনিস শেখা যায়।"], ["Die Uni ist bekannt für ihre Bibliothek.", "বিশ্ববিদ্যালয় লাইব্রেরির জন্য পরিচিত।"]],
    words: [["die Universität", "বিশ্ববিদ্যালয়"], ["bekannt für", "জন্য পরিচিত"], ["dauern", "চলা (সময়)"], ["die Werkstatt", "ওয়ার্কশপ"], ["der Student / die Studentin", "ছাত্র/ছাত্রী"], ["praktisch", "ব্যবহারিক"]],
    decoy: "die Schule",
    game2: { type: "write", title: "✍️ আমার প্রেজেন্টেশন", instruction: "একটা university বা Ausbildung নিয়ে ৫ বাক্য লেখো।", placeholder: "Die Universität in … gibt es seit …\nMan kann dort … studieren.\nSie ist bekannt für …", sample: "Die Ausbildung zur Krankenpflegerin dauert drei Jahre. Man macht sie in einem Krankenhaus und in einer Schule. In der Ausbildung lernt man, Menschen zu betreuen." },
    practice: [{ q: "‘dauern’ মানে?", options: ["শুরু হওয়া", "সময় ধরে চলা", "শেষ হওয়া"], answer: 1 }],
    canDo: ["ছোট প্রেজেন্টেশন দিতে পারি", "dauern/bekannt für ব্যবহার করতে পারি"]
  }),
  L2("11a", 24, "জার্মানির স্কুলের ধরন — ছক পড়ো", {
    skill: "read", topic: "স্কুলব্যবস্থার ছক",
    goal: "Grundschule-র পর Hauptschule, Realschule, Gymnasium, Gesamtschule আর সনদগুলো বুঝতে পারবে।",
    scene: "ছকে তীর চিহ্ন: প্রাথমিক স্কুল থেকে চার ধরনের স্কুল, তারপর সনদ, তারপর Ausbildung/University।",
    explain: "জার্মানিতে সবাই আগে Grundschule (ক্লাস ১–৪)। তারপর: Hauptschule (ক্লাস ৯ পর্যন্ত, Hauptschulabschluss), Realschule (ক্লাস ১০, Realschulabschluss), Gymnasium (ক্লাস ১২/১৩, Abitur — university-তে যাওয়া যায়), Gesamtschule (সব সনদই সম্ভব)। প্রতিটা রাজ্যে নিয়ম একটু আলাদা। সনদের পর Ausbildung করা যায়, Abitur থাকলে Studium-ও।",
    dialogue: [["Emil", "Wie lange dauert die Grundschule?", "প্রাথমিক স্কুল কতদিন চলে?"], ["Sofia", "Vier Jahre, Klasse eins bis vier.", "চার বছর, ক্লাস এক থেকে চার।"], ["Emil", "Und wo macht man das Abitur?", "আর Abitur কোথায় করা হয়?"], ["Sofia", "Im Gymnasium oder in der Gesamtschule.", "Gymnasium বা Gesamtschule-তে।"]],
    examples: [["Nach der Grundschule geht man in eine andere Schule.", "প্রাথমিকের পর অন্য স্কুলে যেতে হয়।"], ["Mit dem Abitur kann man studieren.", "Abitur দিয়ে বিশ্ববিদ্যালয়ে পড়া যায়।"], ["In der Gesamtschule kann man alle Abschlüsse machen.", "Gesamtschule-তে সব সনদ করা যায়।"], ["Das Schulsystem ist in jedem Bundesland ein bisschen anders.", "প্রতিটা রাজ্যে স্কুলব্যবস্থা একটু আলাদা।"]],
    words: [["die Grundschule", "প্রাথমিক স্কুল"], ["das Gymnasium", "উচ্চ মাধ্যমিক ধরনের স্কুল"], ["das Abitur", "বিশ্ববিদ্যালয়ে ভর্তির সনদ"], ["der Abschluss", "সনদ/সমাপ্তি"], ["die Gesamtschule", "সব ধরনের সনদের স্কুল"], ["das Bundesland", "রাজ্য"]],
    decoy: "der Kindergarten",
    practice: [{ q: "Abitur দিয়ে কী করা যায়?", options: ["শুধু Ausbildung", "University-তে পড়া", "শুধু FSJ"], answer: 1 }],
    canDo: ["চার ধরনের স্কুল চিনি", "সনদগুলোর নাম জানি"]
  }),
  L2("11b", 24, "চারজনের স্কুলজীবন — টেবিল পূরণ করো", {
    skill: "read", topic: "স্কুলের অভিজ্ঞতার লেখা",
    goal: "লেখা পড়ে স্কুলের ধরন, সময়, বিষয়, সনদ, ভালো-খারাপ টেবিলে সাজাতে পারবে।",
    scene: "চারজনের ছবি আর টেবিল: স্কুলের ধরন, কত বছর, বিষয়, সনদ।",
    explain: "লেখা পড়ার সময় টেবিলের ঘর অনুযায়ী তথ্য খোঁজো: Schultyp, Dauer, Fächer, Abschluss, gut/nicht so gut। seit/dem দিয়ে সময়: Seit dem Abschluss bin ich Azubi. Azubi = Ausbildung-এর শিক্ষার্থী। Praktika (ইন্টার্নশিপগুলো) অনেক স্কুলেই থাকে।",
    dialogue: [["Hanna", "In welcher Schule warst du?", "কোন স্কুলে ছিলে?"], ["Omar", "In der Realschule, sechs Jahre. Wir hatten auch Praktika.", "Realschule-তে, ছয় বছর। ইন্টার্নশিপও ছিল।"], ["Hanna", "Was war nicht so gut?", "কী তেমন ভালো ছিল না?"], ["Omar", "Mathe war schwer. Aber die Lehrer waren nett.", "গণিত কঠিন ছিল। কিন্তু শিক্ষকরা ভালো ছিলেন।"]],
    examples: [["Sie war fünf Jahre in der Hauptschule.", "সে পাঁচ বছর Hauptschule-তে ছিল।"], ["Seit dem Abschluss bin ich Azubi in einer Praxis.", "সনদের পর থেকে প্র্যাকটিসে Azubi।"], ["Physik und Chemie waren meine Lieblingsfächer.", "পদার্থ আর রসায়ন প্রিয় বিষয় ছিল।"], ["Am Nachmittag hatten wir fast jeden Tag Unterricht.", "বিকেলে প্রায় প্রতিদিন ক্লাস থাকত।"]],
    words: [["der Azubi", "Ausbildung-এর শিক্ষার্থী"], ["das Praktikum / die Praktika", "ইন্টার্নশিপ"], ["das Lieblingsfach", "প্রিয় বিষয়"], ["der Unterricht", "ক্লাস/পাঠ"], ["nett", "ভালো/বন্ধুসুলভ"], ["insgesamt", "মোট"]],
    decoy: "die Pause",
    practice: [{ q: "‘Azubi’ কে?", options: ["শিক্ষক", "Ausbildung-এর শিক্ষার্থী", "ছাত্র (স্কুলের)"], answer: 1 }],
    canDo: ["লেখা থেকে টেবিল পূরণ করতে পারি", "স্কুলের অভিজ্ঞতা বলতে পারি"]
  }),
  L2("11d", 25, "তুলনা করো — তোমার দেশের স্কুল", {
    skill: "speak", topic: "স্কুলব্যবস্থার তুলনা",
    goal: "নিজের দেশের স্কুলব্যবস্থা জার্মানির সঙ্গে তুলনা করতে পারবে।",
    scene: "দুইটা ছক পাশাপাশি: একদিকে জার্মানি, অন্যদিকে নিজের দেশ।",
    explain: "তুলনার বাক্য: Bei uns dauert die Schule zwölf Jahre. Die Grundschule dauert bei uns fünf Jahre. Es gibt auch ein Gymnasium. Bei uns = আমাদের এখানে। মিল: Es gibt auch … পার্থক্য: Bei uns … , in Deutschland …",
    dialogue: [["Karim", "Wie lange dauert die Schule bei euch?", "তোমাদের এখানে স্কুল কতদিন চলে?"], ["Nadia", "Bei uns dauert die Schule zwölf Jahre.", "আমাদের এখানে বারো বছর।"], ["Karim", "Und die Grundschule?", "আর প্রাথমিক স্কুল?"], ["Nadia", "Sie dauert fünf Jahre. Danach kommt die High School.", "পাঁচ বছর। তারপর হাই স্কুল।"]],
    examples: [["Bei uns gibt es auch eine Prüfung am Ende.", "আমাদের এখানেও শেষে পরীক্ষা আছে।"], ["In Deutschland gibt es vier Schultypen.", "জার্মানিতে চার ধরনের স্কুল আছে।"], ["Bei uns lernen alle zusammen in einer Schule.", "আমাদের এখানে সবাই এক স্কুলে পড়ে।"], ["Die Ferien sind bei uns im Sommer lang.", "আমাদের এখানে গ্রীষ্মের ছুটি লম্বা।"]],
    words: [["bei uns", "আমাদের এখানে"], ["der Unterschied", "পার্থক্য"], ["die Gemeinsamkeit", "মিল"], ["zusammen", "একসঙ্গে"], ["die Prüfung", "পরীক্ষা"], ["anders", "আলাদা"]],
    decoy: "gleich",
    game2: { type: "speak", title: "🗣️ তুলনা করো", instruction: "নিজের দেশের স্কুল নিয়ে তুলনার বাক্য বলো।", items: ["Bei uns dauert die Schule … Jahre.", "Die Grundschule dauert bei uns … Jahre.", "Es gibt auch …", "In Deutschland …, bei uns …"], checklist: ["Bei uns ব্যবহার করেছি", "মিল ও পার্থক্য বলেছি", "সংখ্যা ঠিক বলেছি"] },
    practice: [{ q: "‘Bei uns’ মানে?", options: ["তোমাদের এখানে", "আমাদের এখানে", "ওদের এখানে"], answer: 1 }],
    canDo: ["স্কুলব্যবস্থা তুলনা করতে পারি", "Bei uns দিয়ে বলতে পারি"]
  }),
  L2("12a", 25, "স্বপ্নের স্কুল — দলে plan করো", {
    skill: "speak", topic: "আদর্শ স্কুল",
    goal: "আদর্শ স্কুল নিয়ে ধারণা জমিয়ে প্রেজেন্টেশন দিতে পারবে।",
    scene: "দলে বসে বড় কাগজে স্কুলের ছবি আঁকা হচ্ছে, পাশে বিষয়ের তালিকা।",
    explain: "বিষয়: Unterrichtszeiten, Ferien, Fächer, Lehrer, Klassenzimmer, Pausen, Stundenplan, Bücher/Computer/Handy। বাক্য: In unserer Traumschule kann man die Fächer frei wählen. Der Unterricht beginnt um neun. Es gibt lange Pausen und ein gutes Mittagessen।",
    dialogue: [["Sofia", "In unserer Traumschule beginnt der Unterricht um neun.", "আমাদের স্বপ্নের স্কুলে ক্লাস নয়টায় শুরু।"], ["Emil", "Und man kann die Fächer frei wählen.", "আর বিষয় নিজে বাছা যায়।"], ["Sofia", "Es gibt auch lange Pausen und Sport jeden Tag.", "লম্বা বিরতি আর প্রতিদিন খেলাও আছে।"], ["Emil", "Und keine Hausaufgaben am Wochenende!", "আর সপ্তাহান্তে বাড়ির কাজ নেই!"]],
    examples: [["Die Klassenzimmer sind groß und hell.", "ক্লাসরুম বড় আর উজ্জ্বল।"], ["Jeder Schüler hat einen Computer.", "প্রতিটা ছাত্রের কম্পিউটার আছে।"], ["Die Lehrer sind nett und helfen gern.", "শিক্ষকরা ভালো, সাহায্য করেন।"], ["In den Ferien kann man reisen.", "ছুটিতে ভ্রমণ করা যায়।"]],
    words: [["die Traumschule", "স্বপ্নের স্কুল"], ["das Klassenzimmer", "ক্লাসরুম"], ["der Stundenplan", "ক্লাসের রুটিন"], ["frei wählen", "নিজে বাছা"], ["hell", "উজ্জ্বল"], ["das Mittagessen", "দুপুরের খাবার"]],
    decoy: "die Prüfung",
    game2: { type: "write", title: "✍️ আমার স্বপ্নের স্কুল", instruction: "স্বপ্নের স্কুল নিয়ে ৫ বাক্য লেখো।", placeholder: "In meiner Traumschule …\nDer Unterricht beginnt um …\nMan kann …\nEs gibt …", sample: "In meiner Traumschule beginnt der Unterricht um neun. Man kann die Fächer frei wählen. Es gibt lange Pausen und jeden Tag Sport. Die Lehrer sind nett." },
    practice: [{ q: "‘frei wählen’ মানে?", options: ["বিনামূল্যে পাওয়া", "নিজে বাছা", "ছুটি নেওয়া"], answer: 1 }],
    canDo: ["আদর্শ স্কুল বর্ণনা করতে পারি", "দলে প্রেজেন্টেশন দিতে পারি"]
  }),
  L2("13b", 26, "🎬 Video: স্কুল প্রকল্পের প্রস্তুতি", {
    skill: "video", topic: "স্কুল প্রকল্প",
    goal: "video দেখে কে কী প্রস্তুতি নিচ্ছে, কে কাকে সাহায্য করছে ধরতে পারবে।",
    scene: "বাসায় একজন বীজ আর গাছের চারা গোছাচ্ছে, অন্যজন সাহায্য করছে।",
    explain: "প্রস্তুতির শব্দ: Samen (বীজ), Pflanzen (চারা), einpacken (গোছানো), helfen (সাহায্য করা), früh am Morgen (ভোরে)। কে কী বলছে ধরতে আগে ছবি দেখে অনুমান করো, তারপর video-তে মেলাও।",
    dialogue: [["Arif", "Was hast du vor?", "কী করার plan?"], ["Emil", "Ich bin morgen früh in der Schule. Wir machen ein Projekt.", "কাল ভোরে স্কুলে আছি। প্রকল্প করছি।"], ["Arif", "Ich packe die Sachen für dich ein.", "তোমার জিনিস গুছিয়ে দিচ্ছি।"], ["Emil", "Das ist super von dir. Viel Spaß morgen!", "দারুণ। কাল মজা হোক!"]],
    examples: [["Er hat Samen und Pflanzen gekauft.", "সে বীজ আর চারা কিনেছে।"], ["Sie hilft ihm und packt die Sachen ein.", "সে তাকে সাহায্য করে জিনিস গোছাচ্ছে।"], ["Du kannst mein Fahrrad nehmen.", "আমার সাইকেল নিতে পারো।"], ["Hoffentlich macht das Spaß.", "আশা করি মজা হবে।"]],
    words: [["der Samen", "বীজ"], ["die Pflanze", "চারা/গাছ"], ["einpacken", "গোছানো"], ["helfen", "সাহায্য করা"], ["hoffentlich", "আশা করি"], ["das Projekt", "প্রকল্প"]],
    decoy: "der Garten",
    media: [V("Video 04", "Kapitel 2 · Aufgabe 13b", "954toc19809")],
    game2: { type: "mark", title: "☑️ Mark করো: video-তে কী হলো?", instruction: "দেখা অনুযায়ী tick দাও, আবার দেখে check করো।", options: ["কেউ বীজ কিনেছে", "কেউ জিনিস গোছাতে সাহায্য করে", "কেউ ভোরে স্কুলে যাবে", "কেউ পরীক্ষা দিচ্ছে", "সাইকেলের কথা হয়"], answers: [0, 1, 2, 4] },
    practice: [{ q: "‘einpacken’ মানে?", options: ["খোলা", "গোছানো", "কেনা"], answer: 1 }],
    canDo: ["video থেকে প্রস্তুতির কথা ধরতে পারি", "সাহায্যের বাক্য জানি"]
  }),
  L2("14a", 26, "🎬 Video: স্কুলে প্রকল্পের দিন", {
    skill: "video", topic: "স্কুলে প্রকল্প",
    goal: "video দেখে বাচ্চারা কী হতে চায় ও কেন শিক্ষক হতে চাওয়া নিয়ে কথা ধরতে পারবে।",
    scene: "স্কুলের বাগানে বাচ্চারা মাটিতে বীজ বুনছে, তরুণ শিক্ষক সাহায্য করছে।",
    explain: "পেশার ইচ্ছা: Was willst du werden? Ich werde Gärtner. Ich wollte schon immer Lehrer werden. werden = হওয়া (ভবিষ্যৎ/ইচ্ছা)। অতীতের ইচ্ছা wollte দিয়ে: Er wollte Lehrer werden, weil …",
    dialogue: [["Kind", "Wolltest du schon immer Lehrer werden?", "সবসময় শিক্ষক হতে চাইতে?"], ["Emil", "Nein, zuerst habe ich ein FSJ gemacht. Dann wollte ich Lehrer werden.", "না, প্রথমে FSJ করেছি। তারপর শিক্ষক হতে চেয়েছি।"], ["Kind", "Ich werde sicher nicht Gärtner!", "আমি নিশ্চিত মালী হব না!"], ["Emil", "Was willst du denn werden?", "তাহলে কী হতে চাও?"], ["Kind", "Fußballspieler!", "ফুটবল খেলোয়াড়!"]],
    examples: [["Nimm nicht zu viele Samen, nur wenige.", "বেশি বীজ নিয়ো না, অল্প নাও।"], ["Jetzt Erde darüber. So machen wir das.", "এবার ওপরে মাটি। এভাবে করি।"], ["Das machst du gut. Jetzt kann der Salat wachsen.", "ভালো করছ। এবার সালাদ বাড়তে পারবে।"], ["Ich bin noch kein Lehrer, ich studiere noch.", "আমি এখনো শিক্ষক নই, পড়াশোনা করছি।"]],
    words: [["werden", "হওয়া"], ["die Erde", "মাটি"], ["wachsen", "বাড়া/জন্মানো"], ["wenige", "অল্প কয়েকটা"], ["sicher", "নিশ্চিতভাবে"], ["der Gärtner / die Gärtnerin", "মালী"]],
    decoy: "der Koch",
    media: [V("Video 05", "Kapitel 2 · Aufgabe 14a", "955toc19810")],
    game2: { type: "mark", title: "☑️ Mark করো: স্কুলে কী হলো?", instruction: "দেখা অনুযায়ী tick দাও, আবার দেখে check করো।", options: ["বাচ্চারা বীজ বুনছে", "পেশার ইচ্ছা নিয়ে কথা হয়", "FSJ-এর কথা আসে", "পরীক্ষা হচ্ছে", "মাটি দেওয়া হয়"], answers: [0, 1, 2, 4] },
    practice: [{ q: "‘Was willst du werden?’ মানে?", options: ["কোথায় যাবে?", "কী হতে চাও?", "কী করছ?"], answer: 1 }],
    canDo: ["werden দিয়ে ইচ্ছা বলতে পারি", "video থেকে পেশার কথা ধরতে পারি"]
  }),
  L2("summary", 27, "Kurz und klar — Kapitel 2 সারাংশ", {
    skill: "grammar", topic: "Kapitel 2 ঝালাই",
    goal: "স্কুলের স্মৃতি, modalverb অতীত, মতামত আর article টেবিল ঝালাই করতে পারবে।",
    scene: "খাতায় Kapitel 2-এর মূল বাক্য আর টেবিল সাজানো।",
    explain: "স্কুল: Musstest du …? Ich musste … Wir konnten … মন্তব্য: Das kann ich verstehen. Das war bei mir auch so. মতামত: Ich finde … Das stimmt. Das sehe ich anders. Article: den/dem/der/den — Dativ-এ বদল সবচেয়ে বেশি।",
    dialogue: [["A", "Wie war deine Schulzeit?", "স্কুলজীবন কেমন ছিল?"], ["Nadia", "Ich musste früh aufstehen, aber ich hatte gute Freunde.", "ভোরে উঠতে হতো, কিন্তু ভালো বন্ধু ছিল।"], ["A", "Und nach der Schule?", "আর স্কুলের পর?"], ["Nadia", "Ich habe ein FSJ gemacht. Das finde ich wichtig.", "FSJ করেছি। এটা জরুরি মনে করি।"]],
    examples: [["Wir durften das Handy nicht benutzen.", "ফোন ব্যবহার করা যেত না।"], ["Das sehe ich anders.", "আমি অন্যভাবে দেখি।"], ["Mit meiner Freundin lerne ich Deutsch.", "বান্ধবীর সঙ্গে জার্মান শিখি।"], ["Seit einem Jahr mache ich eine Ausbildung.", "এক বছর ধরে Ausbildung করছি।"]],
    words: [["die Schulzeit", "স্কুলজীবন"], ["die Meinung", "মতামত"], ["das FSJ", "সমাজসেবার বছর"], ["die Ausbildung", "পেশাগত প্রশিক্ষণ"], ["das Abitur", "বিশ্ববিদ্যালয়ের সনদ"], ["seit", "থেকে (ধরে)"]],
    decoy: "die Ferien",
    summaryGroups: [
      ["স্কুলজীবন", [["Wie lange musstest du lernen?", "কতক্ষণ পড়তে হতো?"], ["Konntest du am Wochenende Sport machen?", "সপ্তাহান্তে খেলা করা যেত?"], ["Durftest du Freunde treffen?", "বন্ধুদের সঙ্গে দেখা করা যেত?"], ["Ich musste eine Uniform tragen.", "ইউনিফর্ম পরতে হতো"], ["Nein, ich konnte meine Kleidung wählen.", "না, পোশাক বাছতে পারতাম"]]],
      ["মন্তব্য ও মতামত", [["Das kann ich gut verstehen.", "ভালো বুঝতে পারছি"], ["Das war bei mir auch so / nicht so.", "আমার ক্ষেত্রেও এমন/এমন নয়"], ["Das überrascht mich, weil …", "অবাক হচ্ছি, কারণ …"], ["Ich finde das gut. Das stimmt.", "ভালো মনে করি। ঠিক"], ["Das sehe ich anders.", "আমি অন্যভাবে দেখি"]]],
      ["University / Ausbildung", [["Die Universität in … gibt es seit …", "… বিশ্ববিদ্যালয় … সাল থেকে আছে"], ["Man kann dort … studieren.", "সেখানে … পড়া যায়"], ["Die Ausbildung zum/zur … dauert … Jahre.", "… Ausbildung … বছর চলে"], ["In der Ausbildung lernt man …", "Ausbildung-এ … শেখা যায়"]]]
    ],
    grammarNotes: [
      ["Modalverb Präteritum", "musste, konnte, wollte, durfte, sollte। ich/er/sie একই, du -test, wir/sie -ten, ihr -tet। ö/ü থাকে না।"],
      ["Article টেবিল", "Nominativ: der/das/die/die; Akkusativ: den/das/die/die; Dativ: dem/dem/der/den (+ noun-এ -n)।"],
      ["Possessivartikel Dativ", "mit meinem Job, nach seinem Praktikum, in deiner Schule, mit euren Freunden।"],
      ["seit + Dativ", "Seit einem Jahr, seit zwei Jahren, seit dem Abschluss।"]
    ],
    verbTable: { columns: ["", "müssen", "können", "wollen", "dürfen", "sollen"], rows: [
      ["ich", "musste", "konnte", "wollte", "durfte", "sollte"],
      ["du", "musstest", "konntest", "wolltest", "durftest", "solltest"],
      ["er/sie/es", "musste", "konnte", "wollte", "durfte", "sollte"],
      ["wir", "mussten", "konnten", "wollten", "durften", "sollten"],
      ["ihr", "musstet", "konntet", "wolltet", "durftet", "solltet"],
      ["sie/Sie", "mussten", "konnten", "wollten", "durften", "sollten"]] },
    media: [V("Video 04", "Kapitel 2 · শেষে আবার দেখো", "954toc19809"), V("Video 05", "Kapitel 2 · শেষে আবার দেখো", "955toc19810")],
    game2: { type: "fill", title: "🏁 Final fill", instruction: "ঠিক রূপ বসাও।", items: [["Ich ___ jeden Tag früh aufstehen. (müssen, অতীত)", "musste"], ["Wir ___ lange schlafen. (können, অতীত)", "konnten"], ["Sie geht mit ihr___ Freundin ins Kino.", "er"], ["Seit ein___ Jahr lerne ich Deutsch.", "em"], ["Ihr ___ das Handy nicht benutzen. (dürfen, অতীত)", "durftet"], ["Er hilft ___ Lehrerin. (die)", "der"]] },
    practice: [{ q: "‘du kannst’-এর অতীত?", options: ["du könntest", "du konntest", "du gekonnt"], answer: 1 }, { q: "‘mit ___ Eltern’ (plural Dativ)?", options: ["die", "den", "der"], answer: 1 }],
    canDo: ["স্কুলের স্মৃতি ও মতামত বলতে পারি", "modalverb অতীত ও article টেবিল জানি"]
  })
  ]
};

const L3 = mk(3, { "1a": "a2k3", "2a": "objects", "2b": "circle", "3": "writing", "4a": "objects",
  "4c": "writing", "5a": "objects", "5b": "writing", "6a": "office", "6c": "writing", "6d": "informal",
  "7": "circle", "8a": "objects", "8c": "writing", "9a": "writing", "9c": "writing", "10": "circle",
  "11a": "alphabet", "12a": "kitchen", "12b": "writing", "12c": "writing", "13a": "kitchen",
  "13b": "writing", "13c": "writing", "14a": "wgdoor", "15a": "wgdoor", "16a": "map", "summary": "a2k3" });

const chapterK3 = {
  id: "nw-a2-k3", level: "A2", kapitel: 3,
  title: "Immer online? — সবসময় অনলাইন?",
  goals: ["media ও device নিয়ে কথা বলা", "তুলনা: Komparativ, Superlativ, als/wie", "মতামত dass দিয়ে বলা", "ছবি post করার ভালো-খারাপ", "film বর্ণনা ও মন্তব্য", "b/w উচ্চারণ"],
  lessons: [
  L3("1a", 28, "ছবি দেখো — online কী কী করা যায়?", {
    skill: "speak", topic: "online কাজ",
    goal: "online কাজের verb ও device-এর নাম বলতে, গতকাল কোন device ব্যবহার করেছ বলতে পারবে।",
    scene: "একজন কম্পিউটারে কাজ করছে, আরেকজন রাস্তায় ফোনে গান শুনছে।",
    explain: "Online কাজ: E-Mails checken, Zeitung lesen, Musik hören, Nachrichten schicken, chatten, Serien sehen, Tickets kaufen, etwas downloaden, Fotos posten, Informationen recherchieren। Device: der Computer/Laptop, das Handy/Smartphone, das Tablet, der Fernseher, das Radio, die Zeitung, das Buch/E-Book, die Smartwatch। গতকালের কথা Perfekt-এ: Gestern habe ich mein Handy benutzt.",
    dialogue: [["Mina", "Was machst du online?", "online কী করো?"], ["Arif", "Ich checke E-Mails und lese Zeitung.", "ইমেইল দেখি আর খবর পড়ি।"], ["Mina", "Und gestern?", "আর গতকাল?"], ["Arif", "Gestern habe ich einen Film gesehen und Musik gehört.", "গতকাল film দেখেছি আর গান শুনেছি।"]],
    examples: [["Sie schickt viele Nachrichten.", "সে অনেক message পাঠায়।"], ["Wir kaufen Tickets online.", "আমরা online টিকিট কিনি।"], ["Er recherchiert Informationen für die Uni.", "সে বিশ্ববিদ্যালয়ের জন্য তথ্য খোঁজে।"], ["Ich poste selten Fotos.", "আমি কম ছবি post করি।"]],
    words: [["das Handy", "মোবাইল ফোন"], ["die Nachricht", "বার্তা/message"], ["downloaden", "ডাউনলোড করা"], ["posten", "post করা"], ["recherchieren", "তথ্য খোঁজা"], ["benutzen", "ব্যবহার করা"]],
    decoy: "der Brief",
    media: [H("Kapitel 3 · Aufgabe 1a", "1868toc19767"), LK("Onlineübung 1", 3, "Kapitel 3 · Aufgabe 1b", "5497171946180806919")],
    practice: [{ q: "‘Gestern habe ich mein Handy benutzt’ মানে?", options: ["আজ ফোন ব্যবহার করব", "গতকাল ফোন ব্যবহার করেছি", "ফোন কিনেছি"], answer: 1 }],
    canDo: ["online কাজের verb জানি", "device-এর নাম article-সহ জানি"]
  }),
  L3("2a", 28, "শুনে note করো — দুজন online কী করেছে?", {
    skill: "listen", topic: "online কাজের কথা",
    goal: "শুনে কে online কী করেছে আলাদা করে note করতে পারবে।",
    scene: "ভাই-বোন সোফায় বসে ফোন আর ল্যাপটপ নিয়ে কথা বলছে।",
    explain: "শোনার সময় দুজনের জন্য দুই ঘর রাখো। Perfekt-এর Partizip II ধরো: gelesen, geschrieben, gekauft, gesehen, gehört, gepostet। কে বলছে বুঝতে ich/er/sie খেয়াল করো।",
    dialogue: [["Nadia", "Was hast du gestern online gemacht?", "গতকাল online কী করেছ?"], ["Karim", "Ich habe Zeitung gelesen und ein Ticket gekauft.", "খবর পড়েছি আর টিকিট কিনেছি।"], ["Nadia", "Ich habe mit Freunden gechattet und Fotos gepostet.", "বন্ধুদের সঙ্গে chat করেছি আর ছবি post করেছি।"], ["Karim", "Und ich habe noch Musik gehört.", "আর গানও শুনেছি।"]],
    examples: [["Sie hat E-Mails gecheckt.", "সে ইমেইল দেখেছে।"], ["Er hat eine Serie gesehen.", "সে সিরিজ দেখেছে।"], ["Wir haben Informationen recherchiert.", "আমরা তথ্য খুঁজেছি।"], ["Ich habe einen Link kopiert.", "আমি একটা link কপি করেছি।"]],
    words: [["chatten", "chat করা"], ["die Serie", "সিরিজ"], ["das Ticket", "টিকিট"], ["kopieren", "কপি করা"], ["der Link", "link"], ["gestern", "গতকাল"]],
    decoy: "morgen",
    media: [A("1.18", "Kapitel 3 · Aufgabe 2a", "14833toc19878")],
    game2: { type: "listen", title: "🎧 শুনে বাছো: কে কী করেছে?", instruction: "🔊 বাক্য শুনে ঠিক তথ্য বাছো।", items: [
      { say: "Gestern habe ich online ein Ticket für den Zug gekauft.", q: "সে কী কিনেছে?", options: ["ট্রেনের টিকিট", "বই", "ফোন"], answer: 0 },
      { say: "Meine Schwester hat den ganzen Abend Serien gesehen.", q: "বোন সন্ধ্যায় কী করেছে?", options: ["পড়াশোনা", "সিরিজ দেখেছে", "রান্না করেছে"], answer: 1 },
      { say: "Ich habe Informationen für meine Hausaufgaben recherchiert.", q: "সে তথ্য খুঁজেছে কেন?", options: ["ভ্রমণের জন্য", "বাড়ির কাজের জন্য", "খেলার জন্য"], answer: 1 },
      { say: "Wir haben mit unseren Freunden in Dhaka gechattet.", q: "কার সঙ্গে chat করেছে?", options: ["ঢাকার বন্ধুদের সঙ্গে", "শিক্ষকের সঙ্গে", "পরিবারের সঙ্গে"], answer: 0 }] },
    practice: [{ q: "‘gepostet’ কোন verb-এর রূপ?", options: ["posten", "lesen", "kaufen"], answer: 0 }],
    canDo: ["শুনে কে কী করেছে note করতে পারি", "online verb-এর Perfekt জানি"]
  }),
  L3("2b", 29, "কত ঘন ঘন? — oft, manchmal, selten, nie", {
    skill: "speak", topic: "ফোন ব্যবহারের ঘনত্ব",
    goal: "ফোনে কী কত ঘন ঘন করো ক্রম অনুযায়ী বলতে পারবে।",
    scene: "বোর্ডে তীর: oft থেকে nie, মাঝখানে কাজের কার্ড সাজানো।",
    explain: "ঘনত্বের শব্দ: oft (প্রায়ই), manchmal (মাঝে মাঝে), selten (কম), nie (কখনো না)। বাক্যে জায়গা verb-এর পরে: Ich chatte oft. Ich poste selten Fotos. Ich spiele nie am Handy। প্রশ্ন: Was machst du wie oft mit dem Handy?",
    dialogue: [["Hanna", "Was machst du oft mit dem Handy?", "ফোনে প্রায়ই কী করো?"], ["Emil", "Ich höre oft Musik und chatte oft.", "প্রায়ই গান শুনি আর chat করি।"], ["Hanna", "Und was machst du selten?", "আর কম কী করো?"], ["Emil", "Ich poste selten Fotos und spiele nie.", "কম ছবি post করি, কখনো খেলি না।"]],
    examples: [["Sie liest oft Zeitung online.", "সে প্রায়ই online খবর পড়ে।"], ["Manchmal kaufe ich Tickets online.", "মাঝে মাঝে online টিকিট কিনি।"], ["Er telefoniert selten.", "সে কম ফোনে কথা বলে।"], ["Ich sehe nie Serien am Handy.", "ফোনে কখনো সিরিজ দেখি না।"]],
    words: [["oft", "প্রায়ই"], ["manchmal", "মাঝে মাঝে"], ["selten", "কম/কদাচিৎ"], ["nie", "কখনো না"], ["wie oft", "কত ঘন ঘন"], ["telefonieren", "ফোনে কথা বলা"]],
    decoy: "immer",
    media: [V("Video 06", "Kapitel 3 · Aufgabe 2b", "956toc19811"), V("Video 07", "Kapitel 3 · Aufgabe 2b", "957toc19812")],
    game2: { type: "mark", title: "☑️ Mark করো: কোনগুলো ঘনত্বের শব্দ?", instruction: "কত ঘন ঘন বোঝায় এমন শব্দে tick দাও।", options: ["oft", "gestern", "manchmal", "selten", "schnell", "nie", "morgen"], answers: [0, 2, 3, 5] },
    practice: [{ q: "‘selten’-এর মানে কোনটির কাছাকাছি?", options: ["প্রায়ই", "কম", "সবসময়"], answer: 1 }],
    canDo: ["ঘনত্বের শব্দ ক্রমে জানি", "নিজের ফোন ব্যবহার বলতে পারি"]
  }),
  L3("3", 29, "নতুন verb — posten, bloggen, mailen", {
    skill: "grammar", topic: "ইংরেজি থেকে আসা verb",
    goal: "posten, bloggen, downloaden, mailen-এর রূপ ও Perfekt ব্যবহার করতে পারবে।",
    scene: "টেবিলে তিন কলাম: ইংরেজি, জার্মান, নিজের ভাষা।",
    explain: "অনেক online verb ইংরেজি থেকে এসেছে, কিন্তু জার্মান নিয়মেই চলে: ich poste, du postest, er postet; Perfekt: hat gepostet, hat gebloggt, hat gedownloadet, hat gemailt। downloaden আলাদা হয় না এমনভাবে ব্যবহৃত হয় এখানে: Du kannst die Datei downloaden. Ich habe die Datei gedownloadet।",
    dialogue: [["Omar", "Postest du manchmal etwas?", "মাঝে মাঝে কিছু post করো?"], ["Sofia", "Selten. Aber ich blogge über meine Reisen.", "কম। কিন্তু ভ্রমণ নিয়ে blog লিখি।"], ["Omar", "Kannst du mir die Datei mailen?", "ফাইলটা আমাকে mail করতে পারো?"], ["Sofia", "Ja, ich habe sie dir schon gemailt.", "হ্যাঁ, ইতিমধ্যে mail করেছি।"]],
    examples: [["Er bloggt über Essen.", "সে খাবার নিয়ে blog লেখে।"], ["Ich habe die Informationen gemailt.", "তথ্য mail করেছি।"], ["Sie hat ein Foto gepostet.", "সে ছবি post করেছে।"], ["Du kannst die Datei downloaden.", "ফাইলটা download করতে পারো।"]],
    words: [["posten", "post করা"], ["bloggen", "blog লেখা"], ["mailen", "mail করা"], ["die Datei", "ফাইল"], ["schon", "ইতিমধ্যে"], ["über", "নিয়ে/সম্পর্কে"]],
    decoy: "drucken",
    game2: { type: "fill", title: "✍️ Partizip II বসাও", instruction: "ঠিক রূপ লেখো।", items: [["Sie hat ein Foto ___. (posten)", "gepostet"], ["Er hat über Reisen ___. (bloggen)", "gebloggt"], ["Ich habe die Datei ___. (downloaden)", "gedownloadet"], ["Wir haben die Informationen ___. (mailen)", "gemailt"]] },
    practice: [{ q: "‘du posten’-এর রূপ?", options: ["du postest", "du postet", "du posten"], answer: 0 }],
    canDo: ["online verb-এর রূপ জানি", "Perfekt-এ ব্যবহার করতে পারি"]
  }),
  L3("4a", 30, "শুনে বাছো — কোন device কোন ছবি?", {
    skill: "listen", topic: "device নিয়ে কথা",
    goal: "শুনে কোন কথোপকথন কোন device নিয়ে ধরতে পারবে।",
    scene: "তিনটা ছবি: ঘড়ি ও smartwatch, laptop ও tablet, বই ও e-book reader।",
    explain: "Device-এর বর্ণনায় adjective: groß/klein, leicht/schwer, teuer/billig, praktisch, alt/neu। শোনার সময় এই শব্দগুলো ধরো কোন device-এর কথা হচ্ছে। ছবি বর্ণনা: Auf dem Foto sieht man eine Uhr und eine Smartwatch.",
    dialogue: [["Arif", "Was sieht man auf dem Foto?", "ছবিতে কী দেখা যাচ্ছে?"], ["Mina", "Eine normale Uhr und eine Smartwatch.", "সাধারণ ঘড়ি আর smartwatch।"], ["Arif", "Die Smartwatch ist praktisch, aber teuer.", "Smartwatch সুবিধাজনক, কিন্তু দামি।"], ["Mina", "Ich finde ein Tablet leicht und praktisch.", "Tablet হালকা আর সুবিধাজনক মনে করি।"]],
    examples: [["Der Laptop ist groß und schwer.", "Laptop বড় আর ভারী।"], ["Das E-Book ist leicht.", "E-book হালকা।"], ["Die Smartwatch ist neu und teuer.", "Smartwatch নতুন আর দামি।"], ["Das Handy ist alt, aber praktisch.", "ফোন পুরনো, কিন্তু সুবিধাজনক।"]],
    words: [["die Smartwatch", "স্মার্ট ঘড়ি"], ["das Tablet", "ট্যাবলেট"], ["leicht", "হালকা"], ["schwer", "ভারী"], ["praktisch", "সুবিধাজনক"], ["teuer", "দামি"]],
    decoy: "billig",
    media: [A("1.19", "Kapitel 3 · Aufgabe 4b", "14834toc19879"), A("1.20", "Kapitel 3 · Aufgabe 4b", "14835toc19880"), A("1.21", "Kapitel 3 · Aufgabe 4b", "14836toc19881")],
    game2: { type: "listen", title: "🎧 শুনে বাছো: কোন device?", instruction: "🔊 বাক্য শুনে ঠিক device বাছো।", items: [
      { say: "Sie ist klein wie eine Uhr, aber man kann Nachrichten lesen.", q: "কোন device?", options: ["Smartwatch", "Tablet", "Fernseher"], answer: 0 },
      { say: "Er ist groß, man kann gut schreiben und arbeiten.", q: "কোন device?", options: ["Handy", "Laptop", "Radio"], answer: 1 },
      { say: "Es ist leicht und man kann viele Bücher lesen.", q: "কোন device?", options: ["E-Book-Reader", "Computer", "Smartwatch"], answer: 0 },
      { say: "Man sieht Filme auf einem großen Bildschirm im Wohnzimmer.", q: "কোন device?", options: ["Tablet", "Handy", "Fernseher"], answer: 2 }] },
    practice: [{ q: "‘leicht’-এর উল্টো?", options: ["schwer", "klein", "neu"], answer: 0 }],
    canDo: ["শুনে device চিনতে পারি", "device বর্ণনা করতে পারি"]
  }),
  L3("4c", 30, "Komparativ — leichter, größer, besser", {
    skill: "grammar", topic: "Komparativ",
    goal: "adjective-এর Komparativ বানিয়ে তুলনা করতে পারবে।",
    scene: "দুইটা device পাশাপাশি, মাঝখানে বড় তীর চিহ্ন।",
    explain: "Komparativ = adjective + -er: billig → billiger, leicht → leichter, praktisch → praktischer। কিছু ছোট adjective-এ Umlaut: groß → größer, alt → älter, kurz → kürzer। teuer → teurer (e পড়ে যায়)। অনিয়মিত: gut → besser, gern → lieber, viel → mehr। তুলনায় als: Das Tablet ist leichter als der Laptop.",
    dialogue: [["Karim", "Kauf doch ein Tablet. Es ist leichter als ein Laptop.", "Tablet কেনো। Laptop-এর চেয়ে হালকা।"], ["Sofia", "Aber auf dem Laptop kann man besser schreiben.", "কিন্তু laptop-এ ভালো লেখা যায়।"], ["Karim", "Ein Laptop kostet mehr. Tablets sind billiger.", "Laptop-এর দাম বেশি। Tablet সস্তা।"], ["Sofia", "Das stimmt. Aber ich arbeite lieber mit einem Laptop.", "ঠিক। কিন্তু laptop দিয়ে কাজ বেশি পছন্দ করি।"]],
    examples: [["Das Handy ist kleiner als das Tablet.", "ফোন tablet-এর চেয়ে ছোট।"], ["Der Bildschirm ist größer.", "পর্দা বড়।"], ["Dieses Buch ist interessanter.", "এই বইটা বেশি মজার।"], ["Sie lernt lieber am Morgen.", "সে সকালে পড়তে বেশি পছন্দ করে।"]],
    words: [["der Komparativ", "তুলনামূলক রূপ (-er)"], ["besser", "ভালো (gut-এর Komparativ)"], ["lieber", "বেশি পছন্দ করে"], ["mehr", "বেশি"], ["größer", "বড়"], ["billiger", "সস্তা"]],
    decoy: "am besten",
    media: [A("1.22", "Kapitel 3 · Aufgabe 4c", "14837toc19882")],
    game2: { type: "fill", title: "✍️ Komparativ বসাও", instruction: "ঠিক রূপ লেখো।", items: [["Das Tablet ist ___ als der Laptop. (leicht)", "leichter"], ["Der Bildschirm ist ___. (groß)", "größer"], ["Tablets sind ___ als Laptops. (billig)", "billiger"], ["Ich arbeite ___ mit einem Laptop. (gern)", "lieber"], ["Ein Laptop kostet ___. (viel)", "mehr"], ["Das ist ___ für dich. (gut)", "besser"]] },
    practice: [{ q: "‘gut’-এর Komparativ?", options: ["guter", "besser", "am besten"], answer: 1 }, { q: "‘teuer’-এর Komparativ?", options: ["teuerer", "teurer", "teuersten"], answer: 1 }],
    canDo: ["Komparativ বানাতে পারি", "als দিয়ে তুলনা করতে পারি"]
  }),
  L3("5a", 30, "als নাকি wie? — তুলনার দুই ধরন", {
    skill: "grammar", topic: "als ও wie",
    goal: "অসম তুলনায় als, সমান তুলনায় (genau)so … wie ব্যবহার করতে পারবে।",
    scene: "দুইটা device-এর ছবি, একটায় সমান চিহ্ন, অন্যটায় বড়-ছোট চিহ্ন।",
    explain: "দুই ধরনের তুলনা: ১) আলাদা হলে Komparativ + als: Das Tablet ist praktischer als der Laptop. ২) সমান হলে so + adjective + wie: Der Laptop ist so praktisch wie das Tablet. না-বাচক: nicht so … wie: Der Laptop ist nicht so leicht wie das Tablet. মনে রাখো: als = চেয়ে, wie = মতো।",
    dialogue: [["Hanna", "Ist die Smartwatch so groß wie ein Tablet?", "Smartwatch কি tablet-এর মতো বড়?"], ["Emil", "Nein, sie ist kleiner als ein Tablet.", "না, tablet-এর চেয়ে ছোট।"], ["Hanna", "Und das E-Book?", "আর e-book?"], ["Emil", "Es ist nicht so teuer wie ein Tablet.", "Tablet-এর মতো দামি নয়।"]],
    examples: [["Das Handy ist älter als das Smartphone.", "ফোনটা smartphone-এর চেয়ে পুরনো।"], ["Der Laptop ist kleiner als der Fernseher.", "Laptop টিভির চেয়ে ছোট।"], ["Sie ist so groß wie ihre Schwester.", "সে বোনের মতো লম্বা।"], ["Heute ist es nicht so warm wie gestern.", "আজ কালকের মতো গরম নয়।"]],
    words: [["als", "চেয়ে (তুলনায়)"], ["wie", "মতো"], ["genauso", "ঠিক তেমনই"], ["nicht so … wie", "…-এর মতো নয়"], ["der Bildschirm", "পর্দা/স্ক্রিন"], ["alt → älter", "পুরনো → বেশি পুরনো"]],
    decoy: "denn",
    media: [V("G-Clip 02", "Kapitel 3 · Aufgabe 5a", "972toc19827")],
    game2: { type: "match", title: "🎮 বাক্য শেষ মেলাও", instruction: "মানানসই শেষ অংশ বাছো।", left: ["Die Smartwatch ist so groß", "Das Handy ist älter", "Ein E-Book ist nicht so teuer", "Der Laptop ist kleiner"], right: ["als der Fernseher.", "wie die Uhr.", "als das Smartphone.", "wie ein Tablet.", "als die Uhr."], answers: [1, 2, 3, 0] },
    practice: [{ q: "কোনটি ঠিক?", options: ["Sie ist größer wie ich.", "Sie ist größer als ich.", "Sie ist so größer als ich."], answer: 1 }],
    canDo: ["als আর wie আলাদা করতে পারি", "সমান ও অসম তুলনা বলতে পারি"]
  }),
  L3("5b", 30, "নিজে তুলনা লেখো ও বলো", {
    skill: "write", topic: "তুলনা লেখা",
    goal: "দুইটা জিনিস তুলনা করে বাক্য লিখতে ও বলতে পারবে।",
    scene: "চার জোড়া ছবি: laptop–handy, smartwatch–handy, বই–e-book, game–VR চশমা।",
    explain: "তুলনার বাক্যে তিনটা তথ্য: কী, কেমন, কার চেয়ে/কার মতো। দাম থাকলে: Die Smartwatch kostet so viel wie das Handy. Das Spiel ist billiger als die VR-Brille। আকার, ওজন, দাম, সুবিধা — প্রতিটা দিক থেকে একটা করে বাক্য লেখো।",
    dialogue: [["Omar", "Was ist besser: Buch oder E-Book?", "কোনটা ভালো: বই নাকি e-book?"], ["Rita", "Ein E-Book ist leichter als ein Buch.", "E-book বইয়ের চেয়ে হালকা।"], ["Omar", "Aber ein Buch ist schöner.", "কিন্তু বই বেশি সুন্দর।"], ["Rita", "Das stimmt. Ich lese lieber ein Buch.", "ঠিক। বই পড়তে বেশি পছন্দ করি।"]],
    examples: [["Die VR-Brille ist teurer als das Spiel.", "VR চশমা game-এর চেয়ে দামি।"], ["Das Handy kostet so viel wie die Smartwatch.", "ফোনের দাম smartwatch-এর সমান।"], ["Ein Buch ist schwerer als ein E-Book.", "বই e-book-এর চেয়ে ভারী।"], ["Der Laptop ist praktischer als das Handy.", "Laptop ফোনের চেয়ে সুবিধাজনক।"]],
    words: [["kosten", "দাম হওয়া"], ["die VR-Brille", "VR চশমা"], ["das Spiel", "খেলা/game"], ["schwerer", "ভারী (তুলনায়)"], ["schöner", "সুন্দর (তুলনায়)"], ["so viel wie", "সমান (দামে)"]],
    decoy: "am billigsten",
    media: [LK("Onlineübung 2", 3, "Kapitel 3 · Aufgabe 5b", "11014985380626182370")],
    game2: { type: "write", title: "✍️ তুলনা লেখো", instruction: "দুই জোড়া জিনিস তুলনা করে ৪ বাক্য লেখো।", placeholder: "… ist leichter als …\n… ist so teuer wie …\nIch finde … besser, weil …", sample: "Ein Tablet ist leichter als ein Laptop. Das Handy ist so teuer wie die Smartwatch. Ich finde ein Buch schöner als ein E-Book." },
    practice: [{ q: "‘সমান দাম’ কোনটি?", options: ["teurer als", "so viel wie", "billiger als"], answer: 1 }],
    canDo: ["তুলনার বাক্য লিখতে পারি", "দাম/ওজন/আকার তুলনা করতে পারি"]
  }),
  L3("6a", 31, "দুজনের কথা পড়ো — সবচেয়ে প্রিয় কী?", {
    skill: "read", topic: "প্রিয় কাজের লেখা",
    goal: "লেখা পড়ে কে কী সবচেয়ে পছন্দ করে, কী সবচেয়ে কঠিন ছিল ধরতে পারবে।",
    scene: "দুজনের ছবি: একজন কম্পিউটারে app বানাচ্ছে, আরেকজন ক্যামেরা হাতে।",
    explain: "সবচেয়ে বোঝাতে Superlativ: am liebsten (সবচেয়ে পছন্দ), am besten (সবচেয়ে ভালো), am wichtigsten (সবচেয়ে জরুরি), am schwierigsten (সবচেয়ে কঠিন)। লেখা পড়ার সময় am …-sten শব্দগুলো দাগ দাও — মূল তথ্য সেখানেই। প্রশ্ন: Was macht er/sie am liebsten? Was ist ihm/ihr am wichtigsten?",
    dialogue: [["Nadia", "Was machst du in der Freizeit am liebsten?", "অবসরে সবচেয়ে কী করতে পছন্দ করো?"], ["Arif", "Ich bin am liebsten draußen in der Natur.", "প্রকৃতিতে বাইরে থাকতে সবচেয়ে পছন্দ করি।"], ["Nadia", "Und im Beruf?", "আর পেশায়?"], ["Arif", "Am besten gefällt mir die Arbeit mit Menschen.", "মানুষের সঙ্গে কাজ সবচেয়ে ভালো লাগে।"]],
    examples: [["Sie findet ihre Professorin am interessantesten.", "শিক্ষিকাকে সবচেয়ে মজার মনে করে।"], ["Am Anfang war alles am schwierigsten.", "শুরুতে সবকিছু সবচেয়ে কঠিন ছিল।"], ["Er macht am liebsten Fotos von Tieren.", "সে পশুর ছবি তুলতে সবচেয়ে পছন্দ করে।"], ["Familie ist mir am wichtigsten.", "পরিবার আমার কাছে সবচেয়ে জরুরি।"]],
    words: [["am liebsten", "সবচেয়ে পছন্দ করে"], ["am wichtigsten", "সবচেয়ে জরুরি"], ["am schwierigsten", "সবচেয়ে কঠিন"], ["draußen", "বাইরে"], ["die Natur", "প্রকৃতি"], ["das Projekt", "প্রকল্প"]],
    decoy: "am schnellsten",
    practice: [{ q: "‘সবচেয়ে পছন্দ করি’ কোনটি?", options: ["Ich mache gern …", "Ich mache am liebsten …", "Ich mache lieber …"], answer: 1 }],
    canDo: ["Superlativ চিনতে পারি", "প্রিয় কাজ নিয়ে পড়ে বুঝতে পারি"]
  }),
  L3("6c", 31, "Superlativ — am schönsten, am besten", {
    skill: "grammar", topic: "Superlativ",
    goal: "Superlativ বানাতে পারবে: am + adjective + -sten।",
    scene: "মঞ্চে তিনটা ট্রফি: তৃতীয়, দ্বিতীয়, প্রথম — সবার ওপরে সোনার ট্রফি।",
    explain: "Superlativ: am + adjective + -(e)sten: schön → am schönsten, kurz → am kürzesten, leicht → am leichtesten। d/t/s/ß/z দিয়ে শেষ হলে -esten: am kürzesten, am interessantesten। অনিয়মিত: gut → am besten, gern → am liebsten, viel → am meisten, nah → am nächsten, hoch → am höchsten। ছোট adjective-এ প্রায়ই Umlaut: groß → am größten, alt → am ältesten।",
    dialogue: [["Karim", "Was ist am wichtigsten für dich?", "তোমার কাছে সবচেয়ে জরুরি কী?"], ["Sofia", "Meine Familie ist am wichtigsten.", "পরিবার সবচেয়ে জরুরি।"], ["Karim", "Und was machst du am liebsten?", "আর সবচেয়ে কী করতে পছন্দ করো?"], ["Sofia", "Ich koche am liebsten für Freunde.", "বন্ধুদের জন্য রান্না সবচেয়ে পছন্দ করি।"]],
    examples: [["Dieses Handy ist am billigsten.", "এই ফোন সবচেয়ে সস্তা।"], ["Er wohnt am nächsten zur Schule.", "সে স্কুলের সবচেয়ে কাছে থাকে।"], ["Sie lernt am meisten am Wochenende.", "সে সপ্তাহান্তে সবচেয়ে বেশি পড়ে।"], ["Das war am schwierigsten.", "ওটা সবচেয়ে কঠিন ছিল।"]],
    words: [["der Superlativ", "সবচেয়ে রূপ (am …-sten)"], ["am besten", "সবচেয়ে ভালো"], ["am meisten", "সবচেয়ে বেশি"], ["am nächsten", "সবচেয়ে কাছে"], ["am größten", "সবচেয়ে বড়"], ["am billigsten", "সবচেয়ে সস্তা"]],
    decoy: "besser",
    media: [LK("Onlineübung 3", 3, "Kapitel 3 · Aufgabe 6c", "1376549099869033427")],
    game2: { type: "table", title: "📋 তিন রূপের টেবিল", instruction: "Komparativ ও Superlativ লেখো।", columns: ["adjective", "Komparativ", "Superlativ"], rows: [{ label: "schön", cells: ["schöner", "am schönsten"] }, { label: "kurz", cells: ["kürzer", "am kürzesten"] }, { label: "gut", cells: ["besser", "am besten"] }, { label: "gern", cells: ["lieber", "am liebsten"] }, { label: "viel", cells: ["mehr", "am meisten"] }, { label: "nah", cells: ["näher", "am nächsten"] }] },
    practice: [{ q: "‘viel’-এর Superlativ?", options: ["am vielsten", "am meisten", "am mehrsten"], answer: 1 }, { q: "কোনটি ঠিক?", options: ["am kurzsten", "am kürzesten", "am kürzersten"], answer: 1 }],
    canDo: ["Superlativ বানাতে পারি", "অনিয়মিত রূপ জানি"]
  }),
  L3("6d", 31, "Interview করো — সবচেয়ে প্রিয় কী?", {
    skill: "speak", topic: "Superlativ interview",
    goal: "Superlativ দিয়ে প্রশ্ন করে উত্তর দিতে ও অন্যের কথা বলতে পারবে।",
    scene: "দুজন মুখোমুখি interview করছে, খাতায় উত্তর লিখছে।",
    explain: "প্রশ্ন: Was gefällt dir am besten? Was machst du am liebsten? Was ist dir am wichtigsten? সময় নিতে বাক্য: Wie sagt man gleich? Warte mal! Ähm … Ein … Dings. Wie heißt das? — শব্দ মনে না এলে এগুলো বললে কথা থামে না।",
    dialogue: [["Hanna", "Was gefällt dir im Beruf am besten?", "পেশায় সবচেয়ে কী ভালো লাগে?"], ["Omar", "Ähm … die Arbeit mit Menschen gefällt mir am besten.", "উম… মানুষের সঙ্গে কাজ সবচেয়ে ভালো লাগে।"], ["Hanna", "Und was ist dir am wichtigsten?", "আর সবচেয়ে জরুরি কী?"], ["Omar", "Meine Familie. Warte mal … ja, die Familie.", "পরিবার। দাঁড়াও… হ্যাঁ, পরিবার।"]],
    examples: [["Was macht dich am glücklichsten?", "কী তোমাকে সবচেয়ে খুশি করে?"], ["Wer ist für dich am wichtigsten?", "কে তোমার কাছে সবচেয়ে জরুরি?"], ["Wie sagt man gleich auf Deutsch?", "জার্মানে যেন কী বলে?"], ["Er ist am liebsten mit Menschen zusammen.", "সে মানুষের সঙ্গে থাকতে সবচেয়ে পছন্দ করে।"]],
    words: [["gefallen", "ভালো লাগা"], ["glücklich", "খুশি"], ["warte mal", "দাঁড়াও তো"], ["das Dings", "ওই জিনিসটা (নাম মনে না এলে)"], ["zusammen", "একসঙ্গে"], ["der Beruf", "পেশা"]],
    decoy: "schnell",
    media: [A("1.23", "Kapitel 3 · Aufgabe 6d, e", "14838toc19883")],
    game2: { type: "speak", title: "🗣️ Interview", instruction: "প্রশ্ন ও উত্তর দুটোই জোরে বলো।", items: ["Was machst du in der Freizeit am liebsten?", "Was gefällt dir am besten?", "Was ist dir am wichtigsten?", "Was macht dich am glücklichsten?"], checklist: ["Superlativ ব্যবহার করেছি", "নিজের উত্তর দিয়েছি", "সময় নেওয়ার বাক্য জানি"] },
    practice: [{ q: "শব্দ মনে না এলে কোনটি বলা যায়?", options: ["Wie heißt das?", "Auf Wiedersehen.", "Keine Ahnung nie."], answer: 0 }],
    canDo: ["Superlativ দিয়ে interview করতে পারি", "সময় নেওয়ার বাক্য জানি"]
  }),
  L3("7", 31, "দলে খোঁজো — কে সবচেয়ে…?", {
    skill: "speak", topic: "দলে Superlativ",
    goal: "দলে কে সবচেয়ে বেশি/তাড়াতাড়ি/কাছে থাকে খুঁজে বলতে পারবে।",
    scene: "দলে সবাই হাসছে, বোর্ডে প্রশ্নের তালিকা।",
    explain: "প্রশ্নের ধরন: Wer lernt am Wochenende am meisten? Wer kommt am frühesten? Wer singt am schönsten? Wer wohnt am nächsten zur Schule? উত্তরে নাম + Superlativ: Nadia lernt am meisten.",
    dialogue: [["Emil", "Wer kommt immer am frühesten zum Kurs?", "কে সবসময় সবচেয়ে আগে কোর্সে আসে?"], ["Sofia", "Karim kommt am frühesten.", "করিম সবচেয়ে আগে আসে।"], ["Emil", "Und wer wohnt am nächsten?", "আর কে সবচেয়ে কাছে থাকে?"], ["Sofia", "Ich wohne am nächsten zur Sprachschule.", "আমি ভাষা স্কুলের সবচেয়ে কাছে থাকি।"]],
    examples: [["Sie tippt am schnellsten Nachrichten.", "সে সবচেয়ে দ্রুত message লেখে।"], ["Er macht am liebsten Grammatikübungen.", "সে ব্যাকরণ অনুশীলন সবচেয়ে পছন্দ করে।"], ["Wer singt am schönsten?", "কে সবচেয়ে সুন্দর গায়?"], ["Wir lernen am meisten am Sonntag.", "রবিবারে সবচেয়ে বেশি পড়ি।"]],
    words: [["am frühesten", "সবচেয়ে আগে"], ["am schnellsten", "সবচেয়ে দ্রুত"], ["am schönsten", "সবচেয়ে সুন্দর"], ["tippen", "টাইপ করা"], ["die Nachricht", "message"], ["die Sprachschule", "ভাষা স্কুল"]],
    decoy: "am lautesten",
    practice: [{ q: "‘সবচেয়ে দ্রুত’ কোনটি?", options: ["am schnellsten", "schneller", "schnell"], answer: 0 }],
    canDo: ["Wer … am …sten প্রশ্ন করতে পারি", "দলের তথ্য বলতে পারি"]
  }),
  L3("8a", 32, "শুনে বাছো ও মতামত পড়ো — ছবি post করা", {
    skill: "listen", topic: "ছবি post করার মতামত",
    goal: "শুনে সমস্যা ধরতে ও মন্তব্য পড়ে কে পক্ষে কে বিপক্ষে বুঝতে পারবে।",
    scene: "ফোনের পর্দায় ছবি আর মন্তব্য, পাশে চারজনের ছবি।",
    explain: "মতামতের লেখায় dass-বাক্য অনেক: Ich finde es gut, dass man Kontakt hat. Es nervt mich, dass Leute alles posten। পড়ার সময় প্রথমে বোঝো লেখক পক্ষে না বিপক্ষে: gut/toll/praktisch = পক্ষে; nervt/peinlich/kritisch = বিপক্ষে। লম্বা লেখা দুইবার পড়ো: প্রথমে দ্রুত মূল কথা, তারপর ধীরে বিস্তারিত।",
    dialogue: [["Mina", "Findest du es gut, dass Leute Fotos posten?", "মানুষ ছবি post করে, ভালো মনে করো?"], ["Yusuf", "Ja, ich finde es praktisch. Man hat immer Kontakt.", "হ্যাঁ, সুবিধাজনক মনে করি। সবসময় যোগাযোগ থাকে।"], ["Mina", "Mich nervt es, dass manche alles posten.", "কেউ কেউ সব post করে, এটা বিরক্ত করে।"], ["Yusuf", "Das stimmt. Privates sollte man nicht posten.", "ঠিক। ব্যক্তিগত জিনিস post করা উচিত নয়।"]],
    examples: [["Ich finde es toll, dass man Freunde schnell informieren kann.", "বন্ধুদের দ্রুত জানানো যায়, দারুণ মনে করি।"], ["Es ist peinlich, dass er alles postet.", "সে সব post করে, লজ্জার।"], ["Man soll keine Fotos von Kindern posten.", "বাচ্চাদের ছবি post করা উচিত নয়।"], ["Ich mag es, dass ich alles teilen kann.", "সব ভাগ করতে পারি, ভালো লাগে।"]],
    words: [["nerven", "বিরক্ত করা"], ["peinlich", "লজ্জার"], ["kritisch", "সমালোচনামূলক"], ["teilen", "ভাগ করা"], ["privat", "ব্যক্তিগত"], ["vorsichtig", "সতর্ক"]],
    decoy: "praktisch",
    media: [A("1.24", "Kapitel 3 · Aufgabe 8a", "14839toc19884")],
    game2: { type: "listen", title: "🎧 শুনে বাছো: মতামত কী?", instruction: "🔊 বাক্য শুনে ঠিক অর্থ বাছো।", items: [
      { say: "Ich finde es gut, dass man immer Kontakt mit Freunden hat.", q: "সে কেন ভালো মনে করে?", options: ["বন্ধুদের সঙ্গে যোগাযোগ থাকে", "ছবি সুন্দর হয়", "টাকা পাওয়া যায়"], answer: 0 },
      { say: "Es nervt mich, dass manche Leute jede Aktivität posten.", q: "কী তাকে বিরক্ত করে?", options: ["ফোন ধীর", "সব কাজ post করা", "ছবি খারাপ"], answer: 1 },
      { say: "Man sollte keine Fotos von Kindern posten.", q: "তার মত কী?", options: ["বাচ্চাদের ছবি post করা উচিত নয়", "বেশি ছবি post করা উচিত", "শুধু বাচ্চাদের ছবি post করা উচিত"], answer: 0 },
      { say: "Ich habe viele Likes für mein Foto bekommen.", q: "সে কী পেয়েছে?", options: ["অনেক like", "নতুন চাকরি", "চিঠি"], answer: 0 }] },
    practice: [{ q: "কোন শব্দ বিপক্ষে মত বোঝায়?", options: ["toll", "nervt", "praktisch"], answer: 1 }],
    canDo: ["মতামতের লেখা পড়ে পক্ষ বুঝতে পারি", "dass-বাক্য চিনি"]
  }),
  L3("8c", 32, "ভালো দিক, খারাপ দিক — তালিকা বানাও", {
    skill: "write", topic: "ছবি post-এর ভালো-খারাপ",
    goal: "মন্তব্য থেকে ভালো ও খারাপ দিক আলাদা করে তালিকা বানাতে পারবে।",
    scene: "খাতায় দুই কলাম: Vorteil আর Nachteil, প্রতিটায় point।",
    explain: "Vorteil = ভালো দিক, Nachteil = খারাপ দিক। ভালো: praktisch, schnell informieren, Kontakt bleiben, Likes bekommen। খারাপ: alles zeigen, Privates posten, peinlich, Probleme im Job। তালিকা বানালে নিজের মতামত বলা সহজ হয়।",
    dialogue: [["Arif", "Was ist ein Vorteil vom Posten?", "Post করার ভালো দিক কী?"], ["Nadia", "Man kann Freunde schnell informieren.", "বন্ধুদের দ্রুত জানানো যায়।"], ["Arif", "Und ein Nachteil?", "আর খারাপ দিক?"], ["Nadia", "Man zeigt zu viel Privates.", "ব্যক্তিগত জিনিস বেশি দেখানো হয়।"]],
    examples: [["Ein Vorteil ist der Kontakt mit Freunden.", "ভালো দিক বন্ধুদের সঙ্গে যোগাযোগ।"], ["Ein Nachteil ist: Alle sehen alles.", "খারাপ দিক: সবাই সব দেখে।"], ["Man bekommt schnell viele Likes.", "দ্রুত অনেক like পাওয়া যায়।"], ["Das kann Probleme im Job machen.", "চাকরিতে সমস্যা হতে পারে।"]],
    words: [["der Vorteil", "ভালো দিক"], ["der Nachteil", "খারাপ দিক"], ["informieren", "জানানো"], ["zeigen", "দেখানো"], ["das Problem", "সমস্যা"], ["schnell", "দ্রুত"]],
    decoy: "die Meinung",
    media: [V("Video 08", "Kapitel 3 · Aufgabe 8c", "958toc19813")],
    game2: { type: "mark", title: "☑️ Mark করো: কোনগুলো ভালো দিক?", instruction: "Vorteil-এ tick দাও।", options: ["Freunde schnell informieren", "zu viel Privates zeigen", "Kontakt bleiben", "Probleme im Job", "Likes bekommen", "peinliche Fotos"], answers: [0, 2, 4] },
    practice: [{ q: "‘Nachteil’ মানে?", options: ["ভালো দিক", "খারাপ দিক", "মতামত"], answer: 1 }],
    canDo: ["ভালো-খারাপ তালিকা বানাতে পারি", "Vorteil/Nachteil ব্যবহার করতে পারি"]
  }),
  L3("9a", 33, "Nebensatz mit dass — verb শেষে", {
    skill: "grammar", topic: "dass-বাক্যের গঠন",
    goal: "dass দিয়ে মতামতের বাক্য বানাতে পারবে: dass + কে + … + verb শেষে।",
    scene: "বোর্ডে বাক্য, dass আর শেষের verb রঙিন দাগে।",
    explain: "dass-বাক্য weil-এর মতোই: verb শেষে। Ich finde es gut, dass man Kontakt hat. Ich denke, dass das Posten praktisch ist. আলাদা হয় এমন verb dass-অংশে আলাদা হয় না: …, dass er morgen ankommt। Perfekt/modalverb শেষে: …, dass ich Fotos gepostet habe / …, dass man alles teilen kann। শুরুতে প্রায়ই es থাকে: Ich finde es gut/schlecht/wichtig, dass …",
    dialogue: [["Sofia", "Was denkst du über das Posten?", "Post করা নিয়ে কী ভাবো?"], ["Karim", "Ich denke, dass es praktisch ist.", "ভাবি, সুবিধাজনক।"], ["Sofia", "Ich finde es nicht gut, dass Leute Kinderfotos posten.", "বাচ্চাদের ছবি post করা ভালো মনে করি না।"], ["Karim", "Da hast du recht. Ich möchte, dass man vorsichtig ist.", "ঠিক বলেছ। চাই মানুষ সতর্ক হোক।"]],
    examples: [["Ich glaube, dass Deutsch wichtig ist.", "বিশ্বাস করি জার্মান জরুরি।"], ["Sie sagt, dass sie morgen kommt.", "সে বলে কাল আসবে।"], ["Es ist gut, dass wir zusammen lernen.", "একসঙ্গে শিখি, ভালো।"], ["Ich mag es, dass ich alles teilen kann.", "সব ভাগ করতে পারি, ভালো লাগে।"]],
    words: [["dass", "যে (অধীন বাক্য শুরু)"], ["denken", "ভাবা"], ["glauben", "বিশ্বাস করা"], ["meinen", "মনে করা"], ["recht haben", "ঠিক বলা"], ["wichtig", "জরুরি"]],
    decoy: "weil",
    media: [LK("Onlineübung 4", 3, "Kapitel 3 · Aufgabe 9b", "401249235985335017")],
    game2: { type: "fill", title: "✍️ dass-বাক্য শেষ করো", instruction: "শেষে ঠিক verb বসাও।", items: [["Ich finde es gut, dass man Kontakt ___. (haben)", "hat"], ["Sie denkt, dass das Posten praktisch ___. (sein)", "ist"], ["Ich mag es, dass ich alles teilen ___. (können)", "kann"], ["Er sagt, dass er Fotos gepostet ___. (haben)", "hat"], ["Wir hoffen, dass du morgen ___. (kommen)", "kommst"]] },
    practice: [{ q: "কোনটি ঠিক?", options: ["Ich denke, dass ist es gut.", "Ich denke, dass es gut ist.", "Ich denke, dass gut es ist."], answer: 1 }],
    canDo: ["dass-বাক্য বানাতে পারি", "verb শেষে রাখি"]
  }),
  L3("9c", 33, "অন্যের মতামত dass দিয়ে বলো", {
    skill: "write", topic: "মতামত রিপোর্ট করা",
    goal: "অন্যের কথা dass দিয়ে নিজের বাক্যে বলতে পারবে।",
    scene: "মন্তব্যের কার্ড থেকে বাক্য বানানো হচ্ছে খাতায়।",
    explain: "শুরু বদলে বলো: Er sagt, dass … Sie findet es gut, dass … Er denkt, dass … Sie mag es nicht, dass … মূল বাক্যের verb dass-অংশে শেষে যায়: Handys sind praktisch → Sie sagt, dass Handys praktisch sind।",
    dialogue: [["Hanna", "Was sagt Mina über Handys?", "মিনা ফোন নিয়ে কী বলে?"], ["Emil", "Sie sagt, dass Handys praktisch sind.", "সে বলে ফোন সুবিধাজনক।"], ["Hanna", "Und Omar?", "আর ওমর?"], ["Emil", "Er findet, dass man keine Kinderfotos posten soll.", "সে মনে করে বাচ্চাদের ছবি post করা উচিত নয়।"]],
    examples: [["Sie denkt, dass man sofort Likes bekommen kann.", "সে ভাবে সঙ্গে সঙ্গে like পাওয়া যায়।"], ["Er mag es nicht, dass Leute alles schicken.", "মানুষ সব পাঠায়, সে পছন্দ করে না।"], ["Sie findet es gut, dass man Kontakt bleibt.", "যোগাযোগ থাকে, ভালো মনে করে।"], ["Er sagt, dass er seinen Job verloren hat.", "সে বলে চাকরি হারিয়েছে।"]],
    words: [["sagen", "বলা"], ["sofort", "সঙ্গে সঙ্গে"], ["verlieren", "হারানো"], ["schicken", "পাঠানো"], ["bleiben", "থাকা"], ["sollen", "উচিত"]],
    decoy: "fragen",
    game2: { type: "write", title: "✍️ dass-বাক্য লেখো", instruction: "তিনটা মতামত dass দিয়ে লেখো।", placeholder: "… sagt, dass …\n… findet es gut, dass …\nIch denke, dass …", sample: "Mina sagt, dass Handys praktisch sind. Omar findet es nicht gut, dass man alles postet. Ich denke, dass man vorsichtig sein soll." },
    practice: [{ q: "‘Sie sagt, dass …’ কোনটি ঠিক শেষ?", options: ["… sie kommt morgen.", "… sie morgen kommt.", "… kommt sie morgen."], answer: 1 }],
    canDo: ["অন্যের মতামত রিপোর্ট করতে পারি", "শুরু বদলে বলতে পারি"]
  }),
  L3("10", 33, "নিজের মতামত বলো — ছবি post করা", {
    skill: "speak", topic: "নিজের মতামত",
    goal: "ভালো-খারাপ দিক মিলিয়ে নিজের মতামত dass দিয়ে বলতে পারবে।",
    scene: "দলে বসে আলোচনা, বোর্ডে মতামতের বাক্য।",
    explain: "মতামতের কাঠামো: Ich glaube/denke/finde, dass … Ich finde es gut/wichtig, dass … Ich bin froh, dass … Es ist schlecht, dass … Ich mag es (nicht), dass … দুই দিক বলতে: Einerseits … , andererseits … (একদিকে…, অন্যদিকে…)",
    dialogue: [["Rita", "Was ist deine Meinung zum Posten?", "Post করা নিয়ে তোমার মত কী?"], ["Yusuf", "Ich finde, dass Posten praktisch ist. Man bleibt in Kontakt.", "মনে করি সুবিধাজনক। যোগাযোগ থাকে।"], ["Rita", "Aber man zeigt zu viel Privates.", "কিন্তু ব্যক্তিগত জিনিস বেশি দেখানো হয়।"], ["Yusuf", "Das stimmt. Ich denke, dass man vorsichtig sein soll.", "ঠিক। ভাবি সতর্ক হওয়া উচিত।"]],
    examples: [["Ich bin froh, dass ich meine Familie oft sehen kann.", "পরিবারকে প্রায়ই দেখতে পারি, খুশি।"], ["Es ist nicht gut, dass alle alles sehen.", "সবাই সব দেখে, ভালো নয়।"], ["Ich mag es, dass Freunde meine Fotos sehen.", "বন্ধুরা ছবি দেখে, ভালো লাগে।"], ["Einerseits ist es praktisch, andererseits nervt es.", "একদিকে সুবিধাজনক, অন্যদিকে বিরক্তিকর।"]],
    words: [["die Meinung", "মতামত"], ["froh", "খুশি"], ["einerseits … andererseits", "একদিকে… অন্যদিকে…"], ["in Kontakt bleiben", "যোগাযোগে থাকা"], ["zu viel", "অতিরিক্ত"], ["wirklich", "সত্যিই"]],
    decoy: "vielleicht",
    game2: { type: "speak", title: "🗣️ আমার মতামত", instruction: "ভালো দিক, খারাপ দিক, নিজের মত — তিন বাক্যে বলো।", items: ["Ich finde es gut, dass …", "Aber es ist nicht gut, dass …", "Ich denke, dass man … soll."], checklist: ["dass-বাক্য ব্যবহার করেছি", "দুই দিক বলেছি", "নিজের মত দিয়েছি"] },
    practice: [{ q: "মতামত শুরুর বাক্য কোনটি?", options: ["Ich denke, dass …", "Gestern habe ich …", "Wie viel kostet …?"], answer: 0 }],
    canDo: ["নিজের মতামত dass দিয়ে বলতে পারি", "দুই দিক মিলিয়ে বলতে পারি"]
  }),
  L3("11a", 33, "উচ্চারণ: b নাকি w? — শুনে বাছো", {
    skill: "pronounce", topic: "b ও w ধ্বনি",
    goal: "b আর w ধ্বনি শুনে আলাদা করতে পারবে (web ঠিকানা শুনে)।",
    scene: "কানে হেডফোন, সামনে web ঠিকানার জোড়া কার্ড।",
    explain: "জার্মানে w উচ্চারণ বাংলার ‘ভ’-এর মতো (ঠোঁট-দাঁত): Wasser, warum, wohnen। b ঠোঁট দুটো মিলিয়ে: Buch, billig, aber। শব্দের শেষে b শুনতে p-এর মতো: gelb, halb। web ঠিকানায় b/w গুলিয়ে গেলে ভুল পাতায় যাবে, তাই কান তৈরি করো।",
    dialogue: [["Mina", "Heißt es „balder“ oder „walder“?", "‘balder’ নাকি ‘walder’?"], ["Arif", "„Balder“ mit b. Hörst du den Unterschied?", "b দিয়ে ‘balder’। পার্থক্য শুনছ?"], ["Mina", "Ja, w ist wie ein weiches v.", "হ্যাঁ, w নরম ভ-এর মতো।"], ["Arif", "Genau. Und b ist mit beiden Lippen.", "ঠিক। আর b দুই ঠোঁটে।"]],
    examples: [["Warum willst du das Buch bezahlen?", "বইটার টাকা দিতে চাও কেন?"], ["Wo bist du am Wochenende?", "সপ্তাহান্তে কোথায় থাকো?"], ["Wahrscheinlich will er wieder ein E-Book.", "সম্ভবত সে আবার e-book চায়।"], ["Wer braucht wie oft sein Handy?", "কার কত ঘন ঘন ফোন লাগে?"]],
    words: [["bezahlen", "টাকা দেওয়া"], ["warum", "কেন"], ["wahrscheinlich", "সম্ভবত"], ["wieder", "আবার"], ["brauchen", "দরকার হওয়া"], ["die Web-Adresse", "web ঠিকানা"]],
    decoy: "das Wasser",
    media: [A("1.25", "Kapitel 3 · Aufgabe 11a", "14840toc19885"), A("1.26", "Kapitel 3 · Aufgabe 11b", "14841toc19886")],
    game2: { type: "listen", title: "🎧 শুনে বাছো: b নাকি w?", instruction: "🔊 শব্দ শুনে ঠিক বানান বাছো।", items: [
      { say: "Wasser", q: "কোন বানান শুনলে?", options: ["Basser", "Wasser", "Vasser"], answer: 1 },
      { say: "Buch", q: "কোন বানান শুনলে?", options: ["Wuch", "Buch", "Puch"], answer: 1 },
      { say: "warum", q: "কোন বানান শুনলে?", options: ["barum", "warum", "varum"], answer: 1 },
      { say: "billig", q: "কোন বানান শুনলে?", options: ["willig", "billig", "pillig"], answer: 1 }] },
    practice: [{ q: "জার্মান w-এর উচ্চারণ কোনটির মতো?", options: ["বাংলা ‘ব’", "বাংলা ‘ভ’", "বাংলা ‘উ’"], answer: 1 }],
    canDo: ["b/w শুনে আলাদা করতে পারি", "w ঠিক উচ্চারণ করতে পারি"]
  }),
  L3("12a", 34, "Film নিয়ে কথা বলো — কোন ধরনের film?", {
    skill: "speak", topic: "film-এর ধরন",
    goal: "film-এর অভ্যাস ও প্রিয় film নিয়ে প্রশ্ন-উত্তর করতে পারবে।",
    scene: "সিনেমা হলের সামনে poster, বন্ধুরা কথা বলছে।",
    explain: "Film-এর ধরন: die Komödie (হাসির), der Thriller, der Liebesfilm, der Krimi (অপরাধ), der Fantasy-Film, der Actionfilm। প্রশ্ন: Wie oft siehst du Filme? Welche Filme siehst du gern? Wo siehst du Filme: im Kino, im Fernsehen oder im Internet? Was ist dein Lieblingsfilm?",
    dialogue: [["Hanna", "Wie oft siehst du Filme?", "কত ঘন ঘন film দেখো?"], ["Karim", "Jedes Wochenende. Ich sehe gern Krimis.", "প্রতি সপ্তাহান্তে। অপরাধ film পছন্দ করি।"], ["Hanna", "Wo siehst du sie?", "কোথায় দেখো?"], ["Karim", "Meistens im Internet, manchmal im Kino.", "বেশিরভাগ internet-এ, মাঝে মাঝে সিনেমা হলে।"]],
    examples: [["Mein Lieblingsfilm ist eine Komödie.", "প্রিয় film একটা হাসির film।"], ["Bei diesem Film habe ich viel gelacht.", "এই film-এ অনেক হেসেছি।"], ["Sie weint bei Liebesfilmen.", "ভালোবাসার film-এ সে কাঁদে।"], ["Wer ist dein Lieblingsschauspieler?", "প্রিয় অভিনেতা কে?"]],
    words: [["der Film", "film/সিনেমা"], ["die Komödie", "হাসির film"], ["der Krimi", "অপরাধ film"], ["der Lieblingsfilm", "প্রিয় film"], ["lachen", "হাসা"], ["weinen", "কাঁদা"]],
    decoy: "das Buch",
    practice: [{ q: "‘Krimi’ কোন ধরনের film?", options: ["হাসির", "অপরাধের", "ভালোবাসার"], answer: 1 }],
    canDo: ["film-এর ধরন জানি", "প্রিয় film নিয়ে বলতে পারি"]
  }),
  L3("12b", 34, "Film-এর বর্ণনা পড়ো — শিরোনাম মেলাও", {
    skill: "read", topic: "film-এর বর্ণনা",
    goal: "film-এর ছোট বর্ণনা পড়ে মূল বিষয় ও শিরোনাম মেলাতে পারবে।",
    scene: "তিনটা film-এর poster, নিচে ছোট বর্ণনা।",
    explain: "Film বর্ণনার শব্দ: die Hauptperson (মূল চরিত্র), die Geschichte (গল্প), die Freundschaft (বন্ধুত্ব), die Kindheit (শৈশব), der Unfall (দুর্ঘটনা), die Krankheit (অসুখ), die Träume (স্বপ্ন)। পড়ার সময় কে, কোথায়, কী সমস্যা — এই তিন তথ্য খোঁজো।",
    dialogue: [["Sofia", "Worum geht es in dem Film?", "film-টা কী নিয়ে?"], ["Omar", "Es geht um Freundschaft und eine Krankheit.", "বন্ধুত্ব আর অসুখ নিয়ে।"], ["Sofia", "Und der andere Film?", "আর অন্য film-টা?"], ["Omar", "Er erzählt die Geschichte von einem Kind und seiner Familie.", "একটা বাচ্চা আর তার পরিবারের গল্প বলে।"]],
    examples: [["Die Hauptpersonen sind sechs Jugendliche.", "মূল চরিত্র ছয়জন তরুণ।"], ["Die Geschichte spielt in Berlin.", "গল্প বার্লিনে ঘটে।"], ["Der Film zeigt, dass Familie wichtig ist.", "film দেখায় পরিবার জরুরি।"], ["Sie findet ihr Leben langweilig.", "সে জীবন বিরক্তিকর মনে করে।"]],
    words: [["die Hauptperson", "মূল চরিত্র"], ["die Geschichte", "গল্প"], ["die Freundschaft", "বন্ধুত্ব"], ["die Kindheit", "শৈশব"], ["der Unfall", "দুর্ঘটনা"], ["langweilig", "বিরক্তিকর"]],
    decoy: "spannend",
    practice: [{ q: "‘Es geht um …’ মানে?", options: ["এটা … নিয়ে", "এটা … থেকে", "এটা … পরে"], answer: 0 }],
    canDo: ["film বর্ণনা পড়ে বিষয় ধরতে পারি", "শিরোনাম মেলাতে পারি"]
  }),
  L3("12c", 35, "Film-এর ছোট বর্ণনা লেখো", {
    skill: "write", topic: "film বর্ণনা লেখা",
    goal: "কাঠামো দিয়ে film-এর ছোট বর্ণনা লিখতে ও কোনটা দেখতে চাও বলতে পারবে।",
    scene: "খাতায় film বর্ণনার কাঠামো, পাশে poster।",
    explain: "কাঠামো: Der Film heißt … Er erzählt die Geschichte von … Die Geschichte spielt in … Die Hauptperson ist … Es geht um … Der Film zeigt, dass … এই ছয় বাক্যেই পুরো বর্ণনা হয়ে যায়।",
    dialogue: [["Arif", "Welchen Film möchtest du gern sehen?", "কোন film দেখতে চাও?"], ["Mina", "Den Film über die Freunde. Er klingt spannend.", "বন্ধুদের নিয়ে film-টা। রোমাঞ্চকর শোনাচ্ছে।"], ["Arif", "Warum?", "কেন?"], ["Mina", "Weil Freundschaft mir wichtig ist.", "কারণ বন্ধুত্ব আমার কাছে জরুরি।"]],
    examples: [["Der Film heißt „Der lange Weg“.", "film-এর নাম ‘লম্বা পথ’।"], ["Er erzählt die Geschichte von einem Mädchen.", "একটা মেয়ের গল্প বলে।"], ["Die Geschichte spielt in einer kleinen Stadt.", "গল্প ছোট শহরে ঘটে।"], ["Es geht um Träume und Familie.", "স্বপ্ন আর পরিবার নিয়ে।"]],
    words: [["heißen", "নাম হওয়া"], ["erzählen", "বলা/বর্ণনা করা"], ["spielen in", "ঘটা (গল্প কোথায়)"], ["zeigen", "দেখানো"], ["spannend", "রোমাঞ্চকর"], ["klingen", "শোনানো"]],
    decoy: "das Ende",
    game2: { type: "write", title: "✍️ Film বর্ণনা", instruction: "কাঠামো দিয়ে একটা film-এর বর্ণনা লেখো।", placeholder: "Der Film heißt …\nEr erzählt die Geschichte von …\nDie Geschichte spielt in …\nEs geht um …\nDer Film zeigt, dass …", sample: "Der Film heißt „Freunde fürs Leben“. Er erzählt die Geschichte von sechs Jugendlichen. Die Geschichte spielt in einem Krankenhaus. Es geht um Freundschaft. Der Film zeigt, dass Freunde wichtig sind." },
    practice: [{ q: "বর্ণনার শুরু কোনটি?", options: ["Der Film heißt …", "Ich heiße Film …", "Film ist heißt …"], answer: 0 }],
    canDo: ["film বর্ণনা লিখতে পারি", "কাঠামো ব্যবহার করতে পারি"]
  }),
  L3("13a", 35, "শুনে বাছো — সিনেমার পর কথা", {
    skill: "listen", topic: "film নিয়ে মতামত শোনা",
    goal: "শুনে কোন film দেখেছে ও কী ভালো লেগেছে ধরতে পারবে।",
    scene: "সিনেমা হল থেকে বেরিয়ে দুজন কথা বলছে, হাতে popcorn।",
    explain: "Film-এর মতামতের শব্দ: gefallen (ভালো লাগা), spannend, lustig, langweilig, die Schauspieler (অভিনেতা), die Filmmusik, das Ende, die Handlung (কাহিনি)। শুনতে গিয়ে ইতিবাচক/নেতিবাচক শব্দ আলাদা করো।",
    dialogue: [["Karim", "Wie war der Film?", "film কেমন ছিল?"], ["Sofia", "Super! Die Schauspieler waren toll.", "দারুণ! অভিনেতারা চমৎকার ছিল।"], ["Karim", "Und die Geschichte?", "আর গল্প?"], ["Sofia", "Sehr spannend. Das Ende hat mir gut gefallen.", "খুব রোমাঞ্চকর। শেষটা ভালো লেগেছে।"]],
    examples: [["Der Film war ein bisschen langweilig.", "film একটু বিরক্তিকর ছিল।"], ["Die Filmmusik war sehr gut.", "film-এর গান খুব ভালো ছিল।"], ["Das Ende hat mir nicht so gut gefallen.", "শেষটা তেমন ভালো লাগেনি।"], ["Ich finde, dass der Film sehr lang war.", "মনে করি film খুব লম্বা ছিল।"]],
    words: [["der Schauspieler / die Schauspielerin", "অভিনেতা/অভিনেত্রী"], ["die Handlung", "কাহিনি"], ["das Ende", "শেষ"], ["die Filmmusik", "film-এর গান"], ["lustig", "হাসির/মজার"], ["gefallen", "ভালো লাগা"]],
    decoy: "der Anfang",
    media: [A("1.27", "Kapitel 3 · Aufgabe 13a", "14842toc19887")],
    game2: { type: "listen", title: "🎧 শুনে বাছো: film কেমন ছিল?", instruction: "🔊 বাক্য শুনে ঠিক অর্থ বাছো।", items: [
      { say: "Die Schauspieler waren super und die Musik war toll.", q: "তার মত কী?", options: ["অভিনয় ও গান দারুণ", "film বিরক্তিকর", "শেষটা খারাপ"], answer: 0 },
      { say: "Der Film war ein bisschen langweilig und sehr lang.", q: "সমস্যা কী?", options: ["খুব ছোট", "বিরক্তিকর ও লম্বা", "খুব দামি"], answer: 1 },
      { say: "Das Ende hat mir überhaupt nicht gefallen.", q: "শেষটা কেমন লেগেছে?", options: ["খুব ভালো", "মোটামুটি", "একদম ভালো লাগেনি"], answer: 2 },
      { say: "Ich habe viel gelacht, der Film war sehr lustig.", q: "সে কেন হেসেছে?", options: ["film হাসির ছিল", "বন্ধু মজা করেছে", "খাবার ভালো ছিল"], answer: 0 }] },
    practice: [{ q: "‘überhaupt nicht’ মানে?", options: ["একটু", "একদম না", "খুব"], answer: 1 }],
    canDo: ["শুনে film-এর মতামত ধরতে পারি", "ইতিবাচক/নেতিবাচক আলাদা করতে পারি"]
  }),
  L3("13b", 35, "ইতিবাচক নাকি নেতিবাচক? — মন্তব্য সাজাও", {
    skill: "read", topic: "film মন্তব্যের ধরন",
    goal: "film নিয়ে মন্তব্য ইতিবাচক/নেতিবাচক ভাগ করতে পারবে।",
    scene: "বোর্ডে হাসি আর দুঃখের মুখ, নিচে মন্তব্যের কার্ড।",
    explain: "ইতিবাচক: toll, super, spannend, lustig, interessant, hat mir gefallen, hat toll gespielt। নেতিবাচক: langweilig, nicht logisch, hat mir nicht gefallen, überhaupt nicht, sehr lang। nicht/kein থাকলেই সাধারণত নেতিবাচক, তবে পুরো বাক্য পড়ো।",
    dialogue: [["Hanna", "„Die Handlung ist nicht logisch.“ Positiv oder negativ?", "‘কাহিনি যুক্তিসংগত নয়।’ ইতিবাচক না নেতিবাচক?"], ["Emil", "Negativ. Und „Sehr spannend!“ ist positiv.", "নেতিবাচক। আর ‘খুব রোমাঞ্চকর!’ ইতিবাচক।"], ["Hanna", "„Das Ende hat mir nicht so gut gefallen“?", "‘শেষটা তেমন ভালো লাগেনি’?"], ["Emil", "Auch negativ, aber nicht so stark.", "সেটাও নেতিবাচক, তবে তত জোরালো নয়।"]],
    examples: [["Die Schauspieler waren super.", "অভিনেতারা দারুণ ছিল।"], ["Der Film ist ein bisschen langweilig.", "film একটু বিরক্তিকর।"], ["Die Geschichte war sehr interessant.", "গল্প খুব মজার ছিল।"], ["Der Film hat mir überhaupt nicht gefallen.", "film একদম ভালো লাগেনি।"]],
    words: [["positiv", "ইতিবাচক"], ["negativ", "নেতিবাচক"], ["logisch", "যুক্তিসংগত"], ["stark", "জোরালো"], ["ein bisschen", "একটু"], ["überhaupt nicht", "একদম না"]],
    decoy: "neutral",
    game2: { type: "mark", title: "☑️ Mark করো: কোনগুলো ইতিবাচক?", instruction: "ইতিবাচক মন্তব্যে tick দাও।", options: ["Die Schauspieler waren super.", "Der Film war langweilig.", "Sehr spannend!", "Die Handlung ist nicht logisch.", "Die Musik war sehr gut.", "Das Ende hat mir nicht gefallen."], answers: [0, 2, 4] },
    practice: [{ q: "কোনটি নেতিবাচক?", options: ["Toll gespielt!", "Nicht logisch.", "Sehr lustig!"], answer: 1 }],
    canDo: ["মন্তব্য ভাগ করতে পারি", "ইতিবাচক/নেতিবাচক শব্দ জানি"]
  }),
  L3("13c", 35, "শেষ দেখা film নিয়ে লেখো ও মন্তব্য করো", {
    skill: "write", topic: "film নিয়ে লেখা",
    goal: "শেষ দেখা film বর্ণনা করে মন্তব্য লিখতে পারবে।",
    scene: "দেয়ালে সবার film লেখা টাঙানো, একজন পড়ছে।",
    explain: "লেখার ধাপ: বর্ণনা (Der Film heißt … Es geht um …) + মন্তব্য (Ich finde den Film …, denn … Die Schauspieler waren … Das Ende hat mir … gefallen)। denn-এর পরে verb দ্বিতীয় জায়গায়, weil-এর পরে শেষে — দুটোই ব্যবহার করতে পারো।",
    dialogue: [["Omar", "Welchen Film hast du zuletzt gesehen?", "শেষ কোন film দেখেছ?"], ["Rita", "Eine Komödie über eine Familie. Ich habe viel gelacht.", "পরিবার নিয়ে হাসির film। অনেক হেসেছি।"], ["Omar", "War er gut?", "ভালো ছিল?"], ["Rita", "Ja, die Schauspieler waren super und die Musik auch.", "হ্যাঁ, অভিনেতা আর গান দুটোই দারুণ।"]],
    examples: [["Zuletzt habe ich einen Krimi gesehen.", "শেষে অপরাধ film দেখেছি।"], ["Ich finde den Film super, denn ich habe viel gelacht.", "film দারুণ, কারণ অনেক হেসেছি।"], ["Die Bilder von der Landschaft haben mir gefallen.", "প্রকৃতির ছবি ভালো লেগেছে।"], ["Der Film war spannend, aber ein bisschen lang.", "film রোমাঞ্চকর, কিন্তু একটু লম্বা।"]],
    words: [["zuletzt", "শেষবার"], ["die Landschaft", "প্রকৃতির দৃশ্য"], ["das Bild", "ছবি"], ["denn", "কারণ"], ["kommentieren", "মন্তব্য করা"], ["beschreiben", "বর্ণনা করা"]],
    decoy: "der Trailer",
    game2: { type: "write", title: "✍️ আমার film মন্তব্য", instruction: "শেষ দেখা film নিয়ে বর্ণনা ও মন্তব্য লেখো।", placeholder: "Der Film heißt …\nEs geht um …\nIch finde den Film …, denn …\nDie Schauspieler waren …", sample: "Der Film heißt „Der lange Weg“. Es geht um ein Mädchen und ihre Familie. Ich finde den Film toll, denn die Geschichte ist spannend. Die Schauspieler waren super." },
    practice: [{ q: "‘zuletzt’ মানে?", options: ["প্রথমে", "শেষবার", "মাঝে"], answer: 1 }],
    canDo: ["film বর্ণনা ও মন্তব্য লিখতে পারি", "denn/weil ঠিক ব্যবহার করি"]
  }),
  L3("14a", 36, "🎬 Video: সবাই online, একজন ডাকছে", {
    skill: "video", topic: "online বন্ধুরা",
    goal: "video দেখে কে কী করছে আর কে কী করতে চায় ধরতে পারবে।",
    scene: "বাসায় সবাই ফোন/ল্যাপটপে ব্যস্ত, একজন দরজায় দাঁড়িয়ে ডাকছে।",
    explain: "Online কাজের verb আবার আসবে: chatten, spielen, Musik herunterladen, Videos ansehen, Fotos posten, Informationen suchen, eine App benutzen। কে কী করছে note করো, তারপর অনুমান করো এরপর কী হবে।",
    dialogue: [["Nadia", "Habt ihr Zeit? Gehen wir in den Park?", "সময় আছে? পার্কে যাব?"], ["Arif", "Ich chatte gerade mit Freunden.", "এখন বন্ধুদের সঙ্গে chat করছি।"], ["Karim", "Ich lerne für die Uni und suche Informationen.", "বিশ্ববিদ্যালয়ের জন্য পড়ছি, তথ্য খুঁজছি।"], ["Nadia", "Ihr seid immer online!", "তোমরা সবসময় online!"]],
    examples: [["Sie benutzt eine Sprachlern-App.", "সে ভাষা শেখার app ব্যবহার করে।"], ["Er lädt Musik herunter.", "সে গান download করছে।"], ["Sie sehen Videos an.", "তারা video দেখছে।"], ["Was möchtest du machen?", "কী করতে চাও?"]],
    words: [["herunterladen", "download করা"], ["ansehen", "দেখা (video)"], ["die App", "app"], ["gerade", "এই মুহূর্তে"], ["suchen", "খোঁজা"], ["immer", "সবসময়"]],
    decoy: "nie",
    media: [V("Video 06–08", "Kapitel 3 · Aufgabe 14a, 15a, 16a", "6663toc151650")],
    game2: { type: "mark", title: "☑️ Mark করো: কে কী করছে?", instruction: "দেখা অনুযায়ী tick দাও, আবার দেখে check করো।", options: ["কেউ chat করছে", "কেউ তথ্য খুঁজছে", "কেউ পার্কে যেতে চায়", "কেউ ঘুমাচ্ছে", "সবাই online ব্যস্ত"], answers: [0, 1, 2, 4] },
    practice: [{ q: "‘gerade’ মানে?", options: ["গতকাল", "এই মুহূর্তে", "পরে"], answer: 1 }],
    canDo: ["video থেকে online কাজ ধরতে পারি", "অনুমান করতে পারি এরপর কী হবে"]
  }),
  L3("15a", 36, "🎬 Video: দাঁড়াও! — কেন আসতে পারছে না?", {
    skill: "video", topic: "plan বদল",
    goal: "video দেখে অনুমান ঠিক হলো কি না ও কে কেন আসতে পারছে না ধরতে পারবে।",
    scene: "দরজায় একজন ব্যাগ নিয়ে তৈরি, অন্যজন ল্যাপটপের সামনে বসে আছে।",
    explain: "কারণ শুনতে weil ধরো: Er kann nicht mitkommen, weil er lernen muss। mitkommen = সঙ্গে যাওয়া। অনুমান যাচাই: War meine Vermutung richtig? Ja/Nein, denn …",
    dialogue: [["Sofia", "Kommst du mit in den Park?", "পার্কে সঙ্গে যাবে?"], ["Emil", "Warte mal! Ich muss noch lernen.", "দাঁড়াও! এখনো পড়তে হবে।"], ["Sofia", "Schade. Warum musst du lernen?", "দুঃখের। পড়তে হবে কেন?"], ["Emil", "Weil ich morgen eine Prüfung habe.", "কারণ কাল পরীক্ষা আছে।"]],
    examples: [["Er kann nicht mitkommen, weil er arbeiten muss.", "সঙ্গে যেতে পারবে না, কারণ কাজ আছে।"], ["Meine Vermutung war richtig.", "আমার অনুমান ঠিক ছিল।"], ["Sie wartet vor der Tür.", "সে দরজার সামনে অপেক্ষা করছে।"], ["Beeil dich, wir gehen gleich!", "তাড়াতাড়ি করো, এখনই যাচ্ছি!"]],
    words: [["mitkommen", "সঙ্গে যাওয়া"], ["die Vermutung", "অনুমান"], ["richtig", "ঠিক"], ["warten", "অপেক্ষা করা"], ["die Prüfung", "পরীক্ষা"], ["gleich", "এখনই"]],
    decoy: "falsch",
    media: [V("Video 06–08", "Kapitel 3 · Aufgabe 14a, 15a, 16a", "6663toc151650")],
    game2: { type: "mark", title: "☑️ Mark করো: video-তে কী হলো?", instruction: "দেখা অনুযায়ী tick দাও, আবার দেখে check করো।", options: ["কেউ সঙ্গে যেতে পারছে না", "কারণ বলা হয়", "পার্কের plan আছে", "কেউ রান্না করছে", "অপেক্ষা করা হয়"], answers: [0, 1, 2, 4] },
    practice: [{ q: "‘mitkommen’ মানে?", options: ["ফিরে আসা", "সঙ্গে যাওয়া", "দেরি করা"], answer: 1 }],
    canDo: ["কারণ শুনে ধরতে পারি", "অনুমান যাচাই করতে পারি"]
  }),
  L3("16a", 36, "🎬 Video: পার্কে picnic — ছবি নিয়ে রাগ", {
    skill: "video", topic: "পার্কে picnic",
    goal: "video দেখে পার্কে কে কী করছে ও ছবি নিয়ে কেন রাগ ধরতে পারবে।",
    scene: "পার্কে picnic-এর ঝুড়ি, একজন ছবি তুলছে, আরেকজন রাগী মুখে তাকিয়ে।",
    explain: "অনুভূতির শব্দ: sauer (রাগী), froh (খুশি), müde (ক্লান্ত)। ছবি নিয়ে: Das Foto gefällt mir nicht. Lösch das Foto, bitte! löschen = মুছে ফেলা। বন্ধুদের সঙ্গে কাজ: joggen, spazieren gehen, Eis essen, spielen, lange reden।",
    dialogue: [["Hanna", "Warum bist du sauer?", "রাগী কেন?"], ["Mina", "Das Foto gefällt mir nicht. Lösch es bitte!", "ছবিটা ভালো লাগছে না। মুছে ফেলো please!"], ["Hanna", "Okay, ich lösche es. Tut mir leid.", "ঠিক আছে, মুছছি। দুঃখিত।"], ["Mina", "Danke. Jetzt essen wir Eis!", "ধন্যবাদ। এবার আইসক্রিম খাই!"]],
    examples: [["Sie machen ein Picknick im Park.", "তারা পার্কে picnic করছে।"], ["Er spielt Frisbee mit Freunden.", "বন্ধুদের সঙ্গে frisbee খেলছে।"], ["Das Foto soll sie löschen.", "ছবিটা তার মুছে ফেলা উচিত।"], ["Wir reden lange und lachen viel.", "অনেকক্ষণ গল্প করি, অনেক হাসি।"]],
    words: [["das Picknick", "picnic"], ["sauer", "রাগী"], ["löschen", "মুছে ফেলা"], ["das Eis", "আইসক্রিম"], ["spazieren gehen", "হাঁটতে যাওয়া"], ["joggen", "দৌড়ানো"]],
    decoy: "schlafen",
    media: [V("Video 06–08", "Kapitel 3 · Aufgabe 14a, 15a, 16a", "6663toc151650")],
    game2: { type: "mark", title: "☑️ Mark করো: পার্কে কী হলো?", instruction: "দেখা অনুযায়ী tick দাও, আবার দেখে check করো।", options: ["picnic হচ্ছে", "ছবি তোলা হয়", "কেউ ছবি নিয়ে রাগী", "কেউ সাঁতার কাটছে", "খেলা হয়"], answers: [0, 1, 2, 4] },
    practice: [{ q: "‘sauer’ মানে এখানে?", options: ["টক", "রাগী", "ক্লান্ত"], answer: 1 }],
    canDo: ["video থেকে অনুভূতি ধরতে পারি", "ছবি মুছতে বলতে পারি"]
  }),
  L3("summary", 37, "Kurz und klar — Kapitel 3 সারাংশ", {
    skill: "grammar", topic: "Kapitel 3 ঝালাই",
    goal: "তুলনা, Superlativ, dass আর film-এর বাক্য ঝালাই করতে পারবে।",
    scene: "খাতায় Kapitel 3-এর মূল বাক্য আর টেবিল সাজানো।",
    explain: "তুলনা: Komparativ + als, so … wie। Superlativ: am …-sten। মতামত: Ich denke, dass … Film: Der Film heißt … Es geht um … Ich finde ihn …, denn …",
    dialogue: [["A", "Was machst du am liebsten online?", "online সবচেয়ে কী করতে পছন্দ করো?"], ["Nadia", "Ich sehe am liebsten Filme. Ich denke, dass Filme wichtig sind.", "film দেখতে সবচেয়ে পছন্দ করি। ভাবি film জরুরি।"], ["A", "Ist ein Tablet besser als ein Handy?", "Tablet কি ফোনের চেয়ে ভালো?"], ["Nadia", "Ein Tablet ist größer, aber ein Handy ist praktischer.", "Tablet বড়, কিন্তু ফোন সুবিধাজনক।"]],
    examples: [["Das Tablet ist leichter als der Laptop.", "Tablet laptop-এর চেয়ে হালকা।"], ["Sie lernt am meisten am Wochenende.", "সপ্তাহান্তে সবচেয়ে বেশি পড়ে।"], ["Ich finde es gut, dass man Kontakt hat.", "যোগাযোগ থাকে, ভালো মনে করি।"], ["Der Film war spannend und lustig.", "film রোমাঞ্চকর ও হাসির ছিল।"]],
    words: [["online", "online"], ["der Vergleich", "তুলনা"], ["die Meinung", "মতামত"], ["der Film", "film"], ["praktisch", "সুবিধাজনক"], ["wichtig", "জরুরি"]],
    decoy: "der Brief",
    summaryGroups: [
      ["মতামত", [["Ich glaube/denke/finde, dass …", "বিশ্বাস/ভাবি/মনে করি যে …"], ["Ich finde es gut/wichtig, dass …", "ভালো/জরুরি মনে করি যে …"], ["Ich bin froh, dass …", "খুশি যে …"], ["Es ist schlecht, dass …", "খারাপ যে …"], ["Ich mag es (nicht), dass …", "পছন্দ করি (না) যে …"]]],
      ["Film বর্ণনা", [["Der Film heißt …", "film-এর নাম …"], ["Er erzählt die Geschichte von …", "…-এর গল্প বলে"], ["Die Geschichte spielt in …", "গল্প …-এ ঘটে"], ["Die Hauptperson ist …", "মূল চরিত্র …"], ["Es geht um …", "… নিয়ে"], ["Der Film zeigt, dass …", "film দেখায় যে …"]]],
      ["Film মন্তব্য", [["Der Film ist/war toll/spannend/lustig.", "film দারুণ/রোমাঞ্চকর/হাসির"], ["Der Film hat mir sehr gut gefallen.", "film খুব ভালো লেগেছে"], ["Die Schauspieler waren super.", "অভিনেতারা দারুণ ছিল"], ["Der Film hat mir überhaupt nicht gefallen.", "film একদম ভালো লাগেনি"], ["Die Handlung ist nicht logisch.", "কাহিনি যুক্তিসংগত নয়"], ["Das Ende hat mir nicht so gut gefallen.", "শেষটা তেমন ভালো লাগেনি"]]]
    ],
    grammarNotes: [
      ["Komparativ ও Superlativ", "billig–billiger–am billigsten; groß–größer–am größten; kurz–kürzer–am kürzesten; gut–besser–am besten; gern–lieber–am liebsten; viel–mehr–am meisten; nah–näher–am nächsten।"],
      ["als ও wie", "আলাদা: praktischer als; সমান: (genau)so praktisch wie; না-বাচক: nicht so leicht wie।"],
      ["Nebensatz mit dass", "dass + subject + … + verb শেষে: …, dass man Kontakt hat / …, dass ich Fotos gepostet habe। আলাদা verb আলাদা হয় না: …, dass er ankommt।"]
    ],
    verbTable: { columns: ["adjective", "Komparativ", "Superlativ"], rows: [
      ["billig", "billiger", "am billigsten"], ["leicht", "leichter", "am leichtesten"],
      ["teuer", "teurer", "am teuersten"], ["groß", "größer", "am größten"],
      ["kurz", "kürzer", "am kürzesten"], ["nah", "näher", "am nächsten"],
      ["gut", "besser", "am besten"], ["gern", "lieber", "am liebsten"],
      ["viel", "mehr", "am meisten"]] },
    media: [V("Video 06–08", "Kapitel 3 · শেষে আবার দেখো", "6663toc151650")],
    game2: { type: "fill", title: "🏁 Final fill", instruction: "ঠিক রূপ বসাও।", items: [["Das Handy ist ___ als das Tablet. (klein)", "kleiner"], ["Sie singt am ___ in der Klasse. (schön)", "schönsten"], ["Ich denke, dass Deutsch wichtig ___. (sein)", "ist"], ["Er arbeitet ___ als ich. (viel)", "mehr"], ["Das ist so teuer ___ das andere. (wie/als)", "wie"], ["Wir lernen am ___ am Sonntag. (viel)", "meisten"]] },
    practice: [{ q: "‘gern’-এর Superlativ?", options: ["am gernsten", "am liebsten", "am liebersten"], answer: 1 }, { q: "কোনটি ঠিক?", options: ["größer wie", "größer als", "so größer wie"], answer: 1 }],
    canDo: ["তুলনা ও Superlativ জানি", "dass দিয়ে মতামত ও film মন্তব্য পারি"]
  })
  ]
};

export const NW_A2_K1_K3 = [chapterK1, chapterK2, chapterK3];
