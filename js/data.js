// Vocabulary data — A1 words from the Goethe-Institut exam Wortliste
// (Goethe-Zertifikat A1 Start Deutsch 1 Wortliste, Deutsch/English/Bangla PDF
// supplied by AL; audited 2026-12-21, missing entries restored, plus
// das Handtuch as a genuine A1 extra not in that PDF).
// A2 words: Goethe-Zertifikat A2 Wortliste (official goethe.de PDF),
// only words not already in A1 (no doubles across levels); Bengali
// meanings and examples written for this site.
// Each word: id, level, topic, type (noun/verb/other), label (specific type:
// noun/verb/adjective/adverb/preposition/pronoun/question word/number/
// conjunction), word, article+plural (nouns), meaning (Bengali),
// example (German), exampleBn (Bengali).
export const LEVELS = [
  { id: "A1", label: "A1", available: true },
  { id: "A2", label: "A2", available: true },
  { id: "B1", label: "B1", available: false },
];

export const WORDS = [

  // ===== A1 =====
  // Menschen
  { id:"a1-001", level:"A1", topic:"Menschen", type:"other", label:"adverb", word:"Achtung", meaning:"সাবধান, সতর্কতা", example:"Das Wort „Achtung“ ist wichtig.", exampleBn:"“Achtung” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-002", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Adresse", article:"die", plural:"die Adressen", meaning:"ঠিকানা", example:"Wie ist deine Adresse?", exampleBn:"তোমার ঠিকানা কী?" },
  { id:"a1-003", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Alter", article:"das", plural:"—", meaning:"বয়স", example:"Was ist dein Alter?", exampleBn:"তোমার বয়স কত?" },
  { id:"a1-004", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Ausländer", article:"der", plural:"die Ausländer", meaning:"বিদেশী ব্যক্তি (পুরুষ)", example:"Der Ausländer lernt Deutsch.", exampleBn:"বিদেশি পুরুষটি জার্মান শিখছেন।" },
  { id:"a1-005", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Ausländerin", article:"die", plural:"die Ausländerinnen", meaning:"বিদেশী ব্যক্তি (নারী)", example:"Die Ausländerin kommt aus Indien.", exampleBn:"বিদেশি মহিলাটি ভারত থেকে এসেছেন।" },
  { id:"a1-006", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Ausweis", article:"der", plural:"die Ausweise", meaning:"পরিচয়পত্র, আইডি কার্ড", example:"Mein Ausweis ist in der Tasche.", exampleBn:"আমার পরিচয়পত্র ব্যাগে আছে।" },
  { id:"a1-007", level:"A1", topic:"Menschen", type:"other", label:"adverb", word:"bitte", meaning:"দয়া করে, স্বাগতম", example:"Ich lerne das Wort „bitte“.", exampleBn:"আমি “bitte” শব্দটা শিখছি।" },
  { id:"a1-008", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Chef", article:"der", plural:"die Chefs", meaning:"বস (পুরুষ)", example:"Der Chef ist im Büro.", exampleBn:"বস অফিসে আছেন।" },
  { id:"a1-009", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Chefin", article:"die", plural:"die Chefinnen", meaning:"বস (নারী)", example:"Die Chefin spricht mit uns.", exampleBn:"মহিলা বস আমাদের সঙ্গে কথা বলছেন।" },
  { id:"a1-010", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Dame", article:"die", plural:"die Damen", meaning:"ভদ্রমহিলা", example:"Die Dame wartet draußen.", exampleBn:"ভদ্রমহিলা বাইরে অপেক্ষা করছেন।" },
  { id:"a1-011", level:"A1", topic:"Menschen", type:"other", label:"adverb", word:"danke", meaning:"ধন্যবাদ", example:"Ich lerne das Wort „danke“.", exampleBn:"আমি “danke” শব্দটা শিখছি।" },
  { id:"a1-012", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"E-Mail", article:"die", plural:"die E-Mails", meaning:"ইমেইল", example:"Ich schreibe eine E-Mail.", exampleBn:"আমি একটি ইমেইল লিখছি।" },
  { id:"a1-013", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Einladung", article:"die", plural:"die Einladungen", meaning:"আমন্ত্রণ, দাওয়াত", example:"Danke für die Einladung!", exampleBn:"নিমন্ত্রণের জন্য ধন্যবাদ!" },
  { id:"a1-014", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Frau", article:"die", plural:"die Frauen", meaning:"নারী, স্ত্রী, মিসেস", example:"Die Frau heißt Anna.", exampleBn:"মহিলাটির নাম আন্না।" },
  { id:"a1-015", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Gast", article:"der", plural:"die Gäste", meaning:"অতিথি, মেহমান", example:"Unser Gast bleibt zwei Tage.", exampleBn:"আমাদের অতিথি দুই দিন থাকবেন।" },
  { id:"a1-016", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Glückwunsch", article:"der", plural:"die Glückwünsche", meaning:"অভিনন্দন, শুভেচ্ছা", example:"Wo ist der Glückwunsch?", exampleBn:"অভিনন্দন কোথায়?" },
  { id:"a1-017", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Gruppe", article:"die", plural:"die Gruppen", meaning:"দল, গ্রুপ", example:"Unsere Gruppe hat zehn Personen.", exampleBn:"আমাদের দলে দশজন ব্যক্তি আছেন।" },
  { id:"a1-018", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Gruß", article:"der", plural:"die Grüße", meaning:"শুভেচ্ছা, সালাম", example:"Ich sehe den Gruß.", exampleBn:"আমি শুভেচ্ছা দেখছি।" },
  { id:"a1-019", level:"A1", topic:"Menschen", type:"other", label:"adverb", word:"hallo", meaning:"হ্যালো, এই যে", example:"Das Wort „hallo“ ist wichtig.", exampleBn:"“hallo” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-020", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Heimat", article:"die", plural:"die Heimaten", meaning:"স্বদেশ, মাতৃ ভূ মি", example:"Dhaka ist meine Heimat.", exampleBn:"ঢাকা আমার জন্মভূমি।" },
  { id:"a1-021", level:"A1", topic:"Menschen", type:"verb", label:"verb", word:"heißen", meaning:"নাম হওয়া, অর্থ হওয়া", example:"Ich heiße Rahman.", exampleBn:"আমার নাম রহমান।" },
  { id:"a1-022", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Herr", article:"der", plural:"die Herren", meaning:"জনাব, মিস্টার, ভদ্রলোক", example:"Herr Müller ist hier.", exampleBn:"মিস্টার মুলার এখানে আছেন।" },
  { id:"a1-023", level:"A1", topic:"Menschen", type:"other", label:"adverb", word:"herzlich", meaning:"আন্তরিক, উষ্ণ", example:"Das Wort „herzlich“ ist wichtig.", exampleBn:"“herzlich” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-024", level:"A1", topic:"Menschen", type:"verb", label:"verb", word:"kennen", meaning:"চেনা, জানা (ব্যক্তি বা স্থান)", example:"Ich kenne den Mann.", exampleBn:"আমি লোকটাকে চিনি।" },
  { id:"a1-025", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Kollege", article:"der", plural:"die Kollegen", meaning:"সহকর্মী (পুরুষ)", example:"Mein Kollege hilft mir.", exampleBn:"আমার পুরুষ সহকর্মী আমাকে সাহায্য করেন।" },
  { id:"a1-026", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Kollegin", article:"die", plural:"die Kolleginnen", meaning:"সহকর্মী (নারী)", example:"Meine Kollegin kommt um neun.", exampleBn:"আমার মহিলা সহকর্মী নয়টায় আসেন।" },
  { id:"a1-027", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Land", article:"das", plural:"die Länder", meaning:"দেশ, গ্রাম অঞ্চল", example:"Bangladesch ist mein Land.", exampleBn:"বাংলাদেশ আমার দেশ।" },
  { id:"a1-028", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Leute", article:"die", plural:"die Leute", meaning:"লোকজন, মানুষ", example:"Viele Leute sind hier.", exampleBn:"এখানে অনেক লোকজন আছে।" },
  { id:"a1-029", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Mann", article:"der", plural:"die Männer", meaning:"পুরুষ, স্বামী", example:"Der Mann ist freundlich.", exampleBn:"লোকটা বন্ধুসুলভ।" },
  { id:"a1-030", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Mensch", article:"der", plural:"die Menschen", meaning:"মানুষ, মানবজাতি", example:"Jeder Mensch ist anders.", exampleBn:"প্রতিটি মানুষ আলাদা।" },
  { id:"a1-031", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Name", article:"der", plural:"die Namen", meaning:"নাম, পদবি", example:"Mein Name ist Ali.", exampleBn:"আমার নাম আলি।" },
  { id:"a1-032", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Pass", article:"der", plural:"die Pässe", meaning:"পাসপোর্ট", example:"Der Pass liegt auf dem Tisch.", exampleBn:"পাসপোর্টটা টেবিলের ওপর আছে।" },
  { id:"a1-033", level:"A1", topic:"Menschen", type:"noun", label:"noun", word:"Sprache", article:"die", plural:"die Sprachen", meaning:"ভাষা", example:"Deutsch ist eine Sprache.", exampleBn:"জার্মান একটি ভাষা।" },
  { id:"a1-034", level:"A1", topic:"Menschen", type:"verb", label:"verb", word:"willkommen", meaning:"স্বাগতম", example:"Ich möchte willkommen.", exampleBn:"আমি স্বাগতম চাই।" },
  { id:"a1-035", level:"A1", topic:"Menschen", type:"verb", label:"verb", word:"zusammen", meaning:"একসাথে, সর্বমোট", example:"Wir lernen zusammen.", exampleBn:"আমরা একসাথে শিখি।" },
  // Wörter
  { id:"a1-036", level:"A1", topic:"Wörter", type:"other", label:"number", word:"acht", meaning:"আট", example:"Er ist acht Jahre alt.", exampleBn:"তার বয়স আট বছর।" },
  { id:"a1-037", level:"A1", topic:"Wörter", type:"other", label:"number", word:"achtzehn", meaning:"আঠারো", example:"Ich habe achtzehn Bücher.", exampleBn:"আমার আঠারোটা বই আছে।" },
  { id:"a1-038", level:"A1", topic:"Wörter", type:"other", label:"number", word:"achtzig", meaning:"আশি", example:"Ich habe achtzig Bücher.", exampleBn:"আমার আশিটা বই আছে।" },
  { id:"a1-039", level:"A1", topic:"Wörter", type:"other", label:"number", word:"drei", meaning:"তিন", example:"Sie hat drei Kinder.", exampleBn:"তার তিন বাচ্চা আছে।" },
  { id:"a1-040", level:"A1", topic:"Wörter", type:"other", label:"number", word:"dreizehn", meaning:"তেরো", example:"Ich habe dreizehn Bücher.", exampleBn:"আমার তেরোটা বই আছে।" },
  { id:"a1-041", level:"A1", topic:"Wörter", type:"other", label:"number", word:"dreißig", meaning:"ত্রিশ", example:"Ich habe dreißig Bücher.", exampleBn:"আমার ত্রিশটা বই আছে।" },
  { id:"a1-042", level:"A1", topic:"Wörter", type:"other", label:"number", word:"dritte", meaning:"তৃতীয়", example:"Das ist der dritte Tag.", exampleBn:"এটা তৃতীয় দিন।" },
  { id:"a1-043", level:"A1", topic:"Wörter", type:"other", label:"number", word:"eins", meaning:"এক", example:"Eins und eins ist zwei.", exampleBn:"এক আর একে দুই।" },
  { id:"a1-044", level:"A1", topic:"Wörter", type:"other", label:"number", word:"einundzwanzig", meaning:"একু শ", example:"Ich habe einundzwanzig Bücher.", exampleBn:"আমার একু শটা বই আছে।" },
  { id:"a1-045", level:"A1", topic:"Wörter", type:"other", label:"number", word:"elf", meaning:"এগারো", example:"Ich habe elf Bücher.", exampleBn:"আমার এগারোটা বই আছে।" },
  { id:"a1-046", level:"A1", topic:"Wörter", type:"other", label:"number", word:"erste", meaning:"প্রথম", example:"Das ist der erste Tag.", exampleBn:"এটা প্রথম দিন।" },
  { id:"a1-047", level:"A1", topic:"Wörter", type:"other", label:"number", word:"fünf", meaning:"পাঁচ", example:"Ich arbeite fünf Tage.", exampleBn:"আমি পাঁচ দিন কাজ করি।" },
  { id:"a1-048", level:"A1", topic:"Wörter", type:"other", label:"number", word:"fünfzehn", meaning:"পনেরো", example:"Ich habe fünfzehn Bücher.", exampleBn:"আমার পনেরোটা বই আছে।" },
  { id:"a1-049", level:"A1", topic:"Wörter", type:"other", label:"number", word:"fünfzig", meaning:"পঞ্চাশ", example:"Ich habe fünfzig Bücher.", exampleBn:"আমার পঞ্চাশটা বই আছে।" },
  { id:"a1-050", level:"A1", topic:"Wörter", type:"other", label:"number", word:"halb", meaning:"অর্ধেক", example:"Das ist der halb Tag.", exampleBn:"এটা অর্ধেক দিন।" },
  { id:"a1-051", level:"A1", topic:"Wörter", type:"other", label:"number", word:"hundert", meaning:"একশত", example:"Das kostet hundert Euro.", exampleBn:"এটার দাম একশো ইউরো।" },
  { id:"a1-052", level:"A1", topic:"Wörter", type:"other", label:"number", word:"hunderteins", meaning:"একশত এক", example:"Ich habe hunderteins Bücher.", exampleBn:"আমার একশত একটা বই আছে।" },
  { id:"a1-053", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Milliarde", article:"die", plural:"die Milliarden", meaning:"এক বিলিয়ন / একশ কোটি", example:"Das ist die Milliarde.", exampleBn:"এটা এক বিলিয়ন।" },
  { id:"a1-054", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Million", article:"die", plural:"die Millionen", meaning:"এক মিলিয়ন / দশ লাখ", example:"Ich brauche die Million.", exampleBn:"আমার এক মিলিয়ন দরকার।" },
  { id:"a1-055", level:"A1", topic:"Wörter", type:"other", label:"number", word:"neun", meaning:"নয়", example:"Es ist neun Uhr.", exampleBn:"এখন নয়টা।" },
  { id:"a1-056", level:"A1", topic:"Wörter", type:"other", label:"number", word:"neunzehn", meaning:"উনিশ", example:"Ich habe neunzehn Bücher.", exampleBn:"আমার উনিশটা বই আছে।" },
  { id:"a1-057", level:"A1", topic:"Wörter", type:"other", label:"number", word:"neunzig", meaning:"নব্বই", example:"Ich habe neunzig Bücher.", exampleBn:"আমার নব্বইটা বই আছে।" },
  { id:"a1-058", level:"A1", topic:"Wörter", type:"other", label:"number", word:"sechs", meaning:"ছয়", example:"Der Bus kommt um sechs.", exampleBn:"বাসটা ছয়টায় আসে।" },
  { id:"a1-059", level:"A1", topic:"Wörter", type:"other", label:"number", word:"sechzehn", meaning:"ষোলো", example:"Ich habe sechzehn Bücher.", exampleBn:"আমার ষোলোটা বই আছে।" },
  { id:"a1-060", level:"A1", topic:"Wörter", type:"other", label:"number", word:"sechzig", meaning:"ষাট", example:"Ich habe sechzig Bücher.", exampleBn:"আমার ষাটটা বই আছে।" },
  { id:"a1-061", level:"A1", topic:"Wörter", type:"other", label:"number", word:"sieben", meaning:"সাত", example:"Die Woche hat sieben Tage.", exampleBn:"সপ্তাহে সাত দিন।" },
  { id:"a1-062", level:"A1", topic:"Wörter", type:"other", label:"number", word:"siebzehn", meaning:"সতেরো", example:"Ich habe siebzehn Bücher.", exampleBn:"আমার সতেরোটা বই আছে।" },
  { id:"a1-063", level:"A1", topic:"Wörter", type:"other", label:"number", word:"siebzig", meaning:"সত্তর", example:"Ich habe siebzig Bücher.", exampleBn:"আমার সত্তরটা বই আছে।" },
  { id:"a1-064", level:"A1", topic:"Wörter", type:"other", label:"number", word:"tausend", meaning:"এক হাজার", example:"Ich habe tausend Bücher.", exampleBn:"আমার এক হাজারটা বই আছে।" },
  { id:"a1-065", level:"A1", topic:"Wörter", type:"other", label:"number", word:"vier", meaning:"চার", example:"Das Zimmer hat vier Fenster.", exampleBn:"ঘরটায় চারটা জানালা আছে।" },
  { id:"a1-066", level:"A1", topic:"Wörter", type:"other", label:"number", word:"vierte", meaning:"চতুর্থ", example:"Das ist der vierte Tag.", exampleBn:"এটা চতুর্থ দিন।" },
  { id:"a1-067", level:"A1", topic:"Wörter", type:"other", label:"number", word:"vierzehn", meaning:"চৌদ্দ", example:"Ich habe vierzehn Bücher.", exampleBn:"আমার চৌদ্দটা বই আছে।" },
  { id:"a1-068", level:"A1", topic:"Wörter", type:"other", label:"number", word:"vierzig", meaning:"চল্লিশ", example:"Ich habe vierzig Bücher.", exampleBn:"আমার চল্লিশটা বই আছে।" },
  { id:"a1-069", level:"A1", topic:"Wörter", type:"other", label:"number", word:"zehn", meaning:"দশ", example:"Ich habe zehn Euro.", exampleBn:"আমার দশ ইউরো আছে।" },
  { id:"a1-070", level:"A1", topic:"Wörter", type:"other", label:"number", word:"zwanzig", meaning:"কু ড়ি / বিশ", example:"Sie ist zwanzig Jahre alt.", exampleBn:"তার বয়স বিশ বছর।" },
  { id:"a1-071", level:"A1", topic:"Wörter", type:"other", label:"number", word:"zwei", meaning:"দুই", example:"Ich habe zwei Brüder.", exampleBn:"আমার দুই ভাই আছে।" },
  { id:"a1-072", level:"A1", topic:"Wörter", type:"other", label:"number", word:"zweihundert", meaning:"দুইশত", example:"Ich habe zweihundert Bücher.", exampleBn:"আমার দুইশতটা বই আছে।" },
  { id:"a1-073", level:"A1", topic:"Wörter", type:"other", label:"number", word:"zweite", meaning:"দ্বিতীয়", example:"Das ist der zweite Tag.", exampleBn:"এটা দ্বিতীয় দিন।" },
  { id:"a1-074", level:"A1", topic:"Wörter", type:"other", label:"number", word:"zwölf", meaning:"বারো", example:"Ich habe zwölf Bücher.", exampleBn:"আমার বারোটা বই আছে।" },
  { id:"a1-075", level:"A1", topic:"Wörter", type:"other", label:"preposition", word:"ab", meaning:"থেকে, হতে (সময় বা স্থান)", example:"Das Wort „ab“ ist wichtig.", exampleBn:"“ab” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-076", level:"A1", topic:"Wörter", type:"other", label:"conjunction", word:"aber", meaning:"কিন্তু", example:"Ich bin müde, aber glücklich.", exampleBn:"আমি ক্লান্ত, কিন্তু খুশি।" },
  { id:"a1-077", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Absender", article:"der", plural:"die Absender", meaning:"প্রেরক (চিঠি বা পার্সেল)", example:"Der Absender ist hier.", exampleBn:"প্রেরক (চিঠি বা পার্সেল) এখানে আছে।" },
  { id:"a1-078", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"all-", meaning:"সব, সমস্ত", example:"Das Wort „all-“ ist wichtig.", exampleBn:"“all-” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-079", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"allein", meaning:"একা, একাকী", example:"Das Wort „allein“ ist wichtig.", exampleBn:"“allein” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-080", level:"A1", topic:"Wörter", type:"other", label:"conjunction", word:"also", meaning:"সুতরাং , তাহলে", example:"Das Wort „also“ ist wichtig.", exampleBn:"“also” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-081", level:"A1", topic:"Wörter", type:"other", label:"preposition", word:"an", meaning:"এ, তে, পাশে", example:"Das Bild hängt an der Wand.", exampleBn:"ছবিটি দেয়ালে ঝুলছে।" },
  { id:"a1-082", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"ander-", meaning:"অন্য, অপর", example:"Das Wort „ander-“ ist wichtig.", exampleBn:"“ander-” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-083", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Anfang", article:"der", plural:"die Anfänge", meaning:"শুরু, আরম্ভ", example:"Der Anfang ist hier.", exampleBn:"শুরু এখানে আছে।" },
  { id:"a1-084", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Anmeldung", article:"die", plural:"die Anmeldungen", meaning:"নিবন্ধন, রেজিস্ট্রেশন", example:"Die Anmeldung ist hier.", exampleBn:"নিবন্ধন এখানে আছে।" },
  { id:"a1-085", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"auch", meaning:"ও, আরও", example:"Ich komme auch mit.", exampleBn:"আমিও সাথে যাই।" },
  { id:"a1-086", level:"A1", topic:"Wörter", type:"other", label:"preposition", word:"auf", meaning:"উপরে, তে (যেমন রাস্তায়)", example:"Das Buch liegt auf dem Tisch.", exampleBn:"বইটি টেবিলের উপরে আছে।" },
  { id:"a1-087", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Aufzug", article:"der", plural:"die Aufzüge", meaning:"লিফট", example:"Ich brauche den Aufzug.", exampleBn:"আমার লিফট দরকার।" },
  { id:"a1-088", level:"A1", topic:"Wörter", type:"other", label:"preposition", word:"aus", meaning:"থেকে, হতে (দেশ বা স্থান)", example:"Ich komme aus Bangladesch.", exampleBn:"আমি বাংলাদেশ থেকে এসেছি।" },
  { id:"a1-089", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Aussage", article:"die", plural:"die Aussagen", meaning:"বিবৃতি, বাক্য", example:"Ich sehe die Aussage.", exampleBn:"আমি বিবৃতি দেখছি।" },
  { id:"a1-090", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Beamte", article:"der", plural:"die Beamten", meaning:"কর্মকর্তা, সরকারি কর্মচারী", example:"Der Beamte ist hier.", exampleBn:"কর্মকর্তা এখানে আছে।" },
  { id:"a1-091", level:"A1", topic:"Wörter", type:"other", label:"preposition", word:"bei", meaning:"কাছে, সাথে, সংস্থায় কর্মরত", example:"Ich bin bei meiner Freundin.", exampleBn:"আমি আমার বান্ধবীর কাছে আছি।" },
  { id:"a1-092", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"beide", meaning:"উভয়, দুজনই", example:"Ich lerne das Wort „beide“.", exampleBn:"আমি “beide” শব্দটা শিখছি।" },
  { id:"a1-093", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"best-", meaning:"সর্বোত্তম, সবচেয়ে ভালো", example:"Ich lerne das Wort „best-“.", exampleBn:"আমি “best-” শব্দটা শিখছি।" },
  { id:"a1-094", level:"A1", topic:"Wörter", type:"other", label:"preposition", word:"bis", meaning:"পর্যন্ত", example:"Ich lerne das Wort „bis“.", exampleBn:"আমি “bis” শব্দটা শিখছি।" },
  { id:"a1-095", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Bitte", article:"die", plural:"die Bitten", meaning:"অনুরোধ", example:"Ich brauche die Bitte.", exampleBn:"আমার অনুরোধ দরকার।" },
  { id:"a1-096", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Blick", article:"der", plural:"die Blicke", meaning:"দৃশ্য, দৃষ্টি", example:"Ich sehe den Blick.", exampleBn:"আমি দৃশ্য দেখছি।" },
  { id:"a1-097", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"da", meaning:"ওখানে, উপস্থিত, এই যে", example:"Das Wort „da“ ist wichtig.", exampleBn:"“da” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-098", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Dank", article:"der", plural:"—", meaning:"ধন্যবাদ, কৃ তজ্ঞতা", example:"Der Dank ist hier.", exampleBn:"ধন্যবাদ এখানে আছে।" },
  { id:"a1-099", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"dann", meaning:"তারপর, তখন", example:"Dann gehe ich nach Hause.", exampleBn:"তারপর আমি বাসায় যাই।" },
  { id:"a1-100", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"das", meaning:"টি, টা (নির্দিষ্ট article, ক্লীবলিঙ্গ)", example:"Ich lerne das Wort „das“.", exampleBn:"আমি “das” শব্দটা শিখছি।" },
  { id:"a1-101", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"dein-", meaning:"তোমার", example:"Ich lerne das Wort „dein-“.", exampleBn:"আমি “dein-” শব্দটা শিখছি।" },
  { id:"a1-102", level:"A1", topic:"Wörter", type:"other", label:"conjunction", word:"denn", meaning:"কারণ", example:"Das Wort „denn“ ist wichtig.", exampleBn:"“denn” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-103", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"der", meaning:"টি, টা (নির্দিষ্ট article, পুংলিঙ্গ)", example:"Ich lerne das Wort „der“.", exampleBn:"আমি “der” শব্দটা শিখছি।" },
  { id:"a1-104", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"dich", meaning:"তোমাকে", example:"Das Wort „dich“ ist wichtig.", exampleBn:"“dich” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-105", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"die", meaning:"টি, টা (নির্দিষ্ট article, স্ত্রীলিঙ্গ)", example:"Ich lerne das Wort „die“.", exampleBn:"আমি “die” শব্দটা শিখছি।" },
  { id:"a1-106", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"dies-", meaning:"এই, এটি", example:"Das Wort „dies-“ ist wichtig.", exampleBn:"“dies-” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-107", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"dir", meaning:"তোমার জন্য / তোমাকে (Dativ)", example:"Ich lerne das Wort „dir“.", exampleBn:"আমি “dir” শব্দটা শিখছি।" },
  { id:"a1-108", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"dort", meaning:"সেখানে, ওদিকে", example:"Er ist dort.", exampleBn:"সে সেখানে আছে।" },
  { id:"a1-109", level:"A1", topic:"Wörter", type:"other", label:"preposition", word:"durch", meaning:"মধ্য দিয়ে, ভেতর দিয়ে", example:"Ich lerne das Wort „durch“.", exampleBn:"আমি “durch” শব্দটা শিখছি।" },
  { id:"a1-110", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"ein-", meaning:"একটি, এক", example:"Ich lerne das Wort „ein-“.", exampleBn:"আমি “ein-” শব্দটা শিখছি।" },
  { id:"a1-111", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Eintritt", article:"der", plural:"die Eintritte", meaning:"প্রবেশমূল্য, প্রবেশ ফি", example:"Das ist der Eintritt.", exampleBn:"এটা প্রবেশমূল্য।" },
  { id:"a1-112", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Ende", article:"das", plural:"die Enden", meaning:"শেষ, সমাপ্তি (Ende)", example:"Das ist das Ende.", exampleBn:"এটা শেষ।" },
  { id:"a1-113", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Entschuldigung", article:"die", plural:"die Entschuldigungen", meaning:"ক্ষমা প্রার্থনা, দুঃ খিত", example:"Das ist die Entschuldigung.", exampleBn:"এটা ক্ষমা প্রার্থনা।" },
  { id:"a1-114", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"er", meaning:"সে, তিনি (পুরুষবাচক)", example:"Das Wort „er“ ist wichtig.", exampleBn:"“er” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-115", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Ergebnis", article:"das", plural:"die Ergebnisse", meaning:"ফলাফল", example:"Das Ergebnis ist hier.", exampleBn:"ফলাফল এখানে আছে।" },
  { id:"a1-116", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"es", meaning:"ইহা, এটা", example:"Das Wort „es“ ist wichtig.", exampleBn:"“es” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-117", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"euer", meaning:"তোমাদের", example:"Ich lerne das Wort „euer“.", exampleBn:"আমি “euer” শব্দটা শিখছি।" },
  { id:"a1-118", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Führung", article:"die", plural:"die Führungen", meaning:"নির্দে শিত পরিদর্শন / ট্যুর", example:"Wo ist die Führung?", exampleBn:"নির্দে শিত পরিদর্শন কোথায়?" },
  { id:"a1-119", level:"A1", topic:"Wörter", type:"other", label:"preposition", word:"für", meaning:"জন্য", example:"Das Geschenk ist für dich.", exampleBn:"উপহারটি তোমার জন্য।" },
  { id:"a1-120", level:"A1", topic:"Wörter", type:"other", label:"preposition", word:"gegen", meaning:"বিরুদ্ধে, মুখোমুখি", example:"Ich lerne das Wort „gegen“.", exampleBn:"আমি “gegen” শব্দটা শিখছি।" },
  { id:"a1-121", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"gerade", meaning:"এইমাত্র, ঠিক এখনই", example:"Ich lerne das Wort „gerade“.", exampleBn:"আমি “gerade” শব্দটা শিখছি।" },
  { id:"a1-122", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Gewicht", article:"das", plural:"die Gewichte", meaning:"ওজন", example:"Das ist das Gewicht.", exampleBn:"এটা ওজন।" },
  { id:"a1-123", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"gleich", meaning:"একই, সমান / এখনই, শীঘ্রই", example:"Das Wort „gleich“ ist wichtig.", exampleBn:"“gleich” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-124", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Glück", article:"das", plural:"—", meaning:"ভাগ্য, শুভকামনা", example:"Das Glück ist hier.", exampleBn:"ভাগ্য এখানে আছে।" },
  { id:"a1-125", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"gültig", meaning:"বৈধ, মেয়াদযুক্ত", example:"Das Wort „gültig“ ist wichtig.", exampleBn:"“gültig” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-126", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"hier", meaning:"এখানে", example:"Ich bin hier.", exampleBn:"আমি এখানে আছি।" },
  { id:"a1-127", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Hilfe", article:"die", plural:"die Hilfen", meaning:"সাহায্য", example:"Die Hilfe ist hier.", exampleBn:"সাহায্য এখানে আছে।" },
  { id:"a1-128", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"ich", meaning:"আমি", example:"Das Wort „ich“ ist wichtig.", exampleBn:"“ich” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-129", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"ihm", meaning:"তাকে (পুরুষ, Dativ)", example:"Ich lerne das Wort „ihm“.", exampleBn:"আমি “ihm” শব্দটা শিখছি।" },
  { id:"a1-130", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"ihn", meaning:"তাকে (পুরুষ, Akkusativ)", example:"Ich lerne das Wort „ihn“.", exampleBn:"আমি “ihn” শব্দটা শিখছি।" },
  { id:"a1-131", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"ihr", meaning:"তাকে / তার (নারী)", example:"Ich lerne das Wort „ihr“.", exampleBn:"আমি “ihr” শব্দটা শিখছি।" },
  { id:"a1-132", level:"A1", topic:"Wörter", type:"other", label:"preposition", word:"in", meaning:"মধ্যে, ভেতরে", example:"Das Buch ist in der Tasche.", exampleBn:"বইটি ব্যাগের ভিতরে আছে।" },
  { id:"a1-133", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"ja", meaning:"হ্যাঁ", example:"Das Wort „ja“ ist wichtig.", exampleBn:"“ja” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-134", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"jed-", meaning:"প্রতিটি, প্রত্যেক", example:"Das Wort „jed-“ ist wichtig.", exampleBn:"“jed-” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-135", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"kein", meaning:"না, কোনো... নয়", example:"Ich lerne das Wort „kein“.", exampleBn:"আমি “kein” শব্দটা শিখছি।" },
  { id:"a1-136", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Kindergarten", article:"der", plural:"die Kindergärten", meaning:"কিন্ডারগার্টে ন, শিশুতোষ বিদ্যালয়", example:"Ich sehe den Kindergarten.", exampleBn:"আমি কিন্ডারগার্টে ন দেখছি।" },
  { id:"a1-137", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"lange", meaning:"দীর্ঘক্ষণ, অনেক সময় ধরে", example:"Das Wort „lange“ ist wichtig.", exampleBn:"“lange” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-138", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Leben", article:"das", plural:"die Leben", meaning:"জীবন", example:"Sie lebt in Deutschland.", exampleBn:"সে জার্মানিতে থাকে।" },
  { id:"a1-140", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"letzt-", meaning:"শেষ, বিগত", example:"Das Wort „letzt-“ ist wichtig.", exampleBn:"“letzt-” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-141", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Licht", article:"das", plural:"die Lichter", meaning:"আলো, বাতি", example:"Ich brauche das Licht.", exampleBn:"আমার আলো দরকার।" },
  { id:"a1-142", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"lieber", meaning:"বরং , বেশি পছন্দ করে", example:"Das Wort „lieber“ ist wichtig.", exampleBn:"“lieber” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-143", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"Lieblings-", meaning:"প্রিয়, পছন্দের", example:"Ich lerne das Wort „Lieblings-“.", exampleBn:"আমি “Lieblings-” শব্দটা শিখছি।" },
  { id:"a1-144", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Lokal", article:"das", plural:"die Lokale", meaning:"রেস্তোরাঁ, বার", example:"Ich brauche das Lokal.", exampleBn:"আমার রেস্তোরাঁ দরকার।" },
  { id:"a1-145", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"man", meaning:"মানুষ, যে কেউ (সাধারণভাবে)", example:"Das Wort „man“ ist wichtig.", exampleBn:"“man” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-146", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Maschine", article:"die", plural:"die Maschinen", meaning:"মেশিন, যন্ত্র", example:"Das ist die Maschine.", exampleBn:"এটা মেশিন।" },
  { id:"a1-147", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"mehr", meaning:"বেশি, আরও", example:"Das Wort „mehr“ ist wichtig.", exampleBn:"“mehr” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-148", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"mein-", meaning:"আমার", example:"Ich lerne das Wort „mein-“.", exampleBn:"আমি “mein-” শব্দটা শিখছি।" },
  { id:"a1-149", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"meist-", meaning:"বেশিরভাগ, অধিকাং শ", example:"Das Wort „meist-“ ist wichtig.", exampleBn:"“meist-” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-150", level:"A1", topic:"Wörter", type:"other", label:"preposition", word:"mit", meaning:"সাথে, দিয়ে (যানবাহন/উপকরণ)", example:"Ich gehe mit meinem Freund.", exampleBn:"আমি আমার বন্ধুর সঙ্গে যাই।" },
  { id:"a1-151", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Moment", article:"der", plural:"die Momente", meaning:"মুহূ র্ত , একটুখানি সময়", example:"Ich sehe den Moment.", exampleBn:"আমি মুহূ র্ত দেখছি।" },
  { id:"a1-152", level:"A1", topic:"Wörter", type:"other", label:"preposition", word:"nach", meaning:"দিকে, পরে, বেজে (ঘড়ির সময়)", example:"Nach dem Essen gehe ich nach Hause.", exampleBn:"খাওয়ার পরে আমি বাড়ি যাই।" },
  { id:"a1-153", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"nein", meaning:"না", example:"Das Wort „nein“ ist wichtig.", exampleBn:"“nein” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-154", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"nicht", meaning:"না, নয়", example:"Das Wort „nicht“ ist wichtig.", exampleBn:"“nicht” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-155", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"nichts", meaning:"কিছু ই না", example:"Ich lerne das Wort „nichts“.", exampleBn:"আমি “nichts” শব্দটা শিখছি।" },
  { id:"a1-156", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"noch", meaning:"এখনও, আরও", example:"Ich lerne noch Deutsch.", exampleBn:"আমি এখনো জার্মান শিখি।" },
  { id:"a1-157", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Nummer", article:"die", plural:"die Nummern", meaning:"নম্বর, সংখ্যা", example:"Wo ist die Nummer?", exampleBn:"নম্বর কোথায়?" },
  { id:"a1-158", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"nur", meaning:"শুধু, কেবল", example:"Ich habe nur einen Bruder.", exampleBn:"আমার শুধু এক ভাই আছে।" },
  { id:"a1-159", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"nächst-", meaning:"পরবর্তী, আগামী", example:"Ich lerne das Wort „nächst-“.", exampleBn:"আমি “nächst-” শব্দটা শিখছি।" },
  { id:"a1-160", level:"A1", topic:"Wörter", type:"other", label:"preposition", word:"ohne", meaning:"ছাড়া, ব্যতীত", example:"Ich trinke Kaffee ohne Zucker.", exampleBn:"আমি চিনি ছাড়া কফি পান করি।" },
  { id:"a1-161", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Ordnung", article:"die", plural:"die Ordnungen", meaning:"শৃঙ্খলা, ঠিকঠাক (in Ordnung)", example:"Die Ordnung ist hier.", exampleBn:"শৃঙ্খলা এখানে আছে।" },
  { id:"a1-162", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Papiere", article:"die", plural:"die Papiere", meaning:"নথিপত্র, কাগজপত্র", example:"Das ist die Papiere.", exampleBn:"এটা নথিপত্র।" },
  { id:"a1-163", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Plan", article:"der", plural:"die Pläne", meaning:"পরিকল্পনা, মানচিত্র", example:"Ich brauche den Plan.", exampleBn:"আমার পরিকল্পনা দরকার।" },
  { id:"a1-164", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Pommes frites", article:"die", plural:"die Pommes frites", meaning:"ফ্রেঞ্চ ফ্রাই, ভাজা আলু", example:"Ich brauche die Pommes frites.", exampleBn:"আমার ফ্রেঞ্চ ফ্রাই দরকার।" },
  { id:"a1-165", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Problem", article:"das", plural:"die Probleme", meaning:"সমস্যা", example:"Ich sehe das Problem.", exampleBn:"আমি সমস্যা দেখছি।" },
  { id:"a1-166", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Reparatur", article:"die", plural:"die Reparaturen", meaning:"মেরামত", example:"Die Reparatur ist hier.", exampleBn:"মেরামত এখানে আছে।" },
  { id:"a1-167", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"schlecht", meaning:"খারাপ, অসুস্থ বোধ করা", example:"Das Wort „schlecht“ ist wichtig.", exampleBn:"“schlecht” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-168", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Schluss", article:"der", plural:"die Schlüsse", meaning:"শেষ, সমাপ্তি (Schluss)", example:"Wo ist der Schluss?", exampleBn:"শেষ কোথায়?" },
  { id:"a1-169", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"sehr", meaning:"খুব, অত্যন্ত", example:"Das Essen ist sehr gut.", exampleBn:"খাবারটা খুব ভালো।" },
  { id:"a1-170", level:"A1", topic:"Wörter", type:"other", label:"preposition", word:"seit", meaning:"ধরে, যাবত (সময়)", example:"Ich lerne das Wort „seit“.", exampleBn:"আমি “seit” শব্দটা শিখছি।" },
  { id:"a1-171", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"sich", meaning:"নিজেকে (রিফ্লেক্সিভ সর্বনাম)", example:"Ich lerne das Wort „sich“.", exampleBn:"আমি “sich” শব্দটা শিখছি।" },
  { id:"a1-172", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"sie", meaning:"সে (নারী) / তারা", example:"Ich lerne das Wort „sie“.", exampleBn:"আমি “sie” শব্দটা শিখছি।" },
  { id:"a1-173", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"Sie", meaning:"আপনি", example:"Ich lerne das Wort „Sie“.", exampleBn:"আমি “Sie” শব্দটা শিখছি।" },
  { id:"a1-174", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"so", meaning:"এমন, এভাবে, ততটাই", example:"Das Wort „so“ ist wichtig.", exampleBn:"“so” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-175", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Teil", article:"der", plural:"die Teile", meaning:"অং শ, ভাগ", example:"Das ist der Teil.", exampleBn:"এটা অং শ।" },
  { id:"a1-176", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Text", article:"der", plural:"die Texte", meaning:"লেখা, অনুচ্ছেদ", example:"Ich brauche den Text.", exampleBn:"আমার লেখা দরকার।" },
  { id:"a1-177", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"tschüss", meaning:"বিদায় (অনানুষ্ঠানিক)", example:"Ich lerne das Wort „tschüss“.", exampleBn:"আমি “tschüss” শব্দটা শিখছি।" },
  { id:"a1-178", level:"A1", topic:"Wörter", type:"other", label:"preposition", word:"um", meaning:"টার সময়, চারপাশে, মোড়ে", example:"Das Wort „um“ ist wichtig.", exampleBn:"“um” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-179", level:"A1", topic:"Wörter", type:"other", label:"conjunction", word:"und", meaning:"এবং , ও", example:"Tee und Kaffee sind hier.", exampleBn:"চা আর কফি এখানে আছে।" },
  { id:"a1-180", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"unser-", meaning:"আমাদের", example:"Das Wort „unser-“ ist wichtig.", exampleBn:"“unser-” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-181", level:"A1", topic:"Wörter", type:"other", label:"preposition", word:"unter", meaning:"নিচে", example:"Die Katze ist unter dem Tisch.", exampleBn:"বিড়ালটি টেবিলের নিচে আছে।" },
  { id:"a1-182", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Unterschrift", article:"die", plural:"die Unterschriften", meaning:"স্বাক্ষর, দস্তখত", example:"Wo ist die Unterschrift?", exampleBn:"স্বাক্ষর কোথায়?" },
  { id:"a1-183", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"viel", meaning:"অনেক, প্রচু র", example:"Ich habe viel Zeit.", exampleBn:"আমার অনেক সময় আছে।" },
  { id:"a1-184", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"vielleicht", meaning:"সম্ভবত, হয়তোবা", example:"Ich lerne das Wort „vielleicht“.", exampleBn:"আমি “vielleicht” শব্দটা শিখছি।" },
  { id:"a1-185", level:"A1", topic:"Wörter", type:"other", label:"preposition", word:"von", meaning:"এর, থেকে", example:"Ich komme von der Schule.", exampleBn:"আমি স্কুল থেকে আসছি।" },
  { id:"a1-186", level:"A1", topic:"Wörter", type:"other", label:"preposition", word:"vor", meaning:"সামনে, পূর্বে, আগে", example:"Das Auto steht vor dem Haus.", exampleBn:"গাড়িটি বাড়ির সামনে আছে।" },
  { id:"a1-187", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Vorsicht", article:"die", plural:"—", meaning:"সাবধানতা, সতর্কতা", example:"Ich brauche die Vorsicht.", exampleBn:"আমার সাবধানতা দরকার।" },
  { id:"a1-188", level:"A1", topic:"Wörter", type:"other", label:"question word", word:"wann", meaning:"কখন", example:"Wann beginnt der Kurs?", exampleBn:"কোর্সটি কখন শুরু হয়?" },
  { id:"a1-189", level:"A1", topic:"Wörter", type:"other", label:"question word", word:"warum", meaning:"কেন", example:"Warum lernst du Deutsch?", exampleBn:"তুমি কেন জার্মান শিখছো?" },
  { id:"a1-190", level:"A1", topic:"Wörter", type:"other", label:"question word", word:"was", meaning:"কী", example:"Was ist das?", exampleBn:"এটা কী?" },
  { id:"a1-191", level:"A1", topic:"Wörter", type:"other", label:"question word", word:"was für ein", meaning:"কী ধরণের, কোন প্রকার", example:"Ich lerne das Wort „was für ein“.", exampleBn:"আমি “was für ein” শব্দটা শিখছি।" },
  { id:"a1-192", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"weiter", meaning:"আরও সামনে, চলা", example:"Das Wort „weiter“ ist wichtig.", exampleBn:"“weiter” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-193", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"welch-", meaning:"কোনটি, কোন", example:"Das Wort „welch-“ ist wichtig.", exampleBn:"“welch-” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-194", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"wenig", meaning:"কম, অল্প", example:"Ich habe wenig Geld.", exampleBn:"আমার অল্প টাকা আছে।" },
  { id:"a1-195", level:"A1", topic:"Wörter", type:"other", label:"question word", word:"wer", meaning:"কে", example:"Wer ist das?", exampleBn:"ওটা কে?" },
  { id:"a1-196", level:"A1", topic:"Wörter", type:"other", label:"question word", word:"wie", meaning:"কেমন, কীভাবে, মতো", example:"Wie geht es dir?", exampleBn:"তুমি কেমন আছো?" },
  { id:"a1-197", level:"A1", topic:"Wörter", type:"other", label:"question word", word:"wie viel", meaning:"কতটুকু , কত", example:"Ich lerne das Wort „wie viel“.", exampleBn:"আমি “wie viel” শব্দটা শিখছি।" },
  { id:"a1-198", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Wiederhören", article:"das", plural:"die Wiederhören", meaning:"ফোনে বিদায় জানানো", example:"Wo ist das Wiederhören?", exampleBn:"ফোনে বিদায় জানানো কোথায়?" },
  { id:"a1-199", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Wiedersehen", article:"das", plural:"die Wiedersehen", meaning:"আবার দেখা হবে (সরাসরি বিদায়)", example:"Wo ist das Wiedersehen?", exampleBn:"আবার দেখা হবে (সরাসরি বিদায়) কোথায়?" },
  { id:"a1-200", level:"A1", topic:"Wörter", type:"other", label:"pronoun", word:"wir", meaning:"আমরা", example:"Das Wort „wir“ ist wichtig.", exampleBn:"“wir” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-201", level:"A1", topic:"Wörter", type:"other", label:"question word", word:"wo", meaning:"কোথায়", example:"Wo wohnst du?", exampleBn:"তুমি কোথায় থাকো?" },
  { id:"a1-202", level:"A1", topic:"Wörter", type:"other", label:"question word", word:"woher", meaning:"কোথা থেকে", example:"Ich lerne das Wort „woher“.", exampleBn:"আমি “woher” শব্দটা শিখছি।" },
  { id:"a1-203", level:"A1", topic:"Wörter", type:"other", label:"question word", word:"wohin", meaning:"কোন দিকে, কোথায় (গন্তব্য)", example:"Das Wort „wohin“ ist wichtig.", exampleBn:"“wohin” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-204", level:"A1", topic:"Wörter", type:"noun", label:"noun", word:"Zigarette", article:"die", plural:"die Zigaretten", meaning:"সিগারেট", example:"Wo ist die Zigarette?", exampleBn:"সিগারেট কোথায়?" },
  { id:"a1-205", level:"A1", topic:"Wörter", type:"other", label:"preposition", word:"zu", meaning:"দিকে, পায়ে হেঁ টে (zu Fuß), বন্ধ", example:"Ich gehe zu meiner Freundin.", exampleBn:"আমি আমার বান্ধবীর কাছে যাচ্ছি।" },
  { id:"a1-206", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"zurück", meaning:"ফিরে, ফেরত (টিকিটের ক্ষেত্রে রিটার্ন)", example:"Ich lerne das Wort „zurück“.", exampleBn:"আমি “zurück” শব্দটা শিখছি।" },
  { id:"a1-207", level:"A1", topic:"Wörter", type:"other", label:"preposition", word:"zwischen", meaning:"মাঝখানে, মধ্যবর্তী 1 Wortliste • : Antigravity প্রস্তুতকারক", example:"Das Haus ist zwischen den Bäumen.", exampleBn:"বাড়িটি গাছগুলোর মাঝখানে আছে।" },
  { id:"a1-208", level:"A1", topic:"Wörter", type:"other", label:"preposition", word:"über", meaning:"উপরে, পার হয়ে, বেশি (বয়স)", example:"Die Lampe hängt über dem Tisch.", exampleBn:"বাতিটি টেবিলের উপরে ঝুলছে।" },
  // Familie
  { id:"a1-209", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Baby", article:"das", plural:"die Babys", meaning:"শিশু, বাচ্চা", example:"Das Baby schläft.", exampleBn:"শিশুটা ঘুমাচ্ছে।" },
  { id:"a1-210", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Bekannte", article:"der", plural:"die Bekannten", meaning:"পরিচিত ব্যক্তি (পুরুষ)", example:"Ich sehe den Bekannte.", exampleBn:"আমি পরিচিত ব্যক্তি (পুরুষ) দেখছি।" },
  { id:"a1-211", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Bekannte", article:"die", plural:"die Bekannten", meaning:"পরিচিত ব্যক্তি (নারী)", example:"Ich sehe die Bekannte.", exampleBn:"আমি পরিচিত ব্যক্তি (নারী) দেখছি।" },
  { id:"a1-212", level:"A1", topic:"Familie", type:"verb", label:"verb", word:"besuchen", meaning:"কারো সাথে দেখা করতে যাওয়া, পরিদর্শন করা", example:"Wir besuchen unsere Eltern.", exampleBn:"আমরা আমাদের বাবা-মায়ের সঙ্গে দেখা করতে যাই।" },
  { id:"a1-213", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Bruder", article:"der", plural:"die Brüder", meaning:"ভাই", example:"Mein Bruder wohnt in Dhaka.", exampleBn:"আমার ভাই ঢাকায় থাকে।" },
  { id:"a1-214", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Ehefrau", article:"die", plural:"die Ehefrauen", meaning:"স্ত্রী", example:"Seine Ehefrau kommt aus Dhaka.", exampleBn:"তার স্ত্রী ঢাকা থেকে এসেছেন।" },
  { id:"a1-215", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Ehemann", article:"der", plural:"die Ehemänner", meaning:"স্বামী", example:"Ihr Ehemann heißt Karim.", exampleBn:"তার স্বামীর নাম করিম।" },
  { id:"a1-216", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Eltern", article:"die", plural:"die Eltern", meaning:"বাবা-মা, পিতা-মাতা", example:"Meine Eltern wohnen in Dhaka.", exampleBn:"আমার বাবা-মা ঢাকায় থাকেন।" },
  { id:"a1-217", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Erwachsene", article:"der", plural:"die Erwachsenen", meaning:"প্রাপ্তবয়স্ক", example:"Wo ist der Erwachsene?", exampleBn:"প্রাপ্তবয়স্ক কোথায়?" },
  { id:"a1-218", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Familie", article:"die", plural:"die Familien", meaning:"পরিবার", example:"Meine Familie ist groß.", exampleBn:"আমার পরিবার বড়।" },
  { id:"a1-219", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Familienname", article:"der", plural:"die Familiennamen", meaning:"বং শের নাম, পদবি", example:"Wo ist der Familienname?", exampleBn:"বং শের নাম কোথায়?" },
  { id:"a1-220", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Familienstand", article:"der", plural:"die Familienstände", meaning:"বৈবাহিক অবস্থা", example:"Ich sehe den Familienstand.", exampleBn:"আমি বৈবাহিক অবস্থা দেখছি।" },
  { id:"a1-221", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Freund", article:"der", plural:"die Freunde", meaning:"বন্ধু (পুরুষ)", example:"Mein Freund hilft mir.", exampleBn:"আমার বন্ধু আমাকে সাহায্য করে।" },
  { id:"a1-222", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Freundin", article:"die", plural:"die Freundinnen", meaning:"বান্ধবী", example:"Meine Freundin lernt Deutsch.", exampleBn:"আমার বান্ধবী জার্মান শেখে।" },
  { id:"a1-223", level:"A1", topic:"Familie", type:"verb", label:"verb", word:"geboren", meaning:"জন্মগ্রহণ করা", example:"Er will geboren.", exampleBn:"সে জন্মগ্রহণ করা চায়।" },
  { id:"a1-224", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Geburtsjahr", article:"das", plural:"die Geburtsjahre", meaning:"জন্ম সাল", example:"Das Geburtsjahr ist hier.", exampleBn:"জন্ম সাল এখানে আছে।" },
  { id:"a1-225", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Geburtsort", article:"der", plural:"die Geburtsorte", meaning:"জন্মস্থান", example:"Ich sehe den Geburtsort.", exampleBn:"আমি জন্মস্থান দেখছি।" },
  { id:"a1-226", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Geburtstag", article:"der", plural:"die Geburtstage", meaning:"জন্মদিন", example:"Mein Geburtstag ist im Juni.", exampleBn:"আমার জন্মদিন জুন মাসে।" },
  { id:"a1-227", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Geschwister", article:"die", plural:"die Geschwister", meaning:"ভাইবোন", example:"Wo ist die Geschwister?", exampleBn:"ভাইবোন কোথায়?" },
  { id:"a1-228", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Großeltern", article:"die", plural:"die Großeltern", meaning:"দাদা-দাদী / নানা-নানী", example:"Meine Großeltern sind nett.", exampleBn:"আমার দাদা-দাদি/নানা-নানি ভালো মানুষ।" },
  { id:"a1-229", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Großmutter", article:"die", plural:"die Großmütter", meaning:"দাদী / নানী", example:"Meine Großmutter ist siebzig Jahre alt.", exampleBn:"আমার দাদি/নানির বয়স সত্তর বছর।" },
  { id:"a1-230", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Großvater", article:"der", plural:"die Großväter", meaning:"দাদা / নানা", example:"Mein Großvater erzählt Geschichten.", exampleBn:"আমার দাদা/নানা গল্প বলেন।" },
  { id:"a1-231", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Hausfrau", article:"die", plural:"die Hausfrauen", meaning:"গৃহিণী", example:"Ich sehe die Hausfrau.", exampleBn:"আমি গৃহিণী দেখছি।" },
  { id:"a1-232", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Hausmann", article:"der", plural:"die Hausmänner", meaning:"গৃহকর্তা", example:"Wo ist der Hausmann?", exampleBn:"গৃহকর্তা কোথায়?" },
  { id:"a1-233", level:"A1", topic:"Familie", type:"verb", label:"verb", word:"heiraten", meaning:"বিয়ে করা", example:"Sie heiraten im Sommer.", exampleBn:"তারা গ্রীষ্মে বিয়ে করবেন।" },
  { id:"a1-234", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Hochzeit", article:"die", plural:"die Hochzeiten", meaning:"বিয়ে, বিবাহ অনুষ্ঠান", example:"Die Hochzeit ist im Mai.", exampleBn:"বিয়ের অনুষ্ঠান মে মাসে।" },
  { id:"a1-235", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Jugendliche", article:"der", plural:"die Jugendlichen", meaning:"কিশোর, তরুণ", example:"Das ist der Jugendliche.", exampleBn:"এটা কিশোর।" },
  { id:"a1-236", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Junge", article:"der", plural:"die Jungen", meaning:"ছেলে, বালক", example:"Das ist der Junge.", exampleBn:"এটা ছেলে।" },
  { id:"a1-237", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Kind", article:"das", plural:"die Kinder", meaning:"সন্তান, শিশু", example:"Das Kind spielt im Garten.", exampleBn:"বাচ্চাটা বাগানে খেলে।" },
  { id:"a1-238", level:"A1", topic:"Familie", type:"other", label:"adjective", word:"ledig", meaning:"অবিবাহিত", example:"Er ist noch ledig.", exampleBn:"সে এখনো অবিবাহিত।" },
  { id:"a1-239", level:"A1", topic:"Familie", type:"verb", label:"verb", word:"lieben", meaning:"ভালোবাসা", example:"Ich liebe meine Familie.", exampleBn:"আমি আমার পরিবারকে ভালোবাসি।" },
  { id:"a1-240", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Mutter", article:"die", plural:"die Mütter", meaning:"মা, মাতা", example:"Meine Mutter kocht gut.", exampleBn:"আমার মা ভালো রান্না করেন।" },
  { id:"a1-241", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Mädchen", article:"das", plural:"die Mädchen", meaning:"মেয়ে, বালিকা", example:"Ich sehe das Mädchen.", exampleBn:"আমি মেয়ে দেখছি।" },
  { id:"a1-242", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Oma", article:"die", plural:"die Omas", meaning:"দাদী / নানী (আদর করে)", example:"Oma kocht für uns.", exampleBn:"দাদি/নানি আমাদের জন্য রান্না করেন।" },
  { id:"a1-243", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Opa", article:"der", plural:"die Opas", meaning:"দাদা / নানা (আদর করে)", example:"Opa liest ein Buch.", exampleBn:"দাদা/নানা একটি বই পড়ছেন।" },
  { id:"a1-244", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Partner", article:"der", plural:"die Partner", meaning:"সঙ্গী (পুরুষ)", example:"Ihr Partner ist Lehrer.", exampleBn:"তার পুরুষ জীবনসঙ্গী শিক্ষক।" },
  { id:"a1-245", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Partnerin", article:"die", plural:"die Partnerinnen", meaning:"সঙ্গিনী", example:"Seine Partnerin arbeitet hier.", exampleBn:"তার মহিলা জীবনসঙ্গী এখানে কাজ করেন।" },
  { id:"a1-246", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Schwester", article:"die", plural:"die Schwestern", meaning:"বোন", example:"Meine Schwester ist Lehrerin.", exampleBn:"আমার বোন শিক্ষিকা।" },
  { id:"a1-247", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Sohn", article:"der", plural:"die Söhne", meaning:"পুত্র, ছেলে", example:"Ihr Sohn ist fünf Jahre alt.", exampleBn:"তার ছেলের বয়স পাঁচ বছর।" },
  { id:"a1-248", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Tochter", article:"die", plural:"die Töchter", meaning:"মেয়ে, কন্যা", example:"Seine Tochter geht in die Schule.", exampleBn:"তার মেয়ে স্কুলে যায়।" },
  { id:"a1-249", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Vater", article:"der", plural:"die Väter", meaning:"বাবা, পিতা", example:"Mein Vater arbeitet viel.", exampleBn:"আমার বাবা অনেক কাজ করেন।" },
  { id:"a1-250", level:"A1", topic:"Familie", type:"other", label:"adjective", word:"verheiratet", meaning:"বিবাহিত", example:"Ich bin verheiratet.", exampleBn:"আমি বিবাহিত।" },
  { id:"a1-251", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Verwandte", article:"der", plural:"die Verwandten", meaning:"আত্মীয়", example:"Wo ist der Verwandte?", exampleBn:"আত্মীয় কোথায়?" },
  { id:"a1-252", level:"A1", topic:"Familie", type:"noun", label:"noun", word:"Vorname", article:"der", plural:"die Vornamen", meaning:"নামের প্রথম অং শ, প্রথম নাম", example:"Wo ist der Vorname?", exampleBn:"নামের প্রথম অং শ কোথায়?" },
  // Mein Tag
  { id:"a1-253", level:"A1", topic:"Mein Tag", type:"verb", label:"verb", word:"anfangen", meaning:"শুরু করা / শুরু হওয়া", example:"Der Kurs fängt um neun an.", exampleBn:"কোর্সটা নয়টায় শুরু হয়।" },
  { id:"a1-254", level:"A1", topic:"Mein Tag", type:"verb", label:"verb", word:"aufhören", meaning:"শেষ হওয়া, বন্ধ হওয়া", example:"Die Arbeit hört um fünf auf.", exampleBn:"কাজটা পাঁচটায় শেষ হয়।" },
  { id:"a1-255", level:"A1", topic:"Mein Tag", type:"verb", label:"verb", word:"aufstehen", meaning:"ঘুম থেকে ওঠা, দাঁড়ানো", example:"Ich stehe um sechs Uhr auf.", exampleBn:"আমি ছয়টায় ঘুম থেকে উঠি।" },
  { id:"a1-256", level:"A1", topic:"Mein Tag", type:"verb", label:"verb", word:"gestern", meaning:"গতকাল", example:"Gestern war ich zu Hause.", exampleBn:"গতকাল আমি বাসায় ছিলাম।" },
  { id:"a1-257", level:"A1", topic:"Mein Tag", type:"other", label:"adverb", word:"heute", meaning:"আজ", example:"Heute lerne ich Deutsch.", exampleBn:"আজ আমি জার্মান শিখি।" },
  { id:"a1-258", level:"A1", topic:"Mein Tag", type:"verb", label:"verb", word:"morgen", meaning:"আগামীকাল", example:"Morgen gehe ich zum Markt.", exampleBn:"আগামীকাল আমি বাজারে যাবো।" },
  { id:"a1-259", level:"A1", topic:"Mein Tag", type:"other", label:"adjective", word:"spät", meaning:"দেরি", example:"Es ist schon spät.", exampleBn:"ইতিমধ্যে দেরি হয়ে গেছে।" },
  // Zeit
  { id:"a1-260", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Abend", article:"der", plural:"die Abende", meaning:"সন্ধ্যা", example:"Am Abend bin ich zu Hause.", exampleBn:"সন্ধ্যায় আমি বাড়িতে থাকি।" },
  { id:"a1-261", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"April", article:"der", plural:"—", meaning:"এপ্রিল", example:"Das ist der April.", exampleBn:"এটা এপ্রিল।" },
  { id:"a1-262", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"August", article:"der", plural:"—", meaning:"আগস্ট", example:"Ich sehe den August.", exampleBn:"আমি আগস্ট দেখছি।" },
  { id:"a1-263", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Dezember", article:"der", plural:"die Dezember", meaning:"ডিসেম্বর", example:"Ich sehe den Dezember.", exampleBn:"আমি ডিসেম্বর দেখছি।" },
  { id:"a1-264", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Dienstag", article:"der", plural:"die Dienstage", meaning:"মঙ্গলবার", example:"Am Dienstag lerne ich Deutsch.", exampleBn:"মঙ্গলবারে আমি জার্মান শিখি।" },
  { id:"a1-265", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Donnerstag", article:"der", plural:"die Donnerstage", meaning:"বৃহস্পতিবার", example:"Am Donnerstag gehe ich zum Markt.", exampleBn:"বৃহস্পতিবারে আমি বাজারে যাই।" },
  { id:"a1-266", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Februar", article:"der", plural:"—", meaning:"ফেব্রুয়ারি", example:"Ich brauche den Februar.", exampleBn:"আমার ফেব্রুয়ারি দরকার।" },
  { id:"a1-267", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Freitag", article:"der", plural:"die Freitage", meaning:"শুক্রবার", example:"Am Freitag habe ich frei.", exampleBn:"শুক্রবারে আমার ছুটি থাকে।" },
  { id:"a1-268", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Frühling", article:"der", plural:"die Frühlinge", meaning:"বসন্তকাল", example:"Im Frühling blühen die Blumen.", exampleBn:"বসন্তে ফুল ফোটে।" },
  { id:"a1-269", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Herbst", article:"der", plural:"die Herbste", meaning:"শরৎকাল / হেমন্তকাল", example:"Im Herbst regnet es oft.", exampleBn:"শরৎকালে প্রায়ই বৃষ্টি হয়।" },
  { id:"a1-270", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Jahr", article:"das", plural:"die Jahre", meaning:"বছর", example:"Das Jahr hat zwölf Monate.", exampleBn:"বছরে বারো মাস থাকে।" },
  { id:"a1-271", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Januar", article:"der", plural:"—", meaning:"জানুয়ারি", example:"Der Januar ist hier.", exampleBn:"জানুয়ারি এখানে আছে।" },
  { id:"a1-272", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Juli", article:"der", plural:"—", meaning:"জুলাই", example:"Das ist der Juli.", exampleBn:"এটা জুলাই।" },
  { id:"a1-273", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Juni", article:"der", plural:"—", meaning:"জুন", example:"Der Juni ist hier.", exampleBn:"জুন এখানে আছে।" },
  { id:"a1-274", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Mai", article:"der", plural:"—", meaning:"মে", example:"Wo ist der Mai?", exampleBn:"মে কোথায়?" },
  { id:"a1-275", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Minute", article:"die", plural:"die Minuten", meaning:"মিনিট", example:"Warte eine Minute, bitte!", exampleBn:"দয়া করে এক মিনিট অপেক্ষা করো!" },
  { id:"a1-276", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Mittag", article:"der", plural:"die Mittage", meaning:"দুপুর", example:"Am Mittag esse ich Reis.", exampleBn:"দুপুরে আমি ভাত খাই।" },
  { id:"a1-277", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Mittwoch", article:"der", plural:"die Mittwoche", meaning:"বুধবার", example:"Am Mittwoch arbeite ich.", exampleBn:"বুধবারে আমি কাজ করি।" },
  { id:"a1-278", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Montag", article:"der", plural:"die Montage", meaning:"সোমবার", example:"Am Montag habe ich einen Kurs.", exampleBn:"সোমবারে আমার একটি কোর্স আছে।" },
  { id:"a1-279", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Morgen", article:"der", plural:"die Morgen", meaning:"সকাল", example:"Der Morgen ist schön.", exampleBn:"সকালটা সুন্দর।" },
  { id:"a1-280", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"März", article:"der", plural:"—", meaning:"মার্চ", example:"Das ist der März.", exampleBn:"এটা মার্চ।" },
  { id:"a1-281", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Nachmittag", article:"der", plural:"die Nachmittage", meaning:"বিকেল", example:"Der Nachmittag ist hier.", exampleBn:"বিকেল এখানে আছে।" },
  { id:"a1-282", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Nacht", article:"die", plural:"die Nächte", meaning:"রাত", example:"Die Nacht ist dunkel.", exampleBn:"রাত অন্ধকার।" },
  { id:"a1-283", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"November", article:"der", plural:"die November", meaning:"নভেম্বর", example:"Wo ist der November?", exampleBn:"নভেম্বর কোথায়?" },
  { id:"a1-284", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Oktober", article:"der", plural:"die Oktober", meaning:"অক্টোবর", example:"Wo ist der Oktober?", exampleBn:"অক্টোবর কোথায়?" },
  { id:"a1-285", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Samstag", article:"der", plural:"die Samstage", meaning:"শনিবার", example:"Am Samstag spiele ich Fußball.", exampleBn:"শনিবারে আমি ফুটবল খেলি।" },
  { id:"a1-286", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Sekunde", article:"die", plural:"die Sekunden", meaning:"সেকেন্ড", example:"Eine Minute hat sechzig Sekunden.", exampleBn:"এক মিনিটে ষাট সেকেন্ড থাকে।" },
  { id:"a1-287", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"September", article:"der", plural:"die September", meaning:"সেপ্টেম্বর", example:"Wo ist der September?", exampleBn:"সেপ্টেম্বর কোথায়?" },
  { id:"a1-288", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Sonntag", article:"der", plural:"die Sonntage", meaning:"রবিবার", example:"Am Sonntag bleibe ich zu Hause.", exampleBn:"রবিবারে আমি বাড়িতে থাকি।" },
  { id:"a1-289", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Tag", article:"der", plural:"die Tage", meaning:"দিন", example:"Der Tag ist lang.", exampleBn:"দিনটা লম্বা।" },
  { id:"a1-290", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Vormittag", article:"der", plural:"die Vormittage", meaning:"দুপুরের পূর্বভাগ / সকাল ১০-১২টা", example:"Der Vormittag ist hier.", exampleBn:"দুপুরের পূর্বভাগ এখানে আছে।" },
  { id:"a1-291", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Woche", article:"die", plural:"die Wochen", meaning:"সপ্তাহ", example:"Die Woche hat sieben Tage.", exampleBn:"সপ্তাহে সাত দিন থাকে।" },
  { id:"a1-292", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Wochenende", article:"das", plural:"die Wochenenden", meaning:"সাপ্তাহিক ছুটি", example:"Am Wochenende habe ich Zeit.", exampleBn:"সাপ্তাহিক ছুটিতে আমার সময় থাকে।" },
  { id:"a1-293", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Wochentag", article:"der", plural:"die Wochentage", meaning:"সপ্তাহের দিন / কর্মদিবস", example:"Wo ist der Wochentag?", exampleBn:"সপ্তাহের দিন কোথায়?" },
  { id:"a1-294", level:"A1", topic:"Zeit", type:"other", label:"adverb", word:"bald", meaning:"শীঘ্রই, জলদি", example:"Ich komme bald.", exampleBn:"আমি শীঘ্রই আসছি।" },
  { id:"a1-295", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Datum", article:"das", plural:"die Daten", meaning:"তারিখ", example:"Welches Datum ist heute?", exampleBn:"আজকের তারিখ কত?" },
  { id:"a1-296", level:"A1", topic:"Zeit", type:"other", label:"adverb", word:"einmal", meaning:"একবার", example:"Ich lerne das Wort „einmal“.", exampleBn:"আমি “einmal” শব্দটা শিখছি।" },
  { id:"a1-297", level:"A1", topic:"Zeit", type:"other", label:"adjective", word:"früher", meaning:"আগে, অতীতে", example:"Das ist früher.", exampleBn:"এটা আগে।" },
  { id:"a1-298", level:"A1", topic:"Zeit", type:"other", label:"adverb", word:"immer", meaning:"সবসময়", example:"Sie ist immer freundlich.", exampleBn:"সে সবসময় বন্ধুসুলভ।" },
  { id:"a1-299", level:"A1", topic:"Zeit", type:"other", label:"adverb", word:"jetzt", meaning:"এখন", example:"Das Wort „jetzt“ ist wichtig.", exampleBn:"“jetzt” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-300", level:"A1", topic:"Zeit", type:"other", label:"adverb", word:"nie", meaning:"কখনই না", example:"Er trinkt nie Kaffee.", exampleBn:"সে কখনো কফি খায় না।" },
  { id:"a1-301", level:"A1", topic:"Zeit", type:"other", label:"adverb", word:"oft", meaning:"প্রায়ই", example:"Ich lerne oft am Abend.", exampleBn:"আমি প্রায়ই সন্ধ্যায় পড়ি।" },
  { id:"a1-302", level:"A1", topic:"Zeit", type:"other", label:"adjective", word:"pünktlich", meaning:"সময়নিষ্ঠ, সময়মতো", example:"Der Bus kommt pünktlich.", exampleBn:"বাসটি ঠিক সময়ে আসে।" },
  { id:"a1-303", level:"A1", topic:"Zeit", type:"other", label:"adverb", word:"schon", meaning:"ইতোমধ্যে, আগেই", example:"Ich bin schon hier.", exampleBn:"আমি ইতিমধ্যে এখানে।" },
  { id:"a1-304", level:"A1", topic:"Zeit", type:"other", label:"adverb", word:"sofort", meaning:"তৎক্ষণাৎ, অবিলম্বে", example:"Das Wort „sofort“ ist wichtig.", exampleBn:"“sofort” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-305", level:"A1", topic:"Zeit", type:"other", label:"adverb", word:"später", meaning:"পরে", example:"Das Wort „später“ ist wichtig.", exampleBn:"“später” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-306", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Stunde", article:"die", plural:"die Stunden", meaning:"ঘণ্টা", example:"Eine Stunde hat sechzig Minuten.", exampleBn:"এক ঘণ্টায় ষাট মিনিট থাকে।" },
  { id:"a1-307", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Uhr", article:"die", plural:"die Uhren", meaning:"ঘড়ি, টা (সময়)", example:"Es ist neun Uhr.", exampleBn:"এখন নয়টা বাজে।" },
  { id:"a1-308", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Zeit", article:"die", plural:"die Zeiten", meaning:"সময়", example:"Ich habe keine Zeit.", exampleBn:"আমার সময় নেই।" },
  { id:"a1-309", level:"A1", topic:"Zeit", type:"other", label:"adverb", word:"zurzeit", meaning:"বর্ত মানে, সম্প্রতি", example:"Ich lerne das Wort „zurzeit“.", exampleBn:"আমি “zurzeit” শব্দটা শিখছি।" },
  // Essen und Trinken
  { id:"a1-310", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Apfel", article:"der", plural:"die Äpfel", meaning:"আপেল", example:"Ich esse einen Apfel.", exampleBn:"আমি একটা আপেল খাই।" },
  { id:"a1-311", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Appetit", article:"der", plural:"—", meaning:"ক্ষুধা, রুচি", example:"Ich sehe den Appetit.", exampleBn:"আমি ক্ষুধা দেখছি।" },
  { id:"a1-312", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Banane", article:"die", plural:"die Bananen", meaning:"কলা", example:"Die Banane ist gelb.", exampleBn:"কলাটি হলুদ।" },
  { id:"a1-313", level:"A1", topic:"Essen und Trinken", type:"verb", label:"verb", word:"bestellen", meaning:"অর্ডার দেওয়া (খাবার/পণ্য)", example:"Ich bestelle einen Tee.", exampleBn:"আমি এক কাপ চা অর্ডার করি।" },
  { id:"a1-314", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Bier", article:"das", plural:"die Bier", meaning:"বিয়ার", example:"Das Bier ist hier.", exampleBn:"বিয়ার এখানে আছে।" },
  { id:"a1-315", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Birne", article:"die", plural:"die Birnen", meaning:"নাশপাতি", example:"Die Birne ist hier.", exampleBn:"নাশপাতি এখানে আছে।" },
  { id:"a1-316", level:"A1", topic:"Essen und Trinken", type:"other", label:"adjective", word:"bitter", meaning:"তিক্ত, তেতো", example:"Das ist bitter.", exampleBn:"এটা তিক্ত।" },
  { id:"a1-317", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Brot", article:"das", plural:"die Brote", meaning:"রুটি", example:"Das Brot ist frisch.", exampleBn:"রুটিটা তাজা।" },
  { id:"a1-318", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Brötchen", article:"das", plural:"die Brötchen", meaning:"ছোট গোল রুটি / বানরুটি", example:"Ich sehe das Brötchen.", exampleBn:"আমি ছোট গোল রুটি দেখছি।" },
  { id:"a1-319", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Butter", article:"die", plural:"—", meaning:"মাখন", example:"Die Butter ist weich.", exampleBn:"মাখনটি নরম।" },
  { id:"a1-320", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Bäckerei", article:"die", plural:"die Bäckereien", meaning:"বেকারি, রুটির দোকান", example:"Die Bäckerei ist hier.", exampleBn:"বেকারি এখানে আছে।" },
  { id:"a1-321", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Café", article:"das", plural:"die Cafés", meaning:"ক্যাফে, কফির দোকান", example:"Wo ist das Café?", exampleBn:"ক্যাফে কোথায়?" },
  { id:"a1-322", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Durst", article:"der", plural:"—", meaning:"পিপাসা, তৃষ্ণা", example:"Ich habe Durst.", exampleBn:"আমার পিপাসা পেয়েছে।" },
  { id:"a1-323", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Ei", article:"das", plural:"die Eier", meaning:"ডিম", example:"Ich esse ein Ei zum Frühstück.", exampleBn:"আমি নাস্তায় একটি ডিম খাই।" },
  { id:"a1-324", level:"A1", topic:"Essen und Trinken", type:"verb", label:"verb", word:"essen", meaning:"খাওয়া", example:"Wir essen zusammen.", exampleBn:"আমরা একসাথে খাই।" },
  { id:"a1-325", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Essen", article:"das", plural:"die Essen", meaning:"খাবার", example:"Wir essen zusammen.", exampleBn:"আমরা একসাথে খাই।" },
  { id:"a1-326", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Fisch", article:"der", plural:"die Fische", meaning:"মাছ", example:"Der Fisch ist frisch.", exampleBn:"মাছটি তাজা।" },
  { id:"a1-327", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Flasche", article:"die", plural:"die Flaschen", meaning:"বোতল", example:"Wo ist die Flasche?", exampleBn:"বোতল কোথায়?" },
  { id:"a1-328", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Fleisch", article:"das", plural:"—", meaning:"মাং স", example:"Ich esse kein Fleisch.", exampleBn:"আমি মাংস খাই না।" },
  { id:"a1-329", level:"A1", topic:"Essen und Trinken", type:"verb", label:"verb", word:"frühstücken", meaning:"সকালের নাশতা করা", example:"Wir frühstücken um sieben Uhr.", exampleBn:"আমরা সাতটায় সকালের নাস্তা খাই।" },
  { id:"a1-330", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Gemüse", article:"das", plural:"die Gemüse", meaning:"শাকসবজি", example:"Ich kaufe Gemüse auf dem Markt.", exampleBn:"আমি বাজারে সবজি কিনি।" },
  { id:"a1-331", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Getränk", article:"das", plural:"die Getränke", meaning:"পানীয়", example:"Wo ist das Getränk?", exampleBn:"পানীয় কোথায়?" },
  { id:"a1-332", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Glas", article:"das", plural:"die Gläser", meaning:"গ্লাস, কাচ", example:"Das ist das Glas.", exampleBn:"এটা গ্লাস।" },
  { id:"a1-333", level:"A1", topic:"Essen und Trinken", type:"verb", label:"verb", word:"grillen", meaning:"বারবিকিউ করা, গ্রিল করা", example:"Er will grillen.", exampleBn:"সে বারবিকিউ করা চায়।" },
  { id:"a1-334", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Halbpension", article:"die", plural:"die Halbpensionen", meaning:"হাফ বোর্ড (সকালের নাশতা ও এক বেলা খাবার)", example:"Ich brauche die Halbpension.", exampleBn:"আমার হাফ বোর্ড (সকালের নাশতা ও এক বেলা খাবার) দরকার।" },
  { id:"a1-335", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Hunger", article:"der", plural:"—", meaning:"ক্ষুধা", example:"Ich habe Hunger.", exampleBn:"আমার ক্ষুধা পেয়েছে।" },
  { id:"a1-336", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Hähnchen", article:"das", plural:"die Hähnchen", meaning:"মুরগির রোস্ট / গ্রিল চিকেন", example:"Das Hähnchen ist lecker.", exampleBn:"মুরগির মাংসটি সুস্বাদু।" },
  { id:"a1-337", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Kaffee", article:"der", plural:"die Kaffees", meaning:"কফি", example:"Der Kaffee ist heiß.", exampleBn:"কফিটা গরম।" },
  { id:"a1-338", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Kartoffel", article:"die", plural:"die Kartoffeln", meaning:"আলু", example:"Die Kartoffeln sind gekocht.", exampleBn:"আলুগুলো সেদ্ধ করা হয়েছে।" },
  { id:"a1-339", level:"A1", topic:"Essen und Trinken", type:"verb", label:"verb", word:"kochen", meaning:"রান্না করা, ফোটানো", example:"Meine Mutter kocht Reis.", exampleBn:"আমার মা ভাত রান্না করেন।" },
  { id:"a1-340", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Kuchen", article:"der", plural:"die Kuchen", meaning:"কেক", example:"Der Kuchen schmeckt gut.", exampleBn:"কেকটির স্বাদ ভালো।" },
  { id:"a1-341", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Lebensmittel", article:"die", plural:"die Lebensmittel", meaning:"মুদি সামগ্রী, খাদ্যদ্রব্য", example:"Die Lebensmittel ist hier.", exampleBn:"মুদি সামগ্রী এখানে আছে।" },
  { id:"a1-342", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Milch", article:"die", plural:"—", meaning:"দুধ", example:"Die Milch ist im Kühlschrank.", exampleBn:"দুধ ফ্রিজে আছে।" },
  { id:"a1-343", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Obst", article:"das", plural:"—", meaning:"ফলমূল", example:"Obst ist gesund.", exampleBn:"ফলমূল স্বাস্থ্যকর।" },
  { id:"a1-344", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Reis", article:"der", plural:"—", meaning:"ভাত, চাল", example:"Ich esse gern Reis.", exampleBn:"আমি ভাত খেতে পছন্দ করি।" },
  { id:"a1-345", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Restaurant", article:"das", plural:"die Restaurants", meaning:"রেস্তোরাঁ", example:"Das Restaurant ist sehr gut.", exampleBn:"রেস্টুরেন্টটি খুব ভালো।" },
  { id:"a1-346", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Saft", article:"der", plural:"die Säfte", meaning:"রস, জুস", example:"Ich trinke Orangensaft.", exampleBn:"আমি কমলার রস পান করি।" },
  { id:"a1-347", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Salat", article:"der", plural:"die Salate", meaning:"সালাদ", example:"Ich esse einen Salat.", exampleBn:"আমি একটি সালাদ খাই।" },
  { id:"a1-348", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Salz", article:"das", plural:"die Salze", meaning:"লবণ", example:"Die Suppe braucht Salz.", exampleBn:"স্যুপে লবণ দরকার।" },
  { id:"a1-349", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Schinken", article:"der", plural:"die Schinken", meaning:"শূকরের মাং সের হ্যাম", example:"Der Schinken ist hier.", exampleBn:"শূকরের মাং সের হ্যাম এখানে আছে।" },
  { id:"a1-350", level:"A1", topic:"Essen und Trinken", type:"verb", label:"verb", word:"schmecken", meaning:"স্বাদ লাগা", example:"Die Suppe schmeckt gut.", exampleBn:"স্যুপটির স্বাদ ভালো লাগছে।" },
  { id:"a1-351", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Speisekarte", article:"die", plural:"die Speisekarten", meaning:"খাবারের তালিকা, মেনু কার্ড", example:"Kann ich die Speisekarte haben?", exampleBn:"আমি কি মেনুটি পেতে পারি?" },
  { id:"a1-352", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Tee", article:"der", plural:"die Tees", meaning:"চা", example:"Möchtest du einen Tee?", exampleBn:"তুমি কি এক কাপ চা চাও?" },
  { id:"a1-353", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Tomate", article:"die", plural:"die Tomaten", meaning:"টমেটো", example:"Die Tomate ist rot.", exampleBn:"টমেটোটি লাল।" },
  { id:"a1-354", level:"A1", topic:"Essen und Trinken", type:"verb", label:"verb", word:"trinken", meaning:"পান করা", example:"Sie trinkt Tee.", exampleBn:"সে চা খায়।" },
  { id:"a1-355", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Vollpension", article:"die", plural:"die Vollpensionen", meaning:"ফুল বোর্ড (সব বেলার খাবারসহ)", example:"Ich sehe die Vollpension.", exampleBn:"আমি ফুল বোর্ড (সব বেলার খাবারসহ) দেখছি।" },
  { id:"a1-356", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Wasser", article:"das", plural:"die Wasser", meaning:"পানি", example:"Ich trinke Wasser.", exampleBn:"আমি পানি খাই।" },
  { id:"a1-357", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Wein", article:"der", plural:"die Weine", meaning:"ওয়াইন, আঙু রের মদ", example:"Ich brauche den Wein.", exampleBn:"আমার ওয়াইন দরকার।" },
  { id:"a1-358", level:"A1", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Öl", article:"das", plural:"die Öle", meaning:"তেল", example:"Wo ist das Öl?", exampleBn:"তেল কোথায়?" },
  // Wohnen
  { id:"a1-359", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Apartment", article:"das", plural:"die Apartments", meaning:"অ্যাপার্টমেন্ট, ফ্ল্যাট", example:"Ich brauche das Apartment.", exampleBn:"আমার অ্যাপার্টমেন্ট দরকার।" },
  { id:"a1-360", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Bad", article:"das", plural:"die Bäder", meaning:"গোসলখানা, বাথরুম", example:"Das Bad ist sauber.", exampleBn:"বাথরুমটা পরিষ্কার।" },
  { id:"a1-361", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Balkon", article:"der", plural:"die Balkone", meaning:"বারান্দা", example:"Auf dem Balkon sind Pflanzen.", exampleBn:"বারান্দায় গাছপালা আছে।" },
  { id:"a1-362", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Bett", article:"das", plural:"die Betten", meaning:"বিছানা", example:"Das Bett ist bequem.", exampleBn:"বিছানাটা আরামদায়ক।" },
  { id:"a1-363", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Bild", article:"das", plural:"die Bilder", meaning:"ছবি", example:"Das Bild ist bunt.", exampleBn:"ছবিটা রঙিন।" },
  { id:"a1-364", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Doppelzimmer", article:"das", plural:"die Doppelzimmer", meaning:"দ্বিশয্যা বিশিষ্ট কক্ষ (ডাবল রুম)", example:"Ich brauche das Doppelzimmer.", exampleBn:"আমার দ্বিশয্যা বিশিষ্ট কক্ষ (ডাবল রুম) দরকার।" },
  { id:"a1-365", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Dusche", article:"die", plural:"die Duschen", meaning:"শাওয়ার", example:"Die Dusche ist kaputt.", exampleBn:"শাওয়ারটা নষ্ট।" },
  { id:"a1-366", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Einzelzimmer", article:"das", plural:"die Einzelzimmer", meaning:"একশয্যা বিশিষ্ট কক্ষ (সিঙ্গেল রুম)", example:"Das ist das Einzelzimmer.", exampleBn:"এটা একশয্যা বিশিষ্ট কক্ষ (সিঙ্গেল রুম)।" },
  { id:"a1-367", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Garten", article:"der", plural:"die Gärten", meaning:"বাগান", example:"Im Garten sind Blumen.", exampleBn:"বাগানে ফুল আছে।" },
  { id:"a1-368", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Halle", article:"die", plural:"die Hallen", meaning:"হলরুম, প্রদর্শনী কক্ষ", example:"Das ist die Halle.", exampleBn:"এটা হলরুম।" },
  { id:"a1-369", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Haus", article:"das", plural:"die Häuser", meaning:"বাড়ি, ঘর", example:"Das Haus ist alt.", exampleBn:"বাড়িটা পুরোনো।" },
  { id:"a1-370", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Herd", article:"der", plural:"die Herde", meaning:"রান্নার চু লা", example:"Der Herd ist heiß.", exampleBn:"চুলাটা গরম।" },
  { id:"a1-371", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Küche", article:"die", plural:"die Küchen", meaning:"রান্নাঘর", example:"Die Küche ist hell.", exampleBn:"রান্নাঘরটা আলোকিত।" },
  { id:"a1-372", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Kühlschrank", article:"der", plural:"die Kühlschränke", meaning:"রেফ্রিজারেটর, ফ্রিজ", example:"Die Milch ist im Kühlschrank.", exampleBn:"দুধ ফ্রিজে আছে।" },
  { id:"a1-373", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Miete", article:"die", plural:"die Mieten", meaning:"ভাড়া", example:"Die Miete ist hoch.", exampleBn:"বাসা ভাড়া বেশি।" },
  { id:"a1-374", level:"A1", topic:"Wohnen", type:"verb", label:"verb", word:"mieten", meaning:"ভাড়া নেওয়া", example:"Du musst mieten.", exampleBn:"তোমাকে ভাড়া নেওয়া হবে।" },
  { id:"a1-375", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Möbel", article:"die", plural:"die Möbel", meaning:"আসবাবপত্র", example:"Ich sehe die Möbel.", exampleBn:"আমি আসবাবপত্র দেখছি।" },
  { id:"a1-376", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Raum", article:"der", plural:"die Räume", meaning:"কক্ষ, ঘর", example:"Der Raum ist hier.", exampleBn:"কক্ষ এখানে আছে।" },
  { id:"a1-377", level:"A1", topic:"Wohnen", type:"verb", label:"verb", word:"schlafen", meaning:"ঘুমানো", example:"Ich schlafe acht Stunden.", exampleBn:"আমি আট ঘণ্টা ঘুমাই।" },
  { id:"a1-378", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Schlüssel", article:"der", plural:"die Schlüssel", meaning:"চাবি", example:"Wo ist mein Schlüssel?", exampleBn:"আমার চাবি কোথায়?" },
  { id:"a1-379", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Schrank", article:"der", plural:"die Schränke", meaning:"আলমারি", example:"Die Kleidung ist im Schrank.", exampleBn:"জামাকাপড় আলমারিতে আছে।" },
  { id:"a1-380", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Sofa", article:"das", plural:"die Sofas", meaning:"সোফা", example:"Das Sofa steht im Wohnzimmer.", exampleBn:"সোফাটা বসার ঘরে আছে।" },
  { id:"a1-381", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Stock", article:"der", plural:"die Stockwerke", meaning:"তলা (ভবনের)", example:"Wo ist der Stock?", exampleBn:"তলা (ভবনের) কোথায়?" },
  { id:"a1-382", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Tisch", article:"der", plural:"die Tische", meaning:"টেবিল", example:"Das Buch liegt auf dem Tisch.", exampleBn:"বইটা টেবিলের উপর আছে।" },
  { id:"a1-383", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Toilette", article:"die", plural:"die Toiletten", meaning:"শৌচাগার, টয়লেট", example:"Wo ist die Toilette?", exampleBn:"টয়লেট কোথায়?" },
  { id:"a1-384", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Treppe", article:"die", plural:"die Treppen", meaning:"সিঁড়ি", example:"Die Treppe ist steil.", exampleBn:"সিঁড়িটা খাড়া।" },
  { id:"a1-385", level:"A1", topic:"Wohnen", type:"verb", label:"verb", word:"umziehen", meaning:"বাসা বদলানো, কাপড় বদলানো", example:"Wir ziehen im Mai um.", exampleBn:"আমরা মে মাসে বাসা বদলাব।" },
  { id:"a1-386", level:"A1", topic:"Wohnen", type:"verb", label:"verb", word:"vermieten", meaning:"ভাড়া দেওয়া", example:"Wir können vermieten.", exampleBn:"আমরা ভাড়া দেওয়া পারি।" },
  { id:"a1-387", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Vermieter", article:"der", plural:"die Vermieter", meaning:"বাড়িওয়ালা", example:"Wo ist der Vermieter?", exampleBn:"বাড়িওয়ালা কোথায়?" },
  { id:"a1-388", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Wohnung", article:"die", plural:"die Wohnungen", meaning:"বাসা, ফ্ল্যাট", example:"Meine Wohnung ist klein.", exampleBn:"আমার বাসাটা ছোট।" },
  { id:"a1-389", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Zimmer", article:"das", plural:"die Zimmer", meaning:"কক্ষ, কামরা", example:"Das Zimmer ist hell.", exampleBn:"ঘরটা উজ্জ্বল।" },
  // Stadt und Verkehr
  { id:"a1-390", level:"A1", topic:"Stadt und Verkehr", type:"verb", label:"verb", word:"abfahren", meaning:"ছেড়ে যাওয়া, রওনা হওয়া", example:"Der Zug fährt um neun ab.", exampleBn:"ট্রেনটা নয়টায় ছেড়ে যায়।" },
  { id:"a1-391", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Abfahrt", article:"die", plural:"die Abfahrten", meaning:"প্রস্থান, যাত্রা", example:"Wo ist die Abfahrt?", exampleBn:"প্রস্থান কোথায়?" },
  { id:"a1-392", level:"A1", topic:"Stadt und Verkehr", type:"verb", label:"verb", word:"abfliegen", meaning:"বিমান ছেড়ে যাওয়া, উড্ডয়ন করা", example:"Du musst abfliegen.", exampleBn:"তোমাকে বিমান ছেড়ে যাওয়া হবে।" },
  { id:"a1-393", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Abflug", article:"der", plural:"die Abflüge", meaning:"ফ্লাইট প্রস্থান", example:"Wo ist der Abflug?", exampleBn:"ফ্লাইট প্রস্থান কোথায়?" },
  { id:"a1-394", level:"A1", topic:"Stadt und Verkehr", type:"verb", label:"verb", word:"ankommen", meaning:"পৌঁছানো", example:"Wir kommen um zehn an.", exampleBn:"আমরা দশটায় পৌঁছাই।" },
  { id:"a1-395", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Ankunft", article:"die", plural:"die Ankünfte", meaning:"আগমন, পৌঁছানো", example:"Die Ankunft ist hier.", exampleBn:"আগমন এখানে আছে।" },
  { id:"a1-396", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Anschluss", article:"der", plural:"die Anschlüsse", meaning:"সংযোগ (ট্রেন বা টেলিফোন)", example:"Wo ist der Anschluss?", exampleBn:"সংযোগ (ট্রেন বা টেলিফোন) কোথায়?" },
  { id:"a1-397", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Ausgang", article:"der", plural:"die Ausgänge", meaning:"প্রস্থানপথ, বের হওয়ার পথ", example:"Der Ausgang ist rechts.", exampleBn:"বের হওয়ার পথটা ডান দিকে।" },
  { id:"a1-398", level:"A1", topic:"Stadt und Verkehr", type:"verb", label:"verb", word:"aussteigen", meaning:"নেমে যাওয়া (বাস বা ট্রেন থেকে)", example:"Sie steigt hier aus.", exampleBn:"তিনি এখানে নামছেন।" },
  { id:"a1-399", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Auto", article:"das", plural:"die Autos", meaning:"গাড়ি", example:"Das Auto ist neu.", exampleBn:"গাড়িটা নতুন।" },
  { id:"a1-400", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Autobahn", article:"die", plural:"die Autobahnen", meaning:"মহাসড়ক, অটোবান", example:"Ich brauche die Autobahn.", exampleBn:"আমার মহাসড়ক দরকার।" },
  { id:"a1-401", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Automat", article:"der", plural:"die Automaten", meaning:"স্বয়ংক্রিয় টিকিট মেশিন", example:"Das ist der Automat.", exampleBn:"এটা স্বয়ংক্রিয় টিকিট মেশিন।" },
  { id:"a1-402", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Bahn", article:"die", plural:"die Bahnen", meaning:"ট্রেন, রেলগাড়ি (Bahn)", example:"Wo ist die Bahn?", exampleBn:"ট্রেন কোথায়?" },
  { id:"a1-403", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Bahnhof", article:"der", plural:"die Bahnhöfe", meaning:"রেলস্টেশন", example:"Der Bahnhof ist groß.", exampleBn:"রেলস্টেশনটা বড়।" },
  { id:"a1-404", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Bahnsteig", article:"der", plural:"die Bahnsteige", meaning:"ট্রেন প্ল্যাটফর্ম", example:"Der Bahnsteig ist hier.", exampleBn:"ট্রেন প্ল্যাটফর্ম এখানে আছে।" },
  { id:"a1-405", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Bus", article:"der", plural:"die Busse", meaning:"বাস", example:"Der Bus kommt um acht.", exampleBn:"বাসটা আটটায় আসে।" },
  { id:"a1-406", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Ecke", article:"die", plural:"die Ecken", meaning:"কোণা, মোড়", example:"Das Café ist an der Ecke.", exampleBn:"ক্যাফেটা কোণায় আছে।" },
  { id:"a1-407", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Eingang", article:"der", plural:"die Eingänge", meaning:"প্রবেশদ্বার, ঢোকার পথ", example:"Der Eingang ist links.", exampleBn:"প্রবেশপথটা বাঁ দিকে।" },
  { id:"a1-408", level:"A1", topic:"Stadt und Verkehr", type:"verb", label:"verb", word:"einsteigen", meaning:"ওঠা (বাস বা ট্রেনে)", example:"Ich steige in den Bus ein.", exampleBn:"আমি বাসে উঠছি।" },
  { id:"a1-409", level:"A1", topic:"Stadt und Verkehr", type:"verb", label:"verb", word:"fahren", meaning:"যানবাহনে চড়ে যাওয়া, চালানো", example:"Ich fahre mit dem Bus.", exampleBn:"আমি বাসে চড়ে যাচ্ছি।" },
  { id:"a1-410", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Fahrer", article:"der", plural:"die Fahrer", meaning:"চালক, ড্রাইভার", example:"Der Fahrer ist freundlich.", exampleBn:"চালকটা বন্ধুসুলভ।" },
  { id:"a1-411", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Fahrkarte", article:"die", plural:"die Fahrkarten", meaning:"ভ্রমণের টিকিট", example:"Ich brauche eine Fahrkarte.", exampleBn:"আমার একটা যাত্রার টিকিট দরকার।" },
  { id:"a1-412", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Fahrrad", article:"das", plural:"die Fahrräder", meaning:"সাইকেল", example:"Mein Fahrrad ist rot.", exampleBn:"আমার সাইকেলটা লাল।" },
  { id:"a1-413", level:"A1", topic:"Stadt und Verkehr", type:"other", label:"adverb", word:"geradeaus", meaning:"সোজা সামনে", example:"Gehen Sie geradeaus.", exampleBn:"সোজা সামনে যান।" },
  { id:"a1-414", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Gleis", article:"das", plural:"die Gleise", meaning:"রেললাইন, রেল প্ল্যাটফর্ম", example:"Ich brauche das Gleis.", exampleBn:"আমার রেললাইন দরকার।" },
  { id:"a1-415", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Haltestelle", article:"die", plural:"die Haltestellen", meaning:"বাস বা ট্রাম স্টপ", example:"Die Haltestelle ist dort.", exampleBn:"বাসস্ট্যান্ডটা ওখানে।" },
  { id:"a1-416", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Kino", article:"das", plural:"die Kinos", meaning:"সিনেমা হল", example:"Wir gehen ins Kino.", exampleBn:"আমরা সিনেমা হলে যাচ্ছি।" },
  { id:"a1-417", level:"A1", topic:"Stadt und Verkehr", type:"other", label:"adverb", word:"links", meaning:"বামে", example:"Gehen Sie links.", exampleBn:"বাঁ দিকে যান।" },
  { id:"a1-418", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Lkw", article:"der", plural:"die Lkws (Lastkraftwagen)", meaning:"ট্রাক, লরি", example:"Ich brauche den Lkw.", exampleBn:"আমার ট্রাক দরকার।" },
  { id:"a1-419", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Mitte", article:"die", plural:"die Mitten", meaning:"মাঝখান, কেন্দ্র", example:"Die Mitte ist hier.", exampleBn:"মাঝখান এখানে আছে।" },
  { id:"a1-420", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Ort", article:"der", plural:"die Orte", meaning:"স্থান, এলাকা, শহর", example:"Ich sehe den Ort.", exampleBn:"আমি স্থান দেখছি।" },
  { id:"a1-421", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Platz", article:"der", plural:"die Plätze", meaning:"আসন, জায়গা, চত্বর", example:"Der Platz ist in der Mitte.", exampleBn:"চত্বরটা মাঝখানে আছে।" },
  { id:"a1-422", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Polizei", article:"die", plural:"—", meaning:"পুলিশ", example:"Wo ist die Polizei?", exampleBn:"পুলিশ কোথায়?" },
  { id:"a1-423", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Post", article:"die", plural:"—", meaning:"ডাকঘর, ডাক, চিঠি", example:"Die Post ist geschlossen.", exampleBn:"ডাকঘরটা বন্ধ।" },
  { id:"a1-424", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Postleitzahl", article:"die", plural:"die Postleitzahlen", meaning:"পোস্টকোড", example:"Das ist die Postleitzahl.", exampleBn:"এটা পোস্টকোড।" },
  { id:"a1-425", level:"A1", topic:"Stadt und Verkehr", type:"other", label:"adverb", word:"rechts", meaning:"ডানে", example:"Das Café ist rechts.", exampleBn:"ক্যাফেটা ডান দিকে।" },
  { id:"a1-426", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"S-Bahn", article:"die", plural:"die S-Bahnen", meaning:"শহরতলীর ট্রেন (এস-বান)", example:"Ich sehe die S-Bahn.", exampleBn:"আমি শহরতলীর ট্রেন (এস-বান) দেখছি।" },
  { id:"a1-427", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Schalter", article:"der", plural:"die Schalter", meaning:"টিকিট কাউন্টার, সুইচ", example:"Der Schalter ist hier.", exampleBn:"টিকিট কাউন্টার এখানে আছে।" },
  { id:"a1-428", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Schild", article:"das", plural:"die Schilder", meaning:"সাইনবোর্ড , ফলক", example:"Ich brauche das Schild.", exampleBn:"আমার সাইনবোর্ড দরকার।" },
  { id:"a1-429", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Straßenbahn", article:"die", plural:"die Straßenbahnen", meaning:"ট্রাম", example:"Die Straßenbahn fährt langsam.", exampleBn:"ট্রামটা ধীরে চলে।" },
  { id:"a1-430", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Taxi", article:"das", plural:"die Taxis", meaning:"ট্যাক্সি", example:"Das Taxi wartet hier.", exampleBn:"ট্যাক্সিটা এখানে অপেক্ষা করছে।" },
  { id:"a1-431", level:"A1", topic:"Stadt und Verkehr", type:"other", label:"adjective", word:"weit", meaning:"দূর, দূরে", example:"Der Bahnhof ist weit.", exampleBn:"রেলস্টেশনটা দূরে।" },
  { id:"a1-432", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Zoll", article:"der", plural:"die Zölle", meaning:"শুল্ক বিভাগ, কাস্টমস", example:"Ich brauche den Zoll.", exampleBn:"আমার শুল্ক বিভাগ দরকার।" },
  { id:"a1-433", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Zug", article:"der", plural:"die Züge", meaning:"ট্রেন, রেলগাড়ি (Zug)", example:"Der Zug kommt um neun.", exampleBn:"ট্রেনটা নয়টায় আসে।" },
  // Stadt
  { id:"a1-434", level:"A1", topic:"Stadt", type:"noun", label:"noun", word:"Bank", article:"die", plural:"die Banken", meaning:"ব্যাংক / বসার বেঞ্চ", example:"Ich bin bei der Bank.", exampleBn:"আমি ব্যাংকে (কাজে) আছি।" },
  { id:"a1-435", level:"A1", topic:"Stadt", type:"noun", label:"noun", word:"Schule", article:"die", plural:"die Schulen", meaning:"বিদ্যালয়, স্কু ল", example:"Die Schule ist in der Nähe.", exampleBn:"স্কুলটা কাছেই।" },
  { id:"a1-436", level:"A1", topic:"Stadt", type:"noun", label:"noun", word:"Stadt", article:"die", plural:"die Städte", meaning:"শহর", example:"Dhaka ist eine große Stadt.", exampleBn:"ঢাকা একটা বড় শহর।" },
  { id:"a1-437", level:"A1", topic:"Stadt", type:"noun", label:"noun", word:"Straße", article:"die", plural:"die Straßen", meaning:"রাস্তা, সড়ক", example:"Die Straße ist lang.", exampleBn:"রাস্তাটা লম্বা।" },
  // Einkaufen
  { id:"a1-438", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Cent", article:"der", plural:"die Cents", meaning:"সেন্ট", example:"Das kostet fünfzig Cent.", exampleBn:"এটির দাম পঞ্চাশ সেন্ট।" },
  { id:"a1-439", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Euro", article:"der", plural:"die Euros", meaning:"ইউরো", example:"Das kostet fünf Euro.", exampleBn:"এটির দাম পাঁচ ইউরো।" },
  { id:"a1-440", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Gramm", article:"das", plural:"die Gramme", meaning:"গ্রাম (Gramm)", example:"Ich sehe das Gramm.", exampleBn:"আমি গ্রাম দেখছি।" },
  { id:"a1-441", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Kilo", article:"das", plural:"die Kilos", meaning:"কিলো / কেজি", example:"Wo ist das Kilo?", exampleBn:"কিলো কোথায়?" },
  { id:"a1-442", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Kilometer", article:"der", plural:"die Kilometer", meaning:"কিলোমিটার", example:"Das ist der Kilometer.", exampleBn:"এটা কিলোমিটার।" },
  { id:"a1-443", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Liter", article:"der", plural:"die Liter", meaning:"লিটার", example:"Das ist der Liter.", exampleBn:"এটা লিটার।" },
  { id:"a1-444", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Meter", article:"der", plural:"die Meter", meaning:"মিটার", example:"Ich sehe den Meter.", exampleBn:"আমি মিটার দেখছি।" },
  { id:"a1-445", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Pfund", article:"das", plural:"die Pfunde", meaning:"পাউন্ড (৫০০ গ্রাম)", example:"Wo ist das Pfund?", exampleBn:"পাউন্ড (৫০০ গ্রাম) কোথায়?" },
  { id:"a1-446", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Prozent", article:"das", plural:"die Prozente", meaning:"শতাংশ / পার্সেন্ট", example:"Wo ist das Prozent?", exampleBn:"শতাংশ কোথায়?" },
  { id:"a1-447", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Quadratmeter", article:"der", plural:"die Quadratmeter", meaning:"বর্গমিটার", example:"Das ist der Quadratmeter.", exampleBn:"এটা বর্গমিটার।" },
  { id:"a1-448", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Viertel", article:"das", plural:"die Viertel", meaning:"চতুর্থাংশ", example:"Das Viertel ist hier.", exampleBn:"চতুর্থাংশ এখানে আছে।" },
  { id:"a1-449", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Zentimeter", article:"der", plural:"die Zentimeter", meaning:"সেন্টিমিটার", example:"Das ist der Zentimeter.", exampleBn:"এটা সেন্টিমিটার।" },
  { id:"a1-450", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"(Kredit)-Karte", article:"die", plural:"die (Kredit)-Karten", meaning:"ক্রেডিট কার্ড", example:"Ich bezahle mit Kreditkarte.", exampleBn:"আমি ক্রেডিট কার্ড দিয়ে টাকা দিই।" },
  { id:"a1-451", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Angebot", article:"das", plural:"die Angebote", meaning:"অফার, বিশেষ ছাড়", example:"Das Angebot ist gut.", exampleBn:"অফারটি ভালো।" },
  { id:"a1-452", level:"A1", topic:"Einkaufen", type:"other", label:"adjective", word:"bar", meaning:"নগদ টাকা", example:"Das ist bar.", exampleBn:"এটা নগদ টাকা।" },
  { id:"a1-453", level:"A1", topic:"Einkaufen", type:"verb", label:"verb", word:"bekommen", meaning:"পাওয়া, গ্রহণ করা", example:"Ich bekomme ein Geschenk.", exampleBn:"আমি একটা উপহার পাই।" },
  { id:"a1-454", level:"A1", topic:"Einkaufen", type:"verb", label:"verb", word:"bezahlen", meaning:"মূল্য পরিশোধ করা", example:"Ich bezahle an der Kasse.", exampleBn:"আমি কাউন্টারে টাকা পরিশোধ করি।" },
  { id:"a1-455", level:"A1", topic:"Einkaufen", type:"other", label:"adjective", word:"billig", meaning:"সস্তা, কম দামি", example:"Das Hemd ist billig.", exampleBn:"শার্টটি সস্তা।" },
  { id:"a1-456", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Bogen", article:"der", plural:"die Bogen", meaning:"কাগজের পাতা (যেমন উত্তরপত্র)", example:"Das ist der Bogen.", exampleBn:"এটা কাগজের পাতা (যেমন উত্তরপত্র)।" },
  { id:"a1-457", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"CD", article:"die", plural:"die CDs", meaning:"সিডি", example:"Das ist die CD.", exampleBn:"এটা সিডি।" },
  { id:"a1-458", level:"A1", topic:"Einkaufen", type:"verb", label:"verb", word:"einkaufen", meaning:"কেনাকাটা / বাজার করা", example:"Wir kaufen im Supermarkt ein.", exampleBn:"আমরা সুপারমার্কেটে কেনাকাটা করি।" },
  { id:"a1-459", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Farbe", article:"die", plural:"die Farben", meaning:"রং", example:"Welche Farbe möchtest du?", exampleBn:"তুমি কোন রঙ চাও?" },
  { id:"a1-460", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Geld", article:"das", plural:"die Gelder", meaning:"টাকা, অর্থ", example:"Ich habe kein Geld.", exampleBn:"আমার কাছে টাকা নেই।" },
  { id:"a1-461", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Geschenk", article:"das", plural:"die Geschenke", meaning:"উপহার", example:"Das Geschenk ist für meine Schwester.", exampleBn:"উপহারটি আমার বোনের জন্য।" },
  { id:"a1-462", level:"A1", topic:"Einkaufen", type:"other", label:"adjective", word:"geschlossen", meaning:"বন্ধ (দোকান/প্রতিষ্ঠান)", example:"Der Supermarkt ist geschlossen.", exampleBn:"সুপারমার্কেটটি বন্ধ।" },
  { id:"a1-463", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Geschäft", article:"das", plural:"die Geschäfte", meaning:"দোকান, ব্যবসা", example:"Das Geschäft ist offen.", exampleBn:"দোকানটি খোলা আছে।" },
  { id:"a1-464", level:"A1", topic:"Einkaufen", type:"other", label:"adjective", word:"geöffnet", meaning:"খোলা (দোকান বা অফিস)", example:"Das Geschäft ist geöffnet.", exampleBn:"দোকানটি খোলা আছে।" },
  { id:"a1-465", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Größe", article:"die", plural:"die Größen", meaning:"আকার, সাইজ (পোশাক)", example:"Welche Größe haben Sie?", exampleBn:"আপনার সাইজ কত?" },
  { id:"a1-466", level:"A1", topic:"Einkaufen", type:"other", label:"adjective", word:"günstig", meaning:"সুলভ, সুবিধাজনক", example:"Der Preis ist günstig.", exampleBn:"দামটি সাশ্রয়ী।" },
  { id:"a1-467", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Kasse", article:"die", plural:"die Kassen", meaning:"ক্যাশ কাউন্টার, ক্যাশ বাক্স", example:"Ich bezahle an der Kasse.", exampleBn:"আমি কাউন্টারে টাকা দিই।" },
  { id:"a1-468", level:"A1", topic:"Einkaufen", type:"verb", label:"verb", word:"kaufen", meaning:"কেনা, ক্রয় করা", example:"Ich kaufe Brot.", exampleBn:"আমি রুটি কিনি।" },
  { id:"a1-469", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Kiosk", article:"der", plural:"die Kioske", meaning:"কিয়স্ক, ছোট দোকান", example:"Wo ist der Kiosk?", exampleBn:"কিয়স্ক কোথায়?" },
  { id:"a1-470", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Konto", article:"das", plural:"die Konten", meaning:"ব্যাংক হিসাব, একাউন্ট", example:"Wo ist das Konto?", exampleBn:"ব্যাংক হিসাব কোথায়?" },
  { id:"a1-471", level:"A1", topic:"Einkaufen", type:"verb", label:"verb", word:"kosten", meaning:"দাম হওয়া, খরচ হওয়া", example:"Wie viel kostet die Tasche?", exampleBn:"ব্যাগটির দাম কত?" },
  { id:"a1-472", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Kunde", article:"der", plural:"die Kunden", meaning:"গ্রাহক (পুরুষ)", example:"Der Kunde bezahlt bar.", exampleBn:"ক্রেতা নগদে টাকা দেন।" },
  { id:"a1-473", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Kundin", article:"die", plural:"die Kundinnen", meaning:"গ্রাহক (নারী)", example:"Die Kundin sucht ein Kleid.", exampleBn:"মহিলা ক্রেতা একটি ড্রেস খুঁজছেন।" },
  { id:"a1-474", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Laden", article:"der", plural:"die Läden", meaning:"দোকান", example:"Der Laden ist hier.", exampleBn:"দোকান এখানে আছে।" },
  { id:"a1-475", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Preis", article:"der", plural:"die Preise", meaning:"দাম, মূল্য", example:"Der Preis ist hoch.", exampleBn:"দামটি বেশি।" },
  { id:"a1-476", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Prospekt", article:"der", plural:"die Prospekte", meaning:"প্রচারপত্র, ব্রোশিওর", example:"Das ist der Prospekt.", exampleBn:"এটা প্রচারপত্র।" },
  { id:"a1-477", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Rechnung", article:"die", plural:"die Rechnungen", meaning:"বিল, চালান", example:"Kann ich die Rechnung haben?", exampleBn:"আমি কি বিলটি পেতে পারি?" },
  { id:"a1-478", level:"A1", topic:"Einkaufen", type:"other", label:"adjective", word:"teuer", meaning:"দামি, ব্যয়বহুল", example:"Die Tasche ist teuer.", exampleBn:"ব্যাগটি দামি।" },
  { id:"a1-479", level:"A1", topic:"Einkaufen", type:"verb", label:"verb", word:"verkaufen", meaning:"বিক্রি করা", example:"Das Geschäft verkauft Kleidung.", exampleBn:"দোকানটি জামাকাপড় বিক্রি করে।" },
  { id:"a1-480", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Verkäufer", article:"der", plural:"die Verkäufer", meaning:"বিক্রেতা (পুরুষ)", example:"Der Verkäufer hilft mir.", exampleBn:"বিক্রেতা আমাকে সাহায্য করেন।" },
  { id:"a1-481", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Verkäuferin", article:"die", plural:"die Verkäuferinnen", meaning:"বিক্রেতা (নারী)", example:"Die Verkäuferin ist freundlich.", exampleBn:"বিক্রেত্রী বন্ধুসুলভ।" },
  { id:"a1-482", level:"A1", topic:"Einkaufen", type:"verb", label:"verb", word:"zahlen", meaning:"পরিশোধ করা, বিল দেওয়া", example:"Ich möchte zahlen.", exampleBn:"আমি পরিশোধ করা চাই।" },
  // Studium und Beruf
  { id:"a1-483", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Antwort", article:"die", plural:"die Antworten", meaning:"উত্তর", example:"Die Antwort ist richtig.", exampleBn:"উত্তরটি সঠিক।" },
  { id:"a1-484", level:"A1", topic:"Studium und Beruf", type:"verb", label:"verb", word:"antworten", meaning:"উত্তর দেওয়া", example:"Er antwortet auf die Frage.", exampleBn:"সে প্রশ্নের উত্তর দেয়।" },
  { id:"a1-485", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Arbeit", article:"die", plural:"die Arbeiten", meaning:"কাজ, চাকরি", example:"Meine Arbeit beginnt um neun.", exampleBn:"আমার কাজ নয়টায় শুরু হয়।" },
  { id:"a1-486", level:"A1", topic:"Studium und Beruf", type:"verb", label:"verb", word:"arbeiten", meaning:"কাজ করা", example:"Er arbeitet im Büro.", exampleBn:"সে অফিসে কাজ করে।" },
  { id:"a1-487", level:"A1", topic:"Studium und Beruf", type:"other", label:"adjective", word:"arbeitslos", meaning:"বেকার", example:"Das ist arbeitslos.", exampleBn:"এটা বেকার।" },
  { id:"a1-488", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Arbeitsplatz", article:"der", plural:"die Arbeitsplätze", meaning:"কাজের জায়গা, কর্মক্ষেত্র", example:"Der Arbeitsplatz ist hier.", exampleBn:"কাজের জায়গা এখানে আছে।" },
  { id:"a1-489", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Arzt", article:"der", plural:"die Ärzte", meaning:"ডাক্তার (পুরুষ)", example:"Der Arzt hilft den Leuten.", exampleBn:"ডাক্তার মানুষকে সাহায্য করেন।" },
  { id:"a1-490", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Aufgabe", article:"die", plural:"die Aufgaben", meaning:"কাজ, অনুশীলন", example:"Die Aufgabe ist leicht.", exampleBn:"অনুশীলনী প্রশ্নটি সহজ।" },
  { id:"a1-491", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Beispiel", article:"das", plural:"die Beispiele", meaning:"উদাহরণ", example:"Ich sehe das Beispiel.", exampleBn:"আমি উদাহরণ দেখছি।" },
  { id:"a1-492", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Beruf", article:"der", plural:"die Berufe", meaning:"পেশা", example:"Mein Beruf ist Lehrer.", exampleBn:"আমার পেশা শিক্ষকতা।" },
  { id:"a1-493", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Bleistift", article:"der", plural:"die Bleistifte", meaning:"পেন্সিল", example:"Ich brauche einen Bleistift.", exampleBn:"আমার একটি পেন্সিল দরকার।" },
  { id:"a1-494", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Buch", article:"das", plural:"die Bücher", meaning:"বই", example:"Das Buch ist interessant.", exampleBn:"বইটি আকর্ষণীয়।" },
  { id:"a1-495", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Buchstabe", article:"der", plural:"die Buchstaben", meaning:"বর্ণ, অক্ষর", example:"Wo ist der Buchstabe?", exampleBn:"বর্ণ কোথায়?" },
  { id:"a1-496", level:"A1", topic:"Studium und Beruf", type:"verb", label:"verb", word:"buchstabieren", meaning:"বানান করা", example:"Wir können buchstabieren.", exampleBn:"আমরা বানান করা পারি।" },
  { id:"a1-497", level:"A1", topic:"Studium und Beruf", type:"verb", label:"verb", word:"erklären", meaning:"ব্যাখ্যা করা, বুঝিয়ে বলা", example:"Der Lehrer erklärt die Aufgabe.", exampleBn:"শিক্ষক অনুশীলনী প্রশ্নটি বুঝিয়ে বলেন।" },
  { id:"a1-498", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Fehler", article:"der", plural:"die Fehler", meaning:"ভু ল, ত্রুটি", example:"Das ist der Fehler.", exampleBn:"এটা ভু ল।" },
  { id:"a1-499", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Firma", article:"die", plural:"die Firmen", meaning:"প্রতিষ্ঠান, কোম্পানি", example:"Das ist die Firma.", exampleBn:"এটা প্রতিষ্ঠান।" },
  { id:"a1-500", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Formular", article:"das", plural:"die Formulare", meaning:"ফরম", example:"Ich sehe das Formular.", exampleBn:"আমি ফরম দেখছি।" },
  { id:"a1-501", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Frage", article:"die", plural:"die Fragen", meaning:"প্রশ্ন", example:"Ich habe eine Frage.", exampleBn:"আমার একটি প্রশ্ন আছে।" },
  { id:"a1-502", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Hausaufgabe", article:"die", plural:"die Hausaufgaben", meaning:"বাড়ির কাজ, হোমওয়ার্ক", example:"Ich mache meine Hausaufgaben.", exampleBn:"আমি আমার বাড়ির কাজ করি।" },
  { id:"a1-503", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Job", article:"der", plural:"die Jobs", meaning:"চাকরি, কাজ", example:"Der Job ist hier.", exampleBn:"চাকরি এখানে আছে।" },
  { id:"a1-504", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Klasse", article:"die", plural:"die Klassen", meaning:"শ্রেণি, ক্লাস (স্কু ল বা ট্রেনের শ্রেণি)", example:"Unsere Klasse hat zwanzig Schüler.", exampleBn:"আমাদের ক্লাসে বিশজন ছাত্র আছে।" },
  { id:"a1-505", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Kugelschreiber", article:"der", plural:"die Kugelschreiber", meaning:"বলপয়েন্ট কলম", example:"Der Kugelschreiber ist blau.", exampleBn:"বলপেনটি নীল।" },
  { id:"a1-506", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Kurs", article:"der", plural:"die Kurse", meaning:"কোর্স, পাঠক্রম", example:"Der Deutschkurs ist am Morgen.", exampleBn:"জার্মান কোর্সটা সকালে।" },
  { id:"a1-507", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Lehrer", article:"der", plural:"die Lehrer", meaning:"শিক্ষক (পুরুষ)", example:"Der Lehrer ist freundlich.", exampleBn:"শিক্ষকটা বন্ধুসুলভ।" },
  { id:"a1-508", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Lehrerin", article:"die", plural:"die Lehrerinnen", meaning:"শিক্ষিকা", example:"Die Lehrerin hilft mir.", exampleBn:"শিক্ষিকা আমাকে সাহায্য করেন।" },
  { id:"a1-509", level:"A1", topic:"Studium und Beruf", type:"verb", label:"verb", word:"lernen", meaning:"শেখা, পড়ালেখা করা", example:"Ich lerne Deutsch.", exampleBn:"আমি জার্মান শিখি।" },
  { id:"a1-510", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Lösung", article:"die", plural:"die Lösungen", meaning:"সমাধান, উত্তর", example:"Wo ist die Lösung?", exampleBn:"সমাধান কোথায়?" },
  { id:"a1-511", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Papier", article:"das", plural:"die Papiere", meaning:"কাগজ", example:"Ich brauche ein Papier.", exampleBn:"আমার একটি কাগজ দরকার।" },
  { id:"a1-512", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Pause", article:"die", plural:"die Pausen", meaning:"বিরতি", example:"Wir haben jetzt eine Pause.", exampleBn:"আমাদের এখন বিরতি আছে।" },
  { id:"a1-513", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Praktikum", article:"das", plural:"die Praktika", meaning:"ইন্টার্নশিপ, ব্যবহারিক প্রশিক্ষণ", example:"Das ist das Praktikum.", exampleBn:"এটা ইন্টার্নশিপ।" },
  { id:"a1-514", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Praxis", article:"die", plural:"die Praxen", meaning:"ডাক্তারের চেম্বার", example:"Ich sehe die Praxis.", exampleBn:"আমি ডাক্তারের চেম্বার দেখছি।" },
  { id:"a1-515", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Prüfung", article:"die", plural:"die Prüfungen", meaning:"পরীক্ষা", example:"Die Prüfung ist am Freitag.", exampleBn:"পরীক্ষা শুক্রবারে।" },
  { id:"a1-516", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Satz", article:"der", plural:"die Sätze", meaning:"বাক্য", example:"Der Satz ist kurz.", exampleBn:"বাক্যটি ছোট।" },
  { id:"a1-517", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Schüler", article:"der", plural:"die Schüler", meaning:"ছাত্র (স্কুলের)", example:"Der Schüler lernt Deutsch.", exampleBn:"স্কুলের ছাত্র জার্মান শেখে।" },
  { id:"a1-518", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Schülerin", article:"die", plural:"die Schülerinnen", meaning:"ছাত্রী (স্কুলের)", example:"Die Schülerin schreibt ins Heft.", exampleBn:"স্কুলের ছাত্রী খাতায় লেখে।" },
  { id:"a1-519", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Stelle", article:"die", plural:"die Stellen", meaning:"কাজের পদ, চাকরি, স্থান", example:"Ich sehe die Stelle.", exampleBn:"আমি কাজের পদ দেখছি।" },
  { id:"a1-520", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Student", article:"der", plural:"die Studenten", meaning:"বিশ্ববিদ্যালয়ের ছাত্র", example:"Der Student lernt viel.", exampleBn:"ছাত্রটা অনেক পড়ে।" },
  { id:"a1-521", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Studentin", article:"die", plural:"die Studentinnen", meaning:"বিশ্ববিদ্যালয়ের ছাত্রী", example:"Die Studentin ist neu hier.", exampleBn:"ছাত্রীটা এখানে নতুন।" },
  { id:"a1-522", level:"A1", topic:"Studium und Beruf", type:"verb", label:"verb", word:"studieren", meaning:"বিশ্ববিদ্যালয়ে পড়াশোনা করা", example:"Sie studiert Medizin.", exampleBn:"সে মেডিসিন পড়ে।" },
  { id:"a1-523", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Studium", article:"das", plural:"die Studien", meaning:"উচ্চশিক্ষা, বিশ্ববিদ্যালয়ের পড়াশোনা", example:"Mein Studium ist interessant.", exampleBn:"আমার পড়াশোনা মজার।" },
  { id:"a1-524", level:"A1", topic:"Studium und Beruf", type:"verb", label:"verb", word:"suchen", meaning:"খোঁজা", example:"Sie sucht einen Job.", exampleBn:"সে একটি চাকরি খুঁজছে।" },
  { id:"a1-525", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Termin", article:"der", plural:"die Termine", meaning:"সাক্ষাতের সময়, অ্যাপয়েন্টমেন্ট", example:"Ich habe heute einen Termin.", exampleBn:"আজ আমার একটা অ্যাপয়েন্টমেন্ট আছে।" },
  { id:"a1-526", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Test", article:"der", plural:"die Tests", meaning:"পরীক্ষা, টেস্ট", example:"Ich sehe den Test.", exampleBn:"আমি পরীক্ষা দেখছি।" },
  { id:"a1-527", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Thema", article:"das", plural:"die Themen", meaning:"বিষয়, প্রসঙ্গ", example:"Ich sehe das Thema.", exampleBn:"আমি বিষয় দেখছি।" },
  { id:"a1-528", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Unterricht", article:"der", plural:"—", meaning:"ক্লাস, পাঠদান", example:"Wo ist der Unterricht?", exampleBn:"ক্লাস কোথায়?" },
  { id:"a1-529", level:"A1", topic:"Studium und Beruf", type:"verb", label:"verb", word:"verdienen", meaning:"উপার্জ ন করা", example:"Er verdient viel Geld.", exampleBn:"সে অনেক টাকা আয় করে।" },
  { id:"a1-530", level:"A1", topic:"Studium und Beruf", type:"verb", label:"verb", word:"verstehen", meaning:"বুঝতে পারা", example:"Ich verstehe den Satz nicht.", exampleBn:"আমি বাক্যটি বুঝতে পারছি না।" },
  { id:"a1-531", level:"A1", topic:"Studium und Beruf", type:"verb", label:"verb", word:"wiederholen", meaning:"পুনরাবৃত্তি করা, আবার বলা", example:"Bitte wiederholen Sie den Satz.", exampleBn:"অনুগ্রহ করে বাক্যটি আবার বলুন।" },
  { id:"a1-532", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Wort", article:"das", plural:"die Wörter", meaning:"শব্দ", example:"Ich lerne jeden Tag neue Wörter.", exampleBn:"আমি প্রতিদিন নতুন শব্দ শিখি।" },
  { id:"a1-533", level:"A1", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Ärztin", article:"die", plural:"die Ärztinnen", meaning:"ডাক্তার (নারী)", example:"Die Ärztin ist sehr nett.", exampleBn:"মহিলা ডাক্তার খুবই ভালো।" },
  // Wetter und Natur
  { id:"a1-534", level:"A1", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Frühjahr", article:"das", plural:"die Frühjahre", meaning:"বসন্তকাল (আরেক নাম)", example:"Das ist das Frühjahr.", exampleBn:"এটা বসন্তকাল (আরেক নাম)।" },
  { id:"a1-535", level:"A1", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Norden", article:"der", plural:"die Norden", meaning:"উত্তর দিক", example:"Wo ist der Norden?", exampleBn:"উত্তর দিক কোথায়?" },
  { id:"a1-536", level:"A1", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Osten", article:"der", plural:"die Osten", meaning:"পূর্ব দিক", example:"Ich sehe den Osten.", exampleBn:"আমি পূর্ব দিক দেখছি।" },
  { id:"a1-537", level:"A1", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Süden", article:"der", plural:"die Süden", meaning:"দক্ষিণ দিক", example:"Wo ist der Süden?", exampleBn:"দক্ষিণ দিক কোথায়?" },
  { id:"a1-538", level:"A1", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Westen", article:"der", plural:"die Westen", meaning:"পশ্চিম দিক", example:"Wo ist der Westen?", exampleBn:"পশ্চিম দিক কোথায়?" },
  { id:"a1-539", level:"A1", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Baum", article:"der", plural:"die Bäume", meaning:"গাছ, বৃক্ষ", example:"Der Baum ist groß.", exampleBn:"গাছটি বড়।" },
  { id:"a1-540", level:"A1", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Blume", article:"die", plural:"die Blumen", meaning:"ফু ল", example:"Die Blume ist rot.", exampleBn:"ফুলটি লাল।" },
  { id:"a1-541", level:"A1", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Feuer", article:"das", plural:"die Feuer", meaning:"আগুন, লাইটার", example:"Ich brauche das Feuer.", exampleBn:"আমার আগুন দরকার।" },
  { id:"a1-542", level:"A1", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Grad", article:"der", plural:"die Grade", meaning:"ডিগ্রি (সেলসিয়াস)", example:"Ich sehe den Grad.", exampleBn:"আমি ডিগ্রি (সেলসিয়াস) দেখছি।" },
  { id:"a1-543", level:"A1", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Hund", article:"der", plural:"die Hunde", meaning:"কু কু র", example:"Der Hund spielt im Garten.", exampleBn:"কুকুরটি বাগানে খেলছে।" },
  { id:"a1-544", level:"A1", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Regen", article:"der", plural:"—", meaning:"বৃষ্টি", example:"Der Regen ist stark.", exampleBn:"বৃষ্টি জোরে হচ্ছে।" },
  { id:"a1-545", level:"A1", topic:"Wetter und Natur", type:"verb", label:"verb", word:"regnen", meaning:"বৃষ্টি হওয়া", example:"Es regnet heute.", exampleBn:"আজ বৃষ্টি হচ্ছে।" },
  { id:"a1-546", level:"A1", topic:"Wetter und Natur", type:"verb", label:"verb", word:"scheinen", meaning:"কিরণ দেওয়া (সূর্য), মনে হওয়া", example:"Die Sonne scheint am Morgen.", exampleBn:"সকালে সূর্য আলো দেয়।" },
  { id:"a1-547", level:"A1", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Wetter", article:"das", plural:"—", meaning:"আবহাওয়া", example:"Das Wetter ist gut.", exampleBn:"আবহাওয়া ভালো।" },
  // Körper und Gesundheit
  { id:"a1-548", level:"A1", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Arm", article:"der", plural:"die Arme", meaning:"হাত, বাহু", example:"Sein Arm ist stark.", exampleBn:"তার বাহু শক্তিশালী।" },
  { id:"a1-549", level:"A1", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Auge", article:"das", plural:"die Augen", meaning:"চোখ", example:"Meine Augen sind braun.", exampleBn:"আমার চোখ বাদামি।" },
  { id:"a1-550", level:"A1", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Bauch", article:"der", plural:"die Bäuche", meaning:"পেট", example:"Mein Bauch tut weh.", exampleBn:"আমার পেট ব্যথা করছে।" },
  { id:"a1-551", level:"A1", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Bein", article:"das", plural:"die Beine", meaning:"পা", example:"Mein Bein tut weh.", exampleBn:"আমার পা ব্যথা করছে।" },
  { id:"a1-552", level:"A1", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Doktor", article:"der", plural:"die Doktoren", meaning:"ডাক্তার", example:"Der Doktor ist hier.", exampleBn:"ডাক্তার এখানে আছে।" },
  { id:"a1-553", level:"A1", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Fieber", article:"das", plural:"die Fieber", meaning:"জ্বর", example:"Das ist das Fieber.", exampleBn:"এটা জ্বর।" },
  { id:"a1-554", level:"A1", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Fuß", article:"der", plural:"die Füße", meaning:"পায়ের পাতা", example:"Mein Fuß ist kalt.", exampleBn:"আমার পায়ের পাতা ঠান্ডা।" },
  { id:"a1-555", level:"A1", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Haar", article:"das", plural:"die Haare", meaning:"চু ল", example:"Sie hat lange Haare.", exampleBn:"তার লম্বা চুল আছে।" },
  { id:"a1-556", level:"A1", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Hand", article:"die", plural:"die Hände", meaning:"হাত", example:"Wasch deine Hände!", exampleBn:"তোমার হাত ধোও!" },
  { id:"a1-557", level:"A1", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Kopf", article:"der", plural:"die Köpfe", meaning:"মাথা", example:"Mein Kopf tut weh.", exampleBn:"আমার মাথা ব্যথা করছে।" },
  { id:"a1-558", level:"A1", topic:"Körper und Gesundheit", type:"other", label:"adjective", word:"krank", meaning:"অসুস্থ", example:"Sie ist heute krank.", exampleBn:"সে আজ অসুস্থ।" },
  { id:"a1-559", level:"A1", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Mund", article:"der", plural:"die Münder", meaning:"মুখ, মুখগহ্বর", example:"Öffne den Mund, bitte!", exampleBn:"দয়া করে মুখ খোলো!" },
  // Kleidung
  { id:"a1-560", level:"A1", topic:"Kleidung", type:"noun", label:"noun", word:"Jacke", article:"die", plural:"die Jacken", meaning:"জ্যাকেট", example:"Ich trage eine Jacke.", exampleBn:"আমি একটি জ্যাকেট পরি।" },
  { id:"a1-561", level:"A1", topic:"Kleidung", type:"noun", label:"noun", word:"Kleidung", article:"die", plural:"—", meaning:"পোশাক, কাপড়চোপড়", example:"Ich kaufe Kleidung im Geschäft.", exampleBn:"আমি দোকানে জামাকাপড় কিনি।" },
  { id:"a1-562", level:"A1", topic:"Kleidung", type:"noun", label:"noun", word:"Schuh", article:"der", plural:"die Schuhe", meaning:"জুতো", example:"Die Schuhe sind neu.", exampleBn:"জুতাগুলো নতুন।" },
  // Freizeit
  { id:"a1-563", level:"A1", topic:"Freizeit", type:"noun", label:"noun", word:"Disco", article:"die", plural:"die Discos", meaning:"ডিসকো, ক্লাব", example:"Das ist die Disco.", exampleBn:"এটা ডিসকো।" },
  { id:"a1-564", level:"A1", topic:"Freizeit", type:"noun", label:"noun", word:"Feier", article:"die", plural:"die Feiern", meaning:"উৎসব", example:"Ich sehe die Feier.", exampleBn:"আমি উৎসব দেখছি।" },
  { id:"a1-565", level:"A1", topic:"Freizeit", type:"noun", label:"noun", word:"Feierabend", article:"der", plural:"die Feierabende", meaning:"কাজ শেষের অবসর", example:"Ich brauche den Feierabend.", exampleBn:"আমার কাজ শেষের অবসর দরকার।" },
  { id:"a1-566", level:"A1", topic:"Freizeit", type:"verb", label:"verb", word:"feiern", meaning:"উদযাপন করা", example:"Du musst feiern.", exampleBn:"তোমাকে উদযাপন করা হবে।" },
  { id:"a1-567", level:"A1", topic:"Freizeit", type:"noun", label:"noun", word:"Feiertag", article:"der", plural:"die Feiertage", meaning:"সরকারি ছুটির দিন", example:"Ich brauche den Feiertag.", exampleBn:"আমার সরকারি ছুটির দিন দরকার।" },
  { id:"a1-568", level:"A1", topic:"Freizeit", type:"noun", label:"noun", word:"Freizeit", article:"die", plural:"—", meaning:"অবসর সময়", example:"Ich brauche die Freizeit.", exampleBn:"আমার অবসর সময় দরকার।" },
  { id:"a1-569", level:"A1", topic:"Freizeit", type:"noun", label:"noun", word:"Fußball", article:"der", plural:"die Fußbälle", meaning:"ফু টবল", example:"Wir spielen heute Fußball.", exampleBn:"আমরা আজ ফুটবল খেলি।" },
  { id:"a1-570", level:"A1", topic:"Freizeit", type:"noun", label:"noun", word:"Hobby", article:"das", plural:"die Hobbys", meaning:"শখ", example:"Mein Hobby ist Musik.", exampleBn:"আমার শখ সংগীত।" },
  { id:"a1-571", level:"A1", topic:"Freizeit", type:"verb", label:"verb", word:"laufen", meaning:"হাঁটা, দৌড়ানো", example:"Ich laufe jeden Tag.", exampleBn:"আমি প্রতিদিন দৌড়াই।" },
  { id:"a1-572", level:"A1", topic:"Freizeit", type:"noun", label:"noun", word:"Party", article:"die", plural:"die Partys", meaning:"পার্টি , উৎসব", example:"Die Party ist am Samstag.", exampleBn:"পার্টিটি শনিবারে।" },
  { id:"a1-573", level:"A1", topic:"Freizeit", type:"noun", label:"noun", word:"Schwimmbad", article:"das", plural:"die Schwimmbäder", meaning:"সুইমিং পুল", example:"Ich sehe das Schwimmbad.", exampleBn:"আমি সুইমিং পুল দেখছি।" },
  { id:"a1-574", level:"A1", topic:"Freizeit", type:"verb", label:"verb", word:"spielen", meaning:"খেলাধুলা করা", example:"Die Kinder spielen im Park.", exampleBn:"শিশুরা পার্কে খেলছে।" },
  { id:"a1-575", level:"A1", topic:"Freizeit", type:"noun", label:"noun", word:"Sport", article:"der", plural:"—", meaning:"খেলাধুলা, ব্যায়াম", example:"Sport ist gesund.", exampleBn:"খেলাধুলা স্বাস্থ্যকর।" },
  { id:"a1-576", level:"A1", topic:"Freizeit", type:"verb", label:"verb", word:"tanzen", meaning:"নাচা", example:"Sie tanzt sehr gut.", exampleBn:"সে খুব ভালো নাচে।" },
  { id:"a1-577", level:"A1", topic:"Freizeit", type:"noun", label:"noun", word:"Verein", article:"der", plural:"die Vereine", meaning:"ক্লাব, সমিতি, সংঘ", example:"Der Verein ist hier.", exampleBn:"ক্লাব এখানে আছে।" },
  // Reisen
  { id:"a1-578", level:"A1", topic:"Reisen", type:"other", label:"adjective", word:"deutsch", meaning:"জার্মান (ভাষা/বিশেষণ)", example:"Das ist deutsch.", exampleBn:"এটা জার্মান (ভাষা।" },
  { id:"a1-579", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Deutsche", article:"der", plural:"die Deutschen", meaning:"জার্মান নাগরিক (পুরুষ)", example:"Ich brauche den Deutsche.", exampleBn:"আমার জার্মান নাগরিক (পুরুষ) দরকার।" },
  { id:"a1-580", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Deutsche", article:"die", plural:"die Deutschen", meaning:"জার্মান নাগরিক (নারী)", example:"Ich brauche die Deutsche.", exampleBn:"আমার জার্মান নাগরিক (নারী) দরকার।" },
  { id:"a1-581", level:"A1", topic:"Reisen", type:"other", label:"adverb", word:"Deutschland", meaning:"জার্মানি", example:"Ich lerne das Wort „Deutschland“.", exampleBn:"আমি “Deutschland” শব্দটা শিখছি।" },
  { id:"a1-582", level:"A1", topic:"Reisen", type:"other", label:"adverb", word:"Europa", meaning:"ইউরোপ", example:"Das Wort „Europa“ ist wichtig.", exampleBn:"“Europa” শব্দটা গুরুত্বপূর্ণ।" },
  { id:"a1-583", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Europäer", article:"der", plural:"die Europäer", meaning:"ইউরোপীয় নাগরিক", example:"Das ist der Europäer.", exampleBn:"এটা ইউরোপীয় নাগরিক।" },
  { id:"a1-584", level:"A1", topic:"Reisen", type:"other", label:"adjective", word:"europäisch", meaning:"ইউরোপীয়", example:"Das ist europäisch.", exampleBn:"এটা ইউরোপীয়।" },
  { id:"a1-585", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Finne", article:"der", plural:"die Finnen", meaning:"ফিনিশ ব্যক্তি (পুরুষ)", example:"Das ist der Finne.", exampleBn:"এটা ফিনিশ ব্যক্তি (পুরুষ)।" },
  { id:"a1-586", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Finnin", article:"die", plural:"die Finninnen", meaning:"ফিনিশ ব্যক্তি (নারী)", example:"Ich brauche die Finnin.", exampleBn:"আমার ফিনিশ ব্যক্তি (নারী) দরকার।" },
  { id:"a1-587", level:"A1", topic:"Reisen", type:"other", label:"adjective", word:"finnisch", meaning:"ফিনিশ (ভাষা/বিশেষণ)", example:"Das ist finnisch.", exampleBn:"এটা ফিনিশ (ভাষা।" },
  { id:"a1-588", level:"A1", topic:"Reisen", type:"other", label:"adverb", word:"Finnland", meaning:"ফিনল্যান্ড", example:"Ich lerne das Wort „Finnland“.", exampleBn:"আমি “Finnland” শব্দটা শিখছি।" },
  { id:"a1-589", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Mexikaner", article:"der", plural:"die Mexikaner", meaning:"মেক্সিকান ব্যক্তি (পুরুষ)", example:"Das ist der Mexikaner.", exampleBn:"এটা মেক্সিকান ব্যক্তি (পুরুষ)।" },
  { id:"a1-590", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Mexikanerin", article:"die", plural:"die Mexikanerinnen", meaning:"মেক্সিকান ব্যক্তি (নারী)", example:"Das ist die Mexikanerin.", exampleBn:"এটা মেক্সিকান ব্যক্তি (নারী)।" },
  { id:"a1-591", level:"A1", topic:"Reisen", type:"other", label:"adjective", word:"mexikanisch", meaning:"মেক্সিকান (বিশেষণ)", example:"Das ist mexikanisch.", exampleBn:"এটা মেক্সিকান (বিশেষণ)।" },
  { id:"a1-592", level:"A1", topic:"Reisen", type:"other", label:"adverb", word:"Mexiko", meaning:"মেক্সিকো", example:"Ich lerne das Wort „Mexiko“.", exampleBn:"আমি “Mexiko” শব্দটা শিখছি।" },
  { id:"a1-593", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Sommer", article:"der", plural:"die Sommer", meaning:"গ্রীষ্মকাল", example:"Im Sommer ist es warm.", exampleBn:"গ্রীষ্মকালে গরম থাকে।" },
  { id:"a1-594", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Türke", article:"der", plural:"die Türken", meaning:"তুর্কি নাগরিক (পুরুষ)", example:"Der Türke ist hier.", exampleBn:"তুর্কি নাগরিক (পুরুষ) এখানে আছে।" },
  { id:"a1-595", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Türkei", article:"die", plural:"—", meaning:"তুরস্ক", example:"Die Türkei ist hier.", exampleBn:"তুরস্ক এখানে আছে।" },
  { id:"a1-596", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Türkin", article:"die", plural:"die Türkinnen", meaning:"তুর্কি নাগরিক (নারী)", example:"Ich sehe die Türkin.", exampleBn:"আমি তুর্কি নাগরিক (নারী) দেখছি।" },
  { id:"a1-597", level:"A1", topic:"Reisen", type:"other", label:"adjective", word:"türkisch", meaning:"তুর্কি (ভাষা/বিশেষণ)", example:"Das ist türkisch.", exampleBn:"এটা তুর্কি (ভাষা।" },
  { id:"a1-598", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Winter", article:"der", plural:"die Winter", meaning:"শীতকাল", example:"Im Winter ist es kalt.", exampleBn:"শীতকালে ঠান্ডা থাকে।" },
  { id:"a1-599", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Ausflug", article:"der", plural:"die Ausflüge", meaning:"বনভোজন, ভ্রমণ", example:"Der Ausflug ist am Sonntag.", exampleBn:"একদিনের বেড়ানো রবিবারে।" },
  { id:"a1-600", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Ausland", article:"das", plural:"—", meaning:"বিদেশ", example:"Ich brauche das Ausland.", exampleBn:"আমার বিদেশ দরকার।" },
  { id:"a1-601", level:"A1", topic:"Reisen", type:"other", label:"adjective", word:"ausländisch", meaning:"বিদেশী (বিশেষণ)", example:"Das ist ausländisch.", exampleBn:"এটা বিদেশী (বিশেষণ)।" },
  { id:"a1-602", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Dorf", article:"das", plural:"die Dörfer", meaning:"গ্রাম (Dorf)", example:"Das Dorf ist ruhig.", exampleBn:"গ্রামটা শান্ত।" },
  { id:"a1-603", level:"A1", topic:"Reisen", type:"verb", label:"verb", word:"fliegen", meaning:"উড়ে যাওয়া, বিমানে ভ্রমণ করা", example:"Wir fliegen nach Dhaka.", exampleBn:"আমরা বিমানে ঢাকায় যাচ্ছি।" },
  { id:"a1-604", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Flughafen", article:"der", plural:"die Flughäfen", meaning:"বিমানবন্দর", example:"Der Flughafen ist weit.", exampleBn:"বিমানবন্দরটা দূরে।" },
  { id:"a1-605", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Flugzeug", article:"das", plural:"die Flugzeuge", meaning:"উড়োজাহাজ, বিমান", example:"Das Flugzeug fliegt nach Berlin.", exampleBn:"বিমানটা বার্লিনে উড়ে যাচ্ছে।" },
  { id:"a1-606", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Foto", article:"das", plural:"die Fotos", meaning:"ছবি, ফটোগ্রাফ", example:"Das Foto ist schön.", exampleBn:"তোলা ছবিটা সুন্দর।" },
  { id:"a1-607", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Frühstück", article:"das", plural:"die Frühstücke", meaning:"সকালের নাশতা", example:"Das Frühstück ist um sieben.", exampleBn:"সকালের নাশতা সাতটায়।" },
  { id:"a1-608", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Gepäck", article:"das", plural:"—", meaning:"মালামাল, লাগেজ", example:"Mein Gepäck ist hier.", exampleBn:"আমার লাগেজ এখানে আছে।" },
  { id:"a1-609", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Hotel", article:"das", plural:"die Hotels", meaning:"হোটেল", example:"Das Hotel ist am Meer.", exampleBn:"হোটেলটা সাগরের পাশে।" },
  { id:"a1-610", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Karte", article:"die", plural:"die Karten", meaning:"পোস্টকার্ড , তাস, মেনু", example:"Die Karte ist im Rucksack.", exampleBn:"মানচিত্রটা পিঠের ব্যাগে আছে।" },
  { id:"a1-611", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Koffer", article:"der", plural:"die Koffer", meaning:"স্যুটকেস", example:"Mein Koffer ist schwer.", exampleBn:"আমার স্যুটকেসটা ভারী।" },
  { id:"a1-612", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Meer", article:"das", plural:"die Meere", meaning:"সমুদ্র, সাগর", example:"Das Meer ist blau.", exampleBn:"সাগরটা নীল।" },
  { id:"a1-613", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Reise", article:"die", plural:"die Reisen", meaning:"ভ্রমণ, সফর", example:"Die Reise ist lang.", exampleBn:"ভ্রমণটা দীর্ঘ।" },
  { id:"a1-614", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Reisebüro", article:"das", plural:"die Reisebüros", meaning:"ট্রাভেল এজেন্সি", example:"Ich sehe das Reisebüro.", exampleBn:"আমি ট্রাভেল এজেন্সি দেখছি।" },
  { id:"a1-615", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Reiseführer", article:"der", plural:"die Reiseführer", meaning:"ট্যুর গাইড / ভ্রমণ নির্দে শিকা বই", example:"Der Reiseführer ist hier.", exampleBn:"ট্যুর গাইড এখানে আছে।" },
  { id:"a1-616", level:"A1", topic:"Reisen", type:"verb", label:"verb", word:"reisen", meaning:"ভ্রমণ করা", example:"Ich reise gern.", exampleBn:"আমি ভ্রমণ করতে পছন্দ করি।" },
  { id:"a1-617", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Rezeption", article:"die", plural:"die Rezeptionen", meaning:"রিসেপশন, অভ্যর্থনা", example:"Die Rezeption ist offen.", exampleBn:"হোটেলের অভ্যর্থনা ডেস্ক খোলা আছে।" },
  { id:"a1-618", level:"A1", topic:"Reisen", type:"verb", label:"verb", word:"schwimmen", meaning:"সাঁতার কাটা", example:"Ich schwimme im Meer.", exampleBn:"আমি সাগরে সাঁতার কাটছি।" },
  { id:"a1-619", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"See", article:"der", plural:"die Seen", meaning:"হ্রদ, লেক", example:"Der See ist ruhig.", exampleBn:"হ্রদটা শান্ত।" },
  { id:"a1-620", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Sehenswürdigkeit", article:"die", plural:"die Sehenswürdigkeiten", meaning:"দর্শনীয় স্থান", example:"Die Sehenswürdigkeit ist bekannt.", exampleBn:"দর্শনীয় স্থানটা পরিচিত।" },
  { id:"a1-621", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Sonne", article:"die", plural:"die Sonnen", meaning:"সূর্য", example:"Die Sonne scheint heute.", exampleBn:"আজ রোদ উঠেছে।" },
  { id:"a1-622", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Tasche", article:"die", plural:"die Taschen", meaning:"ব্যাগ, পকেট", example:"Die Tasche ist klein.", exampleBn:"ব্যাগটা ছোট।" },
  { id:"a1-623", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Ticket", article:"das", plural:"die Tickets", meaning:"টিকিট", example:"Das Ticket ist teuer.", exampleBn:"টিকিটটা দামি।" },
  { id:"a1-624", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Urlaub", article:"der", plural:"die Urlaube", meaning:"ছুটি", example:"Ich mache Urlaub in Italien.", exampleBn:"আমি ইতালিতে ছুটিকালীন অবকাশ কাটাচ্ছি।" },
  { id:"a1-625", level:"A1", topic:"Reisen", type:"verb", label:"verb", word:"wandern", meaning:"পাহাড়ে বা প্রকৃ তিতে হাঁটা (হাইকিং )", example:"Wir wandern im Wald.", exampleBn:"আমরা বনে হেঁটে বেড়াচ্ছি।" },
  { id:"a1-626", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Welt", article:"die", plural:"die Welten", meaning:"পৃথিবী, বিশ্ব", example:"Ich sehe die Welt.", exampleBn:"আমি পৃথিবী দেখছি।" },
  { id:"a1-627", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Wind", article:"der", plural:"die Winde", meaning:"বাতাস, বায়ু", example:"Der Wind ist kalt.", exampleBn:"বাতাস ঠান্ডা।" },
  { id:"a1-628", level:"A1", topic:"Reisen", type:"verb", label:"verb", word:"übernachten", meaning:"রাত্রিযাপন করা", example:"Er will übernachten.", exampleBn:"সে রাত্রিযাপন করা চায়।" },
  // Kommunikation
  { id:"a1-629", level:"A1", topic:"Kommunikation", type:"noun", label:"noun", word:"Anrede", article:"die", plural:"die Anreden", meaning:"সম্বোধন (চিঠির শুরুতে)", example:"Ich brauche die Anrede.", exampleBn:"আমার সম্বোধন (চিঠির শুরুতে) দরকার।" },
  { id:"a1-630", level:"A1", topic:"Kommunikation", type:"noun", label:"noun", word:"Anruf", article:"der", plural:"die Anrufe", meaning:"ফোন কল", example:"Ich warte auf einen Anruf.", exampleBn:"আমি একটি ফোন কলের জন্য অপেক্ষা করছি।" },
  { id:"a1-631", level:"A1", topic:"Kommunikation", type:"noun", label:"noun", word:"Anrufbeantworter", article:"der", plural:"die Anrufbeantworter", meaning:"অ্যানসারিং মেশিন", example:"Das ist der Anrufbeantworter.", exampleBn:"এটা অ্যানসারিং মেশিন।" },
  { id:"a1-632", level:"A1", topic:"Kommunikation", type:"verb", label:"verb", word:"anrufen", meaning:"ফোন করা", example:"Ich rufe dich morgen an.", exampleBn:"আমি আগামীকাল তোমাকে ফোন করব।" },
  { id:"a1-633", level:"A1", topic:"Kommunikation", type:"noun", label:"noun", word:"Ansage", article:"die", plural:"die Ansagen", meaning:"ঘোষণা (মাইকে)", example:"Die Ansage ist hier.", exampleBn:"ঘোষণা (মাইকে) এখানে আছে।" },
  { id:"a1-634", level:"A1", topic:"Kommunikation", type:"noun", label:"noun", word:"Anzeige", article:"die", plural:"die Anzeigen", meaning:"বিজ্ঞাপন", example:"Die Anzeige ist hier.", exampleBn:"বিজ্ঞাপন এখানে আছে।" },
  { id:"a1-635", level:"A1", topic:"Kommunikation", type:"noun", label:"noun", word:"Auskunft", article:"die", plural:"die Auskünfte", meaning:"তথ্য, অনুসন্ধান কেন্দ্র", example:"Ich sehe die Auskunft.", exampleBn:"আমি তথ্য দেখছি।" },
  { id:"a1-636", level:"A1", topic:"Kommunikation", type:"noun", label:"noun", word:"Brief", article:"der", plural:"die Briefe", meaning:"চিঠি", example:"Der Brief ist für dich.", exampleBn:"চিঠিটি তোমার জন্য।" },
  { id:"a1-637", level:"A1", topic:"Kommunikation", type:"noun", label:"noun", word:"Briefmarke", article:"die", plural:"die Briefmarken", meaning:"ডাকটিকিট", example:"Ich brauche eine Briefmarke.", exampleBn:"আমার একটি ডাকটিকিট দরকার।" },
  { id:"a1-638", level:"A1", topic:"Kommunikation", type:"noun", label:"noun", word:"Computer", article:"der", plural:"die Computer", meaning:"কম্পিউটার", example:"Ich arbeite am Computer.", exampleBn:"আমি কম্পিউটারে কাজ করি।" },
  { id:"a1-639", level:"A1", topic:"Kommunikation", type:"verb", label:"verb", word:"drucken", meaning:"প্রিন্ট করা, ছাপানো", example:"Ich drucke das Papier.", exampleBn:"আমি কাগজটি প্রিন্ট করছি।" },
  { id:"a1-640", level:"A1", topic:"Kommunikation", type:"noun", label:"noun", word:"Drucker", article:"der", plural:"die Drucker", meaning:"প্রিন্টার", example:"Der Drucker ist im Büro.", exampleBn:"প্রিন্টারটি অফিসে আছে।" },
  { id:"a1-641", level:"A1", topic:"Kommunikation", type:"verb", label:"verb", word:"drücken", meaning:"চাপ দেওয়া, বোতাম টেপা", example:"Ich drucke das Papier.", exampleBn:"আমি কাগজটি প্রিন্ট করছি।" },
  { id:"a1-642", level:"A1", topic:"Kommunikation", type:"noun", label:"noun", word:"Durchsage", article:"die", plural:"die Durchsagen", meaning:"মাইকের ঘোষণা", example:"Ich brauche die Durchsage.", exampleBn:"আমার মাইকের ঘোষণা দরকার।" },
  { id:"a1-643", level:"A1", topic:"Kommunikation", type:"noun", label:"noun", word:"Empfänger", article:"der", plural:"die Empfänger", meaning:"প্রাপক (চিঠি/পার্সেল যার কাছে পাঠানো হয়েছে)", example:"Das ist der Empfänger.", exampleBn:"এটা প্রাপক (চিঠি।" },
  { id:"a1-644", level:"A1", topic:"Kommunikation", type:"verb", label:"verb", word:"erzählen", meaning:"বলা, গল্প বা ঘটনা শোনানো", example:"Wir können erzählen.", exampleBn:"আমরা বলা পারি।" },
  { id:"a1-645", level:"A1", topic:"Kommunikation", type:"noun", label:"noun", word:"Fax", article:"das", plural:"die Faxe", meaning:"ফ্যাক্স", example:"Ich brauche das Fax.", exampleBn:"আমার ফ্যাক্স দরকার।" },
  { id:"a1-646", level:"A1", topic:"Kommunikation", type:"noun", label:"noun", word:"Film", article:"der", plural:"die Filme", meaning:"চলচ্চিত্র, সিনেমা", example:"Der Film ist sehr gut.", exampleBn:"সিনেমাটি খুব ভালো।" },
  { id:"a1-647", level:"A1", topic:"Kommunikation", type:"verb", label:"verb", word:"fragen", meaning:"জিজ্ঞেস করা", example:"Ich frage den Lehrer.", exampleBn:"আমি শিক্ষককে জিজ্ঞাসা করি।" },
  { id:"a1-648", level:"A1", topic:"Kommunikation", type:"noun", label:"noun", word:"Gespräch", article:"das", plural:"die Gespräche", meaning:"কথোপকথন, আলোচনা", example:"Das Gespräch war interessant.", exampleBn:"কথোপকথনটি আকর্ষণীয় ছিল।" },
  { id:"a1-649", level:"A1", topic:"Kommunikation", type:"noun", label:"noun", word:"Handy", article:"das", plural:"die Handys", meaning:"মোবাইল ফোন", example:"Mein Handy ist neu.", exampleBn:"আমার মোবাইল ফোনটি নতুন।" },
  { id:"a1-650", level:"A1", topic:"Kommunikation", type:"noun", label:"noun", word:"Information", article:"die", plural:"die Informationen", meaning:"তথ্য, তথ্যকেন্দ্র", example:"Ich brauche die Information.", exampleBn:"আমার তথ্য দরকার।" },
  { id:"a1-651", level:"A1", topic:"Kommunikation", type:"noun", label:"noun", word:"Internet", article:"das", plural:"—", meaning:"ইন্টারনেট", example:"Ich lerne Deutsch im Internet.", exampleBn:"আমি ইন্টারনেটে জার্মান শিখি।" },
  { id:"a1-652", level:"A1", topic:"Kommunikation", type:"noun", label:"noun", word:"Lied", article:"das", plural:"die Lieder", meaning:"গান", example:"Das Lied ist schön.", exampleBn:"গানটি সুন্দর।" },
  { id:"a1-653", level:"A1", topic:"Kommunikation", type:"verb", label:"verb", word:"sagen", meaning:"বলা", example:"Du musst sagen.", exampleBn:"তোমাকে বলা হবে।" },
  { id:"a1-654", level:"A1", topic:"Kommunikation", type:"verb", label:"verb", word:"schicken", meaning:"পাঠানো", example:"Ich schicke dir eine Nachricht.", exampleBn:"আমি তোমাকে একটি বার্তা পাঠাচ্ছি।" },
  { id:"a1-655", level:"A1", topic:"Kommunikation", type:"verb", label:"verb", word:"schließen", meaning:"বন্ধ করা", example:"Schließe bitte das Fenster auf dem Bildschirm.", exampleBn:"অনুগ্রহ করে স্ক্রিনের উইন্ডোটি বন্ধ করো।" },
  { id:"a1-656", level:"A1", topic:"Kommunikation", type:"verb", label:"verb", word:"sprechen", meaning:"কথা বলা", example:"Sie spricht Deutsch.", exampleBn:"সে জার্মান বলে।" },
  { id:"a1-657", level:"A1", topic:"Kommunikation", type:"noun", label:"noun", word:"Telefon", article:"das", plural:"die Telefone", meaning:"টেলিফোন", example:"Das Telefon klingelt.", exampleBn:"টেলিফোন বাজছে।" },
  { id:"a1-658", level:"A1", topic:"Kommunikation", type:"verb", label:"verb", word:"telefonieren", meaning:"ফোনে কথা বলা", example:"Sie telefoniert mit ihrer Mutter.", exampleBn:"সে তার মায়ের সঙ্গে ফোনে কথা বলছে।" },
  { id:"a1-659", level:"A1", topic:"Kommunikation", type:"noun", label:"noun", word:"Vorwahl", article:"die", plural:"die Vorwahlen", meaning:"এরিয়া কোড (টেলিফোন)", example:"Wo ist die Vorwahl?", exampleBn:"এরিয়া কোড (টেলিফোন) কোথায়?" },
  { id:"a1-660", level:"A1", topic:"Kommunikation", type:"noun", label:"noun", word:"Zeitung", article:"die", plural:"die Zeitungen", meaning:"সংবাদপত্র, পত্রিকা", example:"Er liest jeden Morgen die Zeitung.", exampleBn:"সে প্রতিদিন সকালে সংবাদপত্র পড়ে।" },
  // Eigenschaften
  { id:"a1-661", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"blau", meaning:"নীল", example:"Der Himmel ist blau.", exampleBn:"আকাশ নীল।" },
  { id:"a1-662", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"braun", meaning:"বাদামী", example:"Das ist braun.", exampleBn:"এটা বাদামী।" },
  { id:"a1-663", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"gelb", meaning:"হলুদ", example:"Die Banane ist gelb.", exampleBn:"কলাটি হলুদ।" },
  { id:"a1-664", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"grau", meaning:"ধূসর", example:"Das ist grau.", exampleBn:"এটা ধূসর।" },
  { id:"a1-665", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"grün", meaning:"সবুজ", example:"Der Baum ist grün.", exampleBn:"গাছটি সবুজ।" },
  { id:"a1-666", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"rot", meaning:"লাল", example:"Die Blume ist rot.", exampleBn:"ফুলটি লাল।" },
  { id:"a1-667", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"schwarz", meaning:"কালো", example:"Die Tasche ist schwarz.", exampleBn:"ব্যাগটি কালো।" },
  { id:"a1-668", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"weiß", meaning:"সাদা", example:"Das Papier ist weiß.", exampleBn:"কাগজটি সাদা।" },
  { id:"a1-669", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"alt", meaning:"পুরানো, বয়স্ক", example:"Der Mann ist alt.", exampleBn:"লোকটা বয়স্ক।" },
  { id:"a1-670", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"automatisch", meaning:"স্বয়ংক্রিয়", example:"Das ist automatisch.", exampleBn:"এটা স্বয়ংক্রিয়।" },
  { id:"a1-671", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"bekannt", meaning:"পরিচিত, বিখ্যাত", example:"Das ist bekannt.", exampleBn:"এটা পরিচিত।" },
  { id:"a1-672", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"besetzt", meaning:"দখলকৃ ত, ব্যস্ত (ফোন/সিট)", example:"Das ist besetzt.", exampleBn:"এটা দখলকৃ ত।" },
  { id:"a1-673", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"besser", meaning:"আরও ভালো", example:"Das ist besser.", exampleBn:"এটা আরও ভালো।" },
  { id:"a1-674", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"breit", meaning:"প্রশস্ত, চওড়া", example:"Das ist breit.", exampleBn:"এটা প্রশস্ত।" },
  { id:"a1-675", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"böse", meaning:"রাগান্বিত, ক্ষু ব্ধ", example:"Das ist böse.", exampleBn:"এটা রাগান্বিত।" },
  { id:"a1-676", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"circa", meaning:"প্রায়, আনুমানিক", example:"Das ist circa.", exampleBn:"এটা প্রায়।" },
  { id:"a1-677", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"eilig", meaning:"তাড়াহুড়ো, জরুরি", example:"Das ist eilig.", exampleBn:"এটা তাড়াহুড়ো।" },
  { id:"a1-678", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"einfach", meaning:"সহজ, সাধারণ / একমুখী টিকিট", example:"Die Aufgabe ist einfach.", exampleBn:"কাজটি সহজ।" },
  { id:"a1-679", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"falsch", meaning:"ভু ল, অসত্য", example:"Die Antwort ist falsch.", exampleBn:"উত্তরটি ভুল।" },
  { id:"a1-680", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"fertig", meaning:"প্রস্তুত, সম্পন্ন", example:"Das ist fertig.", exampleBn:"এটা প্রস্তুত।" },
  { id:"a1-681", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"frei", meaning:"খালি, মুক্ত", example:"Das ist frei.", exampleBn:"এটা খালি।" },
  { id:"a1-682", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"fremd", meaning:"অচেনা, অপরিচিত", example:"Das ist fremd.", exampleBn:"এটা অচেনা।" },
  { id:"a1-683", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"glücklich", meaning:"সুখী, আনন্দিত", example:"Ich bin heute glücklich.", exampleBn:"আমি আজ সুখী।" },
  { id:"a1-684", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"groß", meaning:"বড়, দীর্ঘকায়", example:"Das Haus ist groß.", exampleBn:"বাড়িটা বড়।" },
  { id:"a1-685", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"gut", meaning:"ভালো, উত্তম", example:"Das ist gut.", exampleBn:"এটা ভালো।" },
  { id:"a1-686", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"hell", meaning:"উজ্জ্বল, ফর্সা, আলোকিত", example:"Das ist hell.", exampleBn:"এটা উজ্জ্বল।" },
  { id:"a1-687", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"hoch", meaning:"উঁ চু", example:"Das ist hoch.", exampleBn:"এটা উঁ চু।" },
  { id:"a1-688", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"international", meaning:"আন্তর্জাতিক", example:"Das ist international.", exampleBn:"এটা আন্তর্জাতিক।" },
  { id:"a1-689", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"jung", meaning:"তরুণ, যুবক, অল্পবয়সী", example:"Meine Schwester ist jung.", exampleBn:"আমার বোন তরুণী।" },
  { id:"a1-690", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"kaputt", meaning:"ভাঙা, নষ্ট", example:"Das ist kaputt.", exampleBn:"এটা ভাঙা।" },
  { id:"a1-691", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"klar", meaning:"পরিষ্কার, অবশ্যই", example:"Das ist klar.", exampleBn:"এটা পরিষ্কার।" },
  { id:"a1-692", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"klein", meaning:"ছোট", example:"Das Zimmer ist klein.", exampleBn:"ঘরটা ছোট।" },
  { id:"a1-693", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"kulturell", meaning:"সাং স্কৃ তিক", example:"Das ist kulturell.", exampleBn:"এটা সাং স্কৃ তিক।" },
  { id:"a1-694", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"kurz", meaning:"ছোট, খাটো, সংক্ষিপ্ত", example:"Das ist kurz.", exampleBn:"এটা ছোট।" },
  { id:"a1-695", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"lang", meaning:"লম্বা, দীর্ঘ", example:"Das ist lang.", exampleBn:"এটা লম্বা।" },
  { id:"a1-696", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"langsam", meaning:"আস্তে, ধীরে ধীরে", example:"Bitte sprechen Sie langsam.", exampleBn:"দয়া করে ধীরে কথা বলুন।" },
  { id:"a1-697", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"laut", meaning:"উচ্চস্বরে, জোরালো শব্দ", example:"Das ist laut.", exampleBn:"এটা উচ্চস্বরে।" },
  { id:"a1-698", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"leicht", meaning:"হালকা, সহজ", example:"Die Tasche ist leicht.", exampleBn:"ব্যাগটি হালকা।" },
  { id:"a1-699", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"lieb-", meaning:"প্রিয় (চিঠির সম্বোধনে)", example:"Das ist lieb-.", exampleBn:"এটা প্রিয় (চিঠির সম্বোধনে)।" },
  { id:"a1-700", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"lustig", meaning:"মজার, হাস্যোজ্জ্বল", example:"Das ist lustig.", exampleBn:"এটা মজার।" },
  { id:"a1-701", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"männlich", meaning:"পুরুষবাচক, পুরুষ", example:"Das ist männlich.", exampleBn:"এটা পুরুষবাচক।" },
  { id:"a1-702", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"möglich", meaning:"সম্ভব", example:"Das ist möglich.", exampleBn:"এটা সম্ভব।" },
  { id:"a1-703", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"müde", meaning:"ক্লান্ত", example:"Ich bin müde.", exampleBn:"আমি ক্লান্ত।" },
  { id:"a1-704", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"neu", meaning:"নতুন", example:"Das Buch ist neu.", exampleBn:"বইটা নতুন।" },
  { id:"a1-705", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"normal", meaning:"স্বাভাবিক, সাধারণ", example:"Das ist normal.", exampleBn:"এটা স্বাভাবিক।" },
  { id:"a1-706", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"richtig", meaning:"সঠিক, ঠিক", example:"Die Antwort ist richtig.", exampleBn:"উত্তরটি সঠিক।" },
  { id:"a1-707", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"ruhig", meaning:"শান্ত, নিরিবিলি", example:"Das ist ruhig.", exampleBn:"এটা শান্ত।" },
  { id:"a1-708", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"schnell", meaning:"দ্রুত, তাড়াতাড়ি", example:"Der Zug ist schnell.", exampleBn:"ট্রেনটি দ্রুতগামী।" },
  { id:"a1-709", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"schwer", meaning:"ভারী, কঠিন", example:"Der Koffer ist schwer.", exampleBn:"স্যুটকেসটি ভারী।" },
  { id:"a1-710", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"schön", meaning:"সুন্দর, মনোরম", example:"Die Stadt ist schön.", exampleBn:"শহরটা সুন্দর।" },
  { id:"a1-711", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"selbstständig", meaning:"স্বাবলম্বী, ফ্রিল্যান্সার / নিজের ব্যবসা আছে এমন", example:"Das ist selbstständig.", exampleBn:"এটা স্বাবলম্বী।" },
  { id:"a1-712", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"tot", meaning:"মৃত", example:"Das ist tot.", exampleBn:"এটা মৃত।" },
  { id:"a1-713", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"verboten", meaning:"নিষিদ্ধ", example:"Das ist verboten.", exampleBn:"এটা নিষিদ্ধ।" },
  { id:"a1-714", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"weiblich", meaning:"নারীবাচক, মহিলা", example:"Das ist weiblich.", exampleBn:"এটা নারীবাচক।" },
  { id:"a1-715", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"wichtig", meaning:"গুরুত্বপূর্ণ", example:"Deutsch ist wichtig für mich.", exampleBn:"জার্মান আমার জন্য গুরুত্বপূর্ণ।" },
  { id:"a1-716", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"wunderbar", meaning:"চমৎকার, অসাধারণ", example:"Das ist wunderbar.", exampleBn:"এটা চমৎকার।" },
  { id:"a1-717", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"zufrieden", meaning:"সন্তুষ্ট", example:"Das ist zufrieden.", exampleBn:"এটা সন্তুষ্ট।" },
  // Verben
  { id:"a1-718", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"(sich) anmelden", meaning:"নিবন্ধন করা, নাম লেখানো", example:"Er will sich anmelden.", exampleBn:"সে নিবন্ধন করা চায়।" },
  { id:"a1-719", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"(sich) anziehen", meaning:"পোশাক পরা", example:"Du musst sich anziehen.", exampleBn:"তোমাকে পোশাক পরা হবে।" },
  { id:"a1-720", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"(sich) ausziehen", meaning:"পোশাক বা জুতো খোলা", example:"Wir können sich ausziehen.", exampleBn:"আমরা পোশাক বা জুতো খোলা পারি।" },
  { id:"a1-721", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"(sich) duschen", meaning:"শাওয়ার নেওয়া, গোসল করা", example:"Du musst sich duschen.", exampleBn:"তোমাকে শাওয়ার নেওয়া হবে।" },
  { id:"a1-722", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"(sich) freuen", meaning:"আনন্দিত হওয়া, অধীর আগ্রহে অপেক্ষা করা", example:"Du musst sich freuen.", exampleBn:"তোমাকে আনন্দিত হওয়া হবে।" },
  { id:"a1-723", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"(sich) treffen", meaning:"দেখা করা, সাক্ষাৎ হওয়া", example:"Er will sich treffen.", exampleBn:"সে দেখা করা চায়।" },
  { id:"a1-724", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"(sich) vorstellen", meaning:"নিজের পরিচয় দেওয়া, কল্পনা করা", example:"Wir können sich vorstellen.", exampleBn:"আমরা নিজের পরিচয় দেওয়া পারি।" },
  { id:"a1-725", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"(sich) waschen", meaning:"ধোয়া (হাত-মুখ বা কাপড় ধোয়া)", example:"Wir können sich waschen.", exampleBn:"আমরা ধোয়া (হাত-মুখ বা কাপড় ধোয়া) পারি।" },
  { id:"a1-726", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"abgeben", meaning:"জমা দেওয়া", example:"Du musst abgeben.", exampleBn:"তোমাকে জমা দেওয়া হবে।" },
  { id:"a1-727", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"abholen", meaning:"গিয়ে নিয়ে আসা / তু লে নেওয়া", example:"Er will abholen.", exampleBn:"সে গিয়ে নিয়ে আসা চায়।" },
  { id:"a1-728", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"an sein", meaning:"চালু থাকা, জ্বলে থাকা", example:"Er will an sein.", exampleBn:"সে চালু থাকা চায়।" },
  { id:"a1-729", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"anbieten", meaning:"প্রস্তাব দেওয়া, কিছু পরিবেশন করা", example:"Du musst anbieten.", exampleBn:"তোমাকে প্রস্তাব দেওয়া হবে।" },
  { id:"a1-730", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"anklicken", meaning:"ক্লিক করা (কম্পিউটার)", example:"Wir können anklicken.", exampleBn:"আমরা ক্লিক করা (কম্পিউটার) পারি।" },
  { id:"a1-731", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"ankreuzen", meaning:"টিক/ক্রস চিহ্ন দেওয়া", example:"Wir können ankreuzen.", exampleBn:"আমরা টিক পারি।" },
  { id:"a1-732", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"anmachen", meaning:"চালু করা, জ্বালানো (বাতি/টিভি)", example:"Wir können anmachen.", exampleBn:"আমরা চালু করা পারি।" },
  { id:"a1-733", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"auf sein", meaning:"খোলা থাকা", example:"Wir können auf sein.", exampleBn:"আমরা খোলা থাকা পারি।" },
  { id:"a1-734", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"aus sein", meaning:"বন্ধ থাকা / ছুটি বা শেষ হওয়া", example:"Du musst aus sein.", exampleBn:"তোমাকে বন্ধ থাকা হবে।" },
  { id:"a1-735", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"ausfüllen", meaning:"পূরণ করা (ফরম)", example:"Er will ausfüllen.", exampleBn:"সে পূরণ করা (ফরম) চায়।" },
  { id:"a1-736", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"ausmachen", meaning:"বন্ধ করা, নেভানো (বাতি/টিভি)", example:"Ich möchte ausmachen.", exampleBn:"আমি বন্ধ করা চাই।" },
  { id:"a1-737", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"aussehen", meaning:"দেখতে লাগা", example:"Du musst aussehen.", exampleBn:"তোমাকে দেখতে লাগা হবে।" },
  { id:"a1-738", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"baden", meaning:"গোসল করা, সাঁতার কাটা", example:"Wir können baden.", exampleBn:"আমরা গোসল করা পারি।" },
  { id:"a1-739", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"bedeuten", meaning:"অর্থ প্রকাশ করা, বোঝানো", example:"Wir können bedeuten.", exampleBn:"আমরা অর্থ প্রকাশ করা পারি।" },
  { id:"a1-740", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"beginnen", meaning:"শুরু করা, আরম্ভ হওয়া", example:"Der Kurs beginnt um neun Uhr.", exampleBn:"কোর্সটি নয়টায় শুরু হয়।" },
  { id:"a1-741", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"benutzen", meaning:"ব্যবহার করা", example:"Du musst benutzen.", exampleBn:"তোমাকে ব্যবহার করা হবে।" },
  { id:"a1-742", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"besichtigen", meaning:"দর্শনীয় স্থান ঘুরে দেখা", example:"Du musst besichtigen.", exampleBn:"তোমাকে দর্শনীয় স্থান ঘুরে দেখা হবে।" },
  { id:"a1-743", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"bisschen", meaning:"একটু, সামান্য", example:"Du musst bisschen.", exampleBn:"তোমাকে একটু হবে।" },
  { id:"a1-744", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"bitten", meaning:"অনুরোধ করা", example:"Wir können bitten.", exampleBn:"আমরা অনুরোধ করা পারি।" },
  { id:"a1-745", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"bleiben", meaning:"থাকা, অবস্থান করা", example:"Er will bleiben.", exampleBn:"সে থাকা চায়।" },
  { id:"a1-746", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"brauchen", meaning:"প্রয়োজন হওয়া", example:"Ich brauche Hilfe.", exampleBn:"আমার সাহায্য দরকার।" },
  { id:"a1-747", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"bringen", meaning:"নিয়ে আসা, নিয়ে যাওয়া", example:"Wir können bringen.", exampleBn:"আমরা নিয়ে আসা পারি।" },
  { id:"a1-748", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"daneben", meaning:"তার পাশে", example:"Er will daneben.", exampleBn:"সে তার পাশে চায়।" },
  { id:"a1-749", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"danken", meaning:"ধন্যবাদ জানানো", example:"Ich danke dir für die Hilfe.", exampleBn:"সাহায্যের জন্য তোমাকে ধন্যবাদ।" },
  { id:"a1-750", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"dauern", meaning:"সময় লাগা, স্থায়ী হওয়া", example:"Wir können dauern.", exampleBn:"আমরা সময় লাগা পারি।" },
  { id:"a1-751", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"draußen", meaning:"বাইরে", example:"Wir können draußen.", exampleBn:"আমরা বাইরে পারি।" },
  { id:"a1-752", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"dürfen", meaning:"অনুমতি থাকা / পারা", example:"Darf ich hier sitzen?", exampleBn:"আমি কি এখানে বসতে পারি?" },
  { id:"a1-753", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"einladen", meaning:"আমন্ত্রণ জানানো", example:"Sie lädt uns zum Essen ein.", exampleBn:"সে আমাদের খেতে নিমন্ত্রণ করেছে।" },
  { id:"a1-754", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"empfehlen", meaning:"সুপারিশ করা", example:"Ich möchte empfehlen.", exampleBn:"আমি সুপারিশ করা চাই।" },
  { id:"a1-755", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"enden", meaning:"শেষ হওয়া", example:"Du musst enden.", exampleBn:"তোমাকে শেষ হওয়া হবে।" },
  { id:"a1-756", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"entschuldigen", meaning:"ক্ষমা করা, দুঃ খ প্রকাশ করা", example:"Entschuldigen Sie bitte!", exampleBn:"মাফ করবেন!" },
  { id:"a1-757", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"erlauben", meaning:"অনুমতি দেওয়া", example:"Du musst erlauben.", exampleBn:"তোমাকে অনুমতি দেওয়া হবে।" },
  { id:"a1-758", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"fehlen", meaning:"অনুপস্থিত থাকা, ঘাটতি থাকা", example:"Er will fehlen.", exampleBn:"সে অনুপস্থিত থাকা চায়।" },
  { id:"a1-759", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"fernsehen", meaning:"টিভি দেখা", example:"Ich möchte fernsehen.", exampleBn:"আমি টিভি দেখা চাই।" },
  { id:"a1-760", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"finden", meaning:"খুঁজে পাওয়া, মনে হওয়া", example:"Ich finde meinen Schlüssel nicht.", exampleBn:"আমি আমার চাবিটি খুঁজে পাচ্ছি না।" },
  { id:"a1-761", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"geben", meaning:"দেওয়া / থাকা (es gibt)", example:"Gib mir bitte das Buch.", exampleBn:"দয়া করে আমাকে বইটি দাও।" },
  { id:"a1-762", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"gefallen", meaning:"পছন্দ হওয়া, ভালো লাগা", example:"Du musst gefallen.", exampleBn:"তোমাকে পছন্দ হওয়া হবে।" },
  { id:"a1-763", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"gehen", meaning:"যাওয়া, হাঁটা / চলা বা সম্ভব হওয়া", example:"Ich gehe nach Hause.", exampleBn:"আমি বাসায় যাই।" },
  { id:"a1-764", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"gehören", meaning:"কারো মালিকানাধীন হওয়া", example:"Er will gehören.", exampleBn:"সে কারো মালিকানাধীন হওয়া চায়।" },
  { id:"a1-765", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"gern", meaning:"স্বাচ্ছন্দ্যে, পছন্দ করে", example:"Wir können gern.", exampleBn:"আমরা স্বাচ্ছন্দ্যে পারি।" },
  { id:"a1-766", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"gestorben", meaning:"মারা গেছেন, মৃত", example:"Wir können gestorben.", exampleBn:"আমরা মারা গেছেন পারি।" },
  { id:"a1-767", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"gewinnen", meaning:"জেতা, বিজয়ী হওয়া", example:"Er will gewinnen.", exampleBn:"সে জেতা চায়।" },
  { id:"a1-768", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"glauben", meaning:"বিশ্বাস করা, মনে করা", example:"Ich glaube dir.", exampleBn:"আমি তোমাকে বিশ্বাস করি।" },
  { id:"a1-769", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"gratulieren", meaning:"অভিনন্দন জানানো", example:"Ich gratuliere dir!", exampleBn:"তোমাকে অভিনন্দন!" },
  { id:"a1-770", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"haben", meaning:"থাকা, কাছে থাকা", example:"Ich habe ein Fahrrad.", exampleBn:"আমার একটি সাইকেল আছে।" },
  { id:"a1-771", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"halten", meaning:"থামা (গাড়ি/ট্রেন), ধরা", example:"Er will halten.", exampleBn:"সে থামা (গাড়ি চায়।" },
  { id:"a1-772", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"helfen", meaning:"সাহায্য করা", example:"Ich helfe dir.", exampleBn:"আমি তোমাকে সাহায্য করি।" },
  { id:"a1-773", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"hinten", meaning:"পেছনে", example:"Wir können hinten.", exampleBn:"আমরা পেছনে পারি।" },
  { id:"a1-774", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"holen", meaning:"গিয়ে নিয়ে আসা", example:"Du musst holen.", exampleBn:"তোমাকে গিয়ে নিয়ে আসা হবে।" },
  { id:"a1-775", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"hören", meaning:"শোনা", example:"Ich höre Musik.", exampleBn:"আমি গান শুনি।" },
  { id:"a1-776", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"kennenlernen", meaning:"পরিচিত হওয়া, পরিচয় লাভ করা", example:"Ich möchte kennenlernen.", exampleBn:"আমি পরিচিত হওয়া চাই।" },
  { id:"a1-777", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"kommen", meaning:"আসা", example:"Er kommt aus Bangladesch.", exampleBn:"সে বাংলাদেশ থেকে এসেছে।" },
  { id:"a1-778", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"kriegen", meaning:"পাওয়া (অনানুষ্ঠানিক)", example:"Du musst kriegen.", exampleBn:"তোমাকে পাওয়া (অনানুষ্ঠানিক) হবে।" },
  { id:"a1-779", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"können", meaning:"পারা, সামর্থ্য থাকা", example:"Ich kann schwimmen.", exampleBn:"আমি সাঁতার কাটতে পারি।" },
  { id:"a1-780", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"lachen", meaning:"হাসা", example:"Du musst lachen.", exampleBn:"তোমাকে হাসা হবে।" },
  { id:"a1-781", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"leben", meaning:"বাস করা, বেঁচে থাকা", example:"Sie lebt in Deutschland.", exampleBn:"সে জার্মানিতে থাকে।" },
  { id:"a1-782", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"legen", meaning:"শোয়ানো, রাখা (টেবিলের ওপর)", example:"Du musst legen.", exampleBn:"তোমাকে শোয়ানো হবে।" },
  { id:"a1-783", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"lesen", meaning:"পড়া", example:"Ich lese ein Buch.", exampleBn:"আমি একটা বই পড়ি।" },
  { id:"a1-784", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"liegen", meaning:"শুয়ে থাকা, অবস্থিত হওয়া", example:"Du musst liegen.", exampleBn:"তোমাকে শুয়ে থাকা হবে।" },
  { id:"a1-785", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"machen", meaning:"করা, তৈরি করা", example:"Was machst du?", exampleBn:"তুমি কী করো?" },
  { id:"a1-786", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"mitbringen", meaning:"সাথে করে নিয়ে আসা", example:"Du musst mitbringen.", exampleBn:"তোমাকে সাথে করে নিয়ে আসা হবে।" },
  { id:"a1-787", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"mitkommen", meaning:"সাথে আসা", example:"Kommst du mit?", exampleBn:"তুমি কি সাথে যাবে?" },
  { id:"a1-788", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"mitmachen", meaning:"অং শগ্রহণ করা, যোগ দেওয়া", example:"Er will mitmachen.", exampleBn:"সে অং শগ্রহণ করা চায়।" },
  { id:"a1-789", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"mitnehmen", meaning:"সাথে নিয়ে যাওয়া", example:"Ich möchte mitnehmen.", exampleBn:"আমি সাথে নিয়ে যাওয়া চাই।" },
  { id:"a1-790", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"möchten", meaning:"চাওয়া, পছন্দ করা", example:"Ich möchte einen Kaffee.", exampleBn:"আমি একটি কফি চাই।" },
  { id:"a1-791", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"mögen", meaning:"পছন্দ করা", example:"Ich mag Musik.", exampleBn:"আমি সংগীত পছন্দ করি।" },
  { id:"a1-792", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"müssen", meaning:"হবে, করতেই হবে (বাধ্যবাধকতা)", example:"Ich muss jetzt gehen.", exampleBn:"আমাকে এখন যেতে হবে।" },
  { id:"a1-793", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"nehmen", meaning:"নেওয়া, গ্রহণ করা", example:"Ich nehme den Bus.", exampleBn:"আমি বাসটি নিই।" },
  { id:"a1-794", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"oben", meaning:"উপরে, ওপরের তলায়", example:"Das Buch ist oben.", exampleBn:"বইটি উপরে আছে।" },
  { id:"a1-796", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"Rad fahren", meaning:"সাইকেল চালানো", example:"Ich möchte Rad fahren.", exampleBn:"আমি সাইকেল চালানো চাই।" },
  { id:"a1-797", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"rauchen", meaning:"ধূমপান করা", example:"Er will rauchen.", exampleBn:"সে ধূমপান করা চায়।" },
  { id:"a1-798", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"reparieren", meaning:"মেরামত করা", example:"Ich möchte reparieren.", exampleBn:"আমি মেরামত করা চাই।" },
  { id:"a1-799", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"riechen", meaning:"গন্ধ নেওয়া, সুবাস ছড়ানো", example:"Wir können riechen.", exampleBn:"আমরা গন্ধ নেওয়া পারি।" },
  { id:"a1-800", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"schreiben", meaning:"লেখা", example:"Er schreibt einen Brief.", exampleBn:"সে একটা চিঠি লেখে।" },
  { id:"a1-801", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"sehen", meaning:"দেখা", example:"Ich sehe den Lehrer.", exampleBn:"আমি শিক্ষককে দেখি।" },
  { id:"a1-802", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"sein", meaning:"হওয়া, থাকা", example:"Ich bin glücklich.", exampleBn:"আমি সুখী।" },
  { id:"a1-803", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"sich kümmern", meaning:"যত্ন নেওয়া, দেখাশোনা করা", example:"Du musst sich kümmern.", exampleBn:"তোমাকে যত্ন নেওয়া হবে।" },
  { id:"a1-804", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"sitzen", meaning:"বসা", example:"Ich sitze auf dem Stuhl.", exampleBn:"আমি চেয়ারে বসে আছি।" },
  { id:"a1-805", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"sollen", meaning:"উচিত হওয়া, করার কথা থাকা", example:"Wir können sollen.", exampleBn:"আমরা উচিত হওয়া পারি।" },
  { id:"a1-806", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"stehen", meaning:"দাঁড়িয়ে থাকা, লেখা থাকা", example:"Er steht vor der Tür.", exampleBn:"সে দরজার সামনে দাঁড়িয়ে আছে।" },
  { id:"a1-807", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"stellen", meaning:"খাড়াভাবে রাখা", example:"Er will stellen.", exampleBn:"সে খাড়াভাবে রাখা চায়।" },
  { id:"a1-808", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"tun", meaning:"করা", example:"Er will tun.", exampleBn:"সে করা চায়।" },
  { id:"a1-809", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"unten", meaning:"নিচে, নিচের তলায়", example:"Die Tasche ist unten.", exampleBn:"ব্যাগটি নিচে আছে।" },
  { id:"a1-810", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"unterschreiben", meaning:"স্বাক্ষর বা দস্তখত করা", example:"Wir können unterschreiben.", exampleBn:"আমরা স্বাক্ষর বা দস্তখত করা পারি।" },
  { id:"a1-811", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"warten", meaning:"অপেক্ষা করা", example:"Wir warten auf den Bus.", exampleBn:"আমরা বাসের জন্য অপেক্ষা করছি।" },
  { id:"a1-812", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"weh tun", meaning:"ব্যথা করা", example:"Ich möchte weh tun.", exampleBn:"আমি ব্যথা করা চাই।" },
  { id:"a1-813", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"werden", meaning:"হওয়া (ভবিষ্যতে)", example:"Wir können werden.", exampleBn:"আমরা হওয়া (ভবিষ্যতে) পারি।" },
  { id:"a1-814", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"wissen", meaning:"জানা, জ্ঞান থাকা", example:"Ich weiß die Antwort nicht.", exampleBn:"আমি উত্তরটি জানি না।" },
  { id:"a1-815", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"wohnen", meaning:"বাস করা, থাকা", example:"Wir wohnen in Dhaka.", exampleBn:"আমরা ঢাকায় থাকি।" },
  { id:"a1-816", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"wollen", meaning:"চাওয়া, ইচ্ছা পোষণ করা", example:"Ich will Wasser trinken.", exampleBn:"আমি পানি পান করতে চাই।" },
  { id:"a1-817", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"überweisen", meaning:"টাকা ট্রান্সফার করা (ব্যাংক)", example:"Wir können überweisen.", exampleBn:"আমরা টাকা ট্রান্সফার করা (ব্যাংক) পারি।" },
  // Wörter
  { id:"a1-818", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"usw.", meaning:"ইত্যাদি", example:"Ich brauche Brot, Milch usw.", exampleBn:"আমার রুটি, দুধ ইত্যাদি দরকার।" },
  { id:"a1-819", level:"A1", topic:"Wörter", type:"other", label:"number", word:"neunzehnhundertneunundneunzig", meaning:"উনিশ শত নিরানব্বই (১৯৯৯)", example:"Er ist neunzehnhundertneunundneunzig geboren.", exampleBn:"সে ১৯৯৯ সালে জন্মেছে।" },
  { id:"a1-820", level:"A1", topic:"Wörter", type:"other", label:"number", word:"zweitausendvierzehn", meaning:"দুই হাজার চৌদ্দ (২০১৪)", example:"Sie ist zweitausendvierzehn geboren.", exampleBn:"সে ২০১৪ সালে জন্মেছে।" },
  { id:"a1-821", level:"A1", topic:"Wörter", type:"other", label:"number", word:"null", meaning:"শূন্য (০)", example:"Meine Telefonnummer beginnt mit null.", exampleBn:"আমার ফোন নম্বর শূন্য দিয়ে শুরু হয়।" },
  { id:"a1-822", level:"A1", topic:"Wörter", type:"other", label:"number", word:"vierundzwanzig", meaning:"চব্বিশ (২৪)", example:"Ein Tag hat vierundzwanzig Stunden.", exampleBn:"এক দিনে চব্বিশ ঘণ্টা থাকে।" },
  // Zeit
  { id:"a1-823", level:"A1", topic:"Zeit", type:"noun", label:"noun", word:"Sonnabend", article:"der", plural:"die Sonnabende", meaning:"শনিবার (Samstag-এর আরেক নাম)", example:"Am Sonnabend habe ich frei.", exampleBn:"শনিবারে আমার ছুটি থাকে।" },
  // Wetter und Natur
  { id:"a1-824", level:"A1", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Null", article:"die", plural:"die Nullen", meaning:"শূন্য (তাপমাত্রায়, যেমন unter Null)", example:"Es ist unter Null Grad.", exampleBn:"তাপমাত্রা শূন্য ডিগ্রির নিচে।" },
  { id:"a1-825", level:"A1", topic:"Wetter und Natur", type:"other", label:"adverb", word:"minus", meaning:"মাইনাস (তাপমাত্রায়, যেমন minus ein Grad)", example:"Heute ist es minus zwei Grad.", exampleBn:"আজ তাপমাত্রা মাইনাস দুই ডিগ্রি।" },
  { id:"a1-826", level:"A1", topic:"Wetter und Natur", type:"other", label:"adverb", word:"plus", meaning:"প্লাস (তাপমাত্রায়, যেমন plus vier Grad)", example:"Morgen sind es plus zehn Grad.", exampleBn:"আগামীকাল তাপমাত্রা প্লাস দশ ডিগ্রি হবে।" },
  // Einkaufen
  { id:"a1-827", level:"A1", topic:"Einkaufen", type:"noun", label:"noun", word:"Kilogramm", article:"das", plural:"die Kilogramme", meaning:"কিলোগ্রাম / কেজি (Kilo-র পূর্ণ রূপ)", example:"Ich brauche ein Kilogramm Reis.", exampleBn:"আমার এক কিলোগ্রাম চাল দরকার।" },
  // Reisen
  { id:"a1-828", level:"A1", topic:"Reisen", type:"noun", label:"noun", word:"Deutscher", article:"der", plural:"die Deutschen", meaning:"জার্মান নাগরিক (পুরুষ, ein Deutscher)", example:"Er ist Deutscher.", exampleBn:"তিনি একজন জার্মান নাগরিক।" },
  // Eigenschaften
  { id:"a1-829", level:"A1", topic:"Eigenschaften", type:"other", label:"adverb", word:"ca.", meaning:"প্রায়, আনুমানিক (circa-র সংক্ষেপ)", example:"Die Fahrt dauert ca. eine Stunde.", exampleBn:"যাত্রাটা প্রায় এক ঘণ্টা লাগে।" },
  // Wörter
  { id:"a1-830", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"dorther", meaning:"ওখান থেকে", example:"Ich komme dorther.", exampleBn:"আমি ওখান থেকে আসছি।" },
  { id:"a1-831", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"dorthin", meaning:"ওখানে, সেদিকে", example:"Wir gehen dorthin.", exampleBn:"আমরা ওখানে যাচ্ছি।" },
  { id:"a1-832", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"gerne", meaning:"স্বাচ্ছন্দ্যে, পছন্দ করে (gern-এর আরেক রূপ)", example:"Ich trinke gerne Tee.", exampleBn:"আমি চা পান করতে পছন্দ করি।" },
  { id:"a1-833", level:"A1", topic:"Wörter", type:"other", label:"adverb", word:"leider", meaning:"দুর্ভাগ্যবশত", example:"Leider habe ich heute keine Zeit.", exampleBn:"দুর্ভাগ্যবশত আজ আমার সময় নেই।" },
  // Eigenschaften
  { id:"a1-834", level:"A1", topic:"Eigenschaften", type:"other", label:"adjective", word:"leise", meaning:"শান্তভাবে, নিচু স্বরে", example:"Bitte sprich leise!", exampleBn:"দয়া করে আস্তে কথা বলো!" },
  // Stadt und Verkehr
  { id:"a1-835", level:"A1", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Lastkraftwagen", article:"der", plural:"die Lastkraftwagen", meaning:"ট্রাক, লরি (Lkw-র পূর্ণ রূপ)", example:"Der Lastkraftwagen ist sehr lang.", exampleBn:"ট্রাকটি খুব লম্বা।" },
  // Wörter
  { id:"a1-836", level:"A1", topic:"Wörter", type:"other", label:"conjunction", word:"oder", meaning:"অথবা, নাকি", example:"Möchtest du Tee oder Kaffee?", exampleBn:"তুমি চা নাকি কফি চাও?" },
  // Verben
  { id:"a1-837", level:"A1", topic:"Verben", type:"verb", label:"verb", word:"öffnen", meaning:"খোলা", example:"Kannst du bitte das Fenster öffnen?", exampleBn:"তুমি কি দয়া করে জানালাটা খুলতে পারো?" },
  // Wohnen
  { id:"a1-838", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Stockwerk", article:"das", plural:"die Stockwerke", meaning:"তলা (ভবনের, Stock-এর আরেক রূপ)", example:"Unsere Wohnung ist im zweiten Stockwerk.", exampleBn:"আমাদের ফ্ল্যাট দ্বিতীয় তলায়।" },
  { id:"a1-839", level:"A1", topic:"Wohnen", type:"noun", label:"noun", word:"Handtuch", article:"das", plural:"die Handtücher", meaning:"তোয়ালে", example:"Das Handtuch hängt im Bad.", exampleBn:"তোয়ালেটা বাথরুমে ঝুলছে।" },
  // ===== A2 =====
  // Verben
  { id:"a2-001", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"abschließen", meaning:"তালা দিয়ে বন্ধ করা, শেষ করা", example:"Ich schließe die Tür ab.", exampleBn:"আমি দরজাটা তালা দিয়ে বন্ধ করি।" },
  // Wörter
  { id:"a2-002", level:"A2", topic:"Wörter", type:"noun", label:"noun", word:"Ahnung", article:"die", plural:"die Ahnungen", meaning:"ধারণা, আন্দাজ", example:"Ich habe keine Ahnung.", exampleBn:"আমার কোনো ধারণা নেই।" },
  // Eigenschaften
  { id:"a2-003", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"aktiv", meaning:"সক্রিয়", example:"Er ist sehr aktiv.", exampleBn:"সে খুব সক্রিয়।" },
  { id:"a2-004", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"aktuell", meaning:"বর্তমান, হালনাগাদ", example:"Das ist aktuell.", exampleBn:"এটা হালনাগাদ তথ্য।" },
  // Wörter
  { id:"a2-005", level:"A2", topic:"Wörter", type:"other", label:"conjunction", word:"als", meaning:"যখন, হিসেবে, চেয়ে", example:"Er ist größer als ich.", exampleBn:"সে আমার চেয়ে বড়।" },
  // Stadt und Verkehr
  { id:"a2-006", level:"A2", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Ampel", article:"die", plural:"die Ampeln", meaning:"ট্রাফিক লাইট", example:"Die Ampel ist grün.", exampleBn:"ট্রাফিক লাইট সবুজ।" },
  // Verben
  { id:"a2-007", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"ändern", meaning:"বদলানো, পরিবর্তন করা", example:"Ich ändere meinen Plan.", exampleBn:"আমি আমার পরিকল্পনা বদলাই।" },
  // Wörter
  { id:"a2-008", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"anders", meaning:"অন্যভাবে, ভিন্ন", example:"Heute ist alles anders.", exampleBn:"আজ সবকিছু ভিন্ন।" },
  // Menschen
  { id:"a2-009", level:"A2", topic:"Menschen", type:"noun", label:"noun", word:"Angst", article:"die", plural:"die Ängste", meaning:"ভয়, আতঙ্ক", example:"Ich habe Angst vor Hunden.", exampleBn:"আমার কুকুরে ভয় লাগে।" },
  // Verben
  { id:"a2-010", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"ansehen", meaning:"দেখা, তাকিয়ে দেখা", example:"Wir sehen uns den Film an.", exampleBn:"আমরা সিনেমাটা দেখি।" },
  // Kleidung
  { id:"a2-011", level:"A2", topic:"Kleidung", type:"noun", label:"noun", word:"Anzug", article:"der", plural:"die Anzüge", meaning:"স্যুট (পুরুষের পোশাক)", example:"Er trägt einen Anzug.", exampleBn:"সে একটি স্যুট পরে আছে।" },
  // Stadt
  { id:"a2-012", level:"A2", topic:"Stadt", type:"noun", label:"noun", word:"Apotheke", article:"die", plural:"die Apotheken", meaning:"ওষুধের দোকান, ফার্মেসি", example:"Die Apotheke ist offen.", exampleBn:"ওষুধের দোকান খোলা আছে।" },
  // Kommunikation
  { id:"a2-013", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Apparat", article:"der", plural:"die Apparate", meaning:"যন্ত্র, ডিভাইস", example:"Der Apparat ist neu.", exampleBn:"যন্ত্রটা নতুন।" },
  // Verben
  { id:"a2-014", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"(sich) ärgern", meaning:"রাগ করা, বিরক্ত হওয়া", example:"Ich ärgere mich über den Lärm.", exampleBn:"শব্দে আমি বিরক্ত হই।" },
  // Eigenschaften
  { id:"a2-015", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"arm", meaning:"গরিব, দরিদ্র", example:"Die Familie ist arm.", exampleBn:"পরিবারটি গরিব।" },
  // Wörter
  { id:"a2-016", level:"A2", topic:"Wörter", type:"noun", label:"noun", word:"Artikel", article:"der", plural:"die Artikel", meaning:"আর্টিকেল (der/die/das), প্রবন্ধ", example:"Der Artikel ist schwer.", exampleBn:"আর্টিকেলটা কঠিন।" },
  { id:"a2-017", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"auf jeden Fall", meaning:"অবশ্যই, যেকোনোভাবেই", example:"Ich komme auf jeden Fall.", exampleBn:"আমি অবশ্যই আসব।" },
  { id:"a2-018", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"auf keinen Fall", meaning:"কোনোভাবেই না, কখনোই না", example:"Das mache ich auf keinen Fall.", exampleBn:"এটা আমি কোনোভাবেই করব না।" },
  // Verben
  { id:"a2-019", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"aufmachen", meaning:"খোলা (দরজা/জানালা)", example:"Mach bitte das Fenster auf!", exampleBn:"দয়া করে জানালাটা খোলো!" },
  { id:"a2-020", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"aufpassen", meaning:"সাবধান থাকা, খেয়াল রাখা", example:"Pass gut auf!", exampleBn:"ভালো করে খেয়াল রাখো!" },
  { id:"a2-021", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"aufräumen", meaning:"গোছানো, পরিষ্কার করে সাজানো", example:"Ich räume mein Zimmer auf.", exampleBn:"আমি আমার ঘর গোছাই।" },
  // Eigenschaften
  { id:"a2-022", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"aufregend", meaning:"রোমাঞ্চকর, উত্তেজনাপূর্ণ", example:"Der Film ist aufregend.", exampleBn:"সিনেমাটা রোমাঞ্চকর।" },
  // Studium und Beruf
  { id:"a2-023", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Ausbildung", article:"die", plural:"die Ausbildungen", meaning:"পেশাগত প্রশিক্ষণ", example:"Sie macht eine Ausbildung.", exampleBn:"সে পেশাগত প্রশিক্ষণ নিচ্ছে।" },
  // Verben
  { id:"a2-024", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"ausgeben", meaning:"খরচ করা (টাকা)", example:"Ich gebe viel Geld aus.", exampleBn:"আমি অনেক টাকা খরচ করি।" },
  { id:"a2-025", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"ausgehen", meaning:"বাইরে যাওয়া, বেরোনো", example:"Wir gehen heute Abend aus.", exampleBn:"আজ সন্ধ্যায় আমরা বাইরে যাব।" },
  { id:"a2-026", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"auspacken", meaning:"খুলে বের করা (ব্যাগ থেকে)", example:"Ich packe meinen Koffer aus.", exampleBn:"আমি আমার স্যুটকেস খুলে জিনিস বের করি।" },
  { id:"a2-027", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"(sich) ausruhen", meaning:"বিশ্রাম নেওয়া", example:"Ich ruhe mich zu Hause aus.", exampleBn:"আমি বাড়িতে বিশ্রাম নিই।" },
  // Wörter
  { id:"a2-028", level:"A2", topic:"Wörter", type:"other", label:"preposition", word:"außer", meaning:"ছাড়া, ব্যতীত", example:"Alle außer mir sind da.", exampleBn:"আমি ছাড়া সবাই আছে।" },
  { id:"a2-029", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"außerdem", meaning:"এছাড়াও, তার ওপর", example:"Außerdem lerne ich Deutsch.", exampleBn:"এছাড়াও আমি জার্মান শিখি।" },
  { id:"a2-030", level:"A2", topic:"Wörter", type:"other", label:"preposition", word:"außerhalb", meaning:"বাইরে (কোনো জায়গার)", example:"Er wohnt außerhalb der Stadt.", exampleBn:"সে শহরের বাইরে থাকে।" },
  // Verben
  { id:"a2-031", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"aussprechen", meaning:"উচ্চারণ করা", example:"Sprich das Wort langsam aus!", exampleBn:"শব্দটা ধীরে উচ্চারণ করো!" },
  // Freizeit
  { id:"a2-032", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Ausstellung", article:"die", plural:"die Ausstellungen", meaning:"প্রদর্শনী", example:"Die Ausstellung ist interessant.", exampleBn:"প্রদর্শনীটা আকর্ষণীয়।" },
  // Verben
  { id:"a2-033", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"austragen", meaning:"পৌঁছে দেওয়া, বিলি করা", example:"Er trägt Zeitungen aus.", exampleBn:"সে খবরের কাগজ বিলি করে।" },
  // Familie
  { id:"a2-034", level:"A2", topic:"Familie", type:"noun", label:"noun", word:"Babysitter", article:"der", plural:"die Babysitter", meaning:"শিশু দেখাশোনাকারী (পুরুষ)", example:"Der Babysitter kommt um sechs.", exampleBn:"শিশু দেখাশোনাকারী ছয়টায় আসবেন।" },
  // Essen und Trinken
  { id:"a2-035", level:"A2", topic:"Essen und Trinken", type:"verb", label:"verb", word:"backen", meaning:"বেক করা, সেঁকা", example:"Wir backen einen Kuchen.", exampleBn:"আমরা একটি কেক বেক করি।" },
  // Freizeit
  { id:"a2-036", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Ball", article:"der", plural:"die Bälle", meaning:"বল", example:"Der Ball ist rund.", exampleBn:"বলটা গোল।" },
  { id:"a2-037", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Band", article:"die", plural:"die Bands", meaning:"ব্যান্ড, গানের দল", example:"Die Band spielt heute.", exampleBn:"ব্যান্ডটা আজ বাজাবে।" },
  { id:"a2-038", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Basketball", article:"der", plural:"die Basketbälle", meaning:"বাস্কেটবল", example:"Ich spiele gern Basketball.", exampleBn:"আমি বাস্কেটবল খেলতে পছন্দ করি।" },
  { id:"a2-039", level:"A2", topic:"Freizeit", type:"verb", label:"verb", word:"basteln", meaning:"হাতে তৈরি করা (শখে)", example:"Die Kinder basteln ein Haus.", exampleBn:"বাচ্চারা হাতে একটি বাড়ি তৈরি করছে।" },
  // Verben
  { id:"a2-040", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"bauen", meaning:"তৈরি করা, নির্মাণ করা", example:"Sie bauen ein Haus.", exampleBn:"তারা একটি বাড়ি তৈরি করছে।" },
  // Stadt
  { id:"a2-041", level:"A2", topic:"Stadt", type:"noun", label:"noun", word:"Baustelle", article:"die", plural:"die Baustellen", meaning:"নির্মাণস্থল", example:"Die Baustelle ist laut.", exampleBn:"নির্মাণস্থলটা শব্দময়।" },
  // Kommunikation
  { id:"a2-042", level:"A2", topic:"Kommunikation", type:"verb", label:"verb", word:"beantworten", meaning:"উত্তর দেওয়া (প্রশ্নের)", example:"Beantworte bitte die Frage!", exampleBn:"দয়া করে প্রশ্নটার উত্তর দাও!" },
  // Menschen
  { id:"a2-043", level:"A2", topic:"Menschen", type:"verb", label:"verb", word:"(sich) bedanken", meaning:"ধন্যবাদ জানানো (sich bedanken)", example:"Ich bedanke mich bei dir.", exampleBn:"আমি তোমাকে ধন্যবাদ জানাই।" },
  // Verben
  { id:"a2-044", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"(sich) beeilen", meaning:"তাড়াতাড়ি করা", example:"Beeil dich bitte!", exampleBn:"দয়া করে তাড়াতাড়ি করো!" },
  { id:"a2-045", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"beenden", meaning:"শেষ করা, সমাপ্ত করা", example:"Wir beenden die Arbeit um fünf.", exampleBn:"আমরা পাঁচটায় কাজ শেষ করি।" },
  { id:"a2-046", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"begründen", meaning:"কারণ ব্যাখ্যা করা", example:"Begründe bitte deine Antwort!", exampleBn:"দয়া করে তোমার উত্তরের কারণ ব্যাখ্যা করো!" },
  // Eigenschaften
  { id:"a2-047", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"beliebt", meaning:"জনপ্রিয়", example:"Der Lehrer ist beliebt.", exampleBn:"শিক্ষকটি জনপ্রিয়।" },
  { id:"a2-048", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"bequem", meaning:"আরামদায়ক", example:"Der Stuhl ist bequem.", exampleBn:"চেয়ারটা আরামদায়ক।" },
  // Verben
  { id:"a2-049", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"beraten", meaning:"পরামর্শ দেওয়া", example:"Sie berät die Kunden.", exampleBn:"তিনি গ্রাহকদের পরামর্শ দেন।" },
  // Wetter und Natur
  { id:"a2-050", level:"A2", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Berg", article:"der", plural:"die Berge", meaning:"পাহাড়", example:"Der Berg ist hoch.", exampleBn:"পাহাড়টা উঁচু।" },
  // Kommunikation
  { id:"a2-051", level:"A2", topic:"Kommunikation", type:"verb", label:"verb", word:"berichten", meaning:"প্রতিবেদন করা, জানানো", example:"Er berichtet über die Reise.", exampleBn:"সে ভ্রমণ সম্পর্কে জানাচ্ছে।" },
  // Eigenschaften
  { id:"a2-052", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"berühmt", meaning:"বিখ্যাত", example:"Der Sänger ist berühmt.", exampleBn:"গায়কটি বিখ্যাত।" },
  // Kommunikation
  { id:"a2-053", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Bescheid", article:"der", plural:"die Bescheide", meaning:"খবর, জানিয়ে দেওয়া", example:"Gib mir bitte Bescheid!", exampleBn:"দয়া করে আমাকে জানিয়ে দিও!" },
  { id:"a2-054", level:"A2", topic:"Kommunikation", type:"verb", label:"verb", word:"beschreiben", meaning:"বর্ণনা করা", example:"Beschreibe dein Zimmer!", exampleBn:"তোমার ঘরের বর্ণনা দাও!" },
  // Verben
  { id:"a2-055", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"(sich) beschweren", meaning:"অভিযোগ করা", example:"Ich beschwere mich über das Essen.", exampleBn:"আমি খাবার নিয়ে অভিযোগ করি।" },
  // Wörter
  { id:"a2-056", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"besonders", meaning:"বিশেষভাবে, বিশেষ করে", example:"Das ist besonders wichtig.", exampleBn:"এটা বিশেষভাবে গুরুত্বপূর্ণ।" },
  // Verben
  { id:"a2-057", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"bestätigen", meaning:"নিশ্চিত করা", example:"Bitte bestätigen Sie den Termin.", exampleBn:"দয়া করে অ্যাপয়েন্টমেন্টটা নিশ্চিত করুন।" },
  // Studium und Beruf
  { id:"a2-058", level:"A2", topic:"Studium und Beruf", type:"verb", label:"verb", word:"bestehen", meaning:"পাস করা (পরীক্ষায়), টিকে থাকা", example:"Sie besteht die Prüfung.", exampleBn:"সে পরীক্ষায় পাস করে।" },
  // Familie
  { id:"a2-059", level:"A2", topic:"Familie", type:"noun", label:"noun", word:"Besuch", article:"der", plural:"die Besuche", meaning:"সাক্ষাৎ, বেড়াতে আসা", example:"Wir bekommen Besuch.", exampleBn:"আমাদের বাড়িতে অতিথি আসছেন।" },
  // Studium und Beruf
  { id:"a2-060", level:"A2", topic:"Studium und Beruf", type:"verb", label:"verb", word:"(sich) bewerben", meaning:"আবেদন করা (চাকরির জন্য)", example:"Ich bewerbe mich um die Stelle.", exampleBn:"আমি চাকরিটার জন্য আবেদন করি।" },
  { id:"a2-061", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Bewerbung", article:"die", plural:"die Bewerbungen", meaning:"চাকরির আবেদন", example:"Meine Bewerbung ist fertig.", exampleBn:"আমার চাকরির আবেদন তৈরি।" },
  // Wetter und Natur
  { id:"a2-062", level:"A2", topic:"Wetter und Natur", type:"other", label:"adjective", word:"bewölkt", meaning:"মেঘলা", example:"Der Himmel ist bewölkt.", exampleBn:"আকাশ মেঘলা।" },
  { id:"a2-063", level:"A2", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Wolke", article:"die", plural:"die Wolken", meaning:"মেঘ", example:"Die Wolke ist weiß.", exampleBn:"মেঘটা সাদা।" },
  // Studium und Beruf
  { id:"a2-064", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Bibliothek", article:"die", plural:"die Bibliotheken", meaning:"গ্রন্থাগার, লাইব্রেরি", example:"Ich lerne in der Bibliothek.", exampleBn:"আমি লাইব্রেরিতে পড়ি।" },
  // Wetter und Natur
  { id:"a2-065", level:"A2", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Blatt", article:"das", plural:"die Blätter", meaning:"পাতা, কাগজের পৃষ্ঠা", example:"Das Blatt ist grün.", exampleBn:"পাতাটা সবুজ।" },
  // Eigenschaften
  { id:"a2-066", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"blöd", meaning:"বোকা, বিরক্তিকর (কথ্য)", example:"Das ist blöd.", exampleBn:"এটা বিরক্তিকর।" },
  // Kommunikation
  { id:"a2-067", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Blog", article:"der", plural:"die Blogs", meaning:"ব্লগ", example:"Ich schreibe einen Blog.", exampleBn:"আমি একটি ব্লগ লিখি।" },
  // Eigenschaften
  { id:"a2-068", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"blond", meaning:"সোনালি চুলের", example:"Sie hat blonde Haare.", exampleBn:"তার সোনালি চুল আছে।" },
  // Kleidung
  { id:"a2-069", level:"A2", topic:"Kleidung", type:"noun", label:"noun", word:"Bluse", article:"die", plural:"die Blusen", meaning:"ব্লাউজ", example:"Die Bluse ist rot.", exampleBn:"ব্লাউজটা লাল।" },
  // Essen und Trinken
  { id:"a2-070", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Bohne", article:"die", plural:"die Bohnen", meaning:"শিম, বরবটি জাতীয় ডাল", example:"Die Bohne ist grün.", exampleBn:"শিমটা সবুজ।" },
  { id:"a2-071", level:"A2", topic:"Essen und Trinken", type:"verb", label:"verb", word:"braten", meaning:"ভাজা", example:"Ich brate ein Ei.", exampleBn:"আমি একটি ডিম ভাজি।" },
  // Körper und Gesundheit
  { id:"a2-072", level:"A2", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Brille", article:"die", plural:"die Brillen", meaning:"চশমা", example:"Meine Brille ist neu.", exampleBn:"আমার চশমা নতুন।" },
  // Stadt und Verkehr
  { id:"a2-073", level:"A2", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Brücke", article:"die", plural:"die Brücken", meaning:"সেতু, ব্রিজ", example:"Die Brücke ist lang.", exampleBn:"সেতুটা লম্বা।" },
  // Reisen
  { id:"a2-074", level:"A2", topic:"Reisen", type:"verb", label:"verb", word:"buchen", meaning:"বুক করা, সংরক্ষণ করা", example:"Wir buchen ein Zimmer.", exampleBn:"আমরা একটি ঘর বুক করি।" },
  // Eigenschaften
  { id:"a2-075", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"bunt", meaning:"রঙিন", example:"Das Kleid ist bunt.", exampleBn:"পোশাকটা রঙিন।" },
  // Studium und Beruf
  { id:"a2-076", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Büro", article:"das", plural:"die Büros", meaning:"অফিস", example:"Mein Büro ist klein.", exampleBn:"আমার অফিস ছোট।" },
  // Essen und Trinken
  { id:"a2-077", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Cafeteria", article:"die", plural:"die Cafeterias", meaning:"ক্যাফেটেরিয়া", example:"Wir essen in der Cafeteria.", exampleBn:"আমরা ক্যাফেটেরিয়ায় খাই।" },
  // Kommunikation
  { id:"a2-078", level:"A2", topic:"Kommunikation", type:"verb", label:"verb", word:"chatten", meaning:"চ্যাট করা", example:"Ich chatte mit Freunden.", exampleBn:"আমি বন্ধুদের সঙ্গে চ্যাট করি।" },
  // Freizeit
  { id:"a2-079", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Club", article:"der", plural:"die Clubs", meaning:"ক্লাব", example:"Der Club ist heute offen.", exampleBn:"ক্লাবটা আজ খোলা।" },
  { id:"a2-080", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Comic", article:"das", plural:"die Comics", meaning:"কমিকস", example:"Das Comic ist lustig.", exampleBn:"কমিকসটা মজার।" },
  // Körper und Gesundheit
  { id:"a2-081", level:"A2", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Creme", article:"die", plural:"die Cremes", meaning:"ক্রিম", example:"Die Creme riecht gut.", exampleBn:"ক্রিমটার গন্ধ ভালো।" },
  // Wörter
  { id:"a2-082", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"da(r)", meaning:"সেটার ওপর/সম্পর্কে (darauf, darüber)", example:"Wir sprechen darüber.", exampleBn:"আমরা সেটা সম্পর্কে কথা বলি।" },
  { id:"a2-083", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"dabei", meaning:"সঙ্গে থাকা, উপস্থিত থাকা", example:"Ich bin morgen dabei.", exampleBn:"আমি আগামীকাল সঙ্গে থাকব।" },
  { id:"a2-084", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"dafür", meaning:"এর পক্ষে, এর জন্য", example:"Ich bin dafür.", exampleBn:"আমি এর পক্ষে।" },
  { id:"a2-085", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"dagegen", meaning:"এর বিপক্ষে, এর বিরুদ্ধে", example:"Ich bin dagegen.", exampleBn:"আমি এর বিপক্ষে।" },
  // Zeit
  { id:"a2-086", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"damals", meaning:"তখন, সেই সময়ে", example:"Damals war ich jung.", exampleBn:"তখন আমি তরুণ ছিলাম।" },
  // Wörter
  { id:"a2-087", level:"A2", topic:"Wörter", type:"other", label:"conjunction", word:"dass", meaning:"যে (অধীন বাক্যে)", example:"Ich weiß, dass er kommt.", exampleBn:"আমি জানি যে সে আসবে।" },
  // Kommunikation
  { id:"a2-088", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Datei", article:"die", plural:"die Dateien", meaning:"ফাইল (কম্পিউটারের)", example:"Die Datei ist groß.", exampleBn:"ফাইলটা বড়।" },
  // Verben
  { id:"a2-089", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"denken", meaning:"ভাবা, চিন্তা করা", example:"Ich denke an dich.", exampleBn:"আমি তোমার কথা ভাবি।" },
  // Wörter
  { id:"a2-090", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"deshalb", meaning:"তাই, সেই কারণে", example:"Es regnet, deshalb bleibe ich zu Hause.", exampleBn:"বৃষ্টি হচ্ছে, তাই আমি বাড়িতে থাকি।" },
  // Eigenschaften
  { id:"a2-091", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"deutlich", meaning:"স্পষ্ট", example:"Sprich bitte deutlich!", exampleBn:"দয়া করে স্পষ্ট করে বলো!" },
  { id:"a2-092", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"dick", meaning:"মোটা", example:"Das Buch ist dick.", exampleBn:"বইটা মোটা।" },
  // Wörter
  { id:"a2-093", level:"A2", topic:"Wörter", type:"noun", label:"noun", word:"Ding", article:"das", plural:"die Dinge", meaning:"জিনিস, বস্তু", example:"Das Ding ist klein.", exampleBn:"জিনিসটা ছোট।" },
  // Eigenschaften
  { id:"a2-094", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"direkt", meaning:"সরাসরি", example:"Der Bus fährt direkt.", exampleBn:"বাসটা সরাসরি যায়।" },
  // Kommunikation
  { id:"a2-095", level:"A2", topic:"Kommunikation", type:"verb", label:"verb", word:"diskutieren", meaning:"আলোচনা করা", example:"Wir diskutieren über den Plan.", exampleBn:"আমরা পরিকল্পনা নিয়ে আলোচনা করি।" },
  // Wörter
  { id:"a2-096", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"doch", meaning:"তবুও, অবশ্যই (জোর দিয়ে)", example:"Komm doch mit!", exampleBn:"চলো তো সঙ্গে!" },
  // Eigenschaften
  { id:"a2-097", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"dringend", meaning:"জরুরি", example:"Das ist dringend.", exampleBn:"এটা জরুরি।" },
  // Wörter
  { id:"a2-098", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"drinnen", meaning:"ভেতরে", example:"Die Kinder sind drinnen.", exampleBn:"বাচ্চারা ভেতরে আছে।" },
  { id:"a2-099", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"drüben", meaning:"ওপাশে, ওদিকে", example:"Das Haus ist drüben.", exampleBn:"বাড়িটা ওপাশে।" },
  // Eigenschaften
  { id:"a2-100", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"dumm", meaning:"বোকা", example:"Das war dumm von mir.", exampleBn:"এটা আমার বোকামি ছিল।" },
  { id:"a2-101", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"dunkel", meaning:"অন্ধকার", example:"Das Zimmer ist dunkel.", exampleBn:"ঘরটা অন্ধকার।" },
  { id:"a2-102", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"dünn", meaning:"পাতলা, চিকন", example:"Das Buch ist dünn.", exampleBn:"বইটা পাতলা।" },
  // Kommunikation
  { id:"a2-103", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"E-Book", article:"das", plural:"die E-Books", meaning:"ই-বুক", example:"Ich lese ein E-Book.", exampleBn:"আমি একটি ই-বুক পড়ি।" },
  // Eigenschaften
  { id:"a2-104", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"echt", meaning:"আসল, সত্যিই", example:"Das ist echt gut.", exampleBn:"এটা সত্যিই ভালো।" },
  { id:"a2-105", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"egal", meaning:"যাই হোক, কিছু যায় আসে না", example:"Das ist mir egal.", exampleBn:"আমার কিছু যায় আসে না।" },
  // Familie
  { id:"a2-106", level:"A2", topic:"Familie", type:"noun", label:"noun", word:"Ehepartner", article:"der", plural:"die Ehepartner", meaning:"জীবনসঙ্গী (স্বামী)", example:"Ihr Ehepartner arbeitet hier.", exampleBn:"তার স্বামী এখানে কাজ করেন।" },
  // Eigenschaften
  { id:"a2-107", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"eigen-", meaning:"নিজের, নিজস্ব", example:"Das ist mein eigenes Zimmer.", exampleBn:"এটা আমার নিজের ঘর।" },
  // Wörter
  { id:"a2-108", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"eigentlich", meaning:"আসলে, মূলত", example:"Eigentlich habe ich keine Zeit.", exampleBn:"আসলে আমার সময় নেই।" },
  // Eigenschaften
  { id:"a2-109", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"einig-", meaning:"কয়েকটি, কিছু", example:"Einige Leute kommen später.", exampleBn:"কয়েকজন লোক পরে আসবেন।" },
  // Einkaufen
  { id:"a2-110", level:"A2", topic:"Einkaufen", type:"noun", label:"noun", word:"Einkaufszentrum", article:"das", plural:"die Einkaufszentren", meaning:"শপিং সেন্টার", example:"Das Einkaufszentrum ist groß.", exampleBn:"শপিং সেন্টারটা বড়।" },
  // Verben
  { id:"a2-111", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"einpacken", meaning:"গুছিয়ে ভরা (ব্যাগে)", example:"Ich packe meine Tasche ein.", exampleBn:"আমি আমার ব্যাগ গুছিয়ে ভরি।" },
  { id:"a2-112", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"(sich) eintragen", meaning:"নাম লেখানো, তালিকায় ওঠা", example:"Ich trage mich in die Liste ein.", exampleBn:"আমি তালিকায় নাম লেখাই।" },
  // Eigenschaften
  { id:"a2-113", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"einverstanden", meaning:"সম্মত, রাজি", example:"Ich bin einverstanden.", exampleBn:"আমি সম্মত।" },
  { id:"a2-114", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"einzel-", meaning:"একক, আলাদা আলাদা", example:"Jeder einzelne Schüler lernt.", exampleBn:"প্রতিটি আলাদা ছাত্র পড়ে।" },
  // Wohnen
  { id:"a2-115", level:"A2", topic:"Wohnen", type:"verb", label:"verb", word:"einziehen", meaning:"নতুন বাসায় ওঠা", example:"Wir ziehen morgen ein.", exampleBn:"আমরা আগামীকাল নতুন বাসায় উঠব।" },
  // Essen und Trinken
  { id:"a2-116", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Eis", article:"das", plural:"—", meaning:"আইসক্রিম, বরফ", example:"Ich esse gern Eis.", exampleBn:"আমি আইসক্রিম খেতে পছন্দ করি।" },
  // Zeit
  { id:"a2-117", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"endlich", meaning:"অবশেষে", example:"Endlich bist du da!", exampleBn:"অবশেষে তুমি এসেছ!" },
  // Eigenschaften
  { id:"a2-118", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"eng", meaning:"সংকীর্ণ, আঁটসাঁট", example:"Die Hose ist eng.", exampleBn:"প্যান্টটা আঁটসাঁট।" },
  // Wohnen
  { id:"a2-119", level:"A2", topic:"Wohnen", type:"noun", label:"noun", word:"Erdgeschoss", article:"das", plural:"die Erdgeschosse", meaning:"নিচতলা", example:"Wir wohnen im Erdgeschoss.", exampleBn:"আমরা নিচতলায় থাকি।" },
  // Studium und Beruf
  { id:"a2-120", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Erfahrung", article:"die", plural:"die Erfahrungen", meaning:"অভিজ্ঞতা", example:"Sie hat viel Erfahrung.", exampleBn:"তার অনেক অভিজ্ঞতা আছে।" },
  // Verben
  { id:"a2-121", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"(sich) erinnern", meaning:"মনে করা, স্মরণ করা", example:"Ich erinnere mich an den Tag.", exampleBn:"আমি দিনটার কথা মনে করি।" },
  // Körper und Gesundheit
  { id:"a2-122", level:"A2", topic:"Körper und Gesundheit", type:"other", label:"adjective", word:"erkältet", meaning:"সর্দি লেগেছে এমন", example:"Ich bin erkältet.", exampleBn:"আমার সর্দি লেগেছে।" },
  // Eigenschaften
  { id:"a2-123", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"erlaubt", meaning:"অনুমোদিত, অনুমতি আছে এমন", example:"Rauchen ist hier nicht erlaubt.", exampleBn:"এখানে ধূমপান অনুমোদিত নয়।" },
  // Wörter
  { id:"a2-124", level:"A2", topic:"Wörter", type:"noun", label:"noun", word:"Erlaubnis", article:"die", plural:"—", meaning:"অনুমতি", example:"Ich brauche eine Erlaubnis.", exampleBn:"আমার অনুমতি দরকার।" },
  // Einkaufen
  { id:"a2-125", level:"A2", topic:"Einkaufen", type:"noun", label:"noun", word:"Ermäßigung", article:"die", plural:"die Ermäßigungen", meaning:"ছাড়, মূল্যহ্রাস", example:"Studenten bekommen eine Ermäßigung.", exampleBn:"ছাত্ররা ছাড় পায়।" },
  // Verben
  { id:"a2-126", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"erreichen", meaning:"পৌঁছানো, ধরতে পারা", example:"Wir erreichen den Zug.", exampleBn:"আমরা ট্রেনটা ধরতে পারি।" },
  // Zeit
  { id:"a2-127", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"erst", meaning:"মাত্র, প্রথমে, কেবল", example:"Es ist erst acht Uhr.", exampleBn:"মাত্র আটটা বাজে।" },
  // Wörter
  { id:"a2-128", level:"A2", topic:"Wörter", type:"other", label:"pronoun", word:"etwas", meaning:"কিছু, কোনো কিছু", example:"Ich möchte etwas trinken.", exampleBn:"আমি কিছু পান করতে চাই।" },
  // Studium und Beruf
  { id:"a2-129", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Fach", article:"das", plural:"die Fächer", meaning:"বিষয় (পড়ার), তাক", example:"Deutsch ist mein Fach.", exampleBn:"জার্মান আমার বিষয়।" },
  // Stadt und Verkehr
  { id:"a2-130", level:"A2", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Fahrplan", article:"der", plural:"die Fahrpläne", meaning:"সময়সূচি (বাস/ট্রেনের)", example:"Der Fahrplan hängt dort.", exampleBn:"সময়সূচিটা ওখানে ঝুলছে।" },
  // Verben
  { id:"a2-131", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"fallen", meaning:"পড়ে যাওয়া", example:"Das Kind fällt hin.", exampleBn:"বাচ্চাটা পড়ে যায়।" },
  // Freizeit
  { id:"a2-132", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Fan", article:"der", plural:"die Fans", meaning:"ভক্ত, অনুরাগী", example:"Er ist ein Fan von Fußball.", exampleBn:"সে ফুটবলের ভক্ত।" },
  // Eigenschaften
  { id:"a2-133", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"fantastisch", meaning:"অসাধারণ, দারুণ", example:"Das Essen ist fantastisch.", exampleBn:"খাবারটা অসাধারণ।" },
  // Wörter
  { id:"a2-134", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"fast", meaning:"প্রায়", example:"Es ist fast neun Uhr.", exampleBn:"প্রায় নয়টা বাজে।" },
  // Eigenschaften
  { id:"a2-135", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"faul", meaning:"অলস", example:"Er ist heute faul.", exampleBn:"সে আজ অলস।" },
  // Wohnen
  { id:"a2-136", level:"A2", topic:"Wohnen", type:"noun", label:"noun", word:"Fenster", article:"das", plural:"die Fenster", meaning:"জানালা", example:"Das Fenster ist offen.", exampleBn:"জানালাটা খোলা।" },
  // Zeit
  { id:"a2-137", level:"A2", topic:"Zeit", type:"noun", label:"noun", word:"Ferien", article:"die", plural:"die Ferien", meaning:"ছুটি (স্কুলের)", example:"Die Ferien beginnen morgen.", exampleBn:"ছুটি আগামীকাল শুরু হবে।" },
  // Kommunikation
  { id:"a2-138", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Fernseher", article:"der", plural:"die Fernseher", meaning:"টেলিভিশন, টিভি", example:"Der Fernseher ist neu.", exampleBn:"টিভিটা নতুন।" },
  // Freizeit
  { id:"a2-139", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Fest", article:"das", plural:"die Feste", meaning:"উৎসব, অনুষ্ঠান", example:"Das Fest ist am Samstag.", exampleBn:"উৎসবটা শনিবারে।" },
  { id:"a2-140", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Festival", article:"das", plural:"die Festivals", meaning:"উৎসব (সংগীত/চলচ্চিত্রের)", example:"Das Festival dauert drei Tage.", exampleBn:"উৎসবটা তিন দিন চলবে।" },
  // Eigenschaften
  { id:"a2-141", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"fett", meaning:"চর্বিযুক্ত, মোটা (খাবার)", example:"Das Fleisch ist fett.", exampleBn:"মাংসটা চর্বিযুক্ত।" },
  // Körper und Gesundheit
  { id:"a2-142", level:"A2", topic:"Körper und Gesundheit", type:"other", label:"adjective", word:"fit", meaning:"ফিট, সুস্থ ও সক্রিয়", example:"Sie ist sehr fit.", exampleBn:"সে খুব ফিট।" },
  // Eigenschaften
  { id:"a2-143", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"fleißig", meaning:"পরিশ্রমী", example:"Der Schüler ist fleißig.", exampleBn:"ছাত্রটা পরিশ্রমী।" },
  // Einkaufen
  { id:"a2-144", level:"A2", topic:"Einkaufen", type:"noun", label:"noun", word:"Flohmarkt", article:"der", plural:"die Flohmärkte", meaning:"পুরনো জিনিসের বাজার", example:"Der Flohmarkt ist am Sonntag.", exampleBn:"পুরনো জিনিসের বাজার রবিবারে।" },
  // Reisen
  { id:"a2-145", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"Flug", article:"der", plural:"die Flüge", meaning:"ফ্লাইট, বিমানযাত্রা", example:"Der Flug dauert zwei Stunden.", exampleBn:"ফ্লাইটটা দুই ঘণ্টা লাগে।" },
  // Wetter und Natur
  { id:"a2-146", level:"A2", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Fluss", article:"der", plural:"die Flüsse", meaning:"নদী", example:"Der Fluss ist breit.", exampleBn:"নদীটা প্রশস্ত।" },
  // Kommunikation
  { id:"a2-147", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Fotoapparat", article:"der", plural:"die Fotoapparate", meaning:"ক্যামেরা (ছবি তোলার)", example:"Mein Fotoapparat ist alt.", exampleBn:"আমার ক্যামেরা পুরনো।" },
  // Freizeit
  { id:"a2-148", level:"A2", topic:"Freizeit", type:"verb", label:"verb", word:"fotografieren", meaning:"ছবি তোলা", example:"Ich fotografiere die Stadt.", exampleBn:"আমি শহরের ছবি তুলি।" },
  // Eigenschaften
  { id:"a2-149", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"freiwillig", meaning:"স্বেচ্ছায়, স্বেচ্ছাসেবী", example:"Sie arbeitet freiwillig.", exampleBn:"সে স্বেচ্ছায় কাজ করে।" },
  { id:"a2-150", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"freundlich", meaning:"বন্ধুসুলভ, ভদ্র", example:"Die Frau ist freundlich.", exampleBn:"মহিলাটি বন্ধুসুলভ।" },
  { id:"a2-151", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"frisch", meaning:"তাজা, সতেজ", example:"Das Brot ist frisch.", exampleBn:"রুটিটা তাজা।" },
  { id:"a2-152", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"froh", meaning:"খুশি, আনন্দিত", example:"Ich bin froh.", exampleBn:"আমি খুশি।" },
  // Zeit
  { id:"a2-153", level:"A2", topic:"Zeit", type:"other", label:"adjective", word:"früh", meaning:"ভোরে, আগেভাগে", example:"Ich stehe früh auf.", exampleBn:"আমি ভোরে উঠি।" },
  // Körper und Gesundheit
  { id:"a2-154", level:"A2", topic:"Körper und Gesundheit", type:"verb", label:"verb", word:"(sich) fühlen", meaning:"অনুভব করা", example:"Ich fühle mich gut.", exampleBn:"আমি ভালো অনুভব করি।" },
  // Stadt und Verkehr
  { id:"a2-155", level:"A2", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Führerschein", article:"der", plural:"die Führerscheine", meaning:"ড্রাইভিং লাইসেন্স", example:"Er hat einen Führerschein.", exampleBn:"তার ড্রাইভিং লাইসেন্স আছে।" },
  // Stadt
  { id:"a2-156", level:"A2", topic:"Stadt", type:"noun", label:"noun", word:"Fundsachen", article:"die", plural:"die Fundsachen", meaning:"হারানো জিনিসপত্র", example:"Die Fundsachen sind im Büro.", exampleBn:"হারানো জিনিসপত্র অফিসে আছে।" },
  // Eigenschaften
  { id:"a2-157", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"furchtbar", meaning:"ভয়ানক, ভীষণ খারাপ", example:"Das Wetter ist furchtbar.", exampleBn:"আবহাওয়া ভীষণ খারাপ।" },
  // Essen und Trinken
  { id:"a2-158", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Gabel", article:"die", plural:"die Gabeln", meaning:"কাঁটাচামচ", example:"Die Gabel liegt links.", exampleBn:"কাঁটাচামচটা বাঁয়ে আছে।" },
  // Eigenschaften
  { id:"a2-159", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"ganz", meaning:"পুরো, সম্পূর্ণ", example:"Ich habe den ganzen Tag Zeit.", exampleBn:"আমার সারাদিন সময় আছে।" },
  // Wohnen
  { id:"a2-160", level:"A2", topic:"Wohnen", type:"noun", label:"noun", word:"Garage", article:"die", plural:"die Garagen", meaning:"গ্যারেজ", example:"Das Auto steht in der Garage.", exampleBn:"গাড়িটা গ্যারেজে আছে।" },
  // Familie
  { id:"a2-161", level:"A2", topic:"Familie", type:"other", label:"noun", word:"Geburts-", meaning:"জন্ম- (Geburtsjahr, Geburtsort, Geburtstag)", example:"Mein Geburtstag ist im Mai.", exampleBn:"আমার জন্মদিন মে মাসে।" },
  // Kommunikation
  { id:"a2-162", level:"A2", topic:"Kommunikation", type:"other", label:"adjective", word:"geehrt-", meaning:"সম্মানিত (চিঠিতে: Sehr geehrte...)", example:"Sehr geehrte Frau Müller,", exampleBn:"সম্মানিত মিসেস মুলার," },
  // Eigenschaften
  { id:"a2-163", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"gefährlich", meaning:"বিপজ্জনক", example:"Die Straße ist gefährlich.", exampleBn:"রাস্তাটা বিপজ্জনক।" },
  // Wörter
  { id:"a2-164", level:"A2", topic:"Wörter", type:"noun", label:"noun", word:"Gegenteil", article:"das", plural:"die Gegenteile", meaning:"বিপরীত, উল্টো", example:"Das Gegenteil ist richtig.", exampleBn:"উল্টোটাই ঠিক।" },
  { id:"a2-165", level:"A2", topic:"Wörter", type:"other", label:"preposition", word:"gegenüber", meaning:"বিপরীতে, মুখোমুখি", example:"Das Café ist gegenüber dem Bahnhof.", exampleBn:"ক্যাফেটা স্টেশনের বিপরীতে।" },
  // Studium und Beruf
  { id:"a2-166", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Gehalt", article:"das", plural:"die Gehälter", meaning:"বেতন", example:"Mein Gehalt kommt am Monatsende.", exampleBn:"আমার বেতন মাসের শেষে আসে।" },
  // Einkaufen
  { id:"a2-167", level:"A2", topic:"Einkaufen", type:"noun", label:"noun", word:"Geldbörse", article:"die", plural:"die Geldbörsen", meaning:"মানিব্যাগ, পার্স", example:"Meine Geldbörse ist leer.", exampleBn:"আমার মানিব্যাগ খালি।" },
  // Eigenschaften
  { id:"a2-168", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"genau", meaning:"ঠিক, নির্ভুল", example:"Das ist genau richtig.", exampleBn:"এটা একদম ঠিক।" },
  // Wörter
  { id:"a2-169", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"genug", meaning:"যথেষ্ট", example:"Ich habe genug Zeit.", exampleBn:"আমার যথেষ্ট সময় আছে।" },
  // Kommunikation
  { id:"a2-170", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Gerät", article:"das", plural:"die Geräte", meaning:"যন্ত্রপাতি, সরঞ্জাম", example:"Das Gerät funktioniert gut.", exampleBn:"যন্ত্রটা ভালো কাজ করে।" },
  // Essen und Trinken
  { id:"a2-171", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Gericht", article:"das", plural:"die Gerichte", meaning:"খাবার পদ, আদালত", example:"Das Gericht schmeckt gut.", exampleBn:"খাবার পদটা সুস্বাদু।" },
  // Studium und Beruf
  { id:"a2-172", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Geschichte", article:"die", plural:"die Geschichten", meaning:"ইতিহাস, গল্প", example:"Ich lese eine Geschichte.", exampleBn:"আমি একটি গল্প পড়ি।" },
  // Essen und Trinken
  { id:"a2-173", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Geschirr", article:"das", plural:"—", meaning:"বাসনপত্র", example:"Das Geschirr ist sauber.", exampleBn:"বাসনপত্র পরিষ্কার।" },
  // Körper und Gesundheit
  { id:"a2-174", level:"A2", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Gesicht", article:"das", plural:"die Gesichter", meaning:"মুখ, মুখমণ্ডল", example:"Ihr Gesicht ist freundlich.", exampleBn:"তার মুখ বন্ধুসুলভ দেখায়।" },
  { id:"a2-175", level:"A2", topic:"Körper und Gesundheit", type:"other", label:"adjective", word:"gesund", meaning:"সুস্থ, স্বাস্থ্যকর", example:"Obst ist gesund.", exampleBn:"ফল স্বাস্থ্যকর।" },
  { id:"a2-176", level:"A2", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Gesundheit", article:"die", plural:"—", meaning:"স্বাস্থ্য", example:"Gesundheit ist wichtig.", exampleBn:"স্বাস্থ্য গুরুত্বপূর্ণ।" },
  // Wetter und Natur
  { id:"a2-177", level:"A2", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Gewitter", article:"das", plural:"die Gewitter", meaning:"বজ্রঝড়", example:"Das Gewitter kommt heute Nacht.", exampleBn:"আজ রাতে বজ্রঝড় আসবে।" },
  // Freizeit
  { id:"a2-178", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Gitarre", article:"die", plural:"die Gitarren", meaning:"গিটার", example:"Sie spielt Gitarre.", exampleBn:"সে গিটার বাজায়।" },
  // Körper und Gesundheit
  { id:"a2-179", level:"A2", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Grippe", article:"die", plural:"—", meaning:"ফ্লু, ইনফ্লুয়েঞ্জা", example:"Er hat die Grippe.", exampleBn:"তার ফ্লু হয়েছে।" },
  { id:"a2-180", level:"A2", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Hals", article:"der", plural:"die Hälse", meaning:"গলা, ঘাড়", example:"Mein Hals tut weh.", exampleBn:"আমার গলা ব্যথা করছে।" },
  // Essen und Trinken
  { id:"a2-181", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Hamburger", article:"der", plural:"die Hamburger", meaning:"হ্যামবার্গার", example:"Ich esse einen Hamburger.", exampleBn:"আমি একটি হ্যামবার্গার খাই।" },
  // Verben
  { id:"a2-182", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"hängen", meaning:"ঝুলানো, ঝুলে থাকা", example:"Das Bild hängt an der Wand.", exampleBn:"ছবিটা দেয়ালে ঝুলছে।" },
  // Eigenschaften
  { id:"a2-183", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"hart", meaning:"শক্ত, কঠিন", example:"Das Brot ist hart.", exampleBn:"রুটিটা শক্ত।" },
  { id:"a2-184", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"hässlich", meaning:"কুৎসিত, দেখতে খারাপ", example:"Das Haus ist hässlich.", exampleBn:"বাড়িটা দেখতে খারাপ।" },
  // Stadt
  { id:"a2-185", level:"A2", topic:"Stadt", type:"noun", label:"noun", word:"Hauptstadt", article:"die", plural:"die Hauptstädte", meaning:"রাজধানী", example:"Dhaka ist die Hauptstadt.", exampleBn:"ঢাকা রাজধানী।" },
  // Wohnen
  { id:"a2-186", level:"A2", topic:"Wohnen", type:"noun", label:"noun", word:"Haushalt", article:"der", plural:"die Haushalte", meaning:"সংসার, গৃহস্থালি", example:"Sie führt den Haushalt.", exampleBn:"তিনি সংসার চালান।" },
  // Studium und Beruf
  { id:"a2-187", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Heft", article:"das", plural:"die Hefte", meaning:"খাতা", example:"Mein Heft ist voll.", exampleBn:"আমার খাতা ভরে গেছে।" },
  // Wetter und Natur
  { id:"a2-188", level:"A2", topic:"Wetter und Natur", type:"other", label:"adjective", word:"heiß", meaning:"গরম (আবহাওয়া/খাবার)", example:"Der Tee ist heiß.", exampleBn:"চা গরম।" },
  // Wohnen
  { id:"a2-189", level:"A2", topic:"Wohnen", type:"noun", label:"noun", word:"Heizung", article:"die", plural:"die Heizungen", meaning:"হিটার, তাপব্যবস্থা", example:"Die Heizung ist an.", exampleBn:"হিটার চালু আছে।" },
  // Kleidung
  { id:"a2-190", level:"A2", topic:"Kleidung", type:"noun", label:"noun", word:"Hemd", article:"das", plural:"die Hemden", meaning:"শার্ট", example:"Das Hemd ist weiß.", exampleBn:"শার্টটা সাদা।" },
  // Wörter
  { id:"a2-191", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"her", meaning:"এদিকে, এখানে (আসা বোঝাতে)", example:"Komm bitte her!", exampleBn:"দয়া করে এদিকে এসো!" },
  { id:"a2-192", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"heraus", meaning:"বাইরে (ভেতর থেকে)", example:"Komm bitte heraus!", exampleBn:"দয়া করে বাইরে এসো!" },
  { id:"a2-193", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"herein", meaning:"ভেতরে (বাইরে থেকে)", example:"Komm bitte herein!", exampleBn:"দয়া করে ভেতরে এসো!" },
  // Studium und Beruf
  { id:"a2-194", level:"A2", topic:"Studium und Beruf", type:"verb", label:"verb", word:"herstellen", meaning:"উৎপাদন করা, তৈরি করা (কারখানায়)", example:"Die Firma stellt Autos her.", exampleBn:"কোম্পানিটা গাড়ি উৎপাদন করে।" },
  // Kommunikation
  { id:"a2-195", level:"A2", topic:"Kommunikation", type:"verb", label:"verb", word:"herunterladen", meaning:"ডাউনলোড করা", example:"Ich lade die Datei herunter.", exampleBn:"আমি ফাইলটা ডাউনলোড করি।" },
  // Wetter und Natur
  { id:"a2-196", level:"A2", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Himmel", article:"der", plural:"—", meaning:"আকাশ", example:"Der Himmel ist blau.", exampleBn:"আকাশ নীল।" },
  // Wörter
  { id:"a2-197", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"hin", meaning:"ওদিকে, সেখানে (যাওয়া বোঝাতে)", example:"Geh bitte hin!", exampleBn:"দয়া করে ওদিকে যাও!" },
  { id:"a2-198", level:"A2", topic:"Wörter", type:"other", label:"preposition", word:"hinter", meaning:"পেছনে (কোনো কিছুর)", example:"Der Garten ist hinter dem Haus.", exampleBn:"বাগানটা বাড়ির পেছনে।" },
  // Verben
  { id:"a2-199", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"hoffen", meaning:"আশা করা", example:"Ich hoffe auf gutes Wetter.", exampleBn:"আমি ভালো আবহাওয়ার আশা করি।" },
  // Wörter
  { id:"a2-200", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"hoffentlich", meaning:"আশা করি", example:"Hoffentlich kommt er bald.", exampleBn:"আশা করি সে শীঘ্রই আসবে।" },
  // Kommunikation
  { id:"a2-201", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Homepage", article:"die", plural:"die Homepages", meaning:"হোমপেজ, ওয়েবসাইটের প্রথম পৃষ্ঠা", example:"Die Homepage ist neu.", exampleBn:"হোমপেজটা নতুন।" },
  // Kleidung
  { id:"a2-202", level:"A2", topic:"Kleidung", type:"noun", label:"noun", word:"Hose", article:"die", plural:"die Hosen", meaning:"প্যান্ট", example:"Die Hose ist blau.", exampleBn:"প্যান্টটা নীল।" },
  // Körper und Gesundheit
  { id:"a2-203", level:"A2", topic:"Körper und Gesundheit", type:"verb", label:"verb", word:"husten", meaning:"কাশি দেওয়া", example:"Er hustet viel.", exampleBn:"সে অনেক কাশি দিচ্ছে।" },
  // Wörter
  { id:"a2-204", level:"A2", topic:"Wörter", type:"noun", label:"noun", word:"Idee", article:"die", plural:"die Ideen", meaning:"ধারণা, আইডিয়া (ভাবনা)", example:"Das ist eine gute Idee.", exampleBn:"এটা একটি ভালো আইডিয়া।" },
  // Kommunikation
  { id:"a2-205", level:"A2", topic:"Kommunikation", type:"verb", label:"verb", word:"(sich) informieren", meaning:"তথ্য নেওয়া, জানা", example:"Ich informiere mich über den Kurs.", exampleBn:"আমি কোর্স সম্পর্কে তথ্য নিই।" },
  // Reisen
  { id:"a2-206", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"Insel", article:"die", plural:"die Inseln", meaning:"দ্বীপ", example:"Die Insel ist klein.", exampleBn:"দ্বীপটা ছোট।" },
  // Freizeit
  { id:"a2-207", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Instrument", article:"das", plural:"die Instrumente", meaning:"বাদ্যযন্ত্র", example:"Sie spielt ein Instrument.", exampleBn:"সে একটি বাদ্যযন্ত্র বাজায়।" },
  // Eigenschaften
  { id:"a2-208", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"intelligent", meaning:"বুদ্ধিমান", example:"Das Kind ist intelligent.", exampleBn:"বাচ্চাটা বুদ্ধিমান।" },
  // Wörter
  { id:"a2-209", level:"A2", topic:"Wörter", type:"noun", label:"noun", word:"Interesse", article:"das", plural:"die Interessen", meaning:"আগ্রহ", example:"Ich habe Interesse an Musik.", exampleBn:"সংগীতে আমার আগ্রহ আছে।" },
  // Verben
  { id:"a2-210", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"(sich) interessieren", meaning:"আগ্রহী হওয়া", example:"Ich interessiere mich für Deutsch.", exampleBn:"আমি জার্মান ভাষায় আগ্রহী।" },
  // Eigenschaften
  { id:"a2-211", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"interessant", meaning:"আকর্ষণীয়, মজার (বিষয়)", example:"Das Buch ist interessant.", exampleBn:"বইটা আকর্ষণীয়।" },
  // Kommunikation
  { id:"a2-212", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Interview", article:"das", plural:"die Interviews", meaning:"সাক্ষাৎকার, ইন্টারভিউ", example:"Das Interview dauert zehn Minuten.", exampleBn:"সাক্ষাৎকারটা দশ মিনিট চলবে।" },
  // Kleidung
  { id:"a2-213", level:"A2", topic:"Kleidung", type:"noun", label:"noun", word:"Jeans", article:"die", plural:"die Jeans", meaning:"জিন্স প্যান্ট", example:"Die Jeans ist neu.", exampleBn:"জিন্স প্যান্টটা নতুন।" },
  // Wörter
  { id:"a2-214", level:"A2", topic:"Wörter", type:"other", label:"pronoun", word:"jeder", meaning:"প্রত্যেকে, প্রতিটি (পুংলিঙ্গ)", example:"Jeder Tag ist wichtig.", exampleBn:"প্রতিটি দিন গুরুত্বপূর্ণ।" },
  { id:"a2-215", level:"A2", topic:"Wörter", type:"other", label:"pronoun", word:"jemand", meaning:"কেউ, কেউ একজন", example:"Jemand wartet draußen.", exampleBn:"কেউ বাইরে অপেক্ষা করছে।" },
  // Freizeit
  { id:"a2-216", level:"A2", topic:"Freizeit", type:"verb", label:"verb", word:"joggen", meaning:"জগিং করা, ধীরে দৌড়ানো", example:"Ich jogge im Park.", exampleBn:"আমি পার্কে জগিং করি।" },
  // Reisen
  { id:"a2-217", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"Jugendherberge", article:"die", plural:"die Jugendherbergen", meaning:"যুব হোস্টেল", example:"Die Jugendherberge ist billig.", exampleBn:"যুব হোস্টেলটা সস্তা।" },
  // Menschen
  { id:"a2-218", level:"A2", topic:"Menschen", type:"noun", label:"noun", word:"Jugendliche", article:"die", plural:"die Jugendlichen", meaning:"কিশোরী, তরুণী", example:"Die Jugendliche lernt Deutsch.", exampleBn:"কিশোরীটি জার্মান শেখে।" },
  // Zeit
  { id:"a2-219", level:"A2", topic:"Zeit", type:"noun", label:"noun", word:"Kalender", article:"der", plural:"die Kalender", meaning:"ক্যালেন্ডার, পঞ্জিকা", example:"Der Kalender hängt an der Wand.", exampleBn:"ক্যালেন্ডারটা দেয়ালে ঝুলছে।" },
  // Wetter und Natur
  { id:"a2-220", level:"A2", topic:"Wetter und Natur", type:"other", label:"adjective", word:"kalt", meaning:"ঠান্ডা", example:"Es ist heute kalt.", exampleBn:"আজ ঠান্ডা।" },
  // Kommunikation
  { id:"a2-221", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Kamera", article:"die", plural:"die Kameras", meaning:"ক্যামেরা (ডিজিটাল)", example:"Meine Kamera ist klein.", exampleBn:"আমার ক্যামেরা ছোট।" },
  // Essen und Trinken
  { id:"a2-222", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Käse", article:"der", plural:"—", meaning:"পনির, চিজ", example:"Ich esse gern Käse.", exampleBn:"আমি পনির খেতে পছন্দ করি।" },
  // Wetter und Natur
  { id:"a2-223", level:"A2", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Katze", article:"die", plural:"die Katzen", meaning:"বিড়াল", example:"Die Katze schläft.", exampleBn:"বিড়ালটা ঘুমাচ্ছে।" },
  // Einkaufen
  { id:"a2-224", level:"A2", topic:"Einkaufen", type:"noun", label:"noun", word:"Kaufhaus", article:"das", plural:"die Kaufhäuser", meaning:"ডিপার্টমেন্ট স্টোর", example:"Das Kaufhaus ist in der Stadt.", exampleBn:"ডিপার্টমেন্ট স্টোরটা শহরে।" },
  // Wohnen
  { id:"a2-225", level:"A2", topic:"Wohnen", type:"noun", label:"noun", word:"Keller", article:"der", plural:"die Keller", meaning:"বেসমেন্ট, মাটির নিচের ঘর", example:"Der Keller ist dunkel.", exampleBn:"বেসমেন্টটা অন্ধকার।" },
  // Studium und Beruf
  { id:"a2-226", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Kenntnisse", article:"die", plural:"die Kenntnisse", meaning:"জ্ঞান, দক্ষতা (ভাষা/বিষয়ে)", example:"Sie hat gute Deutschkenntnisse.", exampleBn:"তার জার্মান জ্ঞান ভালো।" },
  // Kleidung
  { id:"a2-227", level:"A2", topic:"Kleidung", type:"noun", label:"noun", word:"Kette", article:"die", plural:"die Ketten", meaning:"শিকল, গলার হার", example:"Die Kette ist aus Gold.", exampleBn:"হারটা সোনার।" },
  // Stadt
  { id:"a2-228", level:"A2", topic:"Stadt", type:"noun", label:"noun", word:"Kirche", article:"die", plural:"die Kirchen", meaning:"গির্জা", example:"Die Kirche ist alt.", exampleBn:"গির্জাটা পুরনো।" },
  // Verben
  { id:"a2-229", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"klappen", meaning:"সফল হওয়া, ঠিকঠাক চলা", example:"Das klappt gut.", exampleBn:"এটা ভালোভাবে চলছে।" },
  // Freizeit
  { id:"a2-230", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Klavier", article:"das", plural:"die Klaviere", meaning:"পিয়ানো", example:"Sie spielt Klavier.", exampleBn:"সে পিয়ানো বাজায়।" },
  // Kleidung
  { id:"a2-231", level:"A2", topic:"Kleidung", type:"noun", label:"noun", word:"Kleid", article:"das", plural:"die Kleider", meaning:"পোশাক, ড্রেস (মেয়েদের)", example:"Das Kleid ist schön.", exampleBn:"ড্রেসটা সুন্দর।" },
  // Eigenschaften
  { id:"a2-232", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"klug", meaning:"চালাক, জ্ঞানী", example:"Das war klug.", exampleBn:"এটা চালাকির কাজ ছিল।" },
  { id:"a2-233", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"komisch", meaning:"অদ্ভুত, হাস্যকর", example:"Das ist komisch.", exampleBn:"এটা অদ্ভুত।" },
  // Kommunikation
  { id:"a2-234", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Kontakt", article:"der", plural:"die Kontakte", meaning:"যোগাযোগ, সংস্পর্শ", example:"Wir haben Kontakt.", exampleBn:"আমাদের যোগাযোগ আছে।" },
  // Verben
  { id:"a2-235", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"kontrollieren", meaning:"পরীক্ষা করা, নিয়ন্ত্রণ করা", example:"Er kontrolliert die Tickets.", exampleBn:"সে টিকিটগুলো পরীক্ষা করে।" },
  // Freizeit
  { id:"a2-236", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Konzert", article:"das", plural:"die Konzerte", meaning:"কনসার্ট, সংগীতানুষ্ঠান", example:"Das Konzert beginnt um acht.", exampleBn:"কনসার্ট আটটায় শুরু হবে।" },
  // Körper und Gesundheit
  { id:"a2-237", level:"A2", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Körper", article:"der", plural:"die Körper", meaning:"শরীর, দেহ", example:"Sport ist gut für den Körper.", exampleBn:"খেলাধুলা শরীরের জন্য ভালো।" },
  { id:"a2-238", level:"A2", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Kosmetik", article:"die", plural:"—", meaning:"প্রসাধনী", example:"Sie kauft Kosmetik.", exampleBn:"সে প্রসাধনী কেনে।" },
  // Einkaufen
  { id:"a2-239", level:"A2", topic:"Einkaufen", type:"other", label:"adjective", word:"kostenlos", meaning:"বিনামূল্যে, ফ্রি", example:"Der Kurs ist kostenlos.", exampleBn:"কোর্সটা বিনামূল্যে।" },
  // Körper und Gesundheit
  { id:"a2-240", level:"A2", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Krankenhaus", article:"das", plural:"die Krankenhäuser", meaning:"হাসপাতাল", example:"Das Krankenhaus ist groß.", exampleBn:"হাসপাতালটা বড়।" },
  { id:"a2-241", level:"A2", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Krankenkasse", article:"die", plural:"die Krankenkassen", meaning:"স্বাস্থ্যবিমা প্রতিষ্ঠান", example:"Die Krankenkasse zahlt das.", exampleBn:"স্বাস্থ্যবিমা প্রতিষ্ঠান এটা পরিশোধ করে।" },
  { id:"a2-242", level:"A2", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Krankheit", article:"die", plural:"die Krankheiten", meaning:"অসুখ, রোগ", example:"Die Krankheit ist gefährlich.", exampleBn:"রোগটা বিপজ্জনক।" },
  // Einkaufen
  { id:"a2-243", level:"A2", topic:"Einkaufen", type:"noun", label:"noun", word:"Kredit", article:"der", plural:"die Kredite", meaning:"ঋণ, ক্রেডিট", example:"Er braucht einen Kredit.", exampleBn:"তার ঋণ দরকার।" },
  // Stadt und Verkehr
  { id:"a2-244", level:"A2", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Kreuzung", article:"die", plural:"die Kreuzungen", meaning:"চৌরাস্তা, মোড়", example:"Die Kreuzung ist gefährlich.", exampleBn:"মোড়টা বিপজ্জনক।" },
  // Freizeit
  { id:"a2-245", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Krimi", article:"der", plural:"die Krimis", meaning:"অপরাধমূলক গল্প/সিনেমা", example:"Der Krimi ist spannend.", exampleBn:"অপরাধমূলক সিনেমাটা রোমাঞ্চকর।" },
  // Wetter und Natur
  { id:"a2-246", level:"A2", topic:"Wetter und Natur", type:"other", label:"adjective", word:"kühl", meaning:"শীতল, ঠান্ডা (হালকা)", example:"Es ist kühl heute.", exampleBn:"আজ শীতল।" },
  // Freizeit
  { id:"a2-247", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Kultur", article:"die", plural:"die Kulturen", meaning:"সংস্কৃতি", example:"Ich mag die deutsche Kultur.", exampleBn:"আমি জার্মান সংস্কৃতি পছন্দ করি।" },
  // Studium und Beruf
  { id:"a2-248", level:"A2", topic:"Studium und Beruf", type:"verb", label:"verb", word:"kündigen", meaning:"চাকরি/চুক্তি বাতিল করা, ছেড়ে দেওয়া", example:"Sie kündigt ihren Job.", exampleBn:"সে তার চাকরি ছেড়ে দেয়।" },
  // Freizeit
  { id:"a2-249", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Kunst", article:"die", plural:"die Künste", meaning:"শিল্পকলা", example:"Kunst ist interessant.", exampleBn:"শিল্পকলা আকর্ষণীয়।" },
  // Wohnen
  { id:"a2-250", level:"A2", topic:"Wohnen", type:"noun", label:"noun", word:"Lampe", article:"die", plural:"die Lampen", meaning:"বাতি, ল্যাম্প", example:"Die Lampe ist hell.", exampleBn:"বাতিটা উজ্জ্বল।" },
  // Wetter und Natur
  { id:"a2-251", level:"A2", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Landschaft", article:"die", plural:"die Landschaften", meaning:"প্রাকৃতিক দৃশ্য, ভূদৃশ্য", example:"Die Landschaft ist schön.", exampleBn:"প্রাকৃতিক দৃশ্যটা সুন্দর।" },
  // Eigenschaften
  { id:"a2-252", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"langweilig", meaning:"একঘেয়ে, বিরক্তিকর (সময়)", example:"Der Film ist langweilig.", exampleBn:"সিনেমাটা একঘেয়ে।" },
  // Kommunikation
  { id:"a2-253", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Laptop", article:"der", plural:"die Laptops", meaning:"ল্যাপটপ", example:"Mein Laptop ist neu.", exampleBn:"আমার ল্যাপটপ নতুন।" },
  // Verben
  { id:"a2-254", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"lassen", meaning:"ছেড়ে দেওয়া, করতে দেওয়া, রেখে যাওয়া", example:"Lass mich bitte gehen!", exampleBn:"দয়া করে আমাকে যেতে দাও!" },
  // Eigenschaften
  { id:"a2-255", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"leer", meaning:"খালি", example:"Das Glas ist leer.", exampleBn:"গ্লাসটা খালি।" },
  // Menschen
  { id:"a2-256", level:"A2", topic:"Menschen", type:"verb", label:"verb", word:"leidtun", meaning:"দুঃখিত হওয়া, খারাপ লাগা", example:"Es tut mir leid.", exampleBn:"আমি দুঃখিত।" },
  // Verben
  { id:"a2-257", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"leihen", meaning:"ধার দেওয়া/নেওয়া", example:"Kannst du mir Geld leihen?", exampleBn:"তুমি কি আমাকে টাকা ধার দিতে পারো?" },
  // Einkaufen
  { id:"a2-258", level:"A2", topic:"Einkaufen", type:"verb", label:"verb", word:"liefern", meaning:"সরবরাহ করা, পৌঁছে দেওয়া (পণ্য)", example:"Die Firma liefert das Paket.", exampleBn:"কোম্পানিটা প্যাকেটটা পৌঁছে দেয়।" },
  // Kommunikation
  { id:"a2-259", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Link", article:"der", plural:"die Links", meaning:"লিংক (ওয়েবের)", example:"Der Link funktioniert nicht.", exampleBn:"লিংকটা কাজ করছে না।" },
  // Essen und Trinken
  { id:"a2-260", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Löffel", article:"der", plural:"die Löffel", meaning:"চামচ", example:"Der Löffel ist sauber.", exampleBn:"চামচটা পরিষ্কার।" },
  // Menschen
  { id:"a2-261", level:"A2", topic:"Menschen", type:"noun", label:"noun", word:"Lüge", article:"die", plural:"die Lügen", meaning:"মিথ্যা কথা", example:"Das ist eine Lüge.", exampleBn:"এটা মিথ্যা কথা।" },
  { id:"a2-262", level:"A2", topic:"Menschen", type:"verb", label:"verb", word:"lügen", meaning:"মিথ্যা বলা", example:"Er lügt oft.", exampleBn:"সে প্রায়ই মিথ্যা বলে।" },
  { id:"a2-263", level:"A2", topic:"Menschen", type:"noun", label:"noun", word:"Lust", article:"die", plural:"—", meaning:"ইচ্ছা, মন চাওয়া", example:"Ich habe Lust auf Tee.", exampleBn:"আমার চা খেতে মন চাইছে।" },
  // Körper und Gesundheit
  { id:"a2-264", level:"A2", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Magen", article:"der", plural:"die Mägen", meaning:"পাকস্থলী, পেট (ভেতরের)", example:"Mein Magen tut weh.", exampleBn:"আমার পেট ব্যথা করছে।" },
  // Kommunikation
  { id:"a2-265", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Mailbox", article:"die", plural:"die Mailboxen", meaning:"ভয়েসমেইল বাক্স", example:"Sprich auf die Mailbox!", exampleBn:"ভয়েসমেইলে বার্তা রাখো!" },
  // Wörter
  { id:"a2-266", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"mal", meaning:"একবার, তো (কথ্য জোর)", example:"Komm mal her!", exampleBn:"একবার এদিকে এসো তো!" },
  // Zeit
  { id:"a2-267", level:"A2", topic:"Zeit", type:"noun", label:"noun", word:"Mal", article:"das", plural:"die Male", meaning:"বার, দফা", example:"Das erste Mal war schwer.", exampleBn:"প্রথমবার কঠিন ছিল।" },
  // Freizeit
  { id:"a2-268", level:"A2", topic:"Freizeit", type:"verb", label:"verb", word:"malen", meaning:"আঁকা, রং করা", example:"Die Kinder malen ein Bild.", exampleBn:"বাচ্চারা একটি ছবি আঁকছে।" },
  // Wörter
  { id:"a2-269", level:"A2", topic:"Wörter", type:"other", label:"pronoun", word:"manch-", meaning:"কোনো কোনো, অনেকেই", example:"Manche Leute kommen zu spät.", exampleBn:"কোনো কোনো লোক দেরি করে আসে।" },
  // Zeit
  { id:"a2-270", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"manchmal", meaning:"মাঝে মাঝে", example:"Manchmal regnet es.", exampleBn:"মাঝে মাঝে বৃষ্টি হয়।" },
  // Freizeit
  { id:"a2-271", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Mannschaft", article:"die", plural:"die Mannschaften", meaning:"দল, টিম (খেলার)", example:"Die Mannschaft gewinnt.", exampleBn:"দলটা জেতে।" },
  // Kleidung
  { id:"a2-272", level:"A2", topic:"Kleidung", type:"noun", label:"noun", word:"Mantel", article:"der", plural:"die Mäntel", meaning:"কোট, লম্বা জ্যাকেট", example:"Der Mantel ist warm.", exampleBn:"কোটটা গরম।" },
  // Einkaufen
  { id:"a2-273", level:"A2", topic:"Einkaufen", type:"noun", label:"noun", word:"Markt", article:"der", plural:"die Märkte", meaning:"বাজার", example:"Der Markt ist am Samstag.", exampleBn:"বাজার শনিবারে বসে।" },
  // Körper und Gesundheit
  { id:"a2-274", level:"A2", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Medikament", article:"das", plural:"die Medikamente", meaning:"ওষুধ", example:"Das Medikament hilft.", exampleBn:"ওষুধটা কাজ করে।" },
  // Kommunikation
  { id:"a2-275", level:"A2", topic:"Kommunikation", type:"verb", label:"verb", word:"meinen", meaning:"মনে করা, বলতে চাওয়া", example:"Was meinst du?", exampleBn:"তুমি কী মনে করো?" },
  { id:"a2-276", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Meinung", article:"die", plural:"die Meinungen", meaning:"মতামত", example:"Das ist meine Meinung.", exampleBn:"এটা আমার মতামত।" },
  // Zeit
  { id:"a2-277", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"meistens", meaning:"বেশিরভাগ সময়, সাধারণত", example:"Meistens stehe ich früh auf.", exampleBn:"বেশিরভাগ সময় আমি ভোরে উঠি।" },
  // Wörter
  { id:"a2-278", level:"A2", topic:"Wörter", type:"noun", label:"noun", word:"Menge", article:"die", plural:"die Mengen", meaning:"পরিমাণ, অনেকটা", example:"Eine Menge Leute sind da.", exampleBn:"অনেক লোক আছে।" },
  // Verben
  { id:"a2-279", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"merken", meaning:"লক্ষ্য করা, মনে রাখা", example:"Ich merke mir das Wort.", exampleBn:"আমি শব্দটা মনে রাখি।" },
  // Studium und Beruf
  { id:"a2-280", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Messe", article:"die", plural:"die Messen", meaning:"মেলা, বাণিজ্যমেলা", example:"Die Messe ist in Berlin.", exampleBn:"মেলাটা বার্লিনে।" },
  // Essen und Trinken
  { id:"a2-281", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Messer", article:"das", plural:"die Messer", meaning:"ছুরি", example:"Das Messer ist scharf.", exampleBn:"ছুরিটা ধারালো।" },
  // Wörter
  { id:"a2-282", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"mindestens", meaning:"কমপক্ষে, অন্তত", example:"Das dauert mindestens eine Stunde.", exampleBn:"এটা কমপক্ষে এক ঘণ্টা লাগবে।" },
  // Essen und Trinken
  { id:"a2-283", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Mineralwasser", article:"das", plural:"—", meaning:"মিনারেল ওয়াটার", example:"Ich trinke Mineralwasser.", exampleBn:"আমি মিনারেল ওয়াটার পান করি।" },
  // Studium und Beruf
  { id:"a2-284", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Mitarbeiter", article:"der", plural:"die Mitarbeiter", meaning:"কর্মচারী, সহকর্মী (পুরুষ)", example:"Der Mitarbeiter hilft mir.", exampleBn:"কর্মচারীটি আমাকে সাহায্য করেন।" },
  // Essen und Trinken
  { id:"a2-285", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Mittagessen", article:"das", plural:"die Mittagessen", meaning:"দুপুরের খাবার", example:"Das Mittagessen ist fertig.", exampleBn:"দুপুরের খাবার তৈরি।" },
  // Wörter
  { id:"a2-286", level:"A2", topic:"Wörter", type:"noun", label:"noun", word:"Mittel", article:"das", plural:"die Mittel", meaning:"উপায়, মাধ্যম, ওষুধ (প্রতিকার)", example:"Das ist ein gutes Mittel.", exampleBn:"এটা একটি ভালো উপায়।" },
  // Kommunikation
  { id:"a2-287", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Mobiltelefon", article:"das", plural:"die Mobiltelefone", meaning:"মোবাইল ফোন (Mobiltelefon)", example:"Mein Mobiltelefon ist alt.", exampleBn:"আমার মোবাইল ফোন পুরনো।" },
  // Kleidung
  { id:"a2-288", level:"A2", topic:"Kleidung", type:"noun", label:"noun", word:"Mode", article:"die", plural:"die Moden", meaning:"ফ্যাশন", example:"Mode ist teuer.", exampleBn:"ফ্যাশন ব্যয়বহুল।" },
  // Eigenschaften
  { id:"a2-289", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"modern", meaning:"আধুনিক", example:"Die Wohnung ist modern.", exampleBn:"বাসাটা আধুনিক।" },
  // Stadt und Verkehr
  { id:"a2-290", level:"A2", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Motor", article:"der", plural:"die Motoren", meaning:"ইঞ্জিন, মোটর", example:"Der Motor ist laut.", exampleBn:"ইঞ্জিনটা শব্দ করে।" },
  { id:"a2-291", level:"A2", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Motorroller", article:"der", plural:"die Motorroller", meaning:"স্কুটার, মোটরসাইকেল (ছোট)", example:"Der Motorroller ist schnell.", exampleBn:"স্কুটারটা দ্রুতগামী।" },
  // Wohnen
  { id:"a2-292", level:"A2", topic:"Wohnen", type:"noun", label:"noun", word:"Müll", article:"der", plural:"—", meaning:"আবর্জনা, ময়লা", example:"Der Müll stinkt.", exampleBn:"আবর্জনায় দুর্গন্ধ।" },
  // Freizeit
  { id:"a2-293", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Museum", article:"das", plural:"die Museen", meaning:"জাদুঘর", example:"Das Museum ist interessant.", exampleBn:"জাদুঘরটা আকর্ষণীয়।" },
  { id:"a2-294", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Musik", article:"die", plural:"—", meaning:"সংগীত, গান-বাজনা", example:"Ich höre gern Musik.", exampleBn:"আমি গান শুনতে পছন্দ করি।" },
  // Kleidung
  { id:"a2-295", level:"A2", topic:"Kleidung", type:"noun", label:"noun", word:"Mütze", article:"die", plural:"die Mützen", meaning:"টুপি (শীতের)", example:"Die Mütze ist warm.", exampleBn:"টুপিটা গরম।" },
  // Wohnen
  { id:"a2-296", level:"A2", topic:"Wohnen", type:"noun", label:"noun", word:"Nachbar", article:"der", plural:"die Nachbarn", meaning:"প্রতিবেশী (পুরুষ)", example:"Mein Nachbar ist freundlich.", exampleBn:"আমার প্রতিবেশী বন্ধুসুলভ।" },
  { id:"a2-297", level:"A2", topic:"Wohnen", type:"noun", label:"noun", word:"Nachbarin", article:"die", plural:"die Nachbarinnen", meaning:"প্রতিবেশী (নারী)", example:"Meine Nachbarin hilft mir.", exampleBn:"আমার নারী প্রতিবেশী আমাকে সাহায্য করেন।" },
  // Kommunikation
  { id:"a2-298", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Nachricht", article:"die", plural:"die Nachrichten", meaning:"খবর, বার্তা", example:"Die Nachricht ist gut.", exampleBn:"খবরটা ভালো।" },
  // Zeit
  { id:"a2-299", level:"A2", topic:"Zeit", type:"other", label:"adjective", word:"nächste", meaning:"পরবর্তী, আগামী (রূপ)", example:"Nächste Woche habe ich frei.", exampleBn:"আগামী সপ্তাহে আমার ছুটি।" },
  // Stadt
  { id:"a2-300", level:"A2", topic:"Stadt", type:"noun", label:"noun", word:"Nähe", article:"die", plural:"—", meaning:"কাছাকাছি এলাকা, নৈকট্য", example:"Der Bahnhof ist in der Nähe.", exampleBn:"স্টেশনটা কাছেই।" },
  // Eigenschaften
  { id:"a2-301", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"nass", meaning:"ভেজা", example:"Meine Schuhe sind nass.", exampleBn:"আমার জুতা ভেজা।" },
  // Wetter und Natur
  { id:"a2-302", level:"A2", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Natur", article:"die", plural:"—", meaning:"প্রকৃতি", example:"Ich liebe die Natur.", exampleBn:"আমি প্রকৃতি ভালোবাসি।" },
  // Wörter
  { id:"a2-303", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"natürlich", meaning:"অবশ্যই, স্বাভাবিকভাবে", example:"Natürlich komme ich mit.", exampleBn:"অবশ্যই আমি সঙ্গে যাব।" },
  { id:"a2-304", level:"A2", topic:"Wörter", type:"other", label:"preposition", word:"neben", meaning:"পাশে", example:"Das Café ist neben dem Bahnhof.", exampleBn:"ক্যাফেটা স্টেশনের পাশে।" },
  // Wohnen
  { id:"a2-305", level:"A2", topic:"Wohnen", type:"other", label:"adverb", word:"nebenan", meaning:"পাশের বাড়িতে/ঘরে", example:"Er wohnt nebenan.", exampleBn:"সে পাশের বাড়িতে থাকে।" },
  // Wetter und Natur
  { id:"a2-306", level:"A2", topic:"Wetter und Natur", type:"other", label:"adjective", word:"neblig", meaning:"কুয়াশাচ্ছন্ন", example:"Es ist neblig heute.", exampleBn:"আজ কুয়াশা।" },
  // Verben
  { id:"a2-307", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"nennen", meaning:"নাম বলা, উল্লেখ করা", example:"Nenne bitte deinen Namen!", exampleBn:"দয়া করে তোমার নাম বলো!" },
  // Eigenschaften
  { id:"a2-308", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"nervös", meaning:"নার্ভাস, উদ্বিগ্ন", example:"Ich bin nervös.", exampleBn:"আমি নার্ভাস।" },
  { id:"a2-309", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"nett", meaning:"ভালো, সদয় (আচরণে)", example:"Das ist nett von dir.", exampleBn:"এটা তোমার সদয়তা।" },
  // Wörter
  { id:"a2-310", level:"A2", topic:"Wörter", type:"other", label:"pronoun", word:"niemand", meaning:"কেউ না, কেউই নয়", example:"Niemand ist hier.", exampleBn:"এখানে কেউ নেই।" },
  { id:"a2-311", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"nirgends", meaning:"কোথাও না", example:"Ich finde den Schlüssel nirgends.", exampleBn:"আমি চাবিটা কোথাও পাচ্ছি না।" },
  // Studium und Beruf
  { id:"a2-312", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Note", article:"die", plural:"die Noten", meaning:"নম্বর, গ্রেড (পরীক্ষার)", example:"Meine Note ist gut.", exampleBn:"আমার নম্বর ভালো।" },
  // Verben
  { id:"a2-313", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"notieren", meaning:"লিখে রাখা, নোট করা", example:"Ich notiere die Adresse.", exampleBn:"আমি ঠিকানাটা লিখে রাখি।" },
  // Kommunikation
  { id:"a2-314", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Notiz", article:"die", plural:"die Notizen", meaning:"নোট, ছোট লেখা", example:"Die Notiz ist wichtig.", exampleBn:"নোটটা গুরুত্বপূর্ণ।" },
  // Eigenschaften
  { id:"a2-315", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"notwendig", meaning:"প্রয়োজনীয়, দরকারি", example:"Das ist notwendig.", exampleBn:"এটা প্রয়োজনীয়।" },
  // Essen und Trinken
  { id:"a2-316", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Nudel", article:"die", plural:"die Nudeln", meaning:"নুডলস, পাস্তা", example:"Ich esse gern Nudeln.", exampleBn:"আমি নুডলস খেতে পছন্দ করি।" },
  // Eigenschaften
  { id:"a2-317", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"nützlich", meaning:"উপকারী, কাজের", example:"Das Buch ist nützlich.", exampleBn:"বইটা উপকারী।" },
  { id:"a2-318", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"offen", meaning:"খোলা (A2)", example:"Die Tür ist offen.", exampleBn:"দরজাটা খোলা।" },
  // Körper und Gesundheit
  { id:"a2-319", level:"A2", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Ohr", article:"das", plural:"die Ohren", meaning:"কান", example:"Mein Ohr tut weh.", exampleBn:"আমার কান ব্যথা করছে।" },
  // Kommunikation
  { id:"a2-320", level:"A2", topic:"Kommunikation", type:"other", label:"adverb", word:"online", meaning:"অনলাইনে", example:"Ich kaufe online ein.", exampleBn:"আমি অনলাইনে কেনাকাটা করি।" },
  // Essen und Trinken
  { id:"a2-321", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Orange", article:"die", plural:"die Orangen", meaning:"কমলা (ফল)", example:"Die Orange ist süß.", exampleBn:"কমলাটা মিষ্টি।" },
  // Verben
  { id:"a2-322", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"organisieren", meaning:"আয়োজন করা, গুছিয়ে করা", example:"Wir organisieren ein Fest.", exampleBn:"আমরা একটি অনুষ্ঠান আয়োজন করি।" },
  // Menschen
  { id:"a2-323", level:"A2", topic:"Menschen", type:"noun", label:"noun", word:"Paar", article:"das", plural:"die Paare", meaning:"জোড়া, দম্পতি", example:"Das Paar ist glücklich.", exampleBn:"দম্পতিটি সুখী।" },
  // Wörter
  { id:"a2-324", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"ein paar", meaning:"কয়েকটি, অল্প কয়েক", example:"Ich habe ein paar Fragen.", exampleBn:"আমার কয়েকটি প্রশ্ন আছে।" },
  // Verben
  { id:"a2-325", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"packen", meaning:"গোছানো (ব্যাগ), ধরা", example:"Ich packe meinen Koffer.", exampleBn:"আমি আমার স্যুটকেস গোছাই।" },
  // Kommunikation
  { id:"a2-326", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Paket", article:"das", plural:"die Pakete", meaning:"প্যাকেট, পার্সেল", example:"Das Paket kommt morgen.", exampleBn:"পার্সেলটা আগামীকাল আসবে।" },
  // Körper und Gesundheit
  { id:"a2-327", level:"A2", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Parfüm", article:"das", plural:"die Parfüms", meaning:"সুগন্ধি, পারফিউম", example:"Das Parfüm riecht gut.", exampleBn:"পারফিউমটার গন্ধ ভালো।" },
  // Stadt
  { id:"a2-328", level:"A2", topic:"Stadt", type:"noun", label:"noun", word:"Park", article:"der", plural:"die Parks", meaning:"পার্ক, উদ্যান", example:"Der Park ist grün.", exampleBn:"পার্কটা সবুজ।" },
  // Stadt und Verkehr
  { id:"a2-329", level:"A2", topic:"Stadt und Verkehr", type:"verb", label:"verb", word:"parken", meaning:"পার্ক করা (গাড়ি)", example:"Hier darf man nicht parken.", exampleBn:"এখানে গাড়ি পার্ক করা যাবে না।" },
  // Kleidung
  { id:"a2-330", level:"A2", topic:"Kleidung", type:"verb", label:"verb", word:"passen", meaning:"মানানসই হওয়া, ফিট হওয়া", example:"Die Hose passt gut.", exampleBn:"প্যান্টটা ভালো ফিট হয়েছে।" },
  // Verben
  { id:"a2-331", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"passieren", meaning:"ঘটা, ঘটে যাওয়া", example:"Was ist passiert?", exampleBn:"কী ঘটেছে?" },
  // Kommunikation
  { id:"a2-332", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Passwort", article:"das", plural:"die Passwörter", meaning:"পাসওয়ার্ড", example:"Mein Passwort ist geheim.", exampleBn:"আমার পাসওয়ার্ড গোপন।" },
  // Menschen
  { id:"a2-333", level:"A2", topic:"Menschen", type:"noun", label:"noun", word:"Person", article:"die", plural:"die Personen", meaning:"ব্যক্তি, লোক", example:"Die Person ist freundlich.", exampleBn:"ব্যক্তিটি বন্ধুসুলভ।" },
  // Wetter und Natur
  { id:"a2-334", level:"A2", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Pferd", article:"das", plural:"die Pferde", meaning:"ঘোড়া", example:"Das Pferd ist schnell.", exampleBn:"ঘোড়াটা দ্রুতগামী।" },
  { id:"a2-335", level:"A2", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Pflanze", article:"die", plural:"die Pflanzen", meaning:"গাছ, উদ্ভিদ", example:"Die Pflanze braucht Wasser.", exampleBn:"গাছটার পানি দরকার।" },
  // Essen und Trinken
  { id:"a2-336", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Pizza", article:"die", plural:"die Pizzas", meaning:"পিৎজা", example:"Die Pizza ist heiß.", exampleBn:"পিৎজাটা গরম।" },
  // Kommunikation
  { id:"a2-337", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Plakat", article:"das", plural:"die Plakate", meaning:"পোস্টার, দেয়াল-বিজ্ঞাপন", example:"Das Plakat hängt an der Wand.", exampleBn:"পোস্টারটা দেয়ালে ঝুলছে।" },
  // Verben
  { id:"a2-338", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"planen", meaning:"পরিকল্পনা করা", example:"Wir planen eine Reise.", exampleBn:"আমরা একটি ভ্রমণের পরিকল্পনা করি।" },
  // Zeit
  { id:"a2-339", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"plötzlich", meaning:"হঠাৎ", example:"Plötzlich regnet es.", exampleBn:"হঠাৎ বৃষ্টি শুরু হলো।" },
  // Essen und Trinken
  { id:"a2-340", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Portion", article:"die", plural:"die Portionen", meaning:"পরিমাণ, এক প্লেট (খাবারের)", example:"Eine Portion Reis, bitte.", exampleBn:"এক প্লেট ভাত দিন, দয়া করে।" },
  // Wohnen
  { id:"a2-341", level:"A2", topic:"Wohnen", type:"noun", label:"noun", word:"Poster", article:"das", plural:"die Poster", meaning:"পোস্টার (ঘরের)", example:"Das Poster ist bunt.", exampleBn:"পোস্টারটা রঙিন।" },
  // Kommunikation
  { id:"a2-342", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Postkarte", article:"die", plural:"die Postkarten", meaning:"পোস্টকার্ড", example:"Ich schreibe eine Postkarte.", exampleBn:"আমি একটি পোস্টকার্ড লিখি।" },
  // Eigenschaften
  { id:"a2-343", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"praktisch", meaning:"ব্যবহারিক, সুবিধাজনক", example:"Das ist praktisch.", exampleBn:"এটা সুবিধাজনক।" },
  // Einkaufen
  { id:"a2-344", level:"A2", topic:"Einkaufen", type:"other", label:"adjective", word:"preiswert", meaning:"সাশ্রয়ী দামের, মূল্যের তুলনায় ভালো", example:"Das Hotel ist preiswert.", exampleBn:"হোটেলটা সাশ্রয়ী দামের।" },
  // Eigenschaften
  { id:"a2-345", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"privat", meaning:"ব্যক্তিগত, প্রাইভেট", example:"Das ist privat.", exampleBn:"এটা ব্যক্তিগত।" },
  // Wörter
  { id:"a2-346", level:"A2", topic:"Wörter", type:"other", label:"preposition", word:"pro", meaning:"প্রতি, প্রতি এককে", example:"Das kostet fünf Euro pro Person.", exampleBn:"এটা প্রতি ব্যক্তি পাঁচ ইউরো।" },
  // Essen und Trinken
  { id:"a2-347", level:"A2", topic:"Essen und Trinken", type:"verb", label:"verb", word:"probieren", meaning:"চেখে দেখা, চেষ্টা করা", example:"Probier mal die Suppe!", exampleBn:"স্যুপটা চেখে দেখো তো!" },
  // Einkaufen
  { id:"a2-348", level:"A2", topic:"Einkaufen", type:"noun", label:"noun", word:"Produkt", article:"das", plural:"die Produkte", meaning:"পণ্য, দ্রব্য", example:"Das Produkt ist neu.", exampleBn:"পণ্যটা নতুন।" },
  // Kommunikation
  { id:"a2-349", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Programm", article:"das", plural:"die Programme", meaning:"অনুষ্ঠানসূচি, প্রোগ্রাম", example:"Das Programm ist interessant.", exampleBn:"অনুষ্ঠানসূচিটা আকর্ষণীয়।" },
  // Studium und Beruf
  { id:"a2-350", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Projekt", article:"das", plural:"die Projekte", meaning:"প্রকল্প, প্রজেক্ট", example:"Unser Projekt ist fertig.", exampleBn:"আমাদের প্রকল্প শেষ।" },
  { id:"a2-351", level:"A2", topic:"Studium und Beruf", type:"verb", label:"verb", word:"prüfen", meaning:"পরীক্ষা করা, যাচাই করা", example:"Prüfe bitte die Rechnung!", exampleBn:"দয়া করে বিলটা যাচাই করো!" },
  // Kleidung
  { id:"a2-352", level:"A2", topic:"Kleidung", type:"noun", label:"noun", word:"Pullover", article:"der", plural:"die Pullover", meaning:"সোয়েটার, পুলওভার", example:"Der Pullover ist warm.", exampleBn:"সোয়েটারটা গরম।" },
  // Wohnen
  { id:"a2-353", level:"A2", topic:"Wohnen", type:"verb", label:"verb", word:"putzen", meaning:"পরিষ্কার করা, মোছা", example:"Ich putze die Küche.", exampleBn:"আমি রান্নাঘর পরিষ্কার করি।" },
  // Einkaufen
  { id:"a2-354", level:"A2", topic:"Einkaufen", type:"noun", label:"noun", word:"Qualität", article:"die", plural:"die Qualitäten", meaning:"মান, গুণগত মান", example:"Die Qualität ist gut.", exampleBn:"মান ভালো।" },
  // Freizeit
  { id:"a2-355", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Quiz", article:"das", plural:"—", meaning:"কুইজ", example:"Das Quiz ist schwer.", exampleBn:"কুইজটা কঠিন।" },
  // Kommunikation
  { id:"a2-356", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Radio", article:"das", plural:"die Radios", meaning:"রেডিও", example:"Ich höre Radio.", exampleBn:"আমি রেডিও শুনি।" },
  // Verben
  { id:"a2-357", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"raten", meaning:"পরামর্শ দেওয়া, অনুমান করা", example:"Ich rate dir zu warten.", exampleBn:"আমি তোমাকে অপেক্ষা করার পরামর্শ দিই।" },
  // Stadt
  { id:"a2-358", level:"A2", topic:"Stadt", type:"noun", label:"noun", word:"Rathaus", article:"das", plural:"die Rathäuser", meaning:"নগরভবন, পৌরভবন", example:"Das Rathaus ist alt.", exampleBn:"নগরভবনটা পুরনো।" },
  // Freizeit
  { id:"a2-359", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Rätsel", article:"das", plural:"die Rätsel", meaning:"ধাঁধা", example:"Das Rätsel ist schwer.", exampleBn:"ধাঁধাটা কঠিন।" },
  // Studium und Beruf
  { id:"a2-360", level:"A2", topic:"Studium und Beruf", type:"verb", label:"verb", word:"rechnen", meaning:"হিসাব করা, গণনা করা", example:"Sie rechnet schnell.", exampleBn:"সে দ্রুত হিসাব করে।" },
  // Verben
  { id:"a2-361", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"recht haben", meaning:"ঠিক বলা, সঠিক হওয়া", example:"Du hast recht.", exampleBn:"তুমি ঠিক বলেছ।" },
  // Kommunikation
  { id:"a2-362", level:"A2", topic:"Kommunikation", type:"verb", label:"verb", word:"reden", meaning:"কথা বলা (আলাপে)", example:"Wir reden über die Arbeit.", exampleBn:"আমরা কাজ নিয়ে কথা বলি।" },
  // Eigenschaften
  { id:"a2-363", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"reich", meaning:"ধনী", example:"Der Mann ist reich.", exampleBn:"লোকটি ধনী।" },
  // Stadt und Verkehr
  { id:"a2-364", level:"A2", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Reifen", article:"der", plural:"die Reifen", meaning:"টায়ার, চাকা (গাড়ির)", example:"Der Reifen ist kaputt.", exampleBn:"টায়ারটা নষ্ট।" },
  // Wörter
  { id:"a2-365", level:"A2", topic:"Wörter", type:"noun", label:"noun", word:"Reihe", article:"die", plural:"die Reihen", meaning:"সারি, ক্রম", example:"Ich sitze in der ersten Reihe.", exampleBn:"আমি প্রথম সারিতে বসি।" },
  // Kleidung
  { id:"a2-366", level:"A2", topic:"Kleidung", type:"noun", label:"noun", word:"Reinigung", article:"die", plural:"die Reinigungen", meaning:"ড্রাই ক্লিনিং, পরিষ্কারকরণ", example:"Die Reinigung ist teuer.", exampleBn:"ড্রাই ক্লিনিং ব্যয়বহুল।" },
  // Freizeit
  { id:"a2-367", level:"A2", topic:"Freizeit", type:"verb", label:"verb", word:"reiten", meaning:"ঘোড়ায় চড়া", example:"Sie reitet gern.", exampleBn:"সে ঘোড়ায় চড়তে পছন্দ করে।" },
  // Wohnen
  { id:"a2-368", level:"A2", topic:"Wohnen", type:"verb", label:"verb", word:"renovieren", meaning:"সংস্কার করা, মেরামত করে নতুন করা", example:"Wir renovieren die Wohnung.", exampleBn:"আমরা বাসা সংস্কার করি।" },
  // Menschen
  { id:"a2-369", level:"A2", topic:"Menschen", type:"noun", label:"noun", word:"Rentner", article:"der", plural:"die Rentner", meaning:"অবসরপ্রাপ্ত ব্যক্তি (পুরুষ)", example:"Der Rentner ist siebzig.", exampleBn:"অবসরপ্রাপ্ত ব্যক্তির বয়স সত্তর।" },
  { id:"a2-370", level:"A2", topic:"Menschen", type:"noun", label:"noun", word:"Rentnerin", article:"die", plural:"die Rentnerinnen", meaning:"অবসরপ্রাপ্ত ব্যক্তি (নারী)", example:"Die Rentnerin wohnt hier.", exampleBn:"অবসরপ্রাপ্ত নারী এখানে থাকেন।" },
  // Reisen
  { id:"a2-371", level:"A2", topic:"Reisen", type:"verb", label:"verb", word:"reservieren", meaning:"আগে থেকে সংরক্ষণ করা (টেবিল/ঘর)", example:"Ich reserviere einen Tisch.", exampleBn:"আমি একটি টেবিল সংরক্ষণ করি।" },
  // Wörter
  { id:"a2-372", level:"A2", topic:"Wörter", type:"noun", label:"noun", word:"Rest", article:"der", plural:"die Reste", meaning:"বাকি অংশ, অবশিষ্ট", example:"Der Rest ist für dich.", exampleBn:"বাকিটা তোমার জন্য।" },
  // Essen und Trinken
  { id:"a2-373", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Rezept", article:"das", plural:"die Rezepte", meaning:"রেসিপি, প্রেসক্রিপশন", example:"Das Rezept ist einfach.", exampleBn:"রেসিপিটা সহজ।" },
  { id:"a2-374", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Rind", article:"das", plural:"die Rinder", meaning:"গরু (মাংসের), গবাদি পশু", example:"Ich esse kein Rind.", exampleBn:"আমি গরুর মাংস খাই না।" },
  // Kleidung
  { id:"a2-375", level:"A2", topic:"Kleidung", type:"noun", label:"noun", word:"Ring", article:"der", plural:"die Ringe", meaning:"আংটি", example:"Der Ring ist aus Silber.", exampleBn:"আংটিটা রুপার।" },
  { id:"a2-376", level:"A2", topic:"Kleidung", type:"noun", label:"noun", word:"Rock", article:"der", plural:"die Röcke", meaning:"স্কার্ট", example:"Der Rock ist lang.", exampleBn:"স্কার্টটা লম্বা।" },
  // Eigenschaften
  { id:"a2-377", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"romantisch", meaning:"রোমান্টিক", example:"Der Abend ist romantisch.", exampleBn:"সন্ধ্যাটা রোমান্টিক।" },
  // Wetter und Natur
  { id:"a2-378", level:"A2", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Rose", article:"die", plural:"die Rosen", meaning:"গোলাপ", example:"Die Rose ist rot.", exampleBn:"গোলাপটা লাল।" },
  // Körper und Gesundheit
  { id:"a2-379", level:"A2", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Rücken", article:"der", plural:"die Rücken", meaning:"পিঠ", example:"Mein Rücken tut weh.", exampleBn:"আমার পিঠ ব্যথা করছে।" },
  // Reisen
  { id:"a2-380", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"Rucksack", article:"der", plural:"die Rucksäcke", meaning:"ব্যাকপ্যাক, পিঠের ব্যাগ", example:"Mein Rucksack ist schwer.", exampleBn:"আমার ব্যাকপ্যাক ভারী।" },
  // Kommunikation
  { id:"a2-381", level:"A2", topic:"Kommunikation", type:"verb", label:"verb", word:"rufen", meaning:"ডাকা, চিৎকার করে ডাকা", example:"Ich rufe dich später.", exampleBn:"আমি তোমাকে পরে ডাকব।" },
  // Menschen
  { id:"a2-382", level:"A2", topic:"Menschen", type:"noun", label:"noun", word:"Ruhe", article:"die", plural:"—", meaning:"শান্তি, নীরবতা", example:"Ich brauche Ruhe.", exampleBn:"আমার শান্তি দরকার।" },
  // Eigenschaften
  { id:"a2-383", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"rund", meaning:"গোল, বৃত্তাকার", example:"Der Tisch ist rund.", exampleBn:"টেবিলটা গোল।" },
  // Reisen
  { id:"a2-384", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"Rundgang", article:"der", plural:"die Rundgänge", meaning:"ঘুরে দেখা, গাইডেড ভ্রমণ", example:"Der Rundgang dauert eine Stunde.", exampleBn:"ঘুরে দেখাটা এক ঘণ্টা লাগে।" },
  // Wörter
  { id:"a2-385", level:"A2", topic:"Wörter", type:"noun", label:"noun", word:"Sache", article:"die", plural:"die Sachen", meaning:"জিনিসপত্র, ব্যাপার", example:"Das ist meine Sache.", exampleBn:"এটা আমার ব্যাপার।" },
  // Freizeit
  { id:"a2-386", level:"A2", topic:"Freizeit", type:"verb", label:"verb", word:"sammeln", meaning:"সংগ্রহ করা, জমানো", example:"Er sammelt Briefmarken.", exampleBn:"সে ডাকটিকিট সংগ্রহ করে।" },
  // Eigenschaften
  { id:"a2-387", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"sauber", meaning:"পরিষ্কার", example:"Das Zimmer ist sauber.", exampleBn:"ঘরটা পরিষ্কার।" },
  // Essen und Trinken
  { id:"a2-388", level:"A2", topic:"Essen und Trinken", type:"other", label:"adjective", word:"sauer", meaning:"টক, রাগান্বিত (কথ্য)", example:"Die Zitrone ist sauer.", exampleBn:"লেবুটা টক।" },
  // Wörter
  { id:"a2-389", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"schade", meaning:"আফসোসের বিষয়, দুঃখজনক", example:"Schade, dass du nicht kommst.", exampleBn:"আফসোস, তুমি আসছ না।" },
  // Körper und Gesundheit
  { id:"a2-390", level:"A2", topic:"Körper und Gesundheit", type:"other", label:"adjective", word:"schädlich", meaning:"ক্ষতিকর", example:"Rauchen ist schädlich.", exampleBn:"ধূমপান ক্ষতিকর।" },
  // Verben
  { id:"a2-391", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"schaffen", meaning:"পেরে ওঠা, সম্পন্ন করা", example:"Ich schaffe das heute.", exampleBn:"আমি আজ এটা পেরে উঠব।" },
  // Essen und Trinken
  { id:"a2-392", level:"A2", topic:"Essen und Trinken", type:"other", label:"adjective", word:"scharf", meaning:"ঝাল, ধারালো", example:"Das Essen ist scharf.", exampleBn:"খাবারটা ঝাল।" },
  // Familie
  { id:"a2-393", level:"A2", topic:"Familie", type:"verb", label:"verb", word:"schenken", meaning:"উপহার দেওয়া", example:"Ich schenke dir ein Buch.", exampleBn:"আমি তোমাকে একটি বই উপহার দিই।" },
  // Wohnen
  { id:"a2-394", level:"A2", topic:"Wohnen", type:"noun", label:"noun", word:"Schere", article:"die", plural:"die Scheren", meaning:"কাঁচি", example:"Die Schere ist scharf.", exampleBn:"কাঁচিটা ধারালো।" },
  // Reisen
  { id:"a2-395", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"Schiff", article:"das", plural:"die Schiffe", meaning:"জাহাজ", example:"Das Schiff ist groß.", exampleBn:"জাহাজটা বড়।" },
  // Menschen
  { id:"a2-396", level:"A2", topic:"Menschen", type:"verb", label:"verb", word:"schimpfen", meaning:"বকাঝকা করা, গালমন্দ করা", example:"Er schimpft laut.", exampleBn:"সে জোরে বকাঝকা করে।" },
  // Wetter und Natur
  { id:"a2-397", level:"A2", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Schirm", article:"der", plural:"die Schirme", meaning:"ছাতা", example:"Nimm einen Schirm mit!", exampleBn:"একটি ছাতা সঙ্গে নাও!" },
  // Wohnen
  { id:"a2-398", level:"A2", topic:"Wohnen", type:"noun", label:"noun", word:"Schlafzimmer", article:"das", plural:"die Schlafzimmer", meaning:"শোবার ঘর", example:"Das Schlafzimmer ist ruhig.", exampleBn:"শোবার ঘরটা শান্ত।" },
  // Eigenschaften
  { id:"a2-399", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"schlimm", meaning:"খারাপ, গুরুতর (অবস্থা)", example:"Das ist nicht schlimm.", exampleBn:"এটা গুরুতর নয়।" },
  // Stadt
  { id:"a2-400", level:"A2", topic:"Stadt", type:"noun", label:"noun", word:"Schloss", article:"das", plural:"die Schlösser", meaning:"দুর্গ, প্রাসাদ, তালা", example:"Das Schloss ist alt.", exampleBn:"দুর্গটা পুরনো।" },
  // Körper und Gesundheit
  { id:"a2-401", level:"A2", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Schmerz", article:"der", plural:"die Schmerzen", meaning:"ব্যথা, যন্ত্রণা", example:"Der Schmerz ist stark.", exampleBn:"ব্যথাটা তীব্র।" },
  // Eigenschaften
  { id:"a2-402", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"schmutzig", meaning:"ময়লা, নোংরা", example:"Die Hose ist schmutzig.", exampleBn:"প্যান্টটা ময়লা।" },
  // Wetter und Natur
  { id:"a2-403", level:"A2", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Schnee", article:"der", plural:"—", meaning:"তুষার, বরফ (পড়া)", example:"Der Schnee ist weiß.", exampleBn:"তুষার সাদা।" },
  // Verben
  { id:"a2-404", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"(sich) schneiden", meaning:"কাটা, নিজেকে কেটে ফেলা", example:"Ich schneide das Brot.", exampleBn:"আমি রুটি কাটি।" },
  // Wetter und Natur
  { id:"a2-405", level:"A2", topic:"Wetter und Natur", type:"verb", label:"verb", word:"schneien", meaning:"তুষার পড়া", example:"Es schneit heute.", exampleBn:"আজ তুষার পড়ছে।" },
  // Essen und Trinken
  { id:"a2-406", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Schokolade", article:"die", plural:"—", meaning:"চকলেট", example:"Ich mag Schokolade.", exampleBn:"আমি চকলেট পছন্দ করি।" },
  // Eigenschaften
  { id:"a2-407", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"schrecklich", meaning:"ভয়ংকর, খুব খারাপ", example:"Das ist schrecklich.", exampleBn:"এটা ভয়ংকর।" },
  // Kommunikation
  { id:"a2-408", level:"A2", topic:"Kommunikation", type:"other", label:"adjective", word:"schriftlich", meaning:"লিখিতভাবে", example:"Bitte antworten Sie schriftlich.", exampleBn:"দয়া করে লিখিতভাবে উত্তর দিন।" },
  // Eigenschaften
  { id:"a2-409", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"schwach", meaning:"দুর্বল", example:"Er ist noch schwach.", exampleBn:"সে এখনও দুর্বল।" },
  // Körper und Gesundheit
  { id:"a2-410", level:"A2", topic:"Körper und Gesundheit", type:"other", label:"adjective", word:"schwanger", meaning:"গর্ভবতী", example:"Sie ist schwanger.", exampleBn:"তিনি গর্ভবতী।" },
  // Essen und Trinken
  { id:"a2-411", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Schwein", article:"das", plural:"die Schweine", meaning:"শূকর", example:"Das Schwein ist rosa.", exampleBn:"শূকরটা গোলাপি।" },
  // Eigenschaften
  { id:"a2-412", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"schwierig", meaning:"কঠিন, জটিল", example:"Die Aufgabe ist schwierig.", exampleBn:"কাজটা কঠিন।" },
  // Reisen
  { id:"a2-413", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"See", article:"die", plural:"—", meaning:"সমুদ্র, সাগর (die See)", example:"Die See ist ruhig.", exampleBn:"সমুদ্র শান্ত।" },
  // Körper und Gesundheit
  { id:"a2-414", level:"A2", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Seife", article:"die", plural:"die Seifen", meaning:"সাবান", example:"Die Seife riecht gut.", exampleBn:"সাবানটার গন্ধ ভালো।" },
  // Verben
  { id:"a2-415", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"weg sein", meaning:"চলে যাওয়া, না থাকা, হারিয়ে যাওয়া", example:"Mein Schlüssel ist weg.", exampleBn:"আমার চাবি হারিয়ে গেছে।" },
  { id:"a2-416", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"zu sein", meaning:"বন্ধ থাকা", example:"Die Tür ist zu.", exampleBn:"দরজাটা বন্ধ আছে।" },
  // Wörter
  { id:"a2-417", level:"A2", topic:"Wörter", type:"noun", label:"noun", word:"Seite", article:"die", plural:"die Seiten", meaning:"পৃষ্ঠা, পাশ, দিক", example:"Die Seite ist lang.", exampleBn:"পৃষ্ঠাটা লম্বা।" },
  { id:"a2-418", level:"A2", topic:"Wörter", type:"other", label:"pronoun", word:"selbst", meaning:"নিজে, নিজেই", example:"Ich mache das selbst.", exampleBn:"আমি এটা নিজে করি।" },
  // Kommunikation
  { id:"a2-419", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Sendung", article:"die", plural:"die Sendungen", meaning:"অনুষ্ঠান (টিভি/রেডিও), চালান", example:"Die Sendung beginnt um acht.", exampleBn:"অনুষ্ঠানটা আটটায় শুরু হবে।" },
  // Einkaufen
  { id:"a2-420", level:"A2", topic:"Einkaufen", type:"noun", label:"noun", word:"Service", article:"der", plural:"—", meaning:"সেবা, সার্ভিস", example:"Der Service ist gut.", exampleBn:"সেবা ভালো।" },
  // Verben
  { id:"a2-421", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"(sich) setzen", meaning:"বসা, বসানো", example:"Setz dich bitte!", exampleBn:"দয়া করে বসো!" },
  // Eigenschaften
  { id:"a2-422", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"sicher", meaning:"নিরাপদ, নিশ্চিত", example:"Das ist sicher.", exampleBn:"এটা নিরাপদ।" },
  // Freizeit
  { id:"a2-423", level:"A2", topic:"Freizeit", type:"verb", label:"verb", word:"singen", meaning:"গান গাওয়া", example:"Sie singt schön.", exampleBn:"সে সুন্দর গান গায়।" },
  // Wörter
  { id:"a2-424", level:"A2", topic:"Wörter", type:"noun", label:"noun", word:"Situation", article:"die", plural:"die Situationen", meaning:"পরিস্থিতি, অবস্থা", example:"Die Situation ist schwierig.", exampleBn:"পরিস্থিতি কঠিন।" },
  // Freizeit
  { id:"a2-425", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Ski", article:"der", plural:"die Ski", meaning:"স্কি", example:"Ich fahre Ski.", exampleBn:"আমি স্কি করি।" },
  // Wörter
  { id:"a2-426", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"sogar", meaning:"এমনকি", example:"Sogar Kinder wissen das.", exampleBn:"এমনকি বাচ্চারাও এটা জানে।" },
  // Wetter und Natur
  { id:"a2-427", level:"A2", topic:"Wetter und Natur", type:"other", label:"adjective", word:"sonnig", meaning:"রৌদ্রোজ্জ্বল", example:"Es ist sonnig heute.", exampleBn:"আজ রৌদ্রোজ্জ্বল।" },
  // Wörter
  { id:"a2-428", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"sonst", meaning:"নইলে, অন্যথায়, সাধারণত", example:"Beeil dich, sonst kommen wir zu spät.", exampleBn:"তাড়াতাড়ি করো, নইলে আমরা দেরি করে ফেলব।" },
  // Eigenschaften
  { id:"a2-429", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"spannend", meaning:"উত্তেজনাপূর্ণ, টানটান", example:"Der Krimi ist spannend.", exampleBn:"অপরাধমূলক সিনেমাটা টানটান।" },
  // Einkaufen
  { id:"a2-430", level:"A2", topic:"Einkaufen", type:"verb", label:"verb", word:"sparen", meaning:"সঞ্চয় করা, বাঁচানো", example:"Ich spare Geld.", exampleBn:"আমি টাকা সঞ্চয় করি।" },
  // Freizeit
  { id:"a2-431", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Spaß", article:"der", plural:"—", meaning:"মজা, আনন্দ", example:"Viel Spaß!", exampleBn:"অনেক মজা হোক!" },
  { id:"a2-432", level:"A2", topic:"Freizeit", type:"verb", label:"verb", word:"spazieren gehen", meaning:"হাঁটতে যাওয়া, বেড়াতে হাঁটা", example:"Wir gehen im Park spazieren.", exampleBn:"আমরা পার্কে হাঁটতে যাই।" },
  { id:"a2-433", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Spaziergang", article:"der", plural:"die Spaziergänge", meaning:"হাঁটা, পদচারণা", example:"Der Spaziergang war schön.", exampleBn:"হাঁটাটা সুন্দর ছিল।" },
  // Kommunikation
  { id:"a2-434", level:"A2", topic:"Kommunikation", type:"verb", label:"verb", word:"speichern", meaning:"সংরক্ষণ করা (ফাইল), সেভ করা", example:"Speichere die Datei!", exampleBn:"ফাইলটা সেভ করো!" },
  // Freizeit
  { id:"a2-435", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Spiel", article:"das", plural:"die Spiele", meaning:"খেলা, ম্যাচ", example:"Das Spiel beginnt um drei.", exampleBn:"খেলা তিনটায় শুরু হবে।" },
  { id:"a2-436", level:"A2", topic:"Freizeit", type:"other", label:"adjective", word:"sportlich", meaning:"খেলাধুলায় আগ্রহী, স্পোর্টি", example:"Er ist sportlich.", exampleBn:"সে খেলাধুলায় আগ্রহী।" },
  { id:"a2-437", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Sportplatz", article:"der", plural:"die Sportplätze", meaning:"খেলার মাঠ", example:"Der Sportplatz ist groß.", exampleBn:"খেলার মাঠটা বড়।" },
  // Studium und Beruf
  { id:"a2-438", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Sprechstunde", article:"die", plural:"die Sprechstunden", meaning:"পরামর্শের সময় (ডাক্তার/শিক্ষকের)", example:"Die Sprechstunde ist am Montag.", exampleBn:"পরামর্শের সময় সোমবারে।" },
  // Stadt
  { id:"a2-439", level:"A2", topic:"Stadt", type:"noun", label:"noun", word:"Stadtplan", article:"der", plural:"die Stadtpläne", meaning:"শহরের মানচিত্র", example:"Der Stadtplan hilft mir.", exampleBn:"শহরের মানচিত্র আমাকে সাহায্য করে।" },
  // Freizeit
  { id:"a2-440", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Star", article:"der", plural:"die Stars", meaning:"তারকা, স্টার", example:"Der Star singt heute.", exampleBn:"তারকাটি আজ গান গাইবেন।" },
  // Eigenschaften
  { id:"a2-441", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"stark", meaning:"শক্তিশালী, জোরালো", example:"Er ist stark.", exampleBn:"সে শক্তিশালী।" },
  // Verben
  { id:"a2-442", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"stattfinden", meaning:"অনুষ্ঠিত হওয়া", example:"Das Fest findet am Samstag statt.", exampleBn:"অনুষ্ঠানটা শনিবারে অনুষ্ঠিত হবে।" },
  // Menschen
  { id:"a2-443", level:"A2", topic:"Menschen", type:"verb", label:"verb", word:"sterben", meaning:"মারা যাওয়া", example:"Der alte Mann stirbt.", exampleBn:"বৃদ্ধ লোকটি মারা যান।" },
  // Kleidung
  { id:"a2-444", level:"A2", topic:"Kleidung", type:"noun", label:"noun", word:"Stiefel", article:"der", plural:"die Stiefel", meaning:"বুট জুতা", example:"Die Stiefel sind warm.", exampleBn:"বুট জুতা গরম।" },
  // Studium und Beruf
  { id:"a2-445", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Stift", article:"der", plural:"die Stifte", meaning:"কলম, পেনসিল জাতীয় লেখনী", example:"Mein Stift ist blau.", exampleBn:"আমার কলম নীল।" },
  { id:"a2-446", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Stipendium", article:"das", plural:"die Stipendien", meaning:"বৃত্তি, স্কলারশিপ", example:"Sie bekommt ein Stipendium.", exampleBn:"সে একটি বৃত্তি পায়।" },
  // Verben
  { id:"a2-447", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"stören", meaning:"বিরক্ত করা, ব্যাঘাত ঘটানো", example:"Störe mich bitte nicht!", exampleBn:"দয়া করে আমাকে বিরক্ত করো না!" },
  // Reisen
  { id:"a2-448", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"Strand", article:"der", plural:"die Strände", meaning:"সমুদ্রসৈকত, বেলাভূমি", example:"Der Strand ist schön.", exampleBn:"সমুদ্রসৈকতটা সুন্দর।" },
  // Menschen
  { id:"a2-449", level:"A2", topic:"Menschen", type:"verb", label:"verb", word:"(sich) streiten", meaning:"ঝগড়া করা", example:"Die Kinder streiten sich.", exampleBn:"বাচ্চারা ঝগড়া করছে।" },
  // Eigenschaften
  { id:"a2-450", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"streng", meaning:"কড়া, কঠোর", example:"Der Lehrer ist streng.", exampleBn:"শিক্ষকটি কড়া।" },
  // Körper und Gesundheit
  { id:"a2-451", level:"A2", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Stress", article:"der", plural:"—", meaning:"মানসিক চাপ, স্ট্রেস", example:"Ich habe viel Stress.", exampleBn:"আমার অনেক মানসিক চাপ আছে।" },
  // Eigenschaften
  { id:"a2-452", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"stressig", meaning:"চাপের, স্ট্রেসপূর্ণ", example:"Die Arbeit ist stressig.", exampleBn:"কাজটা চাপের।" },
  // Wörter
  { id:"a2-453", level:"A2", topic:"Wörter", type:"noun", label:"noun", word:"Stück", article:"das", plural:"die Stücke", meaning:"টুকরো, খণ্ড, পিস", example:"Ein Stück Kuchen, bitte.", exampleBn:"এক টুকরো কেক দিন, দয়া করে।" },
  // Wohnen
  { id:"a2-454", level:"A2", topic:"Wohnen", type:"noun", label:"noun", word:"Stuhl", article:"der", plural:"die Stühle", meaning:"চেয়ার", example:"Der Stuhl ist bequem.", exampleBn:"চেয়ারটা আরামদায়ক।" },
  // Eigenschaften
  { id:"a2-455", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"super", meaning:"দারুণ, চমৎকার (কথ্য)", example:"Das ist super!", exampleBn:"এটা দারুণ!" },
  // Einkaufen
  { id:"a2-456", level:"A2", topic:"Einkaufen", type:"noun", label:"noun", word:"Supermarkt", article:"der", plural:"die Supermärkte", meaning:"সুপারমার্কেট", example:"Der Supermarkt ist offen.", exampleBn:"সুপারমার্কেট খোলা আছে।" },
  // Essen und Trinken
  { id:"a2-457", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Suppe", article:"die", plural:"die Suppen", meaning:"স্যুপ", example:"Die Suppe ist heiß.", exampleBn:"স্যুপটা গরম।" },
  // Kommunikation
  { id:"a2-458", level:"A2", topic:"Kommunikation", type:"verb", label:"verb", word:"surfen", meaning:"সার্ফ করা, ইন্টারনেট ঘাঁটা", example:"Ich surfe im Internet.", exampleBn:"আমি ইন্টারনেট ঘাঁটি।" },
  // Essen und Trinken
  { id:"a2-459", level:"A2", topic:"Essen und Trinken", type:"other", label:"adjective", word:"süß", meaning:"মিষ্টি", example:"Der Kuchen ist süß.", exampleBn:"কেকটা মিষ্টি।" },
  { id:"a2-460", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Süßigkeiten", article:"die", plural:"die Süßigkeiten", meaning:"মিষ্টি খাবার, ক্যান্ডি", example:"Kinder lieben Süßigkeiten.", exampleBn:"বাচ্চারা মিষ্টি খাবার ভালোবাসে।" },
  // Eigenschaften
  { id:"a2-461", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"sympathisch", meaning:"পছন্দনীয়, ভালো লাগার মতো (মানুষ)", example:"Sie ist sympathisch.", exampleBn:"তাকে ভালো লাগে।" },
  // Kommunikation
  { id:"a2-462", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Tablet", article:"das", plural:"die Tablets", meaning:"ট্যাবলেট (ডিভাইস)", example:"Das Tablet ist neu.", exampleBn:"ট্যাবলেটটা নতুন।" },
  // Körper und Gesundheit
  { id:"a2-463", level:"A2", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Tablette", article:"die", plural:"die Tabletten", meaning:"ট্যাবলেট (ওষুধের বড়ি)", example:"Nimm eine Tablette!", exampleBn:"একটি ওষুধের বড়ি খাও!" },
  // Studium und Beruf
  { id:"a2-464", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Tafel", article:"die", plural:"die Tafeln", meaning:"বোর্ড, ব্ল্যাকবোর্ড", example:"Die Tafel ist grün.", exampleBn:"বোর্ডটা সবুজ।" },
  // Familie
  { id:"a2-465", level:"A2", topic:"Familie", type:"noun", label:"noun", word:"Taschengeld", article:"das", plural:"—", meaning:"হাতখরচ, পকেটমানি", example:"Kinder bekommen Taschengeld.", exampleBn:"বাচ্চারা হাতখরচ পায়।" },
  // Essen und Trinken
  { id:"a2-466", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Tasse", article:"die", plural:"die Tassen", meaning:"কাপ", example:"Eine Tasse Tee, bitte.", exampleBn:"এক কাপ চা দিন, দয়া করে।" },
  // Verben
  { id:"a2-467", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"tauschen", meaning:"বদলানো, বিনিময় করা", example:"Wir tauschen die Plätze.", exampleBn:"আমরা জায়গা বদলাই।" },
  { id:"a2-468", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"austauschen", meaning:"বদলি করা, আদান-প্রদান করা", example:"Wir tauschen Informationen aus.", exampleBn:"আমরা তথ্য আদান-প্রদান করি।" },
  // Studium und Beruf
  { id:"a2-469", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Team", article:"das", plural:"die Teams", meaning:"দল, টিম (কাজের)", example:"Unser Team ist gut.", exampleBn:"আমাদের দল ভালো।" },
  // Verben
  { id:"a2-470", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"teilen", meaning:"ভাগ করা, ভাগ করে নেওয়া", example:"Wir teilen das Essen.", exampleBn:"আমরা খাবার ভাগ করে নিই।" },
  { id:"a2-471", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"teilnehmen", meaning:"অংশ নেওয়া", example:"Ich nehme am Kurs teil.", exampleBn:"আমি কোর্সে অংশ নিই।" },
  // Essen und Trinken
  { id:"a2-472", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Teller", article:"der", plural:"die Teller", meaning:"প্লেট, থালা", example:"Der Teller ist leer.", exampleBn:"প্লেটটা খালি।" },
  // Freizeit
  { id:"a2-473", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Tennis", article:"das", plural:"—", meaning:"টেনিস", example:"Wir spielen Tennis.", exampleBn:"আমরা টেনিস খেলি।" },
  { id:"a2-474", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Theater", article:"das", plural:"die Theater", meaning:"থিয়েটার, নাট্যশালা", example:"Das Theater ist in der Stadt.", exampleBn:"থিয়েটারটা শহরে।" },
  // Eigenschaften
  { id:"a2-475", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"tief", meaning:"গভীর", example:"Der Fluss ist tief.", exampleBn:"নদীটা গভীর।" },
  // Wetter und Natur
  { id:"a2-476", level:"A2", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Tier", article:"das", plural:"die Tiere", meaning:"প্রাণী, পশু", example:"Das Tier ist klein.", exampleBn:"প্রাণীটা ছোট।" },
  // Wörter
  { id:"a2-477", level:"A2", topic:"Wörter", type:"noun", label:"noun", word:"Tipp", article:"der", plural:"die Tipps", meaning:"পরামর্শ, টিপস", example:"Das ist ein guter Tipp.", exampleBn:"এটা একটি ভালো পরামর্শ।" },
  // Kommunikation
  { id:"a2-478", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Titel", article:"der", plural:"die Titel", meaning:"শিরোনাম, উপাধি", example:"Der Titel ist lang.", exampleBn:"শিরোনামটা লম্বা।" },
  // Eigenschaften
  { id:"a2-479", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"toll", meaning:"চমৎকার, দারুণ (আনন্দের)", example:"Das Fest war toll.", exampleBn:"অনুষ্ঠানটা চমৎকার ছিল।" },
  // Essen und Trinken
  { id:"a2-480", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Topf", article:"der", plural:"die Töpfe", meaning:"হাঁড়ি, পাত্র (রান্নার)", example:"Der Topf ist heiß.", exampleBn:"হাঁড়িটা গরম।" },
  { id:"a2-481", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Torte", article:"die", plural:"die Torten", meaning:"কেক (স্তরযুক্ত), টর্টে", example:"Die Torte ist süß.", exampleBn:"কেকটা মিষ্টি।" },
  // Wörter
  { id:"a2-482", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"total", meaning:"সম্পূর্ণভাবে, একদম", example:"Das ist total einfach.", exampleBn:"এটা একদম সহজ।" },
  // Reisen
  { id:"a2-483", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"Tour", article:"die", plural:"die Touren", meaning:"ভ্রমণ, ট্যুর", example:"Die Tour dauert zwei Tage.", exampleBn:"ট্যুরটা দুই দিনের।" },
  { id:"a2-484", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"Tourist", article:"der", plural:"die Touristen", meaning:"পর্যটক (পুরুষ)", example:"Der Tourist fotografiert die Stadt.", exampleBn:"পর্যটকটি শহরের ছবি তোলেন।" },
  { id:"a2-485", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"Touristin", article:"die", plural:"die Touristinnen", meaning:"পর্যটক (নারী)", example:"Die Touristin fragt nach dem Weg.", exampleBn:"নারী পর্যটক পথ জিজ্ঞেস করেন।" },
  // Verben
  { id:"a2-486", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"tragen", meaning:"বহন করা, পরা (পোশাক)", example:"Sie trägt eine Tasche.", exampleBn:"সে একটি ব্যাগ বহন করছে।" },
  // Freizeit
  { id:"a2-487", level:"A2", topic:"Freizeit", type:"verb", label:"verb", word:"trainieren", meaning:"অনুশীলন করা, প্রশিক্ষণ নেওয়া", example:"Wir trainieren jeden Tag.", exampleBn:"আমরা প্রতিদিন অনুশীলন করি।" },
  { id:"a2-488", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Training", article:"das", plural:"die Trainings", meaning:"প্রশিক্ষণ, অনুশীলন (খেলার)", example:"Das Training beginnt um sechs.", exampleBn:"প্রশিক্ষণ ছয়টায় শুরু হবে।" },
  // Menschen
  { id:"a2-489", level:"A2", topic:"Menschen", type:"noun", label:"noun", word:"Traum", article:"der", plural:"die Träume", meaning:"স্বপ্ন", example:"Das ist mein Traum.", exampleBn:"এটা আমার স্বপ্ন।" },
  { id:"a2-490", level:"A2", topic:"Menschen", type:"verb", label:"verb", word:"träumen", meaning:"স্বপ্ন দেখা", example:"Ich träume von einer Reise.", exampleBn:"আমি একটি ভ্রমণের স্বপ্ন দেখি।" },
  // Eigenschaften
  { id:"a2-491", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"traurig", meaning:"দুঃখিত, বিষণ্ণ", example:"Sie ist traurig.", exampleBn:"সে বিষণ্ণ।" },
  { id:"a2-492", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"trocken", meaning:"শুকনো", example:"Die Straße ist trocken.", exampleBn:"রাস্তাটা শুকনো।" },
  // Menschen
  { id:"a2-493", level:"A2", topic:"Menschen", type:"other", label:"adverb", word:"tschüs", meaning:"বিদায় (কথ্য), টা-টা", example:"Tschüs, bis morgen!", exampleBn:"বিদায়, আগামীকাল দেখা হবে!" },
  // Kleidung
  { id:"a2-494", level:"A2", topic:"Kleidung", type:"noun", label:"noun", word:"T-Shirt", article:"das", plural:"die T-Shirts", meaning:"টি-শার্ট", example:"Das T-Shirt ist blau.", exampleBn:"টি-শার্টটা নীল।" },
  // Wohnen
  { id:"a2-495", level:"A2", topic:"Wohnen", type:"noun", label:"noun", word:"Tür", article:"die", plural:"die Türen", meaning:"দরজা", example:"Die Tür ist offen.", exampleBn:"দরজাটা খোলা।" },
  // Eigenschaften
  { id:"a2-496", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"typisch", meaning:"সাধারণ বৈশিষ্ট্যের, টিপিক্যাল", example:"Das ist typisch deutsch.", exampleBn:"এটা টিপিক্যাল জার্মান।" },
  // Verben
  { id:"a2-497", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"üben", meaning:"অনুশীলন করা (পড়া/বাজনা)", example:"Ich übe jeden Tag Deutsch.", exampleBn:"আমি প্রতিদিন জার্মান অনুশীলন করি।" },
  // Wörter
  { id:"a2-498", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"überall", meaning:"সর্বত্র, সব জায়গায়", example:"Überall sind Leute.", exampleBn:"সব জায়গায় লোক আছে।" },
  // Zeit
  { id:"a2-499", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"übermorgen", meaning:"পরশু (আগামীকালের পরের দিন)", example:"Übermorgen habe ich frei.", exampleBn:"পরশু আমার ছুটি।" },
  // Kommunikation
  { id:"a2-500", level:"A2", topic:"Kommunikation", type:"verb", label:"verb", word:"übersetzen", meaning:"অনুবাদ করা", example:"Übersetze den Satz!", exampleBn:"বাক্যটা অনুবাদ করো!" },
  { id:"a2-501", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Übersetzung", article:"die", plural:"die Übersetzungen", meaning:"অনুবাদ", example:"Die Übersetzung ist gut.", exampleBn:"অনুবাদটা ভালো।" },
  // Stadt und Verkehr
  { id:"a2-502", level:"A2", topic:"Stadt und Verkehr", type:"verb", label:"verb", word:"umsteigen", meaning:"বদলি করা (ট্রেন/বাস)", example:"Wir steigen in Berlin um.", exampleBn:"আমরা বার্লিনে ট্রেন বদলাই।" },
  // Wohnen
  { id:"a2-503", level:"A2", topic:"Wohnen", type:"noun", label:"noun", word:"Umzug", article:"der", plural:"die Umzüge", meaning:"বাসা বদল, মিছিল", example:"Der Umzug ist am Samstag.", exampleBn:"বাসা বদল শনিবারে।" },
  // Wörter
  { id:"a2-504", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"unbedingt", meaning:"অবশ্যই, যেকোনো মূল্যে (জোর)", example:"Ich muss unbedingt lernen.", exampleBn:"আমাকে অবশ্যই পড়তে হবে।" },
  // Stadt und Verkehr
  { id:"a2-505", level:"A2", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Unfall", article:"der", plural:"die Unfälle", meaning:"দুর্ঘটনা", example:"Der Unfall war schlimm.", exampleBn:"দুর্ঘটনাটা গুরুতর ছিল।" },
  // Studium und Beruf
  { id:"a2-506", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Universität", article:"die", plural:"die Universitäten", meaning:"বিশ্ববিদ্যালয়", example:"Die Universität ist groß.", exampleBn:"বিশ্ববিদ্যালয়টা বড়।" },
  // Kommunikation
  { id:"a2-507", level:"A2", topic:"Kommunikation", type:"verb", label:"verb", word:"(sich) unterhalten", meaning:"আলাপ করা, কথা বলা (পরস্পর)", example:"Wir unterhalten uns lange.", exampleBn:"আমরা অনেকক্ষণ আলাপ করি।" },
  // Reisen
  { id:"a2-508", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"Unterkunft", article:"die", plural:"die Unterkünfte", meaning:"থাকার জায়গা, আবাসন", example:"Die Unterkunft ist billig.", exampleBn:"থাকার জায়গাটা সস্তা।" },
  // Freizeit
  { id:"a2-509", level:"A2", topic:"Freizeit", type:"verb", label:"verb", word:"unternehmen", meaning:"কিছু করা (বেড়ানো/কার্যক্রম)", example:"Wir unternehmen eine Tour.", exampleBn:"আমরা একটি ট্যুরে যাই।" },
  // Wörter
  { id:"a2-510", level:"A2", topic:"Wörter", type:"noun", label:"noun", word:"Unterschied", article:"der", plural:"die Unterschiede", meaning:"পার্থক্য, তফাত", example:"Der Unterschied ist groß.", exampleBn:"পার্থক্যটা বড়।" },
  // Körper und Gesundheit
  { id:"a2-511", level:"A2", topic:"Körper und Gesundheit", type:"verb", label:"verb", word:"untersuchen", meaning:"পরীক্ষা করা (ডাক্তারি), তদন্ত করা", example:"Der Arzt untersucht mich.", exampleBn:"ডাক্তার আমাকে পরীক্ষা করেন।" },
  // Reisen
  { id:"a2-512", level:"A2", topic:"Reisen", type:"other", label:"adverb", word:"unterwegs", meaning:"পথে, চলতি পথে", example:"Wir sind unterwegs.", exampleBn:"আমরা পথে আছি।" },
  // Menschen
  { id:"a2-513", level:"A2", topic:"Menschen", type:"other", label:"adjective", word:"verabredet", meaning:"দেখা করার কথা ঠিক করা আছে এমন", example:"Ich bin mit Anna verabredet.", exampleBn:"আন্নার সঙ্গে আমার দেখা করার কথা আছে।" },
  // Freizeit
  { id:"a2-514", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Veranstaltung", article:"die", plural:"die Veranstaltungen", meaning:"অনুষ্ঠান, আয়োজন (সাংস্কৃতিক)", example:"Die Veranstaltung ist am Freitag.", exampleBn:"অনুষ্ঠানটা শুক্রবারে।" },
  // Verben
  { id:"a2-515", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"verbieten", meaning:"নিষেধ করা", example:"Rauchen ist hier verboten.", exampleBn:"এখানে ধূমপান নিষেধ।" },
  { id:"a2-516", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"vereinbaren", meaning:"ঠিক করা (সময়/সাক্ষাৎ), চুক্তি করা", example:"Wir vereinbaren einen Termin.", exampleBn:"আমরা একটি সময় ঠিক করি।" },
  { id:"a2-517", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"vergessen", meaning:"ভুলে যাওয়া", example:"Ich vergesse den Namen.", exampleBn:"আমি নামটা ভুলে যাই।" },
  { id:"a2-518", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"vergleichen", meaning:"তুলনা করা", example:"Vergleiche die Preise!", exampleBn:"দামগুলো তুলনা করো!" },
  // Stadt und Verkehr
  { id:"a2-519", level:"A2", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Verkehr", article:"der", plural:"—", meaning:"যান চলাচল, ট্রাফিক", example:"Der Verkehr ist laut.", exampleBn:"যান চলাচল শব্দময়।" },
  { id:"a2-520", level:"A2", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Verkehrsmittel", article:"das", plural:"die Verkehrsmittel", meaning:"যানবাহন, পরিবহন মাধ্যম", example:"Der Bus ist ein Verkehrsmittel.", exampleBn:"বাস একটি যানবাহন।" },
  // Körper und Gesundheit
  { id:"a2-521", level:"A2", topic:"Körper und Gesundheit", type:"verb", label:"verb", word:"(sich) verletzen", meaning:"আঘাত পাওয়া, আহত করা", example:"Er verletzt sich am Bein.", exampleBn:"সে পায়ে আঘাত পায়।" },
  // Menschen
  { id:"a2-522", level:"A2", topic:"Menschen", type:"verb", label:"verb", word:"(sich) verlieben", meaning:"প্রেমে পড়া", example:"Sie verliebt sich in ihn.", exampleBn:"সে তার প্রেমে পড়ে।" },
  // Verben
  { id:"a2-523", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"verlieren", meaning:"হারানো, হেরে যাওয়া", example:"Ich verliere meinen Schlüssel.", exampleBn:"আমি আমার চাবি হারাই।" },
  // Wohnen
  { id:"a2-524", level:"A2", topic:"Wohnen", type:"noun", label:"noun", word:"Vermieterin", article:"die", plural:"die Vermieterinnen", meaning:"বাড়িওয়ালি (নারী)", example:"Die Vermieterin ist freundlich.", exampleBn:"বাড়িওয়ালি বন্ধুসুলভ।" },
  // Stadt und Verkehr
  { id:"a2-525", level:"A2", topic:"Stadt und Verkehr", type:"verb", label:"verb", word:"verpassen", meaning:"মিস করা (ট্রেন/বাস)", example:"Wir verpassen den Bus.", exampleBn:"আমরা বাসটা মিস করি।" },
  // Reisen
  { id:"a2-526", level:"A2", topic:"Reisen", type:"verb", label:"verb", word:"verreisen", meaning:"ভ্রমণে যাওয়া", example:"Sie verreisen im Sommer.", exampleBn:"তারা গ্রীষ্মে ভ্রমণে যায়।" },
  // Verben
  { id:"a2-527", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"verschieben", meaning:"পিছিয়ে দেওয়া, সরানো", example:"Wir verschieben den Termin.", exampleBn:"আমরা সময়টা পিছিয়ে দিই।" },
  // Eigenschaften
  { id:"a2-528", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"verschieden", meaning:"বিভিন্ন, আলাদা ধরনের", example:"Die Farben sind verschieden.", exampleBn:"রংগুলো বিভিন্ন।" },
  // Stadt und Verkehr
  { id:"a2-529", level:"A2", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Verspätung", article:"die", plural:"die Verspätungen", meaning:"দেরি, বিলম্ব (ট্রেনের)", example:"Der Zug hat Verspätung.", exampleBn:"ট্রেনটা দেরি করছে।" },
  // Verben
  { id:"a2-530", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"versuchen", meaning:"চেষ্টা করা", example:"Ich versuche es noch einmal.", exampleBn:"আমি আরেকবার চেষ্টা করি।" },
  // Studium und Beruf
  { id:"a2-531", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Vertrag", article:"der", plural:"die Verträge", meaning:"চুক্তি", example:"Der Vertrag ist wichtig.", exampleBn:"চুক্তিটা গুরুত্বপূর্ণ।" },
  // Wetter und Natur
  { id:"a2-532", level:"A2", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Vogel", article:"der", plural:"die Vögel", meaning:"পাখি", example:"Der Vogel singt.", exampleBn:"পাখিটা গান গায়।" },
  // Eigenschaften
  { id:"a2-533", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"voll", meaning:"ভরা, পূর্ণ", example:"Das Glas ist voll.", exampleBn:"গ্লাসটা ভরা।" },
  // Freizeit
  { id:"a2-534", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Volleyball", article:"der", plural:"die Volleybälle", meaning:"ভলিবল", example:"Wir spielen Volleyball.", exampleBn:"আমরা ভলিবল খেলি।" },
  // Wörter
  { id:"a2-535", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"vorbei", meaning:"পাশ দিয়ে, শেষ হয়ে গেছে", example:"Der Bus fährt vorbei.", exampleBn:"বাসটা পাশ দিয়ে যায়।" },
  // Verben
  { id:"a2-536", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"vorbereiten", meaning:"প্রস্তুত করা", example:"Ich bereite das Essen vor.", exampleBn:"আমি খাবার প্রস্তুত করি।" },
  // Zeit
  { id:"a2-537", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"vorgestern", meaning:"পরশু (গতকালের আগের দিন)", example:"Vorgestern war ich krank.", exampleBn:"পরশু আমি অসুস্থ ছিলাম।" },
  { id:"a2-538", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"vorher", meaning:"আগে, পূর্বে", example:"Vorher war alles anders.", exampleBn:"আগে সবকিছু ভিন্ন ছিল।" },
  // Wörter
  { id:"a2-539", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"vorn(e)", meaning:"সামনে", example:"Bitte vorn einsteigen!", exampleBn:"দয়া করে সামনে দিয়ে উঠুন!" },
  // Kommunikation
  { id:"a2-540", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Vorschlag", article:"der", plural:"die Vorschläge", meaning:"প্রস্তাব, পরামর্শ (প্রস্তাবিত)", example:"Das ist ein guter Vorschlag.", exampleBn:"এটা একটি ভালো প্রস্তাব।" },
  // Eigenschaften
  { id:"a2-541", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"vorsichtig", meaning:"সতর্ক, সাবধানী", example:"Sei vorsichtig!", exampleBn:"সতর্ক থাকো!" },
  // Wörter
  { id:"a2-542", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"vorwärts", meaning:"সামনের দিকে", example:"Geh bitte vorwärts!", exampleBn:"দয়া করে সামনের দিকে যাও!" },
  // Eigenschaften
  { id:"a2-543", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"wach", meaning:"জাগ্রত, ঘুম থেকে ওঠা", example:"Ich bin schon wach.", exampleBn:"আমি ইতিমধ্যে জেগে আছি।" },
  // Stadt und Verkehr
  { id:"a2-544", level:"A2", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Wagen", article:"der", plural:"die Wagen", meaning:"গাড়ি, যান (ওয়াগন)", example:"Der Wagen ist neu.", exampleBn:"গাড়িটা নতুন।" },
  // Verben
  { id:"a2-545", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"wählen", meaning:"বেছে নেওয়া, ভোট দেওয়া", example:"Wähle eine Farbe!", exampleBn:"একটি রং বেছে নাও!" },
  // Eigenschaften
  { id:"a2-546", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"wahr", meaning:"সত্য, সত্যি", example:"Das ist wahr.", exampleBn:"এটা সত্যি।" },
  // Wörter
  { id:"a2-547", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"wahrscheinlich", meaning:"সম্ভবত", example:"Wahrscheinlich kommt er später.", exampleBn:"সম্ভবত সে পরে আসবে।" },
  // Wetter und Natur
  { id:"a2-548", level:"A2", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Wald", article:"der", plural:"die Wälder", meaning:"বন, জঙ্গল", example:"Der Wald ist grün.", exampleBn:"বনটা সবুজ।" },
  { id:"a2-549", level:"A2", topic:"Wetter und Natur", type:"other", label:"adjective", word:"warm", meaning:"উষ্ণ, গরম (আরামদায়ক)", example:"Es ist warm heute.", exampleBn:"আজ উষ্ণ।" },
  // Kleidung
  { id:"a2-550", level:"A2", topic:"Kleidung", type:"noun", label:"noun", word:"Wäsche", article:"die", plural:"die Wäschen", meaning:"ধোয়ার কাপড়, লন্ড্রি", example:"Die Wäsche ist trocken.", exampleBn:"ধোয়ার কাপড় শুকনো।" },
  // Kommunikation
  { id:"a2-551", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Webseite", article:"die", plural:"die Webseiten", meaning:"ওয়েবসাইট", example:"Die Webseite ist neu.", exampleBn:"ওয়েবসাইটটা নতুন।" },
  // Verben
  { id:"a2-552", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"wechseln", meaning:"বদলানো, পরিবর্তন করা (টাকা/জায়গা)", example:"Ich wechsle Geld.", exampleBn:"আমি টাকা বদলাই।" },
  // Mein Tag
  { id:"a2-553", level:"A2", topic:"Mein Tag", type:"verb", label:"verb", word:"wecken", meaning:"জাগানো, ঘুম ভাঙানো", example:"Wecke mich um sechs!", exampleBn:"আমাকে ছয়টায় জাগিয়ে দিও!" },
  // Wörter
  { id:"a2-554", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"weg", meaning:"দূরে, চলে গেছে", example:"Er ist schon weg.", exampleBn:"সে ইতিমধ্যে চলে গেছে।" },
  // Stadt und Verkehr
  { id:"a2-555", level:"A2", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Weg", article:"der", plural:"die Wege", meaning:"পথ, রাস্তা (ছোট)", example:"Der Weg ist lang.", exampleBn:"পথটা লম্বা।" },
  // Wörter
  { id:"a2-556", level:"A2", topic:"Wörter", type:"other", label:"preposition", word:"wegen", meaning:"কারণে, জন্য (কারণ বোঝাতে)", example:"Wegen des Regens bleibe ich zu Hause.", exampleBn:"বৃষ্টির কারণে আমি বাড়িতে থাকি।" },
  // Eigenschaften
  { id:"a2-557", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"weich", meaning:"নরম", example:"Das Bett ist weich.", exampleBn:"বিছানাটা নরম।" },
  // Wörter
  { id:"a2-558", level:"A2", topic:"Wörter", type:"other", label:"conjunction", word:"weil", meaning:"কারণ (অধীন বাক্যে)", example:"Ich lerne, weil ich nach Deutschland will.", exampleBn:"আমি পড়ি, কারণ আমি জার্মানিতে যেতে চাই।" },
  // Menschen
  { id:"a2-559", level:"A2", topic:"Menschen", type:"verb", label:"verb", word:"weinen", meaning:"কাঁদা", example:"Das Kind weint.", exampleBn:"বাচ্চাটা কাঁদছে।" },
  // Wörter
  { id:"a2-560", level:"A2", topic:"Wörter", type:"other", label:"pronoun", word:"welcher", meaning:"কোনটি, কোন (পুংলিঙ্গ রূপ)", example:"Welcher Bus fährt zum Bahnhof?", exampleBn:"কোন বাসটা স্টেশনে যায়?" },
  { id:"a2-561", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"wenigstens", meaning:"অন্ততপক্ষে, কমপক্ষে (সান্ত্বনা)", example:"Wenigstens regnet es nicht.", exampleBn:"অন্তত বৃষ্টি হচ্ছে না।" },
  { id:"a2-562", level:"A2", topic:"Wörter", type:"other", label:"conjunction", word:"wenn", meaning:"যদি, যখন", example:"Wenn ich Zeit habe, komme ich.", exampleBn:"যদি আমার সময় থাকে, আমি আসব।" },
  // Stadt und Verkehr
  { id:"a2-563", level:"A2", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"Werkstatt", article:"die", plural:"die Werkstätten", meaning:"ওয়ার্কশপ, মেরামতের দোকান", example:"Das Auto ist in der Werkstatt.", exampleBn:"গাড়িটা ওয়ার্কশপে আছে।" },
  // Freizeit
  { id:"a2-564", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Wettbewerb", article:"der", plural:"die Wettbewerbe", meaning:"প্রতিযোগিতা", example:"Der Wettbewerb beginnt morgen.", exampleBn:"প্রতিযোগিতা আগামীকাল শুরু হবে।" },
  // Zeit
  { id:"a2-565", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"wieder", meaning:"আবার, পুনরায়", example:"Ich komme wieder.", exampleBn:"আমি আবার আসব।" },
  // Wetter und Natur
  { id:"a2-566", level:"A2", topic:"Wetter und Natur", type:"other", label:"adjective", word:"windig", meaning:"বাতাসযুক্ত, ঝোড়ো হাওয়া", example:"Es ist windig heute.", exampleBn:"আজ বাতাস বইছে।" },
  // Wörter
  { id:"a2-567", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"wirklich", meaning:"সত্যিই, প্রকৃতপক্ষে", example:"Das ist wirklich gut.", exampleBn:"এটা সত্যিই ভালো।" },
  // Freizeit
  { id:"a2-568", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Witz", article:"der", plural:"die Witze", meaning:"কৌতুক, মজার গল্প", example:"Der Witz ist lustig.", exampleBn:"কৌতুকটা মজার।" },
  // Eigenschaften
  { id:"a2-569", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"witzig", meaning:"মজার, হাস্যরসাত্মক", example:"Er ist witzig.", exampleBn:"সে মজার মানুষ।" },
  // Wohnen
  { id:"a2-570", level:"A2", topic:"Wohnen", type:"noun", label:"noun", word:"Wohnzimmer", article:"das", plural:"die Wohnzimmer", meaning:"বসার ঘর", example:"Das Wohnzimmer ist hell.", exampleBn:"বসার ঘরটা উজ্জ্বল।" },
  // Studium und Beruf
  { id:"a2-571", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Workshop", article:"der", plural:"die Workshops", meaning:"কর্মশালা, ওয়ার্কশপ", example:"Der Workshop dauert einen Tag.", exampleBn:"কর্মশালাটা এক দিনের।" },
  // Menschen
  { id:"a2-572", level:"A2", topic:"Menschen", type:"noun", label:"noun", word:"Wunsch", article:"der", plural:"die Wünsche", meaning:"ইচ্ছা, আকাঙ্ক্ষা", example:"Das ist mein Wunsch.", exampleBn:"এটা আমার ইচ্ছা।" },
  { id:"a2-573", level:"A2", topic:"Menschen", type:"verb", label:"verb", word:"wünschen", meaning:"কামনা করা, চাওয়া (শুভেচ্ছা)", example:"Ich wünsche dir viel Glück.", exampleBn:"আমি তোমার অনেক সৌভাগ্য কামনা করি।" },
  // Essen und Trinken
  { id:"a2-574", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Wurst", article:"die", plural:"die Würste", meaning:"সসেজ", example:"Die Wurst ist lecker.", exampleBn:"সসেজটা সুস্বাদু।" },
  // Wörter
  { id:"a2-575", level:"A2", topic:"Wörter", type:"noun", label:"noun", word:"Zahl", article:"die", plural:"die Zahlen", meaning:"সংখ্যা, অঙ্ক", example:"Die Zahl ist groß.", exampleBn:"সংখ্যাটা বড়।" },
  // Körper und Gesundheit
  { id:"a2-576", level:"A2", topic:"Körper und Gesundheit", type:"noun", label:"noun", word:"Zahn", article:"der", plural:"die Zähne", meaning:"দাঁত", example:"Mein Zahn tut weh.", exampleBn:"আমার দাঁত ব্যথা করছে।" },
  // Freizeit
  { id:"a2-577", level:"A2", topic:"Freizeit", type:"verb", label:"verb", word:"zeichnen", meaning:"আঁকা (পেনসিলে), নকশা করা", example:"Sie zeichnet ein Haus.", exampleBn:"সে একটি বাড়ি আঁকে।" },
  // Verben
  { id:"a2-578", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"zeigen", meaning:"দেখানো", example:"Zeig mir bitte den Weg!", exampleBn:"দয়া করে আমাকে পথটা দেখাও!" },
  // Kommunikation
  { id:"a2-579", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Zeitschrift", article:"die", plural:"die Zeitschriften", meaning:"পত্রিকা, ম্যাগাজিন", example:"Die Zeitschrift ist neu.", exampleBn:"পত্রিকাটা নতুন।" },
  // Reisen
  { id:"a2-580", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"Zelt", article:"das", plural:"die Zelte", meaning:"তাঁবু", example:"Das Zelt ist klein.", exampleBn:"তাঁবুটা ছোট।" },
  // Stadt
  { id:"a2-581", level:"A2", topic:"Stadt", type:"noun", label:"noun", word:"Zentrum", article:"das", plural:"die Zentren", meaning:"কেন্দ্র, শহরের মাঝখান", example:"Das Zentrum ist laut.", exampleBn:"শহরের কেন্দ্র শব্দময়।" },
  // Kommunikation
  { id:"a2-582", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"Zettel", article:"der", plural:"die Zettel", meaning:"ছোট কাগজ, চিরকুট", example:"Der Zettel liegt auf dem Tisch.", exampleBn:"চিরকুটটা টেবিলে আছে।" },
  // Studium und Beruf
  { id:"a2-583", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Zeugnis", article:"das", plural:"die Zeugnisse", meaning:"সনদ, রেজাল্ট কার্ড", example:"Mein Zeugnis ist gut.", exampleBn:"আমার রেজাল্ট কার্ড ভালো।" },
  // Wörter
  { id:"a2-584", level:"A2", topic:"Wörter", type:"noun", label:"noun", word:"Ziel", article:"das", plural:"die Ziele", meaning:"লক্ষ্য, গন্তব্য", example:"Das Ziel ist nah.", exampleBn:"গন্তব্য কাছে।" },
  // Freizeit
  { id:"a2-585", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Zirkus", article:"der", plural:"die Zirkusse", meaning:"সার্কাস", example:"Der Zirkus ist in der Stadt.", exampleBn:"সার্কাসটা শহরে এসেছে।" },
  // Essen und Trinken
  { id:"a2-586", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Zitrone", article:"die", plural:"die Zitronen", meaning:"লেবু", example:"Die Zitrone ist sauer.", exampleBn:"লেবুটা টক।" },
  // Freizeit
  { id:"a2-587", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Zoo", article:"der", plural:"die Zoos", meaning:"চিড়িয়াখানা", example:"Der Zoo ist groß.", exampleBn:"চিড়িয়াখানাটা বড়।" },
  // Essen und Trinken
  { id:"a2-588", level:"A2", topic:"Essen und Trinken", type:"noun", label:"noun", word:"Zucker", article:"der", plural:"—", meaning:"চিনি", example:"Ich nehme Zucker in den Tee.", exampleBn:"আমি চায়ে চিনি নিই।" },
  // Zeit
  { id:"a2-589", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"zuerst", meaning:"প্রথমে, সবার আগে", example:"Zuerst esse ich.", exampleBn:"প্রথমে আমি খাই।" },
  // Kommunikation
  { id:"a2-590", level:"A2", topic:"Kommunikation", type:"verb", label:"verb", word:"zuhören", meaning:"মন দিয়ে শোনা", example:"Hör mir bitte zu!", exampleBn:"দয়া করে আমার কথা মন দিয়ে শোনো!" },
  // Zeit
  { id:"a2-591", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"zuletzt", meaning:"সবার শেষে, শেষবার", example:"Zuletzt war ich im Mai hier.", exampleBn:"শেষবার আমি মে মাসে এখানে ছিলাম।" },
  // Wörter
  { id:"a2-592", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"zum Beispiel", meaning:"উদাহরণস্বরূপ, যেমন", example:"Ich mag Obst, zum Beispiel Äpfel.", exampleBn:"আমি ফল পছন্দ করি, যেমন আপেল।" },
  // Verben
  { id:"a2-593", level:"A2", topic:"Verben", type:"verb", label:"verb", word:"zumachen", meaning:"বন্ধ করা (দরজা/জানালা)", example:"Mach bitte die Tür zu!", exampleBn:"দয়া করে দরজাটা বন্ধ করো!" },
  // Wörter
  { id:"a2-594", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"zurück-", meaning:"ফিরে- (উপসর্গ: zurückkommen ইত্যাদি)", example:"Ich komme morgen zurück.", exampleBn:"আমি আগামীকাল ফিরে আসব।" },
  { id:"a2-595", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"d.h.", meaning:"অর্থাৎ (das heißt-এর সংক্ষেপ)", example:"Er ist krank, d.h. er bleibt zu Hause.", exampleBn:"সে অসুস্থ, অর্থাৎ সে বাড়িতে থাকবে।" },
  // Stadt und Verkehr
  { id:"a2-596", level:"A2", topic:"Stadt und Verkehr", type:"noun", label:"noun", word:"ICE", article:"der", plural:"die ICEs", meaning:"আইসিই দ্রুতগামী ট্রেন", example:"Der ICE ist schnell.", exampleBn:"আইসিই ট্রেন দ্রুতগামী।" },
  // Kommunikation
  { id:"a2-597", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"PC", article:"der", plural:"die PCs", meaning:"পিসি, কম্পিউটার", example:"Mein PC ist neu.", exampleBn:"আমার পিসি নতুন।" },
  { id:"a2-598", level:"A2", topic:"Kommunikation", type:"noun", label:"noun", word:"SMS", article:"die", plural:"die SMS", meaning:"এসএমএস, টেক্সট বার্তা", example:"Ich schreibe eine SMS.", exampleBn:"আমি একটি এসএমএস লিখি।" },
  // Wohnen
  { id:"a2-599", level:"A2", topic:"Wohnen", type:"noun", label:"noun", word:"WC", article:"das", plural:"die WCs", meaning:"টয়লেট (সংক্ষেপ)", example:"Das WC ist dort.", exampleBn:"টয়লেটটা ওখানে।" },
  // Wörter
  { id:"a2-600", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"z. B.", meaning:"যেমন (zum Beispiel-এর সংক্ষেপ)", example:"Ich mag Obst, z. B. Äpfel.", exampleBn:"আমি ফল পছন্দ করি, যেমন আপেল।" },
  // Studium und Beruf
  { id:"a2-601", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Antwortbogen", article:"der", plural:"die Antwortbogen", meaning:"উত্তরপত্র (পরীক্ষার)", example:"Der Antwortbogen ist leer.", exampleBn:"উত্তরপত্রটা খালি।" },
  { id:"a2-602", level:"A2", topic:"Studium und Beruf", type:"verb", label:"verb", word:"markieren", meaning:"চিহ্নিত করা, দাগ দেওয়া", example:"Markiere die richtige Antwort!", exampleBn:"সঠিক উত্তরটা চিহ্নিত করো!" },
  { id:"a2-603", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Prüfer", article:"der", plural:"die Prüfer", meaning:"পরীক্ষক (পুরুষ)", example:"Der Prüfer ist freundlich.", exampleBn:"পরীক্ষকটি বন্ধুসুলভ।" },
  { id:"a2-604", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Prüferin", article:"die", plural:"die Prüferinnen", meaning:"পরীক্ষক (নারী)", example:"Die Prüferin fragt mich.", exampleBn:"নারী পরীক্ষক আমাকে জিজ্ঞেস করেন।" },
  // Wörter
  { id:"a2-605", level:"A2", topic:"Wörter", type:"noun", label:"noun", word:"Punkt", article:"der", plural:"die Punkte", meaning:"বিন্দু, পয়েন্ট, নম্বর (স্কোর)", example:"Du hast zehn Punkte.", exampleBn:"তুমি দশ পয়েন্ট পেয়েছ।" },
  // Studium und Beruf
  { id:"a2-606", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Wörterbuch", article:"das", plural:"die Wörterbücher", meaning:"অভিধান", example:"Das Wörterbuch hilft mir.", exampleBn:"অভিধানটা আমাকে সাহায্য করে।" },
  { id:"a2-607", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Angestellte", article:"der", plural:"die Angestellten", meaning:"কর্মচারী (পুরুষ, অফিসের)", example:"Der Angestellte arbeitet im Büro.", exampleBn:"কর্মচারীটি অফিসে কাজ করেন।" },
  { id:"a2-608", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Angestellte", article:"die", plural:"die Angestellten", meaning:"কর্মচারী (নারী, অফিসের)", example:"Die Angestellte hilft den Kunden.", exampleBn:"নারী কর্মচারী গ্রাহকদের সাহায্য করেন।" },
  { id:"a2-609", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Auszubildende", article:"der", plural:"die Auszubildenden", meaning:"প্রশিক্ষণার্থী (পুরুষ)", example:"Der Auszubildende lernt viel.", exampleBn:"প্রশিক্ষণার্থীটি অনেক শেখে।" },
  { id:"a2-610", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Auszubildende", article:"die", plural:"die Auszubildenden", meaning:"প্রশিক্ষণার্থী (নারী)", example:"Die Auszubildende ist fleißig.", exampleBn:"নারী প্রশিক্ষণার্থী পরিশ্রমী।" },
  { id:"a2-611", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Autor", article:"der", plural:"die Autoren", meaning:"লেখক (পুরুষ)", example:"Der Autor schreibt ein Buch.", exampleBn:"লেখকটি একটি বই লেখেন।" },
  { id:"a2-612", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Autorin", article:"die", plural:"die Autorinnen", meaning:"লেখক (নারী)", example:"Die Autorin ist berühmt.", exampleBn:"নারী লেখক বিখ্যাত।" },
  { id:"a2-613", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Bäcker", article:"der", plural:"die Bäcker", meaning:"রুটিওয়ালা, বেকার (পুরুষ)", example:"Der Bäcker backt Brot.", exampleBn:"রুটিওয়ালা রুটি বেক করেন।" },
  { id:"a2-614", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Bäckerin", article:"die", plural:"die Bäckerinnen", meaning:"রুটিওয়ালা, বেকার (নারী)", example:"Die Bäckerin arbeitet früh.", exampleBn:"নারী রুটিওয়ালা ভোরে কাজ করেন।" },
  { id:"a2-615", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Doktorin", article:"die", plural:"die Doktorinnen", meaning:"ডাক্তার (নারী, Doktorin)", example:"Die Doktorin hilft mir.", exampleBn:"নারী ডাক্তার আমাকে সাহায্য করেন।" },
  { id:"a2-616", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Fahrerin", article:"die", plural:"die Fahrerinnen", meaning:"চালক (নারী)", example:"Die Fahrerin fährt langsam.", exampleBn:"নারী চালক ধীরে চালান।" },
  { id:"a2-617", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Friseur", article:"der", plural:"die Friseure", meaning:"চুল কাটার কারিগর (পুরুষ)", example:"Der Friseur schneidet meine Haare.", exampleBn:"কারিগরটি আমার চুল কাটেন।" },
  { id:"a2-618", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Friseurin", article:"die", plural:"die Friseurinnen", meaning:"চুল কাটার কারিগর (নারী)", example:"Die Friseurin ist freundlich.", exampleBn:"নারী কারিগর বন্ধুসুলভ।" },
  { id:"a2-619", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Handwerker", article:"der", plural:"die Handwerker", meaning:"কারিগর, মিস্ত্রি (পুরুষ)", example:"Der Handwerker repariert die Tür.", exampleBn:"মিস্ত্রিটি দরজা মেরামত করেন।" },
  { id:"a2-620", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Handwerkerin", article:"die", plural:"die Handwerkerinnen", meaning:"কারিগর, মিস্ত্রি (নারী)", example:"Die Handwerkerin arbeitet gut.", exampleBn:"নারী মিস্ত্রি ভালো কাজ করেন।" },
  { id:"a2-621", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Journalist", article:"der", plural:"die Journalisten", meaning:"সাংবাদিক (পুরুষ)", example:"Der Journalist schreibt für die Zeitung.", exampleBn:"সাংবাদিকটি খবরের কাগজে লেখেন।" },
  { id:"a2-622", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Journalistin", article:"die", plural:"die Journalistinnen", meaning:"সাংবাদিক (নারী)", example:"Die Journalistin fragt viel.", exampleBn:"নারী সাংবাদিক অনেক প্রশ্ন করেন।" },
  { id:"a2-623", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Kaufmann", article:"der", plural:"die Kaufleute", meaning:"ব্যবসায়ী (পুরুষ)", example:"Der Kaufmann verkauft Waren.", exampleBn:"ব্যবসায়ীটি পণ্য বিক্রি করেন।" },
  { id:"a2-624", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Kauffrau", article:"die", plural:"die Kauffrauen", meaning:"ব্যবসায়ী (নারী)", example:"Die Kauffrau führt ein Geschäft.", exampleBn:"নারী ব্যবসায়ী একটি দোকান চালান।" },
  { id:"a2-625", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Kellner", article:"der", plural:"die Kellner", meaning:"ওয়েটার (পুরুষ)", example:"Der Kellner bringt das Essen.", exampleBn:"ওয়েটার খাবার নিয়ে আসেন।" },
  { id:"a2-626", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Kellnerin", article:"die", plural:"die Kellnerinnen", meaning:"ওয়েটার (নারী)", example:"Die Kellnerin ist freundlich.", exampleBn:"নারী ওয়েটার বন্ধুসুলভ।" },
  { id:"a2-627", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Koch", article:"der", plural:"die Köche", meaning:"রাঁধুনি (পুরুষ)", example:"Der Koch kocht gut.", exampleBn:"রাঁধুনিটি ভালো রান্না করেন।" },
  { id:"a2-628", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Köchin", article:"die", plural:"die Köchinnen", meaning:"রাঁধুনি (নারী)", example:"Die Köchin arbeitet im Restaurant.", exampleBn:"নারী রাঁধুনি রেস্তোরাঁয় কাজ করেন।" },
  { id:"a2-629", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Krankenpfleger", article:"der", plural:"die Krankenpfleger", meaning:"নার্স, সেবক (পুরুষ)", example:"Der Krankenpfleger hilft den Patienten.", exampleBn:"সেবকটি রোগীদের সাহায্য করেন।" },
  { id:"a2-630", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Krankenschwester", article:"die", plural:"die Krankenschwestern", meaning:"নার্স, সেবিকা", example:"Die Krankenschwester ist freundlich.", exampleBn:"সেবিকাটি বন্ধুসুলভ।" },
  { id:"a2-631", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Künstler", article:"der", plural:"die Künstler", meaning:"শিল্পী (পুরুষ)", example:"Der Künstler malt Bilder.", exampleBn:"শিল্পীটি ছবি আঁকেন।" },
  { id:"a2-632", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Künstlerin", article:"die", plural:"die Künstlerinnen", meaning:"শিল্পী (নারী)", example:"Die Künstlerin ist berühmt.", exampleBn:"নারী শিল্পী বিখ্যাত।" },
  { id:"a2-633", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Mechaniker", article:"der", plural:"die Mechaniker", meaning:"মেকানিক (পুরুষ)", example:"Der Mechaniker repariert das Auto.", exampleBn:"মেকানিকটি গাড়ি মেরামত করেন।" },
  { id:"a2-634", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Mechanikerin", article:"die", plural:"die Mechanikerinnen", meaning:"মেকানিক (নারী)", example:"Die Mechanikerin arbeitet in der Werkstatt.", exampleBn:"নারী মেকানিক ওয়ার্কশপে কাজ করেন।" },
  { id:"a2-635", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Model", article:"das", plural:"die Models", meaning:"মডেল (ফ্যাশনের)", example:"Das Model trägt ein Kleid.", exampleBn:"মডেলটি একটি ড্রেস পরে আছে।" },
  { id:"a2-636", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Musiker", article:"der", plural:"die Musiker", meaning:"সংগীতশিল্পী (পুরুষ)", example:"Der Musiker spielt Gitarre.", exampleBn:"সংগীতশিল্পীটি গিটার বাজান।" },
  { id:"a2-637", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Musikerin", article:"die", plural:"die Musikerinnen", meaning:"সংগীতশিল্পী (নারী)", example:"Die Musikerin singt schön.", exampleBn:"নারী সংগীতশিল্পী সুন্দর গান গান।" },
  { id:"a2-638", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Polizist", article:"der", plural:"die Polizisten", meaning:"পুলিশ (পুরুষ)", example:"Der Polizist hilft uns.", exampleBn:"পুলিশটি আমাদের সাহায্য করেন।" },
  { id:"a2-639", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Polizistin", article:"die", plural:"die Polizistinnen", meaning:"পুলিশ (নারী)", example:"Die Polizistin steht an der Kreuzung.", exampleBn:"নারী পুলিশ মোড়ে দাঁড়িয়ে আছেন।" },
  { id:"a2-640", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Sänger", article:"der", plural:"die Sänger", meaning:"গায়ক (পুরুষ)", example:"Der Sänger ist berühmt.", exampleBn:"গায়কটি বিখ্যাত।" },
  { id:"a2-641", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Sängerin", article:"die", plural:"die Sängerinnen", meaning:"গায়িকা", example:"Die Sängerin singt heute.", exampleBn:"গায়িকাটি আজ গান গাইবেন।" },
  { id:"a2-642", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Schauspieler", article:"der", plural:"die Schauspieler", meaning:"অভিনেতা", example:"Der Schauspieler spielt im Theater.", exampleBn:"অভিনেতাটি থিয়েটারে অভিনয় করেন।" },
  { id:"a2-643", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Schauspielerin", article:"die", plural:"die Schauspielerinnen", meaning:"অভিনেত্রী", example:"Die Schauspielerin ist beliebt.", exampleBn:"অভিনেত্রীটি জনপ্রিয়।" },
  { id:"a2-644", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Techniker", article:"der", plural:"die Techniker", meaning:"টেকনিশিয়ান (পুরুষ)", example:"Der Techniker repariert den PC.", exampleBn:"টেকনিশিয়ানটি পিসি মেরামত করেন।" },
  { id:"a2-645", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Technikerin", article:"die", plural:"die Technikerinnen", meaning:"টেকনিশিয়ান (নারী)", example:"Die Technikerin hilft mir.", exampleBn:"নারী টেকনিশিয়ান আমাকে সাহায্য করেন।" },
  // Familie
  { id:"a2-646", level:"A2", topic:"Familie", type:"noun", label:"noun", word:"Cousin", article:"der", plural:"die Cousins", meaning:"চাচাতো/মামাতো ভাই, কাজিন (পুরুষ)", example:"Mein Cousin wohnt in Dhaka.", exampleBn:"আমার কাজিন ঢাকায় থাকে।" },
  { id:"a2-647", level:"A2", topic:"Familie", type:"noun", label:"noun", word:"Cousine", article:"die", plural:"die Cousinen", meaning:"চাচাতো/মামাতো বোন, কাজিন (নারী)", example:"Meine Cousine lernt Deutsch.", exampleBn:"আমার কাজিন বোন জার্মান শেখে।" },
  { id:"a2-648", level:"A2", topic:"Familie", type:"noun", label:"noun", word:"Enkel", article:"der", plural:"die Enkel", meaning:"নাতি", example:"Der Enkel besucht die Oma.", exampleBn:"নাতি দাদির কাছে বেড়াতে যায়।" },
  { id:"a2-649", level:"A2", topic:"Familie", type:"noun", label:"noun", word:"Enkelin", article:"die", plural:"die Enkelinnen", meaning:"নাতনি", example:"Die Enkelin ist fünf Jahre alt.", exampleBn:"নাতনির বয়স পাঁচ বছর।" },
  { id:"a2-650", level:"A2", topic:"Familie", type:"noun", label:"noun", word:"Onkel", article:"der", plural:"die Onkel", meaning:"চাচা, মামা, কাকা", example:"Mein Onkel ist Lehrer.", exampleBn:"আমার চাচা শিক্ষক।" },
  { id:"a2-651", level:"A2", topic:"Familie", type:"noun", label:"noun", word:"Tante", article:"die", plural:"die Tanten", meaning:"চাচি, মামি, খালা, ফুফু", example:"Meine Tante kocht gut.", exampleBn:"আমার খালা ভালো রান্না করেন।" },
  { id:"a2-652", level:"A2", topic:"Familie", type:"noun", label:"noun", word:"Verwandte", article:"die", plural:"die Verwandten", meaning:"আত্মীয়া (নারী আত্মীয়)", example:"Meine Verwandte wohnt hier.", exampleBn:"আমার নারী আত্মীয় এখানে থাকেন।" },
  { id:"a2-653", level:"A2", topic:"Familie", type:"other", label:"adjective", word:"getrennt", meaning:"আলাদা থাকা (দম্পতি), বিচ্ছিন্ন", example:"Sie leben getrennt.", exampleBn:"তারা আলাদা থাকে।" },
  { id:"a2-654", level:"A2", topic:"Familie", type:"other", label:"adjective", word:"geschieden", meaning:"তালাকপ্রাপ্ত, বিবাহবিচ্ছিন্ন", example:"Er ist geschieden.", exampleBn:"সে তালাকপ্রাপ্ত।" },
  // Eigenschaften
  { id:"a2-655", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"lila", meaning:"বেগুনি রং", example:"Das Kleid ist lila.", exampleBn:"ড্রেসটা বেগুনি।" },
  { id:"a2-656", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"orange", meaning:"কমলা রং", example:"Die Tasche ist orange.", exampleBn:"ব্যাগটা কমলা রঙের।" },
  { id:"a2-657", level:"A2", topic:"Eigenschaften", type:"other", label:"adjective", word:"rosa", meaning:"গোলাপি রং", example:"Das Hemd ist rosa.", exampleBn:"শার্টটা গোলাপি।" },
  // Reisen
  { id:"a2-658", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"Deutschland", article:"das", plural:"—", meaning:"জার্মানি (দেশ)", example:"Deutschland ist in Europa.", exampleBn:"জার্মানি ইউরোপে।" },
  // Kommunikation
  { id:"a2-659", level:"A2", topic:"Kommunikation", type:"other", label:"adverb", word:"auf Deutsch", meaning:"জার্মান ভাষায়", example:"Sprich bitte auf Deutsch!", exampleBn:"দয়া করে জার্মান ভাষায় বলো!" },
  // Reisen
  { id:"a2-660", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"Österreich", article:"das", plural:"—", meaning:"অস্ট্রিয়া", example:"Österreich ist schön.", exampleBn:"অস্ট্রিয়া সুন্দর।" },
  { id:"a2-661", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"Österreicher", article:"der", plural:"die Österreicher", meaning:"অস্ট্রিয়ান নাগরিক (পুরুষ)", example:"Der Österreicher spricht Deutsch.", exampleBn:"অস্ট্রিয়ান পুরুষটি জার্মান বলেন।" },
  { id:"a2-662", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"Österreicherin", article:"die", plural:"die Österreicherinnen", meaning:"অস্ট্রিয়ান নাগরিক (নারী)", example:"Die Österreicherin kommt aus Wien.", exampleBn:"অস্ট্রিয়ান নারীটি ভিয়েনা থেকে এসেছেন।" },
  { id:"a2-663", level:"A2", topic:"Reisen", type:"other", label:"adjective", word:"österreichisch", meaning:"অস্ট্রিয়ান, অস্ট্রিয়ার", example:"Das ist österreichisches Essen.", exampleBn:"এটা অস্ট্রিয়ান খাবার।" },
  { id:"a2-664", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"Schweiz", article:"die", plural:"—", meaning:"সুইজারল্যান্ড", example:"Die Schweiz ist klein.", exampleBn:"সুইজারল্যান্ড ছোট।" },
  { id:"a2-665", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"Schweizer", article:"der", plural:"die Schweizer", meaning:"সুইস নাগরিক (পুরুষ)", example:"Der Schweizer spricht Deutsch.", exampleBn:"সুইস পুরুষটি জার্মান বলেন।" },
  { id:"a2-666", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"Schweizerin", article:"die", plural:"die Schweizerinnen", meaning:"সুইস নাগরিক (নারী)", example:"Die Schweizerin wohnt in Zürich.", exampleBn:"সুইস নারীটি জুরিখে থাকেন।" },
  { id:"a2-667", level:"A2", topic:"Reisen", type:"other", label:"adjective", word:"schweizerisch", meaning:"সুইস, সুইজারল্যান্ডের", example:"Das ist schweizerische Schokolade.", exampleBn:"এটা সুইস চকলেট।" },
  { id:"a2-668", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"Luxemburg", article:"das", plural:"—", meaning:"লুক্সেমবার্গ", example:"Luxemburg ist ein kleines Land.", exampleBn:"লুক্সেমবার্গ একটি ছোট দেশ।" },
  { id:"a2-669", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"Luxemburger", article:"der", plural:"die Luxemburger", meaning:"লুক্সেমবার্গের নাগরিক (পুরুষ)", example:"Der Luxemburger spricht Französisch.", exampleBn:"লুক্সেমবার্গের পুরুষটি ফরাসি বলেন।" },
  { id:"a2-670", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"Luxemburgerin", article:"die", plural:"die Luxemburgerinnen", meaning:"লুক্সেমবার্গের নাগরিক (নারী)", example:"Die Luxemburgerin arbeitet hier.", exampleBn:"লুক্সেমবার্গের নারীটি এখানে কাজ করেন।" },
  { id:"a2-671", level:"A2", topic:"Reisen", type:"other", label:"adjective", word:"luxemburgisch", meaning:"লুক্সেমবার্গের, লুক্সেমবার্গীয়", example:"Das ist luxemburgisches Essen.", exampleBn:"এটা লুক্সেমবার্গের খাবার।" },
  { id:"a2-672", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"Europa", article:"das", plural:"—", meaning:"ইউরোপ (মহাদেশ)", example:"Europa ist groß.", exampleBn:"ইউরোপ বড়।" },
  { id:"a2-673", level:"A2", topic:"Reisen", type:"noun", label:"noun", word:"Europäerin", article:"die", plural:"die Europäerinnen", meaning:"ইউরোপীয় নাগরিক (নারী)", example:"Die Europäerin reist viel.", exampleBn:"ইউরোপীয় নারীটি অনেক ভ্রমণ করেন।" },
  // Studium und Beruf
  { id:"a2-674", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Abitur", article:"das", plural:"—", meaning:"আবিটুর (জার্মান স্কুল-সমাপনী পরীক্ষা)", example:"Sie macht das Abitur.", exampleBn:"সে আবিটুর পরীক্ষা দিচ্ছে।" },
  { id:"a2-675", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Direktor", article:"der", plural:"die Direktoren", meaning:"পরিচালক, প্রধান (স্কুলের)", example:"Der Direktor spricht mit uns.", exampleBn:"পরিচালক আমাদের সঙ্গে কথা বলেন।" },
  { id:"a2-676", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Klassenfahrt", article:"die", plural:"die Klassenfahrten", meaning:"শ্রেণির শিক্ষাসফর", example:"Die Klassenfahrt dauert drei Tage.", exampleBn:"শিক্ষাসফরটা তিন দিনের।" },
  { id:"a2-677", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Sekretariat", article:"das", plural:"die Sekretariate", meaning:"সচিবালয়, অফিস (স্কুলের)", example:"Das Sekretariat ist offen.", exampleBn:"অফিসটা খোলা আছে।" },
  { id:"a2-678", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Stundenplan", article:"der", plural:"die Stundenpläne", meaning:"ক্লাসের রুটিন, সময়সূচি (পাঠের)", example:"Mein Stundenplan ist voll.", exampleBn:"আমার ক্লাসের রুটিন ভরা।" },
  { id:"a2-679", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Biologie", article:"die", plural:"—", meaning:"জীববিজ্ঞান", example:"Biologie ist interessant.", exampleBn:"জীববিজ্ঞান আকর্ষণীয়।" },
  { id:"a2-680", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Chemie", article:"die", plural:"—", meaning:"রসায়ন", example:"Chemie ist schwer.", exampleBn:"রসায়ন কঠিন।" },
  { id:"a2-681", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Deutsch", article:"das", plural:"—", meaning:"জার্মান ভাষা (বিষয়)", example:"Ich lerne Deutsch.", exampleBn:"আমি জার্মান শিখি।" },
  { id:"a2-682", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Englisch", article:"das", plural:"—", meaning:"ইংরেজি ভাষা", example:"Sie spricht Englisch.", exampleBn:"সে ইংরেজি বলে।" },
  { id:"a2-683", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Französisch", article:"das", plural:"—", meaning:"ফরাসি ভাষা", example:"Er lernt Französisch.", exampleBn:"সে ফরাসি শেখে।" },
  { id:"a2-684", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Geografie", article:"die", plural:"—", meaning:"ভূগোল", example:"Geografie ist mein Fach.", exampleBn:"ভূগোল আমার বিষয়।" },
  { id:"a2-685", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Latein", article:"das", plural:"—", meaning:"লাতিন ভাষা", example:"Latein ist alt.", exampleBn:"লাতিন প্রাচীন ভাষা।" },
  { id:"a2-686", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Mathematik", article:"die", plural:"—", meaning:"গণিত", example:"Mathematik ist wichtig.", exampleBn:"গণিত গুরুত্বপূর্ণ।" },
  { id:"a2-687", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Physik", article:"die", plural:"—", meaning:"পদার্থবিজ্ঞান", example:"Physik ist schwer.", exampleBn:"পদার্থবিজ্ঞান কঠিন।" },
  { id:"a2-688", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Religion", article:"die", plural:"die Religionen", meaning:"ধর্ম", example:"Religion ist ein Schulfach.", exampleBn:"ধর্ম একটি স্কুলের বিষয়।" },
  { id:"a2-689", level:"A2", topic:"Studium und Beruf", type:"noun", label:"noun", word:"Sozialkunde", article:"die", plural:"—", meaning:"সমাজবিজ্ঞান (স্কুলের বিষয়)", example:"Sozialkunde ist interessant.", exampleBn:"সমাজবিজ্ঞান আকর্ষণীয়।" },
  // Einkaufen
  { id:"a2-690", level:"A2", topic:"Einkaufen", type:"noun", label:"noun", word:"Franke", article:"der", plural:"die Franken", meaning:"ফ্রাংক (সুইস মুদ্রা)", example:"Ein Franke hat hundert Rappen.", exampleBn:"এক ফ্রাংকে একশ রাপেন।" },
  { id:"a2-691", level:"A2", topic:"Einkaufen", type:"noun", label:"noun", word:"Rappen", article:"der", plural:"die Rappen", meaning:"রাপেন (সুইস ছোট মুদ্রা)", example:"Das kostet fünfzig Rappen.", exampleBn:"এটার দাম পঞ্চাশ রাপেন।" },
  // Wetter und Natur
  { id:"a2-692", level:"A2", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Grad", article:"das", plural:"die Grad", meaning:"ডিগ্রি (তাপমাত্রার)", example:"Es sind zehn Grad.", exampleBn:"তাপমাত্রা দশ ডিগ্রি।" },
  { id:"a2-693", level:"A2", topic:"Wetter und Natur", type:"noun", label:"noun", word:"Celsius", article:"das", plural:"—", meaning:"সেলসিয়াস", example:"Es sind zwanzig Grad Celsius.", exampleBn:"তাপমাত্রা বিশ ডিগ্রি সেলসিয়াস।" },
  // Freizeit
  { id:"a2-694", level:"A2", topic:"Freizeit", type:"noun", label:"noun", word:"Karneval", article:"der", plural:"die Karnevale", meaning:"কার্নিভাল উৎসব", example:"Der Karneval ist im Februar.", exampleBn:"কার্নিভাল ফেব্রুয়ারিতে।" },
  // Zeit
  { id:"a2-695", level:"A2", topic:"Zeit", type:"noun", label:"noun", word:"Ostern", article:"das", plural:"—", meaning:"ইস্টার", example:"Ostern ist im Frühling.", exampleBn:"ইস্টার বসন্তে।" },
  { id:"a2-696", level:"A2", topic:"Zeit", type:"noun", label:"noun", word:"Weihnachten", article:"das", plural:"—", meaning:"বড়দিন, ক্রিসমাস", example:"Weihnachten ist im Dezember.", exampleBn:"বড়দিন ডিসেম্বরে।" },
  { id:"a2-697", level:"A2", topic:"Zeit", type:"noun", label:"noun", word:"Neujahr", article:"das", plural:"—", meaning:"নববর্ষ", example:"Neujahr ist am ersten Januar.", exampleBn:"নববর্ষ পয়লা জানুয়ারি।" },
  { id:"a2-698", level:"A2", topic:"Zeit", type:"noun", label:"noun", word:"Silvester", article:"der", plural:"—", meaning:"বছরের শেষ দিন, ৩১ ডিসেম্বর", example:"Silvester feiern wir zu Hause.", exampleBn:"বছরের শেষ দিন আমরা বাড়িতে উদযাপন করি।" },
  { id:"a2-699", level:"A2", topic:"Zeit", type:"noun", label:"noun", word:"Mitternacht", article:"die", plural:"—", meaning:"মধ্যরাত", example:"Um Mitternacht schlafe ich.", exampleBn:"মধ্যরাতে আমি ঘুমাই।" },
  { id:"a2-700", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"täglich", meaning:"প্রতিদিন, দৈনিক", example:"Ich lerne täglich Deutsch.", exampleBn:"আমি প্রতিদিন জার্মান শিখি।" },
  { id:"a2-701", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"tagsüber", meaning:"দিনের বেলায়", example:"Tagsüber arbeite ich.", exampleBn:"দিনের বেলায় আমি কাজ করি।" },
  { id:"a2-702", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"morgens", meaning:"সকালে (নিয়মিত)", example:"Morgens trinke ich Tee.", exampleBn:"সকালে আমি চা পান করি।" },
  { id:"a2-703", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"vormittags", meaning:"সকালবেলায় (দুপুরের আগে)", example:"Vormittags bin ich in der Schule.", exampleBn:"সকালবেলায় আমি স্কুলে থাকি।" },
  { id:"a2-704", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"mittags", meaning:"দুপুরে (নিয়মিত)", example:"Mittags esse ich zu Hause.", exampleBn:"দুপুরে আমি বাড়িতে খাই।" },
  { id:"a2-705", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"nachmittags", meaning:"বিকেলে (নিয়মিত)", example:"Nachmittags lerne ich.", exampleBn:"বিকেলে আমি পড়ি।" },
  { id:"a2-706", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"abends", meaning:"সন্ধ্যায় (নিয়মিত)", example:"Abends sehe ich fern.", exampleBn:"সন্ধ্যায় আমি টিভি দেখি।" },
  { id:"a2-707", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"nachts", meaning:"রাতে (নিয়মিত)", example:"Nachts ist es ruhig.", exampleBn:"রাতে শান্ত থাকে।" },
  { id:"a2-708", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"montags", meaning:"সোমবারে (প্রতি সোমবার)", example:"Montags habe ich Deutschkurs.", exampleBn:"প্রতি সোমবার আমার জার্মান কোর্স আছে।" },
  { id:"a2-709", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"dienstags", meaning:"মঙ্গলবারে (প্রতি মঙ্গলবার)", example:"Dienstags arbeite ich lange.", exampleBn:"প্রতি মঙ্গলবার আমি অনেকক্ষণ কাজ করি।" },
  { id:"a2-710", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"mittwochs", meaning:"বুধবারে (প্রতি বুধবার)", example:"Mittwochs spiele ich Fußball.", exampleBn:"প্রতি বুধবার আমি ফুটবল খেলি।" },
  { id:"a2-711", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"donnerstags", meaning:"বৃহস্পতিবারে (প্রতি বৃহস্পতিবার)", example:"Donnerstags besuche ich meine Eltern.", exampleBn:"প্রতি বৃহস্পতিবার আমি বাবা-মায়ের কাছে যাই।" },
  { id:"a2-712", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"freitags", meaning:"শুক্রবারে (প্রতি শুক্রবার)", example:"Freitags habe ich frei.", exampleBn:"প্রতি শুক্রবার আমার ছুটি।" },
  { id:"a2-713", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"samstags", meaning:"শনিবারে (প্রতি শনিবার)", example:"Samstags gehe ich einkaufen.", exampleBn:"প্রতি শনিবার আমি কেনাকাটা করতে যাই।" },
  { id:"a2-714", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"sonntags", meaning:"রবিবারে (প্রতি রবিবার)", example:"Sonntags schlafe ich lange.", exampleBn:"প্রতি রবিবার আমি অনেকক্ষণ ঘুমাই।" },
  { id:"a2-715", level:"A2", topic:"Zeit", type:"noun", label:"noun", word:"Arbeitstag", article:"der", plural:"die Arbeitstage", meaning:"কর্মদিবস", example:"Montag ist ein Arbeitstag.", exampleBn:"সোমবার একটি কর্মদিবস।" },
  { id:"a2-716", level:"A2", topic:"Zeit", type:"noun", label:"noun", word:"Werktag", article:"der", plural:"die Werktage", meaning:"কাজের দিন (সোম-শনি)", example:"Am Werktag stehe ich früh auf.", exampleBn:"কাজের দিনে আমি ভোরে উঠি।" },
  { id:"a2-717", level:"A2", topic:"Zeit", type:"other", label:"number", word:"zweitausendeins", meaning:"দুই হাজার এক (২০০১)", example:"Das Jahr zweitausendeins war wichtig.", exampleBn:"২০০১ সাল গুরুত্বপূর্ণ ছিল।" },
  // Wörter
  { id:"a2-718", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"erstens", meaning:"প্রথমত", example:"Erstens lerne ich Deutsch.", exampleBn:"প্রথমত আমি জার্মান শিখি।" },
  { id:"a2-719", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"zweitens", meaning:"দ্বিতীয়ত", example:"Zweitens übe ich jeden Tag.", exampleBn:"দ্বিতীয়ত আমি প্রতিদিন অনুশীলন করি।" },
  { id:"a2-720", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"drittens", meaning:"তৃতীয়ত", example:"Drittens spreche ich viel.", exampleBn:"তৃতীয়ত আমি অনেক কথা বলি।" },
  { id:"a2-721", level:"A2", topic:"Wörter", type:"other", label:"adverb", word:"viertens", meaning:"চতুর্থত", example:"Viertens höre ich Musik.", exampleBn:"চতুর্থত আমি গান শুনি।" },
  // Zeit
  { id:"a2-722", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"zweimal", meaning:"দুইবার", example:"Ich war zweimal in Berlin.", exampleBn:"আমি দুইবার বার্লিনে ছিলাম।" },
  { id:"a2-723", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"dreimal", meaning:"তিনবার", example:"Er ruft dreimal an.", exampleBn:"সে তিনবার ফোন করে।" },
  { id:"a2-724", level:"A2", topic:"Zeit", type:"other", label:"adverb", word:"viermal", meaning:"চারবার", example:"Wir treffen uns viermal im Monat.", exampleBn:"আমরা মাসে চারবার দেখা করি।" },
];
