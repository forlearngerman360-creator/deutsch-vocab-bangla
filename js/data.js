// Vocabulary data. Add new words here — each word needs:
// id, level, topic, type (noun/verb/other), word, article (nouns only),
// plural (nouns only), meaning (Bengali), example (German), exampleBn (Bengali).
export const WORDS = [
  // Studium, Beruf und mein Tag
  { id:"a1-beruf", level:"A1", topic:"Studium und Beruf", type:"noun", word:"Beruf", article:"der", plural:"die Berufe", meaning:"পেশা", example:"Mein Beruf ist Lehrer.", exampleBn:"আমার পেশা শিক্ষকতা।" },
  { id:"a1-studium", level:"A1", topic:"Studium und Beruf", type:"noun", word:"Studium", article:"das", plural:"die Studien", meaning:"বিশ্ববিদ্যালয়ের পড়াশোনা", example:"Mein Studium ist interessant.", exampleBn:"আমার পড়াশোনা মজার।" },
  { id:"a1-universitaet", level:"A1", topic:"Studium und Beruf", type:"noun", word:"Universität", article:"die", plural:"die Universitäten", meaning:"বিশ্ববিদ্যালয়", example:"Ich bin an der Universität.", exampleBn:"আমি বিশ্ববিদ্যালয়ে আছি।" },
  { id:"a1-kurs", level:"A1", topic:"Studium und Beruf", type:"noun", word:"Kurs", article:"der", plural:"die Kurse", meaning:"কোর্স", example:"Der Deutschkurs ist am Morgen.", exampleBn:"জার্মান কোর্সটা সকালে।" },
  { id:"a1-lernen", level:"A1", topic:"Studium und Beruf", type:"verb", word:"lernen", meaning:"শেখা", example:"Ich lerne Deutsch.", exampleBn:"আমি জার্মান শিখি।" },
  { id:"a1-studieren", level:"A1", topic:"Studium und Beruf", type:"verb", word:"studieren", meaning:"বিশ্ববিদ্যালয়ে পড়া", example:"Sie studiert Medizin.", exampleBn:"সে মেডিসিন পড়ে।" },
  { id:"a1-arbeiten", level:"A1", topic:"Studium und Beruf", type:"verb", word:"arbeiten", meaning:"কাজ করা", example:"Er arbeitet im Büro.", exampleBn:"সে অফিসে কাজ করে।" },
  { id:"a1-lehrer", level:"A1", topic:"Studium und Beruf", type:"noun", word:"Lehrer", article:"der", plural:"die Lehrer", meaning:"শিক্ষক (পুরুষ)", example:"Der Lehrer ist freundlich.", exampleBn:"শিক্ষকটা বন্ধুসুলভ।" },
  { id:"a1-lehrerin", level:"A1", topic:"Studium und Beruf", type:"noun", word:"Lehrerin", article:"die", plural:"die Lehrerinnen", meaning:"শিক্ষিকা", example:"Die Lehrerin hilft mir.", exampleBn:"শিক্ষিকা আমাকে সাহায্য করেন।" },
  { id:"a1-student", level:"A1", topic:"Studium und Beruf", type:"noun", word:"Student", article:"der", plural:"die Studenten", meaning:"ছাত্র", example:"Der Student lernt viel.", exampleBn:"ছাত্রটা অনেক পড়ে।" },
  { id:"a1-studentin", level:"A1", topic:"Studium und Beruf", type:"noun", word:"Studentin", article:"die", plural:"die Studentinnen", meaning:"ছাত্রী", example:"Die Studentin ist neu hier.", exampleBn:"ছাত্রীটা এখানে নতুন।" },
  { id:"a1-arbeit", level:"A1", topic:"Studium und Beruf", type:"noun", word:"Arbeit", article:"die", plural:"die Arbeiten", meaning:"কাজ, চাকরি", example:"Meine Arbeit beginnt um neun.", exampleBn:"আমার কাজ নয়টায় শুরু হয়।" },
  { id:"a1-buero", level:"A1", topic:"Studium und Beruf", type:"noun", word:"Büro", article:"das", plural:"die Büros", meaning:"অফিস", example:"Das Büro ist groß.", exampleBn:"অফিসটা বড়।" },
  { id:"a1-termin", level:"A1", topic:"Studium und Beruf", type:"noun", word:"Termin", article:"der", plural:"die Termine", meaning:"নির্ধারিত সময়, অ্যাপয়েন্টমেন্ট", example:"Ich habe heute einen Termin.", exampleBn:"আজ আমার একটা অ্যাপয়েন্টমেন্ট আছে।" },
  { id:"a1-frueh", level:"A1", topic:"Mein Tag", type:"other", word:"früh", meaning:"সকালে, তাড়াতাড়ি", example:"Ich stehe früh auf.", exampleBn:"আমি সকালে তাড়াতাড়ি উঠি।" },
  { id:"a1-spaet", level:"A1", topic:"Mein Tag", type:"other", word:"spät", meaning:"দেরিতে", example:"Es ist schon spät.", exampleBn:"ইতিমধ্যে দেরি হয়ে গেছে।" },
  { id:"a1-gestern", level:"A1", topic:"Mein Tag", type:"other", word:"gestern", meaning:"গতকাল", example:"Gestern war ich zu Hause.", exampleBn:"গতকাল আমি বাসায় ছিলাম।" },
  { id:"a1-heute", level:"A1", topic:"Mein Tag", type:"other", word:"heute", meaning:"আজ", example:"Heute lerne ich Deutsch.", exampleBn:"আজ আমি জার্মান শিখি।" },
  { id:"a1-morgen", level:"A1", topic:"Mein Tag", type:"other", word:"morgen", meaning:"আগামীকাল", example:"Morgen gehe ich zum Markt.", exampleBn:"আগামীকাল আমি বাজারে যাবো।" },
  { id:"a1-markt", level:"A1", topic:"Einkaufen", type:"noun", word:"Markt", article:"der", plural:"die Märkte", meaning:"বাজার", example:"Der Markt ist am Sonntag offen.", exampleBn:"বাজারটা রবিবারে খোলা থাকে।" },
  { id:"a1-kaufen", level:"A1", topic:"Einkaufen", type:"verb", word:"kaufen", meaning:"কেনা", example:"Ich kaufe Brot.", exampleBn:"আমি রুটি কিনি।" },
  { id:"a1-bekommen", level:"A1", topic:"Einkaufen", type:"verb", word:"bekommen", meaning:"পাওয়া", example:"Ich bekomme ein Geschenk.", exampleBn:"আমি একটা উপহার পাই।" },

  // Familie und Freunde
  { id:"a1-mutter", level:"A1", topic:"Familie", type:"noun", word:"Mutter", article:"die", plural:"die Mütter", meaning:"মা", example:"Meine Mutter kocht gut.", exampleBn:"আমার মা ভালো রান্না করেন।" },
  { id:"a1-vater", level:"A1", topic:"Familie", type:"noun", word:"Vater", article:"der", plural:"die Väter", meaning:"বাবা", example:"Mein Vater arbeitet viel.", exampleBn:"আমার বাবা অনেক কাজ করেন।" },
  { id:"a1-kind", level:"A1", topic:"Familie", type:"noun", word:"Kind", article:"das", plural:"die Kinder", meaning:"শিশু, বাচ্চা", example:"Das Kind spielt im Garten.", exampleBn:"বাচ্চাটা বাগানে খেলে।" },
  { id:"a1-schwester", level:"A1", topic:"Familie", type:"noun", word:"Schwester", article:"die", plural:"die Schwestern", meaning:"বোন", example:"Meine Schwester ist Lehrerin.", exampleBn:"আমার বোন শিক্ষিকা।" },
  { id:"a1-bruder", level:"A1", topic:"Familie", type:"noun", word:"Bruder", article:"der", plural:"die Brüder", meaning:"ভাই", example:"Mein Bruder wohnt in Dhaka.", exampleBn:"আমার ভাই ঢাকায় থাকে।" },
  { id:"a1-freund", level:"A1", topic:"Familie", type:"noun", word:"Freund", article:"der", plural:"die Freunde", meaning:"বন্ধু (পুরুষ)", example:"Mein Freund hilft mir.", exampleBn:"আমার বন্ধু আমাকে সাহায্য করে।" },
  { id:"a1-freundin", level:"A1", topic:"Familie", type:"noun", word:"Freundin", article:"die", plural:"die Freundinnen", meaning:"বান্ধবী", example:"Meine Freundin lernt Deutsch.", exampleBn:"আমার বান্ধবী জার্মান শেখে।" },

  // Essen und Trinken
  { id:"a1-wasser", level:"A1", topic:"Essen und Trinken", type:"noun", word:"Wasser", article:"das", plural:"die Wasser", meaning:"পানি", example:"Ich trinke Wasser.", exampleBn:"আমি পানি খাই।" },
  { id:"a1-brot", level:"A1", topic:"Essen und Trinken", type:"noun", word:"Brot", article:"das", plural:"die Brote", meaning:"রুটি", example:"Das Brot ist frisch.", exampleBn:"রুটিটা তাজা।" },
  { id:"a1-kaffee", level:"A1", topic:"Essen und Trinken", type:"noun", word:"Kaffee", article:"der", plural:"die Kaffees", meaning:"কফি", example:"Der Kaffee ist heiß.", exampleBn:"কফিটা গরম।" },
  { id:"a1-apfel", level:"A1", topic:"Essen und Trinken", type:"noun", word:"Apfel", article:"der", plural:"die Äpfel", meaning:"আপেল", example:"Ich esse einen Apfel.", exampleBn:"আমি একটা আপেল খাই।" },
  { id:"a1-essen", level:"A1", topic:"Essen und Trinken", type:"verb", word:"essen", meaning:"খাওয়া", example:"Wir essen zusammen.", exampleBn:"আমরা একসাথে খাই।" },
  { id:"a1-trinken", level:"A1", topic:"Essen und Trinken", type:"verb", word:"trinken", meaning:"পান করা", example:"Sie trinkt Tee.", exampleBn:"সে চা খায়।" },

  // Wohnen und Stadt
  { id:"a1-haus", level:"A1", topic:"Wohnen", type:"noun", word:"Haus", article:"das", plural:"die Häuser", meaning:"বাড়ি", example:"Das Haus ist alt.", exampleBn:"বাড়িটা পুরোনো।" },
  { id:"a1-wohnung", level:"A1", topic:"Wohnen", type:"noun", word:"Wohnung", article:"die", plural:"die Wohnungen", meaning:"ফ্ল্যাট, বাসা", example:"Meine Wohnung ist klein.", exampleBn:"আমার বাসাটা ছোট।" },
  { id:"a1-zimmer", level:"A1", topic:"Wohnen", type:"noun", word:"Zimmer", article:"das", plural:"die Zimmer", meaning:"ঘর, রুম", example:"Das Zimmer ist hell.", exampleBn:"ঘরটা উজ্জ্বল।" },
  { id:"a1-tisch", level:"A1", topic:"Wohnen", type:"noun", word:"Tisch", article:"der", plural:"die Tische", meaning:"টেবিল", example:"Das Buch liegt auf dem Tisch.", exampleBn:"বইটা টেবিলের উপর আছে।" },
  { id:"a1-stuhl", level:"A1", topic:"Wohnen", type:"noun", word:"Stuhl", article:"der", plural:"die Stühle", meaning:"চেয়ার", example:"Der Stuhl ist neu.", exampleBn:"চেয়ারটা নতুন।" },
  { id:"a1-tuer", level:"A1", topic:"Wohnen", type:"noun", word:"Tür", article:"die", plural:"die Türen", meaning:"দরজা", example:"Die Tür ist offen.", exampleBn:"দরজাটা খোলা।" },
  { id:"a1-fenster", level:"A1", topic:"Wohnen", type:"noun", word:"Fenster", article:"das", plural:"die Fenster", meaning:"জানালা", example:"Das Fenster ist groß.", exampleBn:"জানালাটা বড়।" },
  { id:"a1-stadt", level:"A1", topic:"Stadt", type:"noun", word:"Stadt", article:"die", plural:"die Städte", meaning:"শহর", example:"Dhaka ist eine große Stadt.", exampleBn:"ঢাকা একটা বড় শহর।" },
  { id:"a1-strasse", level:"A1", topic:"Stadt", type:"noun", word:"Straße", article:"die", plural:"die Straßen", meaning:"রাস্তা", example:"Die Straße ist lang.", exampleBn:"রাস্তাটা লম্বা।" },
  { id:"a1-schule", level:"A1", topic:"Stadt", type:"noun", word:"Schule", article:"die", plural:"die Schulen", meaning:"স্কুল", example:"Die Schule ist in der Nähe.", exampleBn:"স্কুলটা কাছেই।" },
  { id:"a1-bank", level:"A1", topic:"Stadt", type:"noun", word:"Bank", article:"die", plural:"die Banken", meaning:"ব্যাংক", example:"Ich bin bei der Bank.", exampleBn:"আমি ব্যাংকে (কাজে) আছি।" },

  // Zeit
  { id:"a1-tag", level:"A1", topic:"Zeit", type:"noun", word:"Tag", article:"der", plural:"die Tage", meaning:"দিন", example:"Der Tag ist lang.", exampleBn:"দিনটা লম্বা।" },
  { id:"a1-woche", level:"A1", topic:"Zeit", type:"noun", word:"Woche", article:"die", plural:"die Wochen", meaning:"সপ্তাহ", example:"Die Woche hat sieben Tage.", exampleBn:"সপ্তাহে সাত দিন থাকে।" },
  { id:"a1-monat", level:"A1", topic:"Zeit", type:"noun", word:"Monat", article:"der", plural:"die Monate", meaning:"মাস", example:"Der Monat hat dreißig Tage.", exampleBn:"মাসে ত্রিশ দিন থাকে।" },
  { id:"a1-jahr", level:"A1", topic:"Zeit", type:"noun", word:"Jahr", article:"das", plural:"die Jahre", meaning:"বছর", example:"Das Jahr hat zwölf Monate.", exampleBn:"বছরে বারো মাস থাকে।" },
  { id:"a1-uhr", level:"A1", topic:"Zeit", type:"noun", word:"Uhr", article:"die", plural:"die Uhren", meaning:"ঘড়ি, সময় (টা)", example:"Es ist neun Uhr.", exampleBn:"এখন নয়টা বাজে।" },
  { id:"a1-zeit", level:"A1", topic:"Zeit", type:"noun", word:"Zeit", article:"die", plural:"die Zeiten", meaning:"সময়", example:"Ich habe keine Zeit.", exampleBn:"আমার সময় নেই।" },

  // Wichtige Verben
  { id:"a1-gehen", level:"A1", topic:"Verben", type:"verb", word:"gehen", meaning:"যাওয়া", example:"Ich gehe nach Hause.", exampleBn:"আমি বাসায় যাই।" },
  { id:"a1-kommen", level:"A1", topic:"Verben", type:"verb", word:"kommen", meaning:"আসা", example:"Er kommt aus Bangladesch.", exampleBn:"সে বাংলাদেশ থেকে এসেছে।" },
  { id:"a1-sehen", level:"A1", topic:"Verben", type:"verb", word:"sehen", meaning:"দেখা", example:"Ich sehe den Lehrer.", exampleBn:"আমি শিক্ষককে দেখি।" },
  { id:"a1-sprechen", level:"A1", topic:"Verben", type:"verb", word:"sprechen", meaning:"কথা বলা", example:"Sie spricht Deutsch.", exampleBn:"সে জার্মান বলে।" },
  { id:"a1-hoeren", level:"A1", topic:"Verben", type:"verb", word:"hören", meaning:"শোনা", example:"Ich höre Musik.", exampleBn:"আমি গান শুনি।" },
  { id:"a1-schreiben", level:"A1", topic:"Verben", type:"verb", word:"schreiben", meaning:"লেখা", example:"Er schreibt einen Brief.", exampleBn:"সে একটা চিঠি লেখে।" },
  { id:"a1-lesen", level:"A1", topic:"Verben", type:"verb", word:"lesen", meaning:"পড়া", example:"Ich lese ein Buch.", exampleBn:"আমি একটা বই পড়ি।" },
  { id:"a1-wohnen", level:"A1", topic:"Verben", type:"verb", word:"wohnen", meaning:"বসবাস করা", example:"Wir wohnen in Dhaka.", exampleBn:"আমরা ঢাকায় থাকি।" },
  { id:"a1-leben", level:"A1", topic:"Verben", type:"verb", word:"leben", meaning:"জীবনযাপন করা, বাঁচা", example:"Sie lebt in Deutschland.", exampleBn:"সে জার্মানিতে থাকে।" },
  { id:"a1-machen", level:"A1", topic:"Verben", type:"verb", word:"machen", meaning:"করা, বানানো", example:"Was machst du?", exampleBn:"তুমি কী করো?" },
  { id:"a1-helfen", level:"A1", topic:"Verben", type:"verb", word:"helfen", meaning:"সাহায্য করা", example:"Ich helfe dir.", exampleBn:"আমি তোমাকে সাহায্য করি।" },
  { id:"a1-fragen", level:"A1", topic:"Verben", type:"verb", word:"fragen", meaning:"জিজ্ঞাসা করা", example:"Ich frage den Lehrer.", exampleBn:"আমি শিক্ষককে জিজ্ঞাসা করি।" },

  // Eigenschaften
  { id:"a1-gut", level:"A1", topic:"Eigenschaften", type:"other", word:"gut", meaning:"ভালো", example:"Das ist gut.", exampleBn:"এটা ভালো।" },
  { id:"a1-gross", level:"A1", topic:"Eigenschaften", type:"other", word:"groß", meaning:"বড়", example:"Das Haus ist groß.", exampleBn:"বাড়িটা বড়।" },
  { id:"a1-klein", level:"A1", topic:"Eigenschaften", type:"other", word:"klein", meaning:"ছোট", example:"Das Zimmer ist klein.", exampleBn:"ঘরটা ছোট।" },
  { id:"a1-neu", level:"A1", topic:"Eigenschaften", type:"other", word:"neu", meaning:"নতুন", example:"Das Buch ist neu.", exampleBn:"বইটা নতুন।" },
  { id:"a1-alt", level:"A1", topic:"Eigenschaften", type:"other", word:"alt", meaning:"পুরোনো, বয়স্ক", example:"Der Mann ist alt.", exampleBn:"লোকটা বয়স্ক।" },
  { id:"a1-schoen", level:"A1", topic:"Eigenschaften", type:"other", word:"schön", meaning:"সুন্দর", example:"Die Stadt ist schön.", exampleBn:"শহরটা সুন্দর।" },
  { id:"a1-wichtig", level:"A1", topic:"Eigenschaften", type:"other", word:"wichtig", meaning:"গুরুত্বপূর্ণ", example:"Deutsch ist wichtig für mich.", exampleBn:"জার্মান আমার জন্য গুরুত্বপূর্ণ।" },
  { id:"a1-muede", level:"A1", topic:"Eigenschaften", type:"other", word:"müde", meaning:"ক্লান্ত", example:"Ich bin müde.", exampleBn:"আমি ক্লান্ত।" },
];

export const LEVELS = [
  { id: "A1", label: "A1", available: true },
  { id: "A2", label: "A2", available: false },
  { id: "B1", label: "B1", available: false },
];
