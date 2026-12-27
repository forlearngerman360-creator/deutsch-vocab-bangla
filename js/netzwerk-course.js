// Private Netzwerk-inspired course. Roadmap/exercise types follow Kapitel 1;
// every explanation, dialogue, name, task text and illustration here is original.
const ISBN = "978-3-12-607156-7";
const M = (type, title, desc, id, url = "") => ({ type, title, desc, assetId: `${ISBN}/${id}`, url });
const A = (n, desc, id) => M("audio", `Audio ${n}`, desc, id);
const V = (title, desc, id) => M("video", title, desc, id);
const IMAGE_BY_STEP = {"1a":"objects","1b":"bridge","1c":"names","2a":"informal","2b":"circle","2c":"names","3a":"office","3b":"formal","4a":"map","4b":"circle","4c":"writing","5a":"circle","5b":"kitchen","6a":"numbers","6b":"writing","6c":"kitchen","7a":"alphabet","7b":"writing","7c":"names","8a":"map","8b":"map","8c":"kitchen","8d":"map","8e":"writing","9":"wgdoor","10":"kitchen","11":"writing","12":"wgdoor","summary":"map"};
const L = (step, page, title, data) => ({ id: `nw-a1-k1-${step}`, step, page, title, imageKey: IMAGE_BY_STEP[step], ...data });

export const NETZWERK_A1_K1 = {
  id: "nw-a1-k1", level: "A1", kapitel: 1,
  title: "Guten Tag! — পরিচয়",
  goals: ["শুভেচ্ছা ও বিদায়", "নিজের ও অন্যের পরিচয়", "কেমন আছো জিজ্ঞেস করা", "দেশ, শহর ও ভাষা", "০–২০ সংখ্যা", "ফোন ও ইমেইল", "বানান করা"],
  lessons: [
  L("1a", 8, "Deutsch international — ছবি মেলাও", {
    goal: "চেনা জিনিস দেখে জার্মান শব্দ অনুমান করে ছবির সঙ্গে মেলাতে পারবে।",
    flow: [["দেখো","৯টা ছবি আগে চুপ করে দেখো। কোন জিনিসটা তুমি চেনো?"],["অনুমান করো","শব্দের ধ্বনি আর ছবি মিলিয়ে প্রথমে নিজে মেলাও।"],["মিলিয়ে নাও","Check চাপো। ভুল হলে ছবিটা আবার দেখে বদলাও।"],["জোরে বলো","প্রতিটা শব্দ article-সহ তিনবার বলো।"]],
    scene: "নয়টা রঙিন ছবি: ব্যাগ, শিশুদের ঘর, মহাসড়ক, বোতল, তোয়ালে, স্যুটকেস, নুডলস, মাখন-রুটি আর অসুস্থ মানুষ।",
    vector: "objects9",
    explain: "অনেক জার্মান শব্দ পৃথিবীর অন্য ভাষায়ও ঢুকে গেছে। তাই প্রথম দিনেই কিছু শব্দ চেনা লাগে। Noun কখনো একা শিখবে না — article-সহ শিখবে: der (নীল), die (লাল), das (সবুজ)। রঙ দেখলেই article মনে পড়বে। ছবি দেখে অর্থ ধরতে পারা ভাষা শেখার প্রথম কৌশল: আগে ছবি, তারপর শব্দ, তারপর 🔊 শুনে নিজে বলো।",
    examples: [["der Rucksack","পিঠের ব্যাগ"],["der Kindergarten","শিশুদের স্কুল/যত্নকেন্দ্র"],["die Autobahn","মহাসড়ক"],["die Flasche","বোতল"]],
    words: [["das Handtuch","তোয়ালে"],["der Koffer","স্যুটকেস"],["die Nudeln","নুডলস"],["das Butterbrot","মাখন দেওয়া রুটি"],["der Kranke","অসুস্থ মানুষ"]],
    media: [M("html","Wortschatz üben","Kapitel 1 · Aufgabe 1","1996toc20548")],
    games: [{type:"match",title:"🎮 Game: কোন ছবি, কোন শব্দ?",instruction:"ছবির বর্ণনার পাশে ঠিক জার্মান শব্দ বাছো। তারপর Check করো।",
      left:["১ · পিঠের ব্যাগ","২ · শিশুদের ঘর","৩ · মহাসড়ক","৪ · পানির বোতল","৫ · তোয়ালে","৬ · স্যুটকেস","৭ · নুডলস","৮ · মাখন-রুটি","৯ · অসুস্থ মানুষ"],
      right:["die Flasche","der Kranke","das Butterbrot","der Rucksack","die Nudeln","der Kindergarten","das Handtuch","die Autobahn","der Koffer","der Tisch"],
      answers:[3,5,7,0,6,8,4,2,1]},
      {type:"listen",title:"🎧 শুনে বাছো — কোন ছবি?",instruction:"প্রথমে 🔊 চাপো, মন দিয়ে শোনো। কোন নম্বর ছবির কথা বলল বাছো। না বুঝলে আবার শোনো — তাড়াহুড়া নেই।",
       items:[
        {say:"die Flasche",q:"কোন ছবি?",options:["৪ · বোতল","৫ · তোয়ালে","৬ · স্যুটকেস"],answer:0},
        {say:"der Kindergarten",q:"কোন ছবি?",options:["১ · পিঠের ব্যাগ","২ · শিশুদের ঘর","৩ · মহাসড়ক"],answer:1},
        {say:"das Handtuch",q:"কোন ছবি?",options:["৭ · নুডলস","৮ · মাখন-রুটি","৫ · তোয়ালে"],answer:2},
        {say:"der Koffer",q:"article কোনটা শুনলে?",options:["der","die","das"],answer:0},
        {say:"die Autobahn",q:"article কোনটা শুনলে?",options:["der","die","das"],answer:1},
        {say:"das Butterbrot",q:"article কোনটা শুনলে?",options:["der","die","das"],answer:2}]}],
    practice: [{q:"কোন শব্দের article die?",options:["Koffer","Flasche","Handtuch"],answer:1},{q:"শিশুদের জায়গা?",options:["der Kindergarten","die Autobahn","der Rucksack"],answer:0}],
    canDo:["৯টা ছবির শব্দ মেলাতে পারি","article-সহ শব্দ বলতে পারি"]
  }),
  L("1b", 9, "তোমার ভাষায় এই শব্দগুলো?", {
    vector: "bridge",
    bridge: [["der Rucksack","পিঠের ব্যাগ","Rücken = পিঠ, Sack = থলে"],["die Flasche","বোতল","বাংলা ‘ফ্লাস্ক’-এর কাছাকাছি ধ্বনি"],["der Koffer","স্যুটকেস","ভ্রমণের বড় ব্যাগ"],["das Handtuch","তোয়ালে","Hand = হাত, Tuch = কাপড়"],["die Nudeln","নুডলস","বাংলায়ও প্রায় একই শব্দ"],["der Kindergarten","শিশুদের স্কুল","Kinder = শিশুরা, Garten = বাগান"]],
    goal: "জার্মান শব্দের বাংলা/নিজের ভাষার রূপ বলতে ও তুলনা করতে পারবে।",
    flow: [["তুলনা করো","কোন শব্দ বাংলায় প্রায় একই শোনায়?"],["বলো","“Auf Bengali heißt das …” বলে নিজের শব্দটা বলো।"],["লেখো","নিচের ঘরে বাংলা শব্দ লিখে নিজের mini-dictionary বানাও।"]],
    explain: "নতুন শব্দ নিজের ভাষার সঙ্গে বাঁধলে মনে থাকে। যেমন Flasche আর বাংলা ‘ফ্লাস্ক/বোতল’—ধ্বনি বা অর্থে মিল খুঁজো। মিল না থাকলে ছবিটা মনে রাখো।",
    dialogue: [["A","Wie heißt „Flasche“ auf Bengali?","বাংলায় Flasche মানে কী?"],["B","„Flasche“ heißt auf Bengali „বোতল“.","বাংলায় বোতল।"],["A","Und „Koffer“?","আর Koffer?"],["B","Das heißt „স্যুটকেস“.","স্যুটকেস।"]],
    examples: [["Wie heißt das auf Bengali?","বাংলায় এটাকে কী বলে?"],["Das heißt …","এটাকে বলে …"]],
    words: [["die Sprache","ভাষা"],["heißen","নাম/মানে হওয়া"],["auf Bengali","বাংলায়"]],
    games: [{type:"write",title:"✍️ নিজের mini-dictionary",instruction:"প্রতিটা জার্মান শব্দের পাশে বাংলা শব্দ লেখো। শেষে sample দেখে মিলিয়ে নাও।",placeholder:"der Rucksack = …\nder Kindergarten = …\ndie Autobahn = …\ndie Flasche = …\ndas Handtuch = …\nder Koffer = …\ndie Nudeln = …\ndas Butterbrot = …\nder Kranke = …",sample:"Rucksack = পিঠের ব্যাগ · Kindergarten = শিশুদের স্কুল · Autobahn = মহাসড়ক · Flasche = বোতল · Handtuch = তোয়ালে · Koffer = স্যুটকেস · Nudeln = নুডলস · Butterbrot = মাখন-রুটি · Kranke = অসুস্থ মানুষ"},
      {type:"listen",title:"🎧 শুনে উত্তর দাও",instruction:"🔊 শোনো, তারপর ঠিক বাংলা অর্থ/উত্তর বাছো। প্রতিটা দুইবার শুনে তারপর বাছাই করো।",
       items:[
        {say:"Wie heißt Flasche auf Bengali?",q:"কী জিজ্ঞেস করল?",options:["বাংলায় Flasche মানে কী?","তুমি কোথা থেকে এসেছো?","তোমার বয়স কত?"],answer:0},
        {say:"Das ist ein Koffer.",q:"কোন জিনিসের কথা?",options:["বোতল","স্যুটকেস","তোয়ালে"],answer:1},
        {say:"der Rucksack",q:"বাংলা অর্থ?",options:["মহাসড়ক","নুডলস","পিঠের ব্যাগ"],answer:2},
        {say:"die Sprache",q:"বাংলা অর্থ?",options:["ভাষা","শহর","নাম"],answer:0}]}],
    media: [M("html","Wortschatz üben","Kapitel 1 · Aufgabe 1","1996toc20548")],
    practice: [{q:"বাংলায় কী বলে জিজ্ঞেস করতে?",options:["Wie heißt das auf Bengali?","Woher kommst du?","Wie alt bist du?"],answer:0}],
    canDo:["নিজের ভাষার সঙ্গে শব্দ তুলনা করতে পারি"]
  }),
  L("1c", 9, "আরও জার্মান শব্দ জোগাড় করো", {
    goal: "আগে থেকে চেনা জার্মান শব্দ সংগ্রহ করে class poster বানাতে পারবে।",
    flow: [["মনে করো","গান, খেলা, খাবার, প্রযুক্তি—কোথায় জার্মান শব্দ শুনেছো?"],["জোগাড় করো","কমপক্ষে ৬টা শব্দ লেখো।"],["Poster","শব্দগুলো বিষয় অনুযায়ী সাজাও: খাবার, জিনিস, জায়গা।"]],
    explain: "তুমি শূন্য থেকে শুরু করছো না। Danke, Hallo, Kindergarten, Rucksack-এর মতো শব্দ হয়তো আগেই চেনো। চেনা শব্দ জোগাড় করলে আত্মবিশ্বাস বাড়ে।",
    examples: [["Ich kenne „Danke“.","আমি Danke চিনি।"],["Das Wort kenne ich.","এই শব্দটা আমি চিনি।"]],
    words: [["das Wort","শব্দ"],["kennen","চেনা"],["sammeln","জোগাড় করা"],["das Plakat","পোস্টার"]],
    games: [{type:"collect",title:"📌 Class poster",instruction:"চেনা জার্মান শব্দ লেখো, এক লাইনে একটা। অন্তত ৬টা হলে নিজেকে ⭐ দাও।",placeholder:"Hallo\nDanke\nKindergarten\n…",checklist:["৬টা বা বেশি শব্দ লিখেছি","প্রতিটা জোরে বলেছি","একটা শব্দের অর্থ বাংলায় বলতে পারি"],sample:"সম্ভাব্য শব্দ: Hallo, Danke, Bitte, Ja, Nein, Kindergarten, Rucksack, Autobahn, Wunderkind, Zeitgeist।"}],
    practice: [{q:"‘শব্দ’ জার্মানে?",options:["das Wort","die Stadt","der Name"],answer:0}],
    canDo:["চেনা জার্মান শব্দের poster বানাতে পারি"]
  }),
  L("2a", 10, "Hallo! Tschüss! — বন্ধুদের মধ্যে", {
    goal: "বন্ধু/সমবয়সীর সঙ্গে Hallo, নাম, কেমন আছো আর Tschüss বলতে পারবে।",
    flow: [["দেখো","ছবিতে মানুষগুলো বন্ধুসুলভভাবে দেখা করছে—এটা informal পরিবেশ।"],["শোনো","Playlist-এর তিনটা audio একে একে শোনো। প্রথমে শুধু Hallo/Tschüss ধরো।"],["পড়ো","নিচের নিজের dialogue পড়ে কে কোন নাম বলল খুঁজো।"],["Mark করো","শোনা/পড়া অনুযায়ী ঠিক বাক্যগুলোতে tick দাও।"]],
    scene: "পার্কে সাইকেলের পাশে তিন তরুণ-তরুণী দেখা করছে, হাসছে, হাত মেলাচ্ছে, তারপর বিদায় নিচ্ছে।",
    register: [["😊 Informal (du)","বন্ধু, সহপাঠী, সমবয়সী, পরিবার। প্রথম নাম ব্যবহার হয়।"],["👋 দেখা হলে","Hallo! · Hi!"],["👋 বিদায়ে","Tschüss! · Ciao! · Bis bald!"]],
    explain: "Informal মানে ঘনিষ্ঠ/বন্ধুসুলভ। এখানে du ব্যবহার হয়: Wie heißt du? Wie geht es dir? উত্তর ছোট হয়: Gut, danke. Auch gut. Ganz gut. নাম না বুঝলে বলো: Entschuldigung, wie heißt du?",
    dialogue: [["Maya","Hallo, Leon! Wie geht es dir?","হ্যালো লেয়ন, কেমন আছো?"],["Leon","Danke, sehr gut. Und dir?","ধন্যবাদ, খুব ভালো। তুমি?"],["Maya","Auch gut, danke. Das ist Sara.","আমিও ভালো। এ হলো সারা।"],["Sara","Hallo! Ich bin Sara. Und du?","হ্যালো, আমি সারা। তুমি?"],["Leon","Ich heiße Leon. Freut mich!","আমি লেয়ন। পরিচিত হয়ে খুশি হলাম।"],["Sara","Tschüss, bis bald!","বিদায়, শীঘ্রই দেখা হবে!"]],
    examples: [["Wer bist du?","তুমি কে?"],["Wie heißt du?","তোমার নাম কী?"],["Ich bin Maya. / Ich heiße Maya.","আমি মায়া।"],["Wie geht's?","কেমন আছো? (ছোট রূপ)"]],
    words: [["Hallo","হ্যালো"],["Tschüss","বিদায় (বন্ধুকে)"],["bis bald","শীঘ্রই দেখা হবে"],["die Entschuldigung","মাফ করবেন/দুঃখিত"]],
    media: [A("1.01","Kapitel 1 · Aufgabe 2a","15315toc20639"),A("1.02","Kapitel 1 · Aufgabe 2a","15316toc20640"),A("1.03","Kapitel 1 · Aufgabe 2a","15317toc20641")],
    games: [{type:"mark",title:"☑️ Mark করো: কোনগুলো informal?",instruction:"বন্ধুর সঙ্গে বলা যায় এমন বাক্যগুলোতে tick দাও।",options:["Hallo, Sara!","Wie heißt du?","Wie heißen Sie?","Tschüss! Bis bald!","Auf Wiedersehen, Frau Berger.","Wie geht es dir?","Guten Abend, Herr Wagner."],answers:[0,1,3,5]},
      {type:"match",title:"🎮 Dialogue মেলাও",instruction:"প্রশ্নের ঠিক উত্তর বাছো।",left:["Wie heißt du?","Wie geht es dir?","Wer bist du?","Tschüss!"],right:["Ciao! Bis bald!","Ich bin Maya.","Ich heiße Leon.","Danke, gut. Und dir?","Ich wohne in Berlin."],answers:[2,3,1,0]}],
    practice: [{q:"বন্ধুকে বিদায়?",options:["Auf Wiedersehen","Tschüss","Guten Abend"],answer:1},{q:"নাম বুঝতে না পারলে?",options:["Entschuldigung, wie heißt du?","Wo wohnst du?","Wie alt bist du?"],answer:0}],
    canDo:["Hallo/Tschüss ঠিক জায়গায় বলতে পারি","du দিয়ে নাম ও কেমন আছো জিজ্ঞেস করতে পারি"]
  }),
  L("2b", 10, "নিজে অভিনয় করো — informal", {
    goal: "দাঁড়িয়ে ঘুরে ঘুরে তিনজনের সঙ্গে informal পরিচয় অভিনয় করতে পারবে।",
    flow: [["Clip দেখো","Redemittelclip দেখে মুখের ভাব ও হাত মেলানো খেয়াল করো।"],["বাক্য বাছো","Phrase bank থেকে নিজের নাম বসাও।"],["ঘুরে বলো","তিনজন আলাদা মানুষ কল্পনা করে তিনবার বলো। প্রতিবার উত্তর বদলাও।"],["বিদায়","প্রতিটা পরিচয়ের শেষে Tschüss/Bis bald বলো।"]],
    scene: "Classroom-এ ছাত্ররা গোল হয়ে দাঁড়িয়ে জোড়ায় জোড়ায় পরিচিত হচ্ছে।",
    explain: "শুধু পড়লে মুখে আসবে না। একই কাঠামো বারবার বলো, শুধু নাম আর উত্তর বদলাও: sehr gut / gut / ganz gut।",
    dialogue: [["A","Hallo! Wer bist du?","তুমি কে?"],["B","Ich bin Jonas. Und du?","আমি ইয়োনাস। তুমি?"],["A","Ich heiße Lena. Wie geht's?","আমি লেনা। কেমন আছো?"],["B","Ganz gut, danke. Tschüss!","বেশ ভালো। বিদায়!"]],
    examples: [["Danke, sehr gut. 😊😊","খুব ভালো"],["Danke, gut. 😊","ভালো"],["Ganz gut. 🙂","বেশ ভালো/চলছে"]],
    words: [["spielen","অভিনয়/খেলা করা"],["die Situation","পরিস্থিতি"]],
    media: [V("Redemittelclip 01","Kapitel 1 · Aufgabe 2b","1063toc20593")],
    games: [{type:"speak",title:"🎭 তিন রাউন্ড roleplay",instruction:"প্রতিটা রাউন্ড জোরে বলো। নাম বদলে নিজের নাম বসাও।",items:["রাউন্ড ১: Hallo! Wie heißt du? → Ich heiße …","রাউন্ড ২: Wie geht's? → Danke, sehr gut. Und dir?","রাউন্ড ৩: Tschüss! → Ciao! Bis bald!"],checklist:["তিনবার জোরে বলেছি","নাম বদলেছি","হাসিমুখে বিদায় বলেছি"]}],
    practice: [{q:"‘খুব ভালো’?",options:["Ganz gut","Sehr gut","Auch gut"],answer:1}],
    canDo:["না দেখে informal পরিচয় বলতে পারি"]
  }),
  L("2c", 10, "জার্মান নাম জোগাড় করো", {
    goal: "সাধারণ জার্মান প্রথম নাম চিনতে ও উচ্চারণ করতে পারবে।",
    flow: [["শোনো/পড়ো","নামগুলো ধীরে পড়ো। J সাধারণত ‘ইয়’ ধ্বনি দেয়।"],["বাছো","পছন্দের তিনটা নাম বাছো।"],["বলো","Ich heiße … বাক্যে বসিয়ে বলো।"]],
    explain: "নাম চিনলে listening সহজ হয়। Jonas = ইয়োনাস, Jonas-এর J = ইয়, Johann = ইয়োহান। W থাকলে ‘ভ’ ধ্বনি হয়।",
    examples: [["Ich heiße Hannah.","আমি হান্না।"],["Das ist Felix.","এ হলো ফেলিক্স।"]],
    words: [["der Vorname","প্রথম নাম"],["der Nachname","পদবি"]],
    games: [{type:"collect",title:"📌 নামের poster",instruction:"চেনা/পছন্দের জার্মান নাম লেখো। তারপর তিনটা বেছে জোরে বলো।",placeholder:"Anna\nBen\nClara\n…",checklist:["কমপক্ষে ৬টা নাম লিখেছি","J দিয়ে শুরু নাম ঠিক বলেছি"],sample:"Anna, Ben, Clara, David, Emma, Felix, Hannah, Jonas, Lena, Lukas, Mia, Noah, Paula, Tim।"}],
    practice: [{q:"Jonas-এর শুরু ধ্বনি?",options:["জ","ইয়","হ"],answer:1}],
    canDo:["সাধারণ জার্মান নাম চিনি"]
  }),
  L("3a", 11, "Guten Tag! Auf Wiedersehen! — formal", {
    goal: "অপরিচিত, শিক্ষক, অফিসে Sie দিয়ে ভদ্র শুভেচ্ছা ও বিদায় বলতে পারবে।",
    flow: [["দেখো","Office-এর ছবি: পোশাক, হাত মেলানো, দূরত্ব—সব formal।"],["শোনো","তিনটা audio শুনে Guten Morgen/Tag/Abend আলাদা করো।"],["পড়ো","Dialogue-এ Herr/Frau + পদবি খুঁজো।"],["Mark করো","সময় অনুযায়ী ঠিক শুভেচ্ছা বাছো।"]],
    scene: "Office reception-এ একজন তরুণ একজন পেশাদার মহিলার সঙ্গে সম্মান করে হাত মেলাচ্ছে।",
    register: [["👔 Formal (Sie)","অপরিচিত, বয়স্ক, শিক্ষক, বস, অফিস, দোকান/সেবা।"],["🕐 সময়","সকাল Guten Morgen · দিন Guten Tag · সন্ধ্যা Guten Abend · ঘুমের আগে Gute Nacht"],["👋 বিদায়","Auf Wiedersehen"]],
    explain: "Formal-এ Sie আর Herr/Frau + পদবি: Guten Tag, Frau Berger. নিজের পুরো নাম বলা যায়: Mein Name ist Arif Rahman. কেমন আছেন: Wie geht es Ihnen?",
    dialogue: [["Arif","Guten Morgen, Frau Berger. Mein Name ist Arif Rahman.","শুভ সকাল, মিসেস বের্গার। আমি আরিফ রহমান।"],["Frau Berger","Guten Morgen, Herr Rahman. Wie geht es Ihnen?","শুভ সকাল। কেমন আছেন?"],["Arif","Danke, gut. Und Ihnen?","ভালো। আপনি?"],["Frau Berger","Auch gut, danke. Das ist Herr Wagner.","আমিও ভালো। ইনি মিস্টার ভাগনার।"],["Arif","Guten Tag, Herr Wagner. Freut mich.","শুভ দিন। পরিচিত হয়ে খুশি হলাম।"],["Herr Wagner","Auf Wiedersehen, Herr Rahman.","বিদায়।"]],
    examples: [["Wie heißen Sie?","আপনার নাম কী?"],["Wie ist Ihr Name?","আপনার নাম কী?"],["Das ist Frau Berger.","ইনি মিসেস বের্গার।"],["Entschuldigung, wie heißen Sie?","মাফ করবেন, আপনার নাম?"]],
    words: [["Herr","জনাব"],["Frau","জনাবা"],["der Morgen","সকাল"],["der Abend","সন্ধ্যা"],["die Nacht","রাত"]],
    media: [A("1.04","Kapitel 1 · Aufgabe 3a","15318toc20642"),A("1.05","Kapitel 1 · Aufgabe 3a","15319toc20643"),A("1.06","Kapitel 1 · Aufgabe 3a","15320toc20644")],
    games: [{type:"match",title:"🕐 সময় মেলাও",instruction:"সময়ের সঙ্গে শুভেচ্ছা মেলাও।",left:["সকাল ৮টা","দুপুর ১টা","সন্ধ্যা ৭টা","ঘুমানোর আগে","formal বিদায়"],right:["Gute Nacht","Auf Wiedersehen","Guten Tag","Guten Morgen","Guten Abend","Bis bald!"],answers:[3,2,4,0,1]},
      {type:"mark",title:"☑️ Mark করো: formal কোনগুলো?",instruction:"শিক্ষক/অফিসে বলা যায় এমনগুলো tick দাও।",options:["Guten Tag, Frau Berger.","Hallo, Lena!","Wie geht es Ihnen?","Tschüss!","Auf Wiedersehen, Herr Wagner.","Wie heißt du?"],answers:[0,2,4]}],
    practice: [{q:"সন্ধ্যায় formal দেখা হলে?",options:["Gute Nacht","Guten Abend","Tschüss"],answer:1},{q:"Formal ‘কেমন আছেন?’",options:["Wie geht es dir?","Wie geht es Ihnen?","Wer bist du?"],answer:1}],
    canDo:["Sie দিয়ে formal পরিচয় দিতে পারি","সময় অনুযায়ী শুভেচ্ছা বাছতে পারি"]
  }),
  L("3b", 11, "Formal অভিনয় + du/Sie", {
    goal: "পরিস্থিতি দেখে du না Sie বেছে formal পরিচয় অভিনয় করতে পারবে।",
    flow: [["পরিস্থিতি বাছো","শিক্ষক, দোকান, reception, সন্ধ্যায় office থেকে বিদায়।"],["অভিনয় করো","Guten Tag → নাম → Wie geht es Ihnen? → Auf Wiedersehen।"],["তুলনা করো","একই পরিচয় বন্ধুর সঙ্গে du দিয়ে আবার বলো।"]],
    scene: "চারটা formal দৃশ্য: classroom-এর দরজায় শিক্ষক, bakery-তে বিক্রেতা, medical reception, সন্ধ্যায় office-এর বাইরে বিদায়।",
    explain: "Informal: du + প্রথম নাম। Formal: Sie + Herr/Frau + পদবি। Verb বদলায়: du heißt/bist, Sie heißen/sind, ich heiße/bin।",
    dialogue: [["A","Guten Tag. Mein Name ist Sara Khan. Wie heißen Sie?","আমি সারা খান। আপনার নাম?"],["B","Ich heiße Thomas Berger. Wie geht es Ihnen?","আমি টমাস বের্গার। কেমন আছেন?"],["A","Danke, gut. Und Ihnen?","ভালো। আপনি?"],["B","Auch gut. Auf Wiedersehen!","আমিও ভালো। বিদায়!"]],
    examples: [["ich heiße / ich bin","আমি …"],["du heißt / du bist","তুমি …"],["Sie heißen / Sie sind","আপনি …"]],
    words: [["formell","formal/ভদ্র"],["informell","informal/বন্ধুসুলভ"]],
    games: [{type:"match",title:"🎮 du না Sie?",instruction:"মানুষ/পরিস্থিতির জন্য ঠিক রূপ বাছো।",left:["ঘনিষ্ঠ বন্ধু","নতুন শিক্ষক","সহপাঠী","অফিসের বস","দোকানের অপরিচিত বিক্রেতা","ছোট বোন"],right:["Sie","du"],answers:[1,0,1,0,0,1]},
      {type:"speak",title:"🎭 Formal roleplay",instruction:"চারটা দৃশ্যের প্রতিটায় এক লাইন করে জোরে বলো।",items:["শিক্ষককে সকালে: Guten Morgen, Frau …","Bakery-তে দিনে: Guten Tag!","Reception-এ: Guten Tag, mein Name ist …","সন্ধ্যায় বিদায়: Auf Wiedersehen!"],checklist:["Herr/Frau + পদবি বলেছি","Sie ব্যবহার করেছি"]}],
    practice: [{q:"du ___ Lena.",options:["heiße","heißt","heißen"],answer:1},{q:"Sie ___ Herr Wagner.",options:["bist","bin","sind"],answer:2}],
    canDo:["du/Sie ভুল করি না","formal roleplay করতে পারি"]
  }),
  L("4a", 12, "Woher kommen Sie? — profile card", {
    goal: "Profile card পড়ে দেশ, শহর ও ভাষার প্রশ্নের উত্তর মেলাতে পারবে।",
    flow: [["Card পড়ো","নাম, কাজ, ভাষা, শহর—আগে তথ্য খুঁজো।"],["শোনো","Audio শুনে প্রশ্নগুলো ধরো।"],["মেলাও","প্রশ্নের সঙ্গে উত্তর মেলাও।"]],
    scene: "মানচিত্রের সামনে ছাত্ররা নিজের দেশ দেখাচ্ছে।",
    explain: "Woher = কোথা থেকে, Wo = কোথায়। kommen aus + দেশ, wohnen in + শহর। ভাষা: Ich spreche Bengali, Deutsch und Englisch.",
    dialogue: [["A","Woher kommen Sie, Frau Sen?","কোথা থেকে এসেছেন?"],["B","Ich komme aus Bangladesch.","বাংলাদেশ থেকে।"],["A","Wo wohnen Sie?","কোথায় থাকেন?"],["B","Ich wohne in Berlin.","বার্লিনে থাকি।"],["A","Welche Sprachen sprechen Sie?","কোন ভাষা বলেন?"],["B","Bengali, Deutsch und Englisch.","বাংলা, জার্মান ও ইংরেজি।"]],
    examples: [["Maya Sen — Stadtführerin","মায়া সেন — শহর গাইড"],["Sprachen: Bengali, Deutsch, Englisch","ভাষা"],["Berlin","থাকার শহর"]],
    words: [["kommen","আসা"],["wohnen","বাস করা"],["sprechen","বলা"],["die Stadt","শহর"],["das Land","দেশ"]],
    media: [A("1.07","Kapitel 1 · Aufgabe 4a","15321toc20645"),M("link","Onlineübung 1","Kapitel 1 · Aufgabe 4a","789370493092459184","https://einstufungstests.klett-sprachen.de/eks/netzwerk-neu/lektion.php?questname=netzwerk-neu&questclass=L1&questblock=1")],
    games: [{type:"match",title:"🎮 প্রশ্ন–উত্তর মেলাও",instruction:"Profile অনুযায়ী উত্তর বাছো।",left:["Woher kommen Sie?","Welche Sprachen sprechen Sie?","Wo wohnen Sie?"],right:["Ich wohne in Berlin.","Ich spreche Bengali, Deutsch und Englisch.","Ich komme aus Bangladesch.","Ich heiße Maya Sen."],answers:[2,1,0]}],
    practice: [{q:"Ich komme ___ Bangladesch.",options:["in","aus","nach"],answer:1},{q:"Ich wohne ___ Berlin.",options:["aus","in","von"],answer:1}],
    canDo:["দেশ, শহর, ভাষা বলতে পারি"]
  }),
  L("4b", 12, "Dialogue বদলে বলো — W-Frage", {
    goal: "Wie/Wo/Woher প্রশ্ন বানিয়ে নিজের তথ্য দিয়ে উত্তর দিতে পারবে।",
    flow: [["কাঠামো দেখো","W-word + verb + du/Sie?"],["বদলাও","নাম, দেশ, শহর বদলে dialogue আবার বলো।"],["উত্তর দাও","ছোট উত্তরও চলবে: Aus Dhaka. / In Berlin."]],
    explain: "W-Frage-তে verb দ্বিতীয় জায়গায়: Wie heißt du? Wo wohnst du? Woher kommst du? উত্তরে Ich + verb: Ich heiße … Ich wohne in … Ich komme aus …",
    dialogue: [["A","Wie heißt du?","নাম কী?"],["B","Ich heiße Karim.","করিম।"],["A","Woher kommst du?","কোথা থেকে?"],["B","Aus Bangladesch.","বাংলাদেশ থেকে।"],["A","Und wo wohnst du?","কোথায় থাকো?"],["B","In Dhaka.","ঢাকায়।"]],
    examples: [["Wie heißt du? — Ich heiße …","নাম"],["Wo wohnst du? — Ich wohne in …","শহর"],["Woher kommst du? — Ich komme aus …","দেশ"]],
    words: [["wie","কী/কেমন"],["wo","কোথায়"],["woher","কোথা থেকে"]],
    games: [{type:"fill",title:"✏️ ফাঁকা জায়গা পূরণ করো",instruction:"ঠিক W-word লেখো।",items:[["___ heißt du?","Wie"],["___ wohnst du?","Wo"],["___ kommst du?","Woher"],["___ Sprachen sprichst du?","Welche"]]}],
    practice: [{q:"ঠিক বাক্য?",options:["Wo du wohnst?","Wo wohnst du?","Wohnst wo du?"],answer:1}],
    canDo:["W-Frage বানাতে পারি"]
  }),
  L("4c", 12, "Verb বসাও — ich/du/er/sie/Sie", {
    goal: "wohnen, kommen, sein-এর ঠিক রূপ বসাতে পারবে।",
    flow: [["Table পড়ো","ich -e, du -st, er/sie -t, Sie -en। sein আলাদা।"],["বসাও","বাক্যে মানুষটা কে দেখে verb বাছো।"],["বলো","পূরণ করা বাক্য জোরে পড়ো।"]],
    explain: "ich wohne/komme/bin · du wohnst/kommst/bist · er/sie wohnt/kommt/ist · Sie wohnen/kommen/sind। তৃতীয় মানুষের কথা বললে er (ছেলে) / sie (মেয়ে)।",
    examples: [["Das ist Frau Sen. Sie kommt aus Bangladesch.","তিনি বাংলাদেশ থেকে।"],["Das ist Karim. Er wohnt in Dhaka.","সে ঢাকায় থাকে।"]],
    words: [["er","সে (ছেলে)"],["sie","সে (মেয়ে)"]],
    media: [M("link","Onlineübung 2","Kapitel 1 · Aufgabe 4c","11350340279877477447","https://einstufungstests.klett-sprachen.de/eks/netzwerk-neu/lektion.php?questname=netzwerk-neu&questclass=L1&questblock=2")],
    games: [{type:"fill",title:"✏️ Verb পূরণ করো",instruction:"wohnen/kommen/sein-এর ঠিক রূপ লেখো।",items:[["Das ist Frau Sen. Sie ___ aus Bangladesch. (kommen)","kommt"],["Frau Sen ___ in Berlin. (wohnen)","wohnt"],["Karim ___ aus Dhaka. (kommen)","kommt"],["Er ___ in Chattogram. (wohnen)","wohnt"],["Ich ___ Student. (sein)","bin"],["Du ___ Studentin. (sein)","bist"]]}],
    practice: [{q:"Sie (মেয়ে) ___ in Berlin.",options:["wohne","wohnst","wohnt"],answer:2}],
    canDo:["verb-এর শেষাংশ ঠিক বসাতে পারি"]
  }),
  L("5a", 12, "দুইটা interview — formal ও informal", {
    goal: "একবার Sie, একবার du দিয়ে interview করে তথ্য note করতে পারবে।",
    flow: [["Clip দেখো","Video 01/02-তে পরিচয়ের ভঙ্গি দেখো।"],["Interview ১","Formal: Guten Tag. Wie heißen Sie? Woher kommen Sie? Wo wohnen Sie?"],["Interview ২","Informal: Hallo! Wie heißt du? Woher kommst du? Wo wohnst du?"],["Note করো","নাম, দেশ, শহর ঘরে লেখো।"]],
    explain: "একই তথ্য, দুই রকম ভাষা। Formal-এ পুরো নাম ও Sie, informal-এ প্রথম নাম ও du।",
    dialogue: [["A","Guten Tag. Wie heißen Sie?","formal নাম"],["B","Mein Name ist …","আমার নাম …"],["A","Hallo! Wie heißt du?","informal নাম"],["B","Ich heiße …","আমি …"]],
    examples: [["Name?","নাম?"],["Woher?","কোথা থেকে?"],["Wo?","কোথায় থাকে?"]],
    words: [["das Interview","সাক্ষাৎকার"],["notieren","নোট করা"]],
    media: [V("Video 01","Kapitel 1 · Aufgabe 5a","1064toc20594-1"),V("Video 02","Kapitel 1 · Aufgabe 5a","1065toc20595-2")],
    games: [{type:"table",title:"📝 Interview note",instruction:"দুইজনের তথ্য লেখো। নিজে নিজে করলে দুইটা কাল্পনিক মানুষ নাও।",columns:["","Formal interview","Informal interview"],rows:[{label:"Name",cells:["",""]},{label:"Woher?",cells:["",""]},{label:"Wo?",cells:["",""]}],sample:"নিজের লেখা তথ্য জোরে পড়ো: Das ist … Er/Sie kommt aus … und wohnt in …"}],
    practice: [{q:"Formal interview শুরু?",options:["Guten Tag. Wie heißt du?","Guten Tag. Wie heißen Sie?","Hallo! Wie heißen Sie?"],answer:1}],
    canDo:["দুই রকম interview করতে পারি"]
  }),
  L("5b", 12, "সঙ্গীকে পরিচয় করাও — নাম guess করো", {
    goal: "অন্য মানুষের দেশ/শহর বলে পরিচয় দিতে আর নাম guess করতে পারবে।",
    flow: [["তথ্য দাও","নাম না বলে দেশ, শহর, ভাষা বলো।"],["Guess করো","শ্রোতা নাম অনুমান করবে।"],["Reveal","Das ist … বলে নাম জানাও।"]],
    scene: "রান্নাঘরের টেবিলে চারজন রুমমেট চা খেতে খেতে পরিচিত হচ্ছে।",
    explain: "অন্যের কথা: Er/Sie kommt aus …, wohnt in …, spricht …। শেষে: Das ist …।",
    dialogue: [["A","Sie kommt aus Bangladesch. Sie wohnt in Berlin. Sie spricht Bengali und Deutsch. Wer ist das?","কে সে?"],["B","Das ist Maya Sen.","মায়া সেন।"]],
    examples: [["Wer ist das?","কে সে?"],["Das ist Karim.","এ করিম।"]],
    words: [["der Partner","সঙ্গী (ছেলে)"],["die Partnerin","সঙ্গী (মেয়ে)"],["raten","অনুমান করা"]],
    games: [{type:"speak",title:"🎮 Guessing game",instruction:"তিনজন মানুষ নিয়ে নাম লুকিয়ে তথ্য বলো, তারপর নাম reveal করো।",items:["Er kommt aus … Er wohnt in … Wer ist das?","Sie spricht … und … Das ist …","Ich komme aus … Ich wohne in … Wer bin ich?"],checklist:["er/sie ঠিক ব্যবহার করেছি","তিনবার বলেছি"]}],
    practice: [{q:"মেয়ের জন্য?",options:["Er wohnt in Berlin.","Sie wohnt in Berlin.","Ich wohnt in Berlin."],answer:1}],
    canDo:["অন্য মানুষকে পরিচয় করাতে পারি"]
  }),
  L("6a", 13, "সংখ্যা ০–২০ শুনে বলো", {
    goal: "০–২০ সংখ্যা শুনে চিনতে ও জোরে বলতে পারবে।",
    flow: [["শোনো","Audio চালিয়ে প্রতিটা সংখ্যার পর pause দিয়ে repeat করো।"],["খেয়াল করো","13–19-এ আগে একক, পরে zehn: drei-zehn। 16 sechzehn, 17 siebzehn—ছোট বদল আছে।"],["গোনো","০→২০, তারপর ২০→০।"]],
    explain: "null, eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn, elf, zwölf, dreizehn, vierzehn, fünfzehn, sechzehn, siebzehn, achtzehn, neunzehn, zwanzig। 14 পড়তে হয় vier-zehn—আগে ৪, পরে ১০।",
    examples: [["14 = vierzehn","চৌদ্দ"],["16 = sechzehn","ষোলো"],["17 = siebzehn","সতেরো"]],
    words: [["die Zahl","সংখ্যা"],["laut","জোরে"]],
    media: [A("1.08","Kapitel 1 · Aufgabe 6a","15322toc20646")],
    games: [{type:"match",title:"🔢 সংখ্যা মেলাও",instruction:"অঙ্কের সঙ্গে জার্মান নাম মেলাও।",left:["7","12","14","16","17","20"],right:["zwanzig","siebzehn","sieben","vierzehn","zwölf","sechzehn","achtzehn"],answers:[2,4,3,5,1,0]}],
    practice: [{q:"সতেরো?",options:["siebenzehn","siebzehn","sechzehn"],answer:1}],
    canDo:["০–২০ বলতে পারি"]
  }),
  L("6b", 13, "ফোন নম্বর শুনে note করো", {
    goal: "ধীরে বলা ফোন নম্বর শুনে অঙ্কে লিখতে পারবে।",
    flow: [["প্রস্তুতি","কাগজে দুইটা লাইন টানো।"],["শোনো","প্রথমবার পুরোটা, দ্বিতীয়বার অঙ্ক ধরে ধরে লেখো।"],["Check","আবার শুনে প্রতিটা অঙ্ক মিলিয়ে নাও।"]],
    explain: "জার্মানরা নম্বর একটা একটা অঙ্কে বলে: null eins sieben …। শূন্য = null। না বুঝলে: Noch einmal, bitte. Langsamer, bitte.",
    examples: [["Wie ist Ihre Telefonnummer?","আপনার ফোন নম্বর কত?"],["Null eins sieben fünf …","০১৭৫…"]],
    words: [["die Telefonnummer","ফোন নম্বর"],["die Handynummer","মোবাইল নম্বর"],["notieren","নোট করা"]],
    media: [A("1.09","Kapitel 1 · Aufgabe 6b","15323toc20647"),A("1.10","Kapitel 1 · Aufgabe 6b","15324toc20648")],
    games: [{type:"write",title:"📝 শুনে লেখো",instruction:"দুইটা নম্বর শুনে লেখো। তারপর আবার শুনে নিজে check করো।",placeholder:"নম্বর ১: …\nনম্বর ২: …",sample:"নিজের লেখা নম্বর জার্মানে জোরে পড়ো—প্রতিটা অঙ্ক আলাদা করে।"}],
    practice: [{q:"শূন্য?",options:["eins","null","zehn"],answer:1}],
    canDo:["শুনে ফোন নম্বর লিখতে পারি"]
  }),
  L("6c", 13, "সঙ্গীর নম্বর জিজ্ঞেস করো", {
    goal: "du/Sie দিয়ে ফোন নম্বর জিজ্ঞেস করে note করতে পারবে।",
    flow: [["Clip দেখো","Video 03-তে নম্বর চাওয়ার দৃশ্য দেখো।"],["জিজ্ঞেস করো","Informal আর formal দুইভাবে বলো।"],["Note করো","উত্তর অঙ্কে লিখে আবার পড়ে শোনাও।"]],
    explain: "Informal: Wie ist deine Telefonnummer? Formal: Wie ist Ihre Telefonnummer? deine = তোমার, Ihre = আপনার।",
    dialogue: [["A","Wie ist deine Handynummer?","তোমার মোবাইল নম্বর?"],["B","Null eins sieben …","০১৭…"],["A","Wie ist Ihre Telefonnummer, Frau Berger?","আপনার নম্বর?"]],
    examples: [["deine Nummer","তোমার নম্বর"],["Ihre Nummer","আপনার নম্বর"]],
    words: [["dein/deine","তোমার"],["Ihr/Ihre","আপনার"]],
    media: [V("Video 03","Kapitel 1 · Aufgabe 6c","1066toc20596-2")],
    games: [{type:"speak",title:"📞 নম্বর exchange",instruction:"নিজের নম্বর জার্মানে বলো, তারপর কাল্পনিক সঙ্গীর নম্বর জিজ্ঞেস করো।",items:["Wie ist deine Telefonnummer?","Meine Nummer ist null …","Wie ist Ihre Handynummer?"],checklist:["প্রতিটা অঙ্ক আলাদা বলেছি","deine/Ihre ঠিক বেছেছি"]}],
    practice: [{q:"Formal ‘আপনার নম্বর’?",options:["deine Nummer","Ihre Nummer","meine Nummer"],answer:1}],
    canDo:["নম্বর জিজ্ঞেস ও দিতে পারি"]
  }),
  L("7a", 13, "Alphabet শুনে বলো", {
    goal: "জার্মান alphabet-এর নাম বলতে পারবে, umlaut ও ß-সহ।",
    flow: [["শোনো","Audio-র সঙ্গে alphabet repeat করো।"],["কঠিনগুলো","J=ইয়ট, V=ফাউ, W=ভে, Z=ৎসেট, Ä/Ö/Ü, ß=এসৎসেট।"],["নাম বানান","নিজের নাম ধীরে বানান করো।"]],
    explain: "A a, B be, C tse, D de, E e, F ef, G ge, H ha, I i, J jot, K ka, L el, M em, N en, O o, P pe, Q ku, R er, S es, T te, U u, V fau, W we, X iks, Y üpsilon, Z tset, Ä ä, Ö ö, Ü ü, ß eszett।",
    examples: [["K-A-R-I-M","করিম বানান"],["W = we (ভে)","W-এর নাম"]],
    words: [["das Alphabet","বর্ণমালা"],["der Buchstabe","অক্ষর"],["buchstabieren","বানান করা"]],
    media: [A("1.11","Kapitel 1 · Aufgabe 7a","15325toc20649")],
    games: [{type:"match",title:"🔤 অক্ষর মেলাও",instruction:"অক্ষরের জার্মান নাম বাছো।",left:["J","V","W","Z","ß","Y"],right:["fau","eszett","jot","üpsilon","we","tset","el"],answers:[2,0,4,5,1,3]}],
    practice: [{q:"V-এর নাম?",options:["we","fau","tse"],answer:1}],
    canDo:["নাম বানান করতে পারি"]
  }),
  L("7b", 13, "ইমেইল শুনে note করো", {
    goal: "শুনে ইমেইল ঠিকানা লিখতে পারবে।",
    flow: [["চিহ্ন শেখো","@ = ät, . = Punkt, - = minus, _ = Unterstrich।"],["শোনো","Audio শুনে ঠিকানা লেখো।"],["Check","আবার শুনে অক্ষর ধরে মেলাও।"]],
    explain: "ইমেইল বলার সময় প্রতিটা অক্ষর ও চিহ্ন আলাদা করে বলা হয়: maya.sen@… = Maya Punkt Sen ät …",
    examples: [["@ = ät","অ্যাট"],[". = Punkt","ডট"],["- = minus","হাইফেন"],["_ = Unterstrich","আন্ডারস্কোর"]],
    words: [["die E-Mail-Adresse","ইমেইল ঠিকানা"],["der Punkt","বিন্দু/ডট"]],
    media: [A("1.12","Kapitel 1 · Aufgabe 7b","15326toc20650")],
    games: [{type:"write",title:"📝 শুনে ইমেইল লেখো",instruction:"Audio শুনে ঠিকানা লেখো, তারপর আবার শুনে check করো।",placeholder:"…@…",sample:"নিজের ইমেইল জার্মানে বলো: … Punkt … ät … Punkt …"}],
    practice: [{q:"@ জার্মানে বলে?",options:["Punkt","ät","minus"],answer:1}],
    canDo:["ইমেইল শুনে লিখতে পারি"]
  }),
  L("7c", 13, "বানান চাও + বুঝতে না পারলে", {
    goal: "নাম/ইমেইল বানান করে বলতে ও আবার বলতে অনুরোধ করতে পারবে।",
    flow: [["Dialogue বদলাও","নিজের নাম ও ইমেইল বসাও।"],["Repair বাক্য","না বুঝলে থামিয়ে আবার বলতে বলো।"],["শোনো","Audio 1.13 শুনে repair বাক্যগুলো repeat করো।"]],
    explain: "Wie bitte? = কী বললেন? Noch einmal, bitte = আরেকবার বলুন। Das verstehe ich nicht = বুঝতে পারছি না। Bitte ein bisschen langsamer = একটু ধীরে বলুন।",
    dialogue: [["A","Wie heißt du?","নাম কী?"],["B","Maya Sen.","মায়া সেন।"],["A","Wie ist deine E-Mail-Adresse?","ইমেইল?"],["B","maya.sen@beispiel.de","মায়া ডট সেন অ্যাট …"],["A","Wie bitte? Kannst du das buchstabieren?","বানান করে বলবে?"],["B","M-A-Y-A Punkt S-E-N ät …","এম-এ-ওয়াই-এ …"]],
    examples: [["Kannst du das buchstabieren?","বানান করে বলতে পারবে?"],["Können Sie das buchstabieren?","formal: বানান করে বলবেন?"]],
    words: [["verstehen","বোঝা"],["langsam","ধীরে"],["noch einmal","আরেকবার"]],
    media: [A("1.13","Kapitel 1 · Aufgabe 7c","15327toc20651"),M("link","Onlineübung 3","Kapitel 1 · Aufgabe 7c","3950342490943408266","https://einstufungstests.klett-sprachen.de/eks/netzwerk-neu/lektion.php?questname=netzwerk-neu&questclass=L1&questblock=3")],
    games: [{type:"match",title:"🛟 Repair বাক্য মেলাও",instruction:"পরিস্থিতির জন্য ঠিক বাক্য বাছো।",left:["শুনতে পাইনি","আরেকবার শুনতে চাই","বুঝতে পারছি না","খুব দ্রুত বলছে"],right:["Das verstehe ich nicht.","Bitte ein bisschen langsamer.","Wie bitte?","Noch einmal, bitte.","Ich heiße Maya."],answers:[2,3,0,1]}],
    practice: [{q:"‘ধীরে বলুন’?",options:["Noch einmal, bitte.","Bitte ein bisschen langsamer.","Wie heißt du?"],answer:1}],
    canDo:["বানান চাইতে ও দিতে পারি","না বুঝলে থামাতে পারি"]
  }),
  L("8a", 14, "দেশ ও ভাষা — profile table", {
    goal: "ছয়জনের profile পড়ে table পূরণ করতে পারবে।",
    flow: [["পড়ো","প্রতিটা profile-এ দেশ, শহর, বলে এমন ভাষা, শেখে এমন ভাষা খুঁজো।"],["Table ভরো","ঘরে ঘরে তথ্য বসাও।"],["Check","Check চেপে ভুল ঘর ঠিক করো।"]],
    scene: "মানচিত্রের সামনে ছয়জন ছাত্র নিজের দেশ দেখাচ্ছে।",
    explain: "Profile: ১) Nadia Rahman — Bangladesch, Dhaka-তে থাকে, Bengali/Englisch বলে, Deutsch শেখে। ২) Lucas Meyer — Deutschland, München, Deutsch/Englisch, Spanisch শেখে। ৩) Yuki Sato — Japan, Berlin, Japanisch/Deutsch, Englisch শেখে। ৪) Omar Haddad — Ägypten, Kairo, Arabisch/Englisch, Deutsch শেখে। ৫) Sofia Rossi — Italien, Rom, Italienisch/Englisch, Französisch শেখে। ৬) Ivan Petrov — Bulgarien, Sofia, Bulgarisch/Russisch, Deutsch শেখে।",
    examples: [["Sie kommt aus …","সে … থেকে এসেছে"],["Er wohnt in …","সে …-তে থাকে"],["Sie spricht …","সে … বলে"],["Er lernt …","সে … শেখে"]],
    words: [["lernen","শেখা"],["die Sprache","ভাষা"]],
    media: [M("link","Onlineübung 4","Kapitel 1 · Aufgabe 8a","4109453633732887709","https://einstufungstests.klett-sprachen.de/eks/netzwerk-neu/lektion.php?questname=netzwerk-neu&questclass=L1&questblock=4")],
    games: [{type:"table",title:"📋 Profile table পূরণ করো",instruction:"Profile পড়ে ঘরগুলো ভরো। বানান মোটামুটি মিললেই হবে।",columns:["Name","kommt aus","wohnt in","spricht","lernt"],rows:[
      {label:"Nadia Rahman",cells:["Bangladesch","Dhaka","Bengali, Englisch","Deutsch"]},
      {label:"Lucas Meyer",cells:["Deutschland","München","Deutsch, Englisch","Spanisch"]},
      {label:"Yuki Sato",cells:["Japan","Berlin","Japanisch, Deutsch","Englisch"]},
      {label:"Omar Haddad",cells:["Ägypten","Kairo","Arabisch, Englisch","Deutsch"]},
      {label:"Sofia Rossi",cells:["Italien","Rom","Italienisch, Englisch","Französisch"]},
      {label:"Ivan Petrov",cells:["Bulgarien","Sofia","Bulgarisch, Russisch","Deutsch"]}]}],
    practice: [{q:"‘সে শেখে’?",options:["Er lernt.","Er wohnt.","Er kommt."],answer:0}],
    canDo:["profile পড়ে তথ্য বের করতে পারি"]
  }),
  L("8b", 15, "দেশ না ভাষা?", {
    goal: "দেশ ও ভাষার জোড়া মেলাতে পারবে, article-ওয়ালা দেশসহ।",
    flow: [["জোড়া খুঁজো","Deutschland–Deutsch-এর মতো জোড়া বানাও।"],["Article খেয়াল","die Schweiz, die Türkei, die Ukraine, die USA—এগুলোর সঙ্গে aus der/den হয়।"],["নিজেরটা","Mein Land / meine Sprache লেখো।"]],
    explain: "বেশিরভাগ দেশে article নেই: aus Bangladesch, aus Japan। কিন্তু aus der Schweiz, aus der Türkei, aus der Ukraine, aus den USA। ভাষার নাম সাধারণত বড় হাতের: Deutsch, Bengali, Englisch।",
    examples: [["Deutschland — Deutsch","জার্মানি — জার্মান"],["die Türkei — Türkisch","তুরস্ক — তুর্কি"],["Japan — Japanisch","জাপান — জাপানি"]],
    words: [["das Land","দেশ"],["mein Land","আমার দেশ"],["meine Sprache","আমার ভাষা"]],
    games: [{type:"match",title:"🌍 দেশ–ভাষা মেলাও",instruction:"দেশের ভাষা বাছো।",left:["Deutschland","Österreich","die Schweiz","Frankreich","Italien","Spanien","die Türkei","Polen","Russland","Japan"],right:["Japanisch","Polnisch","Deutsch","Spanisch","Russisch","Französisch","Türkisch","Italienisch"],answers:[2,2,2,5,7,3,6,1,4,0]},
      {type:"fill",title:"✏️ aus বসাও",instruction:"der/den দরকার হলে লেখো, না হলে শুধু দেশ।",items:[["Ich komme aus ___ Schweiz.","der"],["Ich komme aus ___ Türkei.","der"],["Ich komme aus ___ USA.","den"],["Ich komme ___ Bangladesch. (article ছাড়া)","aus"]]}],
    practice: [{q:"ঠিক কোনটা?",options:["aus Schweiz","aus der Schweiz","aus den Schweiz"],answer:1}],
    canDo:["দেশ–ভাষা জোড়া জানি","article-ওয়ালা দেশ চিনি"]
  }),
  L("8c", 15, "জোড়ায় কথা বলো — দেশ ও ভাষা", {
    goal: "সঙ্গীকে দেশ/ভাষা জিজ্ঞেস করে উত্তর দিতে পারবে।",
    flow: [["জিজ্ঞেস করো","Woher kommst du? Welche Sprachen sprichst du?"],["উত্তর দাও","Aus … Ich spreche … und lerne …"],["বদলাও","Formal Sie দিয়ে আবার বলো।"]],
    explain: "sprechen বদলায়: ich spreche, du sprichst, er/sie spricht, Sie sprechen। lernen: ich lerne, du lernst।",
    dialogue: [["A","Woher kommst du?","কোথা থেকে?"],["B","Aus Bangladesch. Und du?","বাংলাদেশ থেকে। তুমি?"],["A","Aus Deutschland. Welche Sprachen sprichst du?","কোন ভাষা বলো?"],["B","Bengali und Englisch. Ich lerne Deutsch.","বাংলা ও ইংরেজি। জার্মান শিখছি।"]],
    examples: [["Welche Sprachen sprechen Sie?","formal"],["Ich lerne Deutsch.","জার্মান শিখছি"]],
    words: [["sprechen","বলা"],["lernen","শেখা"]],
    games: [{type:"speak",title:"🗣️ জোড়া dialogue",instruction:"দুই ভূমিকাই জোরে বলো, নিজের তথ্য বসাও।",items:["Woher kommst du? — Aus …","Welche Sprachen sprichst du? — Ich spreche …","Welche Sprache lernst du? — Ich lerne …","Formal: Woher kommen Sie?"],checklist:["sprichst ঠিক বলেছি","নিজের তথ্য বসিয়েছি"]}],
    practice: [{q:"du ___ Deutsch.",options:["spreche","sprichst","spricht"],answer:1}],
    canDo:["দেশ ও ভাষা নিয়ে কথা বলতে পারি"]
  }),
  L("8d", 15, "দেশগুলো বাংলায় কী?", {
    goal: "জার্মান দেশের নাম বাংলায় বলতে পারবে।",
    flow: [["তালিকা পড়ো","Deutschland, Österreich, die Schweiz…"],["বাংলা বলো","প্রতিটার বাংলা নাম বলো।"],["উল্টো করো","বাংলা নাম শুনে জার্মানটা বলো।"]],
    explain: "Deutschland = জার্মানি, Österreich = অস্ট্রিয়া, die Schweiz = সুইজারল্যান্ড, Frankreich = ফ্রান্স, Italien = ইতালি, Spanien = স্পেন, die Türkei = তুরস্ক, Japan = জাপান, Ägypten = মিশর।",
    examples: [["Deutschland heißt auf Bengali „জার্মানি“.","জার্মানি"],["Die Türkei heißt „তুরস্ক“.","তুরস্ক"]],
    words: [["auf Bengali","বাংলায়"]],
    games: [{type:"match",title:"🌍 বাংলা নাম মেলাও",instruction:"জার্মান দেশের বাংলা নাম বাছো।",left:["Deutschland","Österreich","die Schweiz","Frankreich","die Türkei","Ägypten"],right:["তুরস্ক","মিশর","জার্মানি","সুইজারল্যান্ড","ফ্রান্স","অস্ট্রিয়া","জাপান"],answers:[2,5,3,4,0,1]}],
    practice: [{q:"Österreich মানে?",options:["অস্ট্রিয়া","সুইজারল্যান্ড","তুরস্ক"],answer:0}],
    canDo:["দেশের নাম দুই ভাষায় জানি"]
  }),
  L("8e", 15, "নিজের ছোট পরিচয় লেখো", {
    goal: "নাম, দেশ, শহর, ভাষা দিয়ে ৪–৫ লাইনের পরিচয় লিখতে পারবে।",
    flow: [["কাঠামো নাও","Name → Land → Stadt → Sprachen → lernen।"],["লেখো","নিজের তথ্য বসাও।"],["পড়ো","লেখাটা জোরে পড়ো।"]],
    scene: "একজন ছাত্রী ডেস্কে বসে নিজের পরিচয় লিখছে, পাশে ফোন ও খাম।",
    explain: "ছোট বাক্যই যথেষ্ট। প্রতিটা বাক্যে verb দ্বিতীয় জায়গায় রাখো।",
    examples: [["Ich heiße Nadia Rahman.","নাম"],["Ich komme aus Bangladesch und wohne in Dhaka.","দেশ ও শহর"],["Ich spreche Bengali und Englisch. Ich lerne Deutsch.","ভাষা"]],
    words: [["schreiben","লেখা"],["der Text","লেখা/পাঠ"]],
    games: [{type:"write",title:"✍️ আমার পরিচয়",instruction:"৪–৫টা বাক্য লেখো।",placeholder:"Ich heiße …\nIch komme aus …\nIch wohne in …\nIch spreche …\nIch lerne …",sample:"Ich heiße … Ich komme aus Bangladesch und wohne in Dhaka. Ich spreche Bengali und Englisch. Ich lerne Deutsch."}],
    practice: [{q:"ঠিক বাক্য?",options:["Ich in Dhaka wohne.","Ich wohne in Dhaka.","Wohne ich Dhaka in."],answer:1}],
    canDo:["নিজের পরিচয় লিখতে পারি"]
  }),
  L("9", 16, "Video 01 — কে থাকে এই বাসায়?", {
    goal: "Video দেখে কারা shared flat-এ থাকে mark করতে পারবে।",
    flow: [["আগে অনুমান","শিরোনাম দেখে ভাবো: নতুন কেউ আসছে?"],["দেখো","Video 01 পুরোটা দেখো, নামগুলো শোনো।"],["Mark করো","বাসায় থাকে এমন মানুষ/ভূমিকা tick দাও।"],["আবার দেখো","সন্দেহ হলে আবার চালাও।"]],
    scene: "নতুন একজন স্যুটকেস নিয়ে shared flat-এর দরজায়, রুমমেটরা স্বাগত জানাচ্ছে।",
    explain: "Video-তে সব শব্দ বোঝা জরুরি নয়। নাম, Hallo, Ich bin …, Willkommen—এই signal শব্দ ধরো।",
    examples: [["Willkommen!","স্বাগতম!"],["Ich bin neu hier.","আমি এখানে নতুন।"],["Das ist mein Zimmer.","এটা আমার ঘর।"]],
    words: [["die WG (Wohngemeinschaft)","শেয়ার করা বাসা"],["neu","নতুন"],["willkommen","স্বাগতম"]],
    media: [V("Video 01","Kapitel 1 · Aufgabe 9","1064toc20594-2")],
    games: [{type:"mark",title:"☑️ Mark করো: video-তে কী দেখলে?",instruction:"দেখা অনুযায়ী tick দাও, তারপর আবার দেখে check করো।",options:["নতুন একজন বাসায় আসে","কেউ নিজের নাম বলে","কেউ ফোন নম্বর দেয়","সবাই formal Sie বলে","স্বাগত জানানো হয়"],answers:[0,1,4]}],
    practice: [{q:"Willkommen মানে?",options:["বিদায়","স্বাগতম","ধন্যবাদ"],answer:1}],
    canDo:["video দেখে মূল ঘটনা ধরতে পারি"]
  }),
  L("10", 16, "Video 02 — কার সম্পর্কে কী জানলে?", {
    goal: "Video দেখে মানুষের তথ্য মেলাতে পারবে।",
    flow: [["দেখো","Video 02 দেখে কে কোথা থেকে, কে নতুন—note করো।"],["মেলাও","নিচের বাক্যাংশ মেলাও।"],["আবার দেখো","মিলিয়ে নাও।"]],
    scene: "রান্নাঘরের টেবিলে রুমমেটরা নতুনজনের সঙ্গে পরিচিত হচ্ছে।",
    explain: "তথ্য ধরার কৌশল: নামের পর aus/in শুনলেই দেশ/শহর আসবে। neu = নতুন, Uni = বিশ্ববিদ্যালয়।",
    examples: [["Sie ist neu hier.","সে এখানে নতুন"],["Er kommt aus …","সে … থেকে"],["Sie ist an der Uni.","সে বিশ্ববিদ্যালয়ে পড়ে"]],
    words: [["die Uni","বিশ্ববিদ্যালয়"],["wissen","জানা"]],
    media: [V("Video 02","Kapitel 1 · Aufgabe 10","1065toc20595-1")],
    games: [{type:"match",title:"🎮 তথ্য মেলাও (নিজের dialogue থেকে)",instruction:"বাক্য শেষ করো।",left:["Maya ist neu. Sie ___","Jonas kommt ___","Lena wohnt ___","Paul ist ___"],right:["in Berlin.","an der Uni.","ist neu hier.","aus München.","aus Dhaka."],answers:[2,3,0,1]}],
    practice: [{q:"‘সে নতুন’?",options:["Sie ist neu.","Sie wohnt neu.","Sie kommt neu."],answer:0}],
    canDo:["video থেকে তথ্য মেলাতে পারি"]
  }),
  L("11", 16, "Video 03 — নম্বর ও পদবি note করো", {
    goal: "Video দেখে ফোন নম্বর ও পদবি লিখতে পারবে।",
    flow: [["প্রস্তুতি","নাম, নম্বর, পদবির ঘর বানাও।"],["দেখো","Video 03 দেখে নম্বর অঙ্কে লেখো।"],["আবার দেখো","প্রতিটা অঙ্ক check করো।"]],
    explain: "নম্বর শুনলে অঙ্কে লেখো, শব্দে নয়। পদবি না বুঝলে বানান চাওয়ার বাক্য মনে করো: Kannst du das buchstabieren?",
    examples: [["Und deine Nummer?","তোমার নম্বর?"],["Wie ist dein Nachname?","তোমার পদবি কী?"]],
    words: [["der Nachname","পদবি"],["die Nummer","নম্বর"]],
    media: [V("Video 03","Kapitel 1 · Aufgabe 11","1066toc20596-1")],
    games: [{type:"table",title:"📝 Video note",instruction:"দেখে তথ্য লেখো।",columns:["","Name","Telefonnummer","Nachname"],rows:[{label:"Person 1",cells:["","",""]},{label:"Person 2",cells:["","",""]}],sample:"আবার video চালিয়ে প্রতিটা অঙ্ক ও অক্ষর মিলিয়ে নাও।"}],
    practice: [{q:"পদবি জিজ্ঞেস করতে?",options:["Wie ist dein Nachname?","Wo wohnst du?","Wie geht's?"],answer:0}],
    canDo:["video থেকে নম্বর note করতে পারি"]
  }),
  L("12", 16, "পুরো film — বাক্য কোন দৃশ্যে?", {
    goal: "পুরো film দেখে বাক্য দৃশ্যের সঙ্গে মেলাতে পারবে।",
    flow: [["মেলাও","আগে বাক্যগুলো পড়ে কোন দৃশ্যে হতে পারে অনুমান করো।"],["দেখো","Video 01–03 পুরোটা দেখো।"],["Check করো","অনুমান মিলল কি না দেখো।"]],
    explain: "বাক্যের কাজ বোঝো: পরিচয় করানো (Das ist …), ভুল জায়গা (Sie sind hier falsch), দেশ জিজ্ঞেস (Woher kommst du?), নতুনজনের পরিচয়, নম্বর চাওয়া।",
    examples: [["Das ist Maya.","পরিচয় করানো"],["Woher kommst du denn?","কোথা থেকে এসেছো?"],["Und wie ist deine Nummer?","নম্বর চাওয়া"]],
    words: [["falsch","ভুল"],["denn","বাক্যে নরম ভাব আনে"]],
    media: [V("Video 01-03","Kapitel 1 · Aufgabe 12 · পুরো film","5725toc131740")],
    games: [{type:"match",title:"🎬 বাক্য–কাজ মেলাও",instruction:"বাক্যটা কী কাজ করছে বাছো।",left:["Lena, das ist Maya.","Nein, da sind Sie hier falsch.","Woher kommst du denn?","Ah, du bist neu hier. Ich bin Jonas.","Und wie ist deine Nummer?"],right:["নম্বর চাওয়া","নিজের পরিচয়","পরিচয় করানো","ভুল জায়গা বলা","দেশ জিজ্ঞেস করা","ধন্যবাদ জানানো"],answers:[2,3,4,1,0]}],
    practice: [{q:"‘তুমি এখানে নতুন’?",options:["Du bist neu hier.","Du wohnst neu hier.","Du kommst neu hier."],answer:0}],
    canDo:["film দেখে বাক্যের কাজ বুঝতে পারি"]
  }),
  L("summary", 17, "Kurz und klar — Kapitel 1 সারাংশ", {
    goal: "Kapitel 1-এর সব বাক্য ও grammar একবারে ঝালাই করতে পারবে।",
    flow: [["Phrase পড়ো","শুভেচ্ছা, পরিচয়, দেশ/ভাষা, কেমন আছো—সব জোরে বলো।"],["Grammar","W-Frage, বাক্যে verb-এর জায়গা, verb table দেখো।"],["Final game","শেষ matching ও fill শেষ করো।"]],
    explain: "শুভেচ্ছা: Hallo / Guten Morgen / Guten Tag / Guten Abend। বিদায়: Tschüss / Auf Wiedersehen / Gute Nacht। পরিচয়: Wer bist du? Wie heißt du? Wie heißen Sie? Ich bin/heiße … Mein Name ist … Das ist Herr/Frau …। তথ্য: Wo wohnst du? Woher kommst du? Welche Sprachen sprichst du? Wie ist deine/Ihre Nummer? কেমন আছো: Wie geht's dir? Wie geht es Ihnen? — Danke, sehr gut/gut/ganz gut. Und dir/Ihnen?",
    dialogue: [["A","Guten Tag, ich heiße Nadia Rahman. Ich komme aus Bangladesch und wohne in Dhaka.","পুরো পরিচয়"],["A","Ich spreche Bengali und Englisch und lerne Deutsch.","ভাষা"],["A","Meine Nummer ist null eins sieben … Auf Wiedersehen!","নম্বর ও বিদায়"]],
    examples: [["W-Frage: Wie heißt du? / Wo wohnst du? / Woher kommst du?","প্রশ্নে verb দ্বিতীয়"],["Aussagesatz: Ich heiße … / Ich wohne in … / Ich komme aus …","বাক্যে verb দ্বিতীয়"],["sein: bin, bist, ist, sind","হওয়া"],["heißen: heiße, heißt, heißt, heißen","নাম হওয়া"],["kommen: komme, kommst, kommt, kommen","আসা"],["wohnen: wohne, wohnst, wohnt, wohnen","থাকা"]],
    summaryGroups: [
      ["শুভেচ্ছা ও বিদায়", [["Hallo! / Hi!","বন্ধুকে দেখা হলে"],["Guten Morgen","সকালে, formal"],["Guten Tag","দিনে, formal"],["Guten Abend","সন্ধ্যায়, formal"],["Tschüss! / Ciao!","বন্ধুকে বিদায়"],["Auf Wiedersehen","formal বিদায়"],["Gute Nacht","ঘুমানোর আগে"]]],
      ["পরিচয়", [["Wie heißt du? — Ich heiße …","informal নাম"],["Wie heißen Sie? — Mein Name ist …","formal নাম"],["Wer bist du? — Ich bin …","তুমি কে?"],["Das ist Herr/Frau …","অন্যকে পরিচয় করানো"],["Freut mich!","পরিচিত হয়ে খুশি হলাম"]]],
      ["দেশ, শহর, ভাষা", [["Woher kommst du? — Ich komme aus …","দেশ"],["Wo wohnst du? — Ich wohne in …","শহর"],["Welche Sprachen sprichst du?","ভাষা"],["Ich spreche Bengali und Englisch.","আমি বাংলা ও ইংরেজি বলি"],["Ich lerne Deutsch.","জার্মান শিখছি"]]],
      ["কেমন আছো ও যোগাযোগ", [["Wie geht's dir? — Danke, sehr gut.","informal"],["Wie geht es Ihnen? — Auch gut, danke.","formal"],["Wie ist deine/Ihre Nummer?","ফোন নম্বর"],["Kannst du das buchstabieren?","বানান করে বলবে?"],["Wie bitte? / Noch einmal, bitte.","আবার বলুন"],["Bitte ein bisschen langsamer.","একটু ধীরে বলুন"]]]
    ],
    grammarNotes: [
      ["W-Frage","Wie heißt du? · Wo wohnst du? · Woher kommst du? — verb সবসময় দ্বিতীয় জায়গায়।"],
      ["সাধারণ বাক্য","Ich heiße … · Ich wohne in … · Ich komme aus … — এখানেও verb দ্বিতীয়।"],
      ["du বনাম Sie","বন্ধু/সহপাঠী = du + প্রথম নাম। অপরিচিত/শিক্ষক/অফিস = Sie + Herr/Frau + পদবি।"],
      ["aus / in","দেশের আগে aus (aus Bangladesch, aus der Schweiz), শহরের আগে in (in Dhaka, in Berlin)।"]
    ],
    verbTable: { columns: ["Verb","ich","du","er/sie","Sie"], rows: [
      ["sein (হওয়া)","bin","bist","ist","sind"],
      ["heißen (নাম হওয়া)","heiße","heißt","heißt","heißen"],
      ["kommen (আসা)","komme","kommst","kommt","kommen"],
      ["wohnen (থাকা)","wohne","wohnst","wohnt","wohnen"],
      ["sprechen (বলা)","spreche","sprichst","spricht","sprechen"],
      ["lernen (শেখা)","lerne","lernst","lernt","lernen"]
    ]},
    media: [V("Video 01-03","Kapitel 1 · শেষে পুরো film আবার দেখো","5725toc131740")],
    words: [["grüßen","শুভেচ্ছা জানানো"],["sich vorstellen","পরিচয় দেওয়া"],["verabschieden","বিদায় নেওয়া"]],
    games: [{type:"fill",title:"🏁 Final fill",instruction:"ঠিক শব্দ বসাও।",items:[["Hallo, ich ___ Maya. (heißen)","heiße"],["Wie ___ Sie? (heißen)","heißen"],["Er ___ aus Japan. (kommen)","kommt"],["Frau Berger ___ in Berlin. (wohnen)","wohnt"],["Du ___ neu hier. (sein)","bist"],["Ich ___ Deutsch. (lernen)","lerne"]]},
      {type:"mark",title:"☑️ কোনগুলো ঠিক?",instruction:"সঠিক বাক্যে tick দাও।",options:["Ich wohne in Dhaka.","Ich in Dhaka wohne.","Wie heißt du?","Wie du heißt?","Sie kommt aus der Schweiz.","Er spricht Deutsch.","Ich komme in Bangladesch."],answers:[0,2,4,5]}],
    practice: [{q:"Formal বিদায়?",options:["Tschüss","Auf Wiedersehen","Gute Nacht"],answer:1},{q:"Ich ___ aus Bangladesch.",options:["komme","kommst","kommt"],answer:0}],
    canDo:["Kapitel 1-এর পরিচয় পুরোটা বলতে পারি","du/Sie, W-Frage, verb table জানি"]
  })
  ]
};
