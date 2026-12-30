import {WORDS} from "./data.js";
import {COURSE} from "./course.js";
import {COURSE_A2} from "./course-a2.js";
import {COURSE_B1} from "./course-b1.js";
import {initAuth,signIn,signUp,signInGoogle,signOutUser,loadProgress,saveProgress,resendVerification,checkEmailVerified,needsEmailVerification,isEstablishedProgress} from "./auth.js";
const $=s=>document.querySelector(s); const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function normalizeSearch(value) {
  return String(value || "")
    .toLowerCase()
    .replaceAll("ß", "ss")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    // Keep \p{M}: Bengali vowel signs are combining marks, dropping
    // them made পেশা and পাশে normalize to the same string.
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ")
    .trim();
}
function expandedSearch(value) {
  return normalizeSearch(String(value || "")
    .replaceAll("ä", "ae").replaceAll("ö", "oe")
    .replaceAll("ü", "ue").replaceAll("Ä", "Ae")
    .replaceAll("Ö", "Oe").replaceAll("Ü", "Ue"));
}
// Banglish search: students often type the Bengali meaning in Roman
// letters ("cha" for চা, "boi" for বই, "pani" for পানি). We romanize
// each Bengali meaning once and fold both sides to one canonical key,
// so spelling variants people actually type all land on the same key:
// ph/f (phol = fol, ফল), j/z (zol = jol, জল), sh/s (shanti = santi,
// শান্তি), ch/c (cha = ca, চা), bh/b/v, double vowels (paani = pani,
// boi = boy). Ranking stays German exact > English/Bengali exact >
// Banglish, so "cha" finds der Tee without burying a real German or
// English match, and "tee"/"buch" still put Tee/Buch first.
const BN_CONSONANT = {
  "ক": "k", "খ": "kh", "গ": "g", "ঘ": "gh", "ঙ": "ng",
  "চ": "ch", "ছ": "chh", "জ": "j", "ঝ": "jh", "ঞ": "n",
  "ট": "t", "ঠ": "th", "ড": "d", "ঢ": "dh", "ণ": "n",
  "ত": "t", "থ": "th", "দ": "d", "ধ": "dh", "ন": "n",
  "প": "p", "ফ": "f", "ব": "b", "ভ": "bh", "ম": "m",
  "য": "j", "র": "r", "ল": "l", "শ": "sh", "ষ": "sh",
  "স": "s", "হ": "h", "ড়": "r", "ঢ়": "rh", "য়": "y", "ৎ": "t",
};
const BN_VOWEL = {
  "অ": "o", "আ": "a", "ই": "i", "ঈ": "i", "উ": "u", "ঊ": "u",
  "ঋ": "ri", "এ": "e", "ঐ": "oi", "ও": "o", "ঔ": "ou",
};
const BN_VOWEL_SIGN = {
  "া": "a", "ি": "i", "ী": "i", "ু": "u", "ূ": "u", "ৃ": "ri",
  "ে": "e", "ৈ": "oi", "ো": "o", "ৌ": "ou",
};
function romanizeBengaliToken(token) {
  // NFC decomposes precomposed য়/ড়/ঢ় into consonant + nukta.
  const chars = [...String(token || "").normalize("NFC")];
  let out = "";
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    // Nukta forms written decomposed: ড + ় = ড়, য + ় = য়.
    const pair = chars[i + 1] === "়" ? ch + "়" : "";
    const cons = BN_CONSONANT[pair] || BN_CONSONANT[ch];
    if (cons) {
      if (pair && BN_CONSONANT[pair]) i++;
      const next = chars[i + 1] || "";
      if (next === "্") { // virama: no inherent vowel (স্কুল -> skul)
        out += cons;
        i++;
        // য-ফলা / ব-ফলা glide: ব্যাংক -> byank, স্বাগত -> shagoto.
        if (chars[i + 1] === "য") { out += "y"; i++; }
        else if (chars[i + 1] === "ব") i++;
        else continue;
        if (BN_VOWEL_SIGN[chars[i + 1] || ""]) {
          out += BN_VOWEL_SIGN[chars[i + 1]];
          i++;
        }
      } else if (BN_VOWEL_SIGN[next]) {
        out += cons + BN_VOWEL_SIGN[next];
        i++;
      } else if (i === chars.length - 1 && out) {
        out += cons; // final consonant drops the inherent vowel
      } else if (out && BN_CONSONANT[next] &&
          BN_VOWEL_SIGN[chars[i + 2] || ""]) {
        // Inherent vowel drops before a signed syllable:
        // মুরগি -> murgi, সরকার -> sorkar, সবজি -> sobji.
        // (কেমন -> kemon and কলম -> kolom keep it: no sign follows.)
        out += cons;
      } else {
        out += cons + "o";
      }
    } else if (BN_VOWEL[ch]) {
      out += BN_VOWEL[ch];
    } else if (ch === "ং") out += "ng";
    else if (ch === "ঃ") out += "h";
    else if (/[a-z0-9]/i.test(ch)) out += ch.toLowerCase();
    // ঁ, ় and anything else: no sound of its own here.
  }
  return out;
}
function banglishFold(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    // Glide spellings of ওয়া/য়া: khawa = khaoa = khaua = khaoya (খাওয়া),
    // jawa/jaoya (যাওয়া), dewa/deoya (দেওয়া), howa/hoya (হওয়া).
    .replace(/aoya|aowa|awa|aua/g, "aoa")
    .replace(/([aeiou])w([aeiou])/g, "$1o$2")
    .replace(/([aeiou])y([aeiou])/g, "$1o$2")
    .replace(/au(?= |$)/g, "ao")
    .replace(/chh/g, "c").replace(/ch/g, "c")
    .replace(/(^| )ks/g, "$1k") // ক্ষমা: kshoma = khoma
    .replace(/sh/g, "s").replace(/zh/g, "j").replace(/jh/g, "j")
    .replace(/ph/g, "f").replace(/bh/g, "b").replace(/v/g, "b")
    .replace(/kh/g, "k").replace(/gh/g, "g")
    .replace(/th/g, "t").replace(/dh/g, "d")
    .replace(/z/g, "j")
    .replace(/aa+/g, "a").replace(/ee+/g, "i").replace(/ii+/g, "i")
    .replace(/oo+/g, "u").replace(/uu+/g, "u")
    .replace(/([bcdfgjklmnpqrst])\1+/g, "$1") // double letters: amma, khubbb
    .replace(/ng(?=[bcdfgjklmnpqrstvwxz])/g, "n")
    .replace(/oy/g, "oi").replace(/ay/g, "ai").replace(/ey/g, "ei")
    .replace(/y(?= |$)/g, "i") // bari = bary, khai = khay
    .replace(/ou/g, "o")
    .trim();
}
function banglishForms(meaning) {
  // Folded romanization of every meaning token ("চা" -> "ca",
  // "বই" -> "boi") plus the whole phrase for multi-word queries.
  const raw = String(meaning || "")
    .split(/[;,/()[\]{}:।!?'"“”‘’\-–—]+/)
    .flatMap((part) => part.trim().split(/\s+/))
    .map(romanizeBengaliToken)
    .filter(Boolean);
  const tokens = raw.map(banglishFold).filter(Boolean);
  // Spelling variants of the same token: final -o people add
  // (বড় bor -> boro, ছোট chhot -> choto) and ন্য pronounced nno
  // (ধন্যবাদ dhonybad -> dhonnobad).
  const variants = raw.flatMap((t) => {
    const out = [
      /[^aeiou]$/.test(t) && t.length >= 2 ? t + "o" : "",
      t.includes("ny") ? t.replace(/ny/g, "nno") : "",
      // Inherent vowel written or dropped: kolom = klom, kemon = kmon,
      // manush = mansh, shohor = shhor.
      t.replace(/([bcdfgjklmnpqrst])o(?=[bcdfgjklmnpqrst])/, "$1"),
      t.replace(/([bcdfgjklmnpqrst])y/, "$1"), // byank = bank
      t.replace(/([bcdfgjklmnpqrst])r/, "$1"), // brishti = bisti
      t.replace(/u(?=[bcdfgjklmnpqrst]+$)/, ""), // manush = mansh
      /^s[bcdfgjklmnpqrst]/.test(t) ? "i" + t : "", // skul = iskul
      t.replace(/e$/, "a"), // biye = biya
      // Verb suffixes people type instead of the dictionary -আ form:
      // khawa -> khaite/khete/khai, kora -> korte, pora -> porte,
      // lekha -> lekhte, dekha -> dekhte, shona -> shunte, ghumano.
      t.replace(/oya$|owa$|wa$|ya$/, "ite"),
      t.replace(/oya$|owa$|wa$|ya$/, "ete").replace(/aete$/, "ete"), // khete
      t.replace(/oya$|owa$|wa$|ya$/, "i"),
      t.replace(/a$/, "te"),
      t.replace(/a$/, "te").replace(/o(?=[bcdfgjklmnpqrst]te$)/, "u"),
      t.replace(/a$/, "ano"),
      t.replace(/a$/, "e"),
    ];
    return out;
  }).map(banglishFold).filter(Boolean);
  return {
    tokens: [...new Set([...tokens, ...variants])],
    phrase: tokens.join(" "),
  };
}
// ---------- Built-in conjugation engine (accuracy guard) ----------
// Conjugation must NOT be wrong (AL). A hardcoded irregular table +
// regular-verb rules run FIRST and take precedence over AI; AI is only
// asked for verbs the engine cannot derive, and its answer must pass
// sanity checks (separable prefix placement, Perfekt auxiliary,
// Partizip II shape) or the engine form is used instead.
// Table format: "ich,du,er|Präteritum(er)|aux|Partizip II|Imperativ(du)"
// wir/sie = infinitive, ihr = stem+t/et unless overridden after ";".
const IRREGULAR_VERBS = {
  sein: "bin,bist,ist|war|sein|gewesen|sei;sind,seid",
  haben: "habe,hast,hat|hatte|haben|gehabt|hab",
  werden: "werde,wirst,wird|wurde|sein|geworden|werde",
  können: "kann,kannst,kann|konnte|haben|gekonnt|",
  müssen: "muss,musst,muss|musste|haben|gemusst|",
  dürfen: "darf,darfst,darf|durfte|haben|gedurft|",
  sollen: "soll,sollst,soll|sollte|haben|gesollt|",
  wollen: "will,willst,will|wollte|haben|gewollt|",
  mögen: "mag,magst,mag|mochte|haben|gemocht|",
  möchten: "möchte,möchtest,möchte|mochte|haben|gemocht|",
  wissen: "weiß,weißt,weiß|wusste|haben|gewusst|wisse",
  tun: "tue,tust,tut|tat|haben|getan|tu",
  gehen: "gehe,gehst,geht|ging|sein|gegangen|geh",
  kommen: "komme,kommst,kommt|kam|sein|gekommen|komm",
  sehen: "sehe,siehst,sieht|sah|haben|gesehen|sieh",
  lesen: "lese,liest,liest|las|haben|gelesen|lies",
  sprechen: "spreche,sprichst,spricht|sprach|haben|gesprochen|sprich",
  essen: "esse,isst,isst|aß|haben|gegessen|iss",
  fahren: "fahre,fährst,fährt|fuhr|sein|gefahren|fahr",
  laufen: "laufe,läufst,läuft|lief|sein|gelaufen|lauf",
  schlafen: "schlafe,schläfst,schläft|schlief|haben|geschlafen|schlaf",
  nehmen: "nehme,nimmst,nimmt|nahm|haben|genommen|nimm",
  geben: "gebe,gibst,gibt|gab|haben|gegeben|gib",
  helfen: "helfe,hilfst,hilft|half|haben|geholfen|hilf",
  treffen: "treffe,triffst,trifft|traf|haben|getroffen|triff",
  vergessen: "vergesse,vergisst,vergisst|vergaß|haben|vergessen|vergiss",
  fangen: "fange,fängst,fängt|fing|haben|gefangen|fang",
  heißen: "heiße,heißt,heißt|hieß|haben|geheißen|heiße",
  bleiben: "bleibe,bleibst,bleibt|blieb|sein|geblieben|bleib",
  stehen: "stehe,stehst,steht|stand|haben|gestanden|steh",
  liegen: "liege,liegst,liegt|lag|haben|gelegen|lieg",
  sitzen: "sitze,sitzt,sitzt|saß|haben|gesessen|sitz",
  finden: "finde,findest,findet|fand|haben|gefunden|finde",
  trinken: "trinke,trinkst,trinkt|trank|haben|getrunken|trink",
  singen: "singe,singst,singt|sang|haben|gesungen|sing",
  schreiben: "schreibe,schreibst,schreibt|schrieb|haben|geschrieben|schreib",
  tragen: "trage,trägst,trägt|trug|haben|getragen|trag",
  waschen: "wasche,wäschst,wäscht|wusch|haben|gewaschen|wasch",
  wachsen: "wachse,wächst,wächst|wuchs|sein|gewachsen|wachs",
  fallen: "falle,fällst,fällt|fiel|sein|gefallen|fall",
  halten: "halte,hältst,hält|hielt|haben|gehalten|halt",
  lassen: "lasse,lässt,lässt|ließ|haben|gelassen|lass",
  schlagen: "schlage,schlägst,schlägt|schlug|haben|geschlagen|schlag",
  raten: "rate,rätst,rät|riet|haben|geraten|rate",
  braten: "brate,brätst,brät|briet|haben|gebraten|brate",
  laden: "lade,lädst,lädt|lud|haben|geladen|lade",
  stoßen: "stoße,stößt,stößt|stieß|haben|gestoßen|stoß",
  blasen: "blase,bläst,bläst|blies|haben|geblasen|blas",
  graben: "grabe,gräbst,gräbt|grub|haben|gegraben|grab",
  backen: "backe,bäckst,bäckt|backte|haben|gebacken|back",
  empfehlen: "empfehle,empfiehlst,empfiehlt|empfahl|haben|empfohlen|empfiehl",
  stehlen: "stehle,stiehlst,stiehlt|stahl|haben|gestohlen|stiehl",
  brechen: "breche,brichst,bricht|brach|haben|gebrochen|brich",
  werfen: "werfe,wirfst,wirft|warf|haben|geworfen|wirf",
  sterben: "sterbe,stirbst,stirbt|starb|sein|gestorben|stirb",
  gelten: "gelte,giltst,gilt|galt|haben|gegolten|gilt",
  treten: "trete,trittst,tritt|trat|sein|getreten|tritt",
  messen: "messe,misst,misst|maß|haben|gemessen|miss",
  fressen: "fresse,frisst,frisst|fraß|haben|gefressen|friss",
  geschehen: "geschehe,geschiehst,geschieht|geschah|sein|geschehen|",
  beginnen: "beginne,beginnst,beginnt|begann|haben|begonnen|beginn",
  gewinnen: "gewinne,gewinnst,gewinnt|gewann|haben|gewonnen|gewinn",
  schwimmen: "schwimme,schwimmst,schwimmt|schwamm|sein|geschwommen|schwimm",
  sinken: "sinke,sinkst,sinkt|sank|sein|gesunken|sink",
  binden: "binde,bindest,bindet|band|haben|gebunden|binde",
  springen: "springe,springst,springt|sprang|sein|gesprungen|spring",
  klingen: "klinge,klingst,klingt|klang|haben|geklungen|kling",
  verschwinden: "verschwinde,verschwindest,verschwindet|verschwand|sein|verschwunden|verschwinde",
  ziehen: "ziehe,ziehst,zieht|zog|haben|gezogen|zieh",
  fliegen: "fliege,fliegst,fliegt|flog|sein|geflogen|flieg",
  fliehen: "fliehe,fliehst,flieht|floh|sein|geflohen|flieh",
  schieben: "schiebe,schiebst,schiebt|schob|haben|geschoben|schieb",
  schließen: "schließe,schließt,schließt|schloss|haben|geschlossen|schließ",
  genießen: "genieße,genießt,genießt|genoss|haben|genossen|genieß",
  gießen: "gieße,gießt,gießt|goss|haben|gegossen|gieß",
  schießen: "schieße,schießt,schießt|schoss|haben|geschossen|schieß",
  verlieren: "verliere,verlierst,verliert|verlor|haben|verloren|verlier",
  frieren: "friere,frierst,friert|fror|haben|gefroren|frier",
  lügen: "lüge,lügst,lügt|log|haben|gelogen|lüg",
  betrügen: "betrüge,betrügst,betrügt|betrog|haben|betrogen|betrüg",
  bieten: "biete,bietest,bietet|bot|haben|geboten|biete",
  riechen: "rieche,riechst,riecht|roch|haben|gerochen|riech",
  wiegen: "wiege,wiegst,wiegt|wog|haben|gewogen|wieg",
  heben: "hebe,hebst,hebt|hob|haben|gehoben|heb",
  schmelzen: "schmelze,schmilzt,schmilzt|schmolz|sein|geschmolzen|schmilz",
  schneiden: "schneide,schneidest,schneidet|schnitt|haben|geschnitten|schneide",
  leiden: "leide,leidest,leidet|litt|haben|gelitten|leide",
  streiten: "streite,streitest,streitet|stritt|haben|gestritten|streite",
  reiten: "reite,reitest,reitet|ritt|sein|geritten|reite",
  greifen: "greife,greifst,greift|griff|haben|gegriffen|greif",
  schweigen: "schweige,schweigst,schweigt|schwieg|haben|geschwiegen|schweig",
  steigen: "steige,steigst,steigt|stieg|sein|gestiegen|steig",
  treiben: "treibe,treibst,treibt|trieb|haben|getrieben|treib",
  schreien: "schreie,schreist,schreit|schrie|haben|geschrien|schrei",
  leihen: "leihe,leihst,leiht|lieh|haben|geliehen|leih",
  verzeihen: "verzeihe,verzeihst,verzeiht|verzieh|haben|verziehen|verzeih",
  kennen: "kenne,kennst,kennt|kannte|haben|gekannt|kenn",
  rennen: "renne,rennst,rennt|rannte|sein|gerannt|renn",
  brennen: "brenne,brennst,brennt|brannte|haben|gebrannt|brenn",
  nennen: "nenne,nennst,nennt|nannte|haben|genannt|nenn",
  denken: "denke,denkst,denkt|dachte|haben|gedacht|denk",
  bringen: "bringe,bringst,bringt|brachte|haben|gebracht|bring",
  senden: "sende,sendest,sendet|sandte|haben|gesandt|sende",
  wenden: "wende,wendest,wendet|wandte|haben|gewandt|wende",
  biegen: "biege,biegst,biegt|bog|haben|gebogen|bieg",
  beißen: "beiße,beißt,beißt|biss|haben|gebissen|beiß",
  bitten: "bitte,bittest,bittet|bat|haben|gebeten|bitte",
  empfangen: "empfange,empfängst,empfängt|empfing|haben|empfangen|empfang",
  erfahren: "erfahre,erfährst,erfährt|erfuhr|haben|erfahren|erfahr",
  erfinden: "erfinde,erfindest,erfindet|erfand|haben|erfunden|erfinde",
  erhalten: "erhalte,erhältst,erhält|erhielt|haben|erhalten|erhalt",
  erschrecken: "erschrecke,erschrickst,erschrickt|erschrak|sein|erschrocken|erschrick",
  gefallen: "gefalle,gefällst,gefällt|gefiel|haben|gefallen|gefall",
  gelingen: "gelinge,gelingst,gelingt|gelang|sein|gelungen|",
  hängen: "hänge,hängst,hängt|hing|haben|gehangen|häng",
  rufen: "rufe,rufst,ruft|rief|haben|gerufen|ruf",
  schaffen: "schaffe,schaffst,schafft|schuf|haben|geschaffen|schaff",
  scheiden: "scheide,scheidest,scheidet|schied|haben|geschieden|scheide",
  scheinen: "scheine,scheinst,scheint|schien|haben|geschienen|schein",
  stecken: "stecke,steckst,steckt|stak|haben|gesteckt|steck",
  stechen: "steche,stichst,sticht|stach|haben|gestochen|stich",
  stinken: "stinke,stinkst,stinkt|stank|haben|gestunken|stink",
  verbinden: "verbinde,verbindest,verbindet|verband|haben|verbunden|verbinde",
  verbrennen: "verbrenne,verbrennst,verbrennt|verbrannte|sein|verbrannt|verbrenn",
  vergleichen: "vergleiche,vergleichst,vergleicht|verglich|haben|verglichen|vergleich",
  verlassen: "verlasse,verlässt,verlässt|verließ|haben|verlassen|verlass",
  verraten: "verrate,verrätst,verrät|verriet|haben|verraten|verrate",
  versprechen: "verspreche,versprichst,verspricht|versprach|haben|versprochen|versprich",
  verstehen: "verstehe,verstehst,versteht|verstand|haben|verstanden|versteh",
  vertreten: "vertrete,vertrittst,vertritt|vertrat|haben|vertreten|vertritt",
  beweisen: "beweise,beweist,beweist|bewies|haben|bewiesen|beweis",
  entstehen: "entstehe,entstehst,entsteht|entstand|sein|entstanden|entsteh",
  bestehen: "bestehe,bestehst,besteht|bestand|haben|bestanden|besteh",
  anerkennen: "erkenne an,erkennst an,erkennt an|erkannte an|haben|anerkannt|erkenne an",
  anwenden: "wende an,wendest an,wendet an|wandte an|haben|angewandt|wende an",
  zwingen: "zwinge,zwingst,zwingt|zwang|haben|gezwungen|zwing",
  bewegen: "bewege,bewegst,bewegt|bewegte|haben|bewegt|bewege",
  schwören: "schwöre,schwörst,schwört|schwor|haben|geschworen|schwör",
  saugen: "sauge,saugst,saugt|sog|haben|gesogen|saug",
  schallen: "schalle,schallst,schallt|scholl|haben|geschollen|schall",
};
// Movement/change-of-state verbs taking sein in Perfekt (regular ones).
const SEIN_VERBS = new Set(("sein werden bleiben gehen kommen fahren laufen fliegen " +
  "steigen fallen wachsen sterben passieren geschehen gelingen begegnen folgen " +
  "reisen wandern klettern springen sinken schwimmen tauchen landen starten " +
  "eilen rennen schmelzen verschwinden entstehen aufwachen einschlafen " +
  "abbiegen abfahren abfliegen ankommen aussteigen einsteigen umsteigen " +
  "losfahren wegfahren weggehen zurückkommen vorbeikommen kaputtgehen " +
  "ausgehen eingehen zugehen weiterfahren weitergehen aufstehen " +
  "an sein auf sein aus sein weg sein zu sein").split(" "));
const INSEPARABLE_PREFIXES = ["be", "ge", "er", "ver", "zer", "ent", "emp", "miss", "wider", "hinter", "über", "unter", "durch", "um"];
function verbStem(inf) {
  if (inf.endsWith("eln")) return inf.slice(0, -2); // sammeln -> sammel-
  if (inf.endsWith("ern")) return inf.slice(0, -1); // wandern -> wander-
  if (inf.endsWith("en")) return inf.slice(0, -2);
  if (inf.endsWith("n")) return inf.slice(0, -1);
  return inf;
}
function needsE(stem) {
  // arbeiten/öffnen/atmen: stem ends d/t or consonant+m/n -> -est/-et
  return /(d|t)$/.test(stem) || (/[^aeiouäöülrh][mn]$/.test(stem) && !/(mm|nn)$/.test(stem));
}
function regularPres(inf) {
  const stem = verbStem(inf);
  const e = needsE(stem) ? "e" : "";
  const sibilant = /(s|ß|x|z)$/.test(stem);
  let ich = stem + "e";
  if (inf.endsWith("eln")) ich = stem.slice(0, -2) + "le"; // ich sammle
  return [ich, stem + e + (sibilant ? "t" : "st"), stem + e + "t",
    inf, stem + e + "t", inf];
}
function regularParticiple(inf, separablePrefix) {
  const stem = verbStem(inf);
  const ending = needsE(stem) ? "et" : "t";
  if (separablePrefix) {
    const base = inf.slice(separablePrefix.length);
    return separablePrefix + "ge" + verbStem(base) +
      (needsE(verbStem(base)) ? "et" : "t");
  }
  if (inf.endsWith("ieren")) return stem + "t";
  if (INSEPARABLE_PREFIXES.some((p) => inf.startsWith(p) && inf.length > p.length + 3))
    return stem + ending;
  return "ge" + stem + ending;
}
function parseIrregular(inf) {
  const raw = IRREGULAR_VERBS[inf];
  if (!raw) return null;
  const [main, override] = raw.split(";");
  const [pres, pret, aux, part, impDu] = main.split("|");
  const [ich, du, er] = pres.split(",");
  let wir = inf, ihr = regularPres(inf)[4];
  if (override) [wir, ihr] = override.split(",");
  return { pres: [ich, du, er, wir, ihr, wir], pret, aux, part, impDu };
}

// ---------- Full conjugation chart (Ortho professional table) ----------
const PRONOUNS=["ich","du","er/sie/es","wir","ihr","sie/Sie"];
const REFL=["mich","dich","sich","uns","euch","sich"];
const AUX_PRES={haben:["habe","hast","hat","haben","habt","haben"],
 sein:["bin","bist","ist","sind","seid","sind"]};
const WERDEN_PRES=["werde","wirst","wird","werden","werdet","werden"];
const WUERDE=["würde","würdest","würde","würden","würdet","würden"];
const K2_SPECIAL={sein:"wäre",haben:"hätte",können:"könnte",müssen:"müsste",
 dürfen:"dürfte",sollen:"sollte",wollen:"wollte",mögen:"möchte",
 möchten:"möchte",wissen:"wüsste",tun:"täte",werden:"würde"};
function pretParadigm(er){
 if(er==="war")return["war","warst","war","waren","wart","waren"];
 if(er.endsWith("e")){const st=er.slice(0,-1);
  return[er,st+"est",er,st+"en",st+"et",st+"en"];}
 const du=er+(/[sßzx]$/.test(er)?"est":"st");
 const ihr=er+(/[dt]$/.test(er)?"et":"t");
 return[er,du,er,er+"en",ihr,er+"en"];
}
function k2Paradigm(form){const st=form.slice(0,-1);
 return[form,st+"est",form,st+"en",st+"et",st+"en"];}
// Build all tense paradigms from the verified core forms. Dataset and
// AI verbs share this, so both render the identical professional chart.
function buildChart(o){
 const refl=i=>o.reflexive?REFL[i]:"";
 const joinP=(form,i)=>[form,refl(i),o.prefix].filter(Boolean).join(" ");
 const praeteritum=pretParadigm(o.pret).map((f,i)=>joinP(f,i));
 const perfekt=(AUX_PRES[o.aux]||AUX_PRES.haben).map((a,i)=>
  [a,refl(i),o.part].filter(Boolean).join(" "));
 const futur=WERDEN_PRES.map((a,i)=>[a,refl(i),o.infinitive].filter(Boolean).join(" "));
 const special=K2_SPECIAL[o.base]||K2_SPECIAL[o.infinitive];
 const konjunktiv2=special&&!o.prefix&&!o.reflexive?k2Paradigm(special)
  :WUERDE.map((a,i)=>[a,refl(i),o.infinitive].filter(Boolean).join(" "));
 return{praesens:o.pres,praeteritum,perfekt,futur,konjunktiv2,
  infinitive:o.infinitive,auxiliary:o.aux,participle:o.part,
  separable:o.prefix||"",reflexive:!!o.reflexive,k2Special:!!special};
}
function chartFromAi(w,vf){
 let inf=String(w.word||"").trim(),reflexive=false;
 if(inf.startsWith("(sich) ")){reflexive=true;inf=inf.slice(7);}
 if(inf.startsWith("sich ")){reflexive=true;inf=inf.slice(5);}
 const prefix=vf.separable||"";
 let pret=String(vf.preterite||"").replace(/^er\/sie\s+/,"").trim();
 if(prefix&&pret.endsWith(" "+prefix))pret=pret.slice(0,-prefix.length-1);
 pret=pret.replace(/\s+sich$/,"");
 if(!pret||!vf.participle)return null;
 return buildChart({pres:[vf.ich,vf.du,vf.er,vf.wir,vf.ihr,vf.sie],
  pret,aux:vf.auxiliary||"haben",part:vf.participle,prefix,reflexive,
  infinitive:inf,base:prefix&&inf.startsWith(prefix)?inf.slice(prefix.length):inf});
}
function conjChartHtml(w,vf){
 const chart=vf.chart||chartFromAi(w,vf); if(!chart)return"";
 const section=(title,sub,forms)=>`<section class="conj-section">
  <h4>${title} <span>${sub}</span></h4><table class="conj-table"><tbody>
  ${forms.map((f,i)=>`<tr><th scope="row">${PRONOUNS[i]}</th>
   <td lang="de">${esc(f||"—")}</td>
   <td class="conj-say"><button class="speak-btn conj-speak" data-speak="${esc(PRONOUNS[i].split("/")[0]+" "+(f||""))}" aria-label="উচ্চারণ শোনো" title="উচ্চারণ শোনো">🔊</button></td></tr>`).join("")}
  </tbody></table></section>`;
 return `<div class="conj-chart">
  <div class="conj-head"><h3 class="conj-title">Verb conjugation — পুরো chart</h3>
  <div class="conj-facts">
   <span>Infinitiv <b lang="de">${esc(chart.infinitive)}</b></span>
   <span>Partizip II <b lang="de">${esc(chart.participle)}</b></span>
   <span>Hilfsverb <b lang="de">${esc(chart.auxiliary)}</b></span>
   ${chart.separable?`<span>trennbar · prefix <b lang="de">${esc(chart.separable)}-</b></span>`:""}
   ${chart.reflexive?`<span>reflexiv · <b lang="de">sich</b></span>`:""}
  </div></div>
  <div class="conj-sections">
  ${section("Präsens","এখন",chart.praesens)}
  ${section("Präteritum","লেখার অতীত",chart.praeteritum)}
  ${section("Perfekt","কথার অতীত",chart.perfekt)}
  ${section("Futur I","ভবিষ্যৎ",chart.futur)}
  ${section("Konjunktiv II","হলে / হতো",chart.konjunktiv2)}
  ${vf.imperative?`<section class="conj-section"><h4>Imperativ <span>আদেশ / অনুরোধ</span></h4>
   <table class="conj-table"><tbody>
   ${[["du",vf.imperative.du],["ihr",vf.imperative.ihr],["Sie",vf.imperative.sie]]
     .filter(x=>x[1]).map(([p,f])=>`<tr><th scope="row">${p}</th><td lang="de">${esc(f)}</td>
     <td class="conj-say"><button class="speak-btn conj-speak" data-speak="${esc(f)}" aria-label="উচ্চারণ শোনো">🔊</button></td></tr>`).join("")}
   </tbody></table></section>`:""}
  </div>
  <p class="conj-note">Perfekt = <b lang="de">${esc(chart.auxiliary)}</b> + Partizip II · Futur I = <b lang="de">werden</b> + Infinitiv · Konjunktiv II = ${chart.k2Special?"নিজস্ব রূপ":"<b lang=\"de\">würde</b> + Infinitiv"}${chart.separable?` · trennbar prefix বাক্যের শেষে যায়: <b lang="de">${esc(chart.praesens[0]||"")}</b>`:""}</p>
 </div>`;
}

// Conjugate one dataset verb. Returns {verbForms, source} or null when
// the form cannot be derived safely (caller may then ask AI).
function conjugateVerb(w) {
  if (!w || w.type !== "verb") return null;
  if (["willkommen", "geboren", "gestorben", "bisschen", "daneben",
       "draußen", "gern", "gestern", "hinten", "morgen", "oben", "unten",
       "zusammen"].includes(w.word.trim())) return null;
  let inf = w.word.trim();
  let reflexive = false;
  if (inf.startsWith("(sich) ")) { reflexive = true; inf = inf.slice(7); }
  if (inf === "sich kümmern") { reflexive = true; inf = "kümmern"; }
  if (inf.includes(" ") && !inf.endsWith(" sein") && inf !== "Rad fahren" &&
      inf !== "spazieren gehen" && inf !== "recht haben" && inf !== "weh tun")
    return null; // phrase entries: AI/manual only
  let prefix = w.separable || "";
  let base = inf;
  if (inf === "Rad fahren") { base = "fahren"; prefix = ""; }
  else if (inf === "spazieren gehen") { base = "gehen"; }
  else if (inf === "recht haben") { base = "haben"; }
  else if (inf === "weh tun") { base = "tun"; prefix = "weh"; }
  else if (inf.endsWith(" sein")) { base = "sein"; prefix = inf.slice(0, -5); }
  else if (prefix && inf.startsWith(prefix)) base = inf.slice(prefix.length);
  else if (inf.startsWith("(") && inf.includes("-)")) {
    // (herunter-)fahren: conjugate base, prefix shown separated
    prefix = inf.slice(1, inf.indexOf("-)"));
    base = inf.split("-)")[1];
  }
  let insepPrefix = "";
  if (!parseIrregular(inf) && base === inf) {
    for (const p of INSEPARABLE_PREFIXES) {
      if (inf.startsWith(p) && parseIrregular(inf.slice(p.length))) {
        insepPrefix = p; base = inf.slice(p.length); break;
      }
    }
  }
  const irr = parseIrregular(inf) || (base !== inf ? parseIrregular(base) : null);
  let pres, pret, aux, part, impDu, source;
  if (irr && parseIrregular(inf)) {
    ({ pres, pret, aux, part, impDu } = irr); source = "table";
    prefix = "";
  } else if (irr) {
    pres = [...irr.pres]; pret = irr.pret; aux = irr.aux;
    part = prefix ? prefix + "ge" + irr.part.replace(/^ge/, "") : irr.part;
    if (insepPrefix) {
      pres = pres.map((f) => insepPrefix + f);
      pret = insepPrefix + pret;
      part = insepPrefix + irr.part.replace(/^ge/, "");
      aux = "haben"; // bekommen/verbringen: transitive, not sein
    }
    impDu = irr.impDu && insepPrefix ? insepPrefix + irr.impDu : irr.impDu;
    source = "table";
    if (inf === "Rad fahren") part = "Rad gefahren";
    if (inf === "spazieren gehen") part = "spazieren gegangen";
    if (inf === "recht haben") part = "recht gehabt";
  } else {
    if (!/(en|n)$/.test(base)) return null;
    pres = regularPres(base);
    const stem = verbStem(base);
    pret = stem + (needsE(stem) ? "ete" : "te");
    aux = SEIN_VERBS.has(inf) || SEIN_VERBS.has(base) ? "sein" : "haben";
    part = regularParticiple(inf, prefix && inf.startsWith(prefix) ? prefix : "");
    impDu = inf.endsWith("eln") ? verbStem(base).slice(0, -2) + "le"
      : stem + (needsE(stem) || base.endsWith("ern") ? "e" : "");
    source = "engine";
  }
  if (SEIN_VERBS.has(inf)) aux = "sein";
  const refl = ["mich", "dich", "sich", "uns", "euch", "sich"];
  const join = (form, i) => [form, reflexive ? refl[i] : "", prefix]
    .filter(Boolean).join(" ");
  const presOut = pres.map((f, i) => join(f, i));
  const pretOut = "er/sie " + [pret, reflexive ? "sich" : "", prefix]
    .filter(Boolean).join(" ");
  const perfectAux = aux === "sein" ? "ist" : "hat";
  const impIhr = pres[4] + (reflexive ? " euch" : "") + (prefix ? " " + prefix : "");
  const impSie = (base === "sein" ? "seien Sie" + (prefix ? " " + prefix : "")
    : inf + " Sie") +
    (reflexive ? " sich" : "");
  const cap = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  return {
    source,
    verbForms: {
      ich: presOut[0], du: presOut[1], er: presOut[2],
      wir: presOut[3], ihr: presOut[4], sie: presOut[5],
      preterite: pretOut,
      perfect: `er/sie ${perfectAux} ${part}`,
      auxiliary: aux, participle: part, separable: prefix,
      chart: buildChart({pres:presOut,pret,aux,part,prefix,reflexive,
        infinitive:inf,base}),
      imperative: impDu || source === "engine" ? {
        du: cap(join(impDu, 1)) + "!",
        ihr: cap(impIhr) + "!",
        sie: cap(impSie) + "!",
      } : null,
    },
  };
}


// Kapitel of a word: same assignment the app Library/daily sets use
// (course topics + maxWords caps, remainder flows to later Kapitel).
const PATH_BASICS=new Set(("rot blau grün gelb schwarz weiß wer was wo wann warum wie "+
 "eins zwei drei vier fünf sechs sieben acht neun zehn zwanzig hundert").split(" "));
const CURRICULA={A1:COURSE,A2:COURSE_A2,B1:COURSE_B1};
const kapitelCache={};
function kapitelOf(w){
 if(!w)return null;
 if(!kapitelCache[w.level]){
  const defs=CURRICULA[w.level]||COURSE, levelWords=WORDS.filter(x=>x.level===w.level);
  const assigned=new Set(), chapters=defs.map(def=>{
   let words=levelWords.filter(x=>!assigned.has(x.id)&&def.topics.includes(x.topic)&&
    (!def.basicsOnly||PATH_BASICS.has(x.word))&&(!def.restOnly||!PATH_BASICS.has(x.word)));
   if(def.maxWords)words=words.slice(0,def.maxWords);
   words.forEach(x=>assigned.add(x.id)); return{def,words};});
  for(const x of levelWords){ if(assigned.has(x.id))continue;
   let idx=-1; defs.forEach((def,i)=>{if(def.topics.includes(x.topic))idx=i;});
   chapters[idx<0?chapters.length-1:idx].words.push(x); assigned.add(x.id); }
  const map=new Map(); chapters.forEach((c,i)=>c.words.forEach(x=>map.set(x.id,i+1)));
  kapitelCache[w.level]=map;
 }
 return kapitelCache[w.level].get(w.id)||null;
}
const TYPE_LABELS_DE={noun:"Substantiv",verb:"Verb",adjective:"Adjektiv",adverb:"Adverb",
 pronoun:"Pronomen",preposition:"Präposition",conjunction:"Konjunktion",number:"Zahl",
 "question word":"Fragewort"};
function displayWord(w){
 if(!w.separable)return w.word;
 const pre=w.separable;
 if(w.word.startsWith("(sich) ")){const r=w.word.slice(7);
  return r.startsWith(pre)?`(sich) ${pre}·${r.slice(pre.length)}`:w.word;}
 if(w.word.startsWith("(")&&w.word.includes("-)"))return `${pre}·${w.word.split("-)")[1]}`;
 return w.word.startsWith(pre)?`${pre}·${w.word.slice(pre.length).trim()}`:w.word;
}

let user=null,pendingSave=null;
function openLogin(){const box=$("#loginBox");
 $("#loginTitle").textContent=pendingSave?"শব্দটা save করতে login করো":"Login করো";
 $("#loginText").textContent=pendingSave
  ?"Account খুললেই শব্দটা profile-এর আমার শব্দে save হবে।"
  :"Login করলে save করা শব্দ তোমার profile-এর আমার শব্দে থাকবে।";
 box.hidden=false;box.scrollIntoView({behavior:"smooth",block:"center"});
 setTimeout(()=>$("#email").focus({preventScroll:true}),450);}
function renderAuthArea(profile){
 const area=$("#authArea"); if(!area)return;
 if(!user){area.innerHTML=`<button class="ortho-auth-btn" id="topLoginBtn" type="button">Login</button>`;
  $("#topLoginBtn").onclick=openLogin;return;}
 const username=profile&&profile.username?"@"+profile.username:"";
 const label=username||(profile&&profile.name)||user.displayName||"Profile";
 const pic=profile&&typeof profile.profilePic==="string"&&
  profile.profilePic.startsWith("data:image/")?profile.profilePic:"";
 const initial=(label.replace(/^@/,"").trim()[0]||"P").toUpperCase();
 area.innerHTML=`<a class="ortho-profile" href="/" aria-label="Profile — app খোলো" title="Profile">
   <span class="ortho-avatar">${pic?`<img src="${esc(pic)}" alt="">`:esc(initial)}</span>
   <span class="ortho-username">${esc(label)}</span></a>
  <button class="ortho-signout" id="topSignOutBtn" type="button">Sign out</button>`;
 $("#topSignOutBtn").onclick=async()=>{pendingSave=null;$("#loginBox").hidden=true;
  try{await signOutUser();}catch(e){alert("Sign out হয়নি, আবার চেষ্টা করো");}};}
initAuth(async u=>{user=u;
 if(u&&needsEmailVerification(u)){
  // Grandfather established pre-verification accounts (see app.js).
  let established=false;
  try{established=isEstablishedProgress(await loadProgress(u.uid));}catch(e){}
  if(!established){renderAuthArea(null);user=null;
  $("#loginBox").hidden=false;$("#verifyBox").hidden=false;
  $("#verifyText").textContent=(u.email||"")+" — এই email-এ verification link পাঠানো হয়েছে। Link-টায় click করলেই account চালু হবে। Spam folder-ও দেখো।";
  return;}}
 renderAuthArea(null);
 if(u){const uid=u.uid;
  try{const p=await loadProgress(uid);
   if(user&&user.uid===uid)renderAuthArea(p||{});}catch(e){}
  if(pendingSave){saveWord(pendingSave);pendingSave=null;$("#loginBox").hidden=true;}}});
const banglishCache=new Map();
function banglishOf(w){if(!banglishCache.has(w.id))banglishCache.set(w.id,banglishForms(w.meaning));return banglishCache.get(w.id);}
function isSubseq(q,n){let i=0;for(const c of n)if(c===q[i])i++;return i===q.length;}
function edit1(a,b){if(Math.abs(a.length-b.length)>1)return false;let i=0,j=0,d=0;
 while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;}else{if(++d>1)return false;
  if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++;}}}
 return d+(a.length-i)+(b.length-j)<=1;}
function score(w,q){
 const n=normalizeSearch(w.word), senses=w.meaning.split(";").map(s=>normalizeSearch(s.trim())), eng=normalizeSearch(w.english||"");
 if(n===q)return 1000; if(senses.includes(q))return 930; if(eng.split(/[,; ]+/).includes(q))return 925;
 const bq=/^[a-z0-9 ]+$/.test(q)?banglishFold(q):"";
 if(bq&&banglishOf(w).tokens.includes(bq))return 900;
 if(n.startsWith(q))return 850;
 if(bq&&banglishOf(w).tokens.some(t=>t.startsWith(bq)))return 800;
 if(bq&&bq.length>=4&&banglishOf(w).tokens.some(t=>t.includes(bq)))return 780; // sobji in shaksobji
 if(senses.some(x=>x.startsWith(q)))return 780;
 if(eng.split(/[,; ]+/).some(x=>x.startsWith(q)))return 760;
 if(n.includes(q))return 680;
 if(q.length>=4&&edit1(q,n))return 650;
 if(q.length>=3&&isSubseq(q,n))return 600;
 if(eng.includes(q))return 560; if(normalizeSearch(w.meaning).includes(q))return 540;
 if(normalizeSearch(w.example||"").includes(q))return 500; return 0;}
function search(q){q=normalizeSearch(q);if(!q)return[];return WORDS.map(w=>[score(w,q),w]).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]||a[1].word.length-b[1].word.length).slice(0,30).map(x=>x[1]);}
// ---------- AI fallback: B2/C1/C2 + any word outside A1–B1 list ----------
// Same card structure as dataset words; shared cache with the app
// (dw-ai-dict-v3) + same per-user daily cap, so quota is not wasted.
let aiState=null; // {query,status:loading|done|error,result,error}
let aiTimer=null;
const aiAutoTried=new Set(); // one auto attempt per query per session
function aiCache(){try{return JSON.parse(localStorage.getItem("dw-ai-dict-v3")||"{}");}catch(e){return{};}}
function aiCount(){try{const s=JSON.parse(localStorage.getItem("dw-ai-count:"+(user?user.uid:"guest"))||"null");
 return s&&s.date===new Date().toISOString().slice(0,10)?s.count:0;}catch(e){return 0;}}
function bumpAi(){try{localStorage.setItem("dw-ai-count:"+(user?user.uid:"guest"),
 JSON.stringify({date:new Date().toISOString().slice(0,10),count:aiCount()+1}));}catch(e){}}
function aiWord(d){
 const level=["A1","A2","B1","B2","C1","C2"].includes(d.level)?d.level:"B2";
 const examples=(Array.isArray(d.examples)&&d.examples.length?d.examples:
   [{de:d.example,bn:d.exampleBn}]).filter(e=>e&&e.de).slice(0,3);
 return {id:"ai-"+normalizeSearch(d.word).replace(/ /g,"-"),ai:true,level,
  topic:"AI dictionary",type:d.label||"noun",label:d.label||"noun",
  word:d.word,article:d.article||"",plural:d.plural||"",meaning:d.meaning||"",
  english:d.english||"",example:examples[0]?.de||"",exampleBn:examples[0]?.bn||"",
  examples,verbForms:d.verbForms||null,declension:d.declension||null,
  genitive:d.genitive||"",comparative:d.comparative||"",superlative:d.superlative||"",
  separable:(d.verbForms&&d.verbForms.separable)||""};}
async function runAi(query){
 const key=normalizeSearch(query), cachedRaw=aiCache()[key], cached=cachedRaw&&Array.isArray(cachedRaw.related)?cachedRaw:null;
 if(cached&&cached.found){aiState={query,status:"done",result:cached};render();return;}
 if(aiCount()>=30){aiState={query,status:"error",error:"আজ অনেক খোঁজা হয়ে গেছে। কাল আবার খুঁজো।"};render();return;}
 aiState={query,status:"loading"};render();
 try{
  const res=await fetch(window.dwApi?window.dwApi("/api/ai"):"/api/ai",{method:"POST",
   headers:{"Content-Type":"application/json"},
   body:JSON.stringify({action:"dictionary",message:query,
    context:{level:"B2",source:"ortho",answered:true}})});
  const data=await res.json().catch(()=>({}));
  if(normalizeSearch($("#q").value)!==key)return; // stale query
  if(res.ok&&data.dictionary){bumpAi();
   aiState={query,status:"done",result:data.dictionary};
   if(data.dictionary.found){const all=aiCache();all[key]=data.dictionary;
    const keys=Object.keys(all); if(keys.length>200)keys.slice(0,keys.length-200).forEach(k=>delete all[k]);
    try{localStorage.setItem("dw-ai-dict-v3",JSON.stringify(all));}catch(e){}}
  }else aiState={query,status:"error",
   error:data.error==="quota"||data.error==="rate_limited"
    ?"আজ অনেক খোঁজা হয়ে গেছে, একটু পরে আবার চেষ্টা করো।":"খুঁজতে সমস্যা হলো। আবার চেষ্টা করো।"};
 }catch(e){aiState={query,status:"error",error:"Internet-এ সমস্যা হচ্ছে মনে হয়। আবার চেষ্টা করো!"};}
 render();}
function aiBox(q,results=[]){
 const head=`<p class="card ortho-empty">🦜 সম্পর্কিত সব অর্থ — Tia AI dictionary দিয়ে নিজে খুঁজছে…</p>`;
 if(aiState&&normalizeSearch(aiState.query)===normalizeSearch(q)){
  if(aiState.status==="loading")return head;
  if(aiState.status==="error")return `<div class="card ortho-empty"><p>${esc(aiState.error)}</p>
   <button class="btn btn-secondary" data-ai type="button">আবার AI দিয়ে খোঁজো</button></div>`;
  if(aiState.result&&aiState.result.found){
   const shown=new Set(results.map(w=>`${normalizeSearch(w.word)}|${w.label||w.type}|${w.article||""}`));
   const entries=[aiState.result,...(aiState.result.related||[])]
    .filter(d=>d&&d.word&&!shown.has(`${normalizeSearch(d.word)}|${d.label||""}|${d.article||""}`));
   if(!entries.length)return `<p class="card ortho-empty">🦜 AI খুঁজে দেখেছে — এর বাইরে আর কোনো related অর্থ নেই।</p>`;
   return `<p class="card ortho-empty">🦜 সম্পর্কিত আরও অর্থ (AI):</p>`+entries.map(d=>card(aiWord(d))).join("");}
  return `<p class="card ortho-empty">AI-ও এই শব্দটা খুঁজে পেল না। বানানটা দেখে আবার লিখো।</p>`;}
 return head;}
async function saveWord(w){
 if(!user){pendingSave=w;openLogin();return;}
 let p;
 try{p=await loadProgress(user.uid);}catch(e){alert("Progress load হয়নি, save করা হয়নি। Refresh করে আবার চেষ্টা করো।");return;}
 if(!p){alert("তোমার account-এর progress পাওয়া যায়নি, তাই save করা হয়নি। আগে app-এ login করে দেখো।");return;}
 if(w.ai){ // outside dataset: keep the whole card in the profile
  const saved=Array.isArray(p.savedAiWords)?p.savedAiWords:[];
  p.savedAiWords=[...saved.filter(x=>x.id!==w.id),{...w,savedAt:new Date().toISOString().slice(0,10)}].slice(-300);
 }else{
  p.learned=[...new Set([...(p.learned||[]),w.id])];
  p.learnedAt={...(p.learnedAt||{}),[w.id]:new Date().toISOString().slice(0,10)};}
 await saveProgress(user.uid,p); const b=document.querySelector(`[data-save="${w.id}"]`); if(b){b.textContent="✓ আমার শব্দে save হয়েছে";b.disabled=true;}}
function card(w){
 const conj=w.type==="verb"?(w.verbForms?{verbForms:w.verbForms}:conjugateVerb(w)):null;
 const vf=conj&&conj.verbForms;
 const ex=(w.examples&&w.examples.length?w.examples:[{de:w.example,bn:w.exampleBn}]).filter(e=>e.de);
 const kap=w.ai?null:kapitelOf(w), type=w.label||w.type;
 const decl=w.declension;
 return `<article class="word-card ortho-card"><div class="word-main">
 <div class="word-title">${w.article?`<span class="art ${esc(w.article)}">${esc(w.article)}</span>`:""}<span lang="de">${esc(displayWord(w))}</span>
 <button class="speak-btn" data-speak="${esc((w.article?w.article+" ":"")+w.word)}" aria-label="উচ্চারণ শোনো" title="উচ্চারণ শোনো">🔊</button></div>
 <div class="ortho-meta"><span class="level-pill">${esc(w.level)}${w.ai?" (আনুমানিক)":""}</span>
 ${kap?`<span class="kapitel-chip">Kapitel ${kap}</span>`:""}
 <span class="type-pill type-${esc(String(type).replace(" ","-"))}">${esc(TYPE_LABELS_DE[type]||type)}</span>
 ${w.separable?`<span class="type-pill type-separable" title="Trennbares Verb">trennbar</span>`:""}
 ${w.topic?`<span class="topic-pill">${esc(w.topic)}</span>`:""}
 ${w.ai?`<span class="topic-pill">AI উত্তর</span>`:""}</div>
 <p class="word-meaning">${esc(w.meaning)}${w.english?`<span class="word-english">${esc(w.english)}</span>`:""}</p>
 ${w.plural&&w.plural!=="—"?`<p class="ortho-plural">Plural: <b lang="de">${esc(w.plural)}</b>${w.genitive?` · Genitiv: <b lang="de">${esc(w.genitive)}</b>`:""}</p>`:""}
 ${ex.map(e=>`<div class="word-example"><span class="de" lang="de">${esc(e.de)}</span><br><span class="bn">${esc(e.bn||"")}</span></div>`).join("")}
 ${vf?conjChartHtml(w,vf):""}
 ${decl?`<h3 class="conj-title">Declension</h3><div class="conj-grid">${[["Nominativ",decl.nomSg,decl.nomPl],["Genitiv",decl.genSg,decl.genPl],["Dativ",decl.datSg,decl.datPl],["Akkusativ",decl.akkSg,decl.akkPl]].map(([k,sg,pl])=>`<span>${k}<br><b lang="de">${esc(sg||"—")}</b>${pl&&pl!=="—"?`<br><b lang="de">${esc(pl)}</b>`:""}</span>`).join("")}</div>`:""}
 ${w.comparative||w.superlative?`<p class="conj-extra">Komparativ: <b lang="de">${esc(w.comparative||"—")}</b> · Superlativ: <b lang="de">${esc(w.superlative||"—")}</b></p>`:""}
 <button class="btn btn-primary ortho-save" data-save="${w.id}">＋ Save word — আমার শব্দে রাখো</button>
 </div></article>`;}
let suggestItems=[],activeIdx=-1;
function hideSuggestions(){$("#suggestions").hidden=true;$("#q").setAttribute("aria-expanded","false");activeIdx=-1;}
function bindResults(q){
 document.querySelectorAll("[data-save]").forEach(b=>b.onclick=()=>{
  const w=WORDS.find(x=>x.id===b.dataset.save)||
   (aiState&&aiState.result&&aiState.result.found?
    [aiState.result,...(aiState.result.related||[])].map(aiWord)
     .find(x=>x.id===b.dataset.save)||null:null);
  if(w)saveWord(w);});
 document.querySelectorAll("[data-speak]").forEach(b=>b.onclick=()=>window.DeutschPronounce&&DeutschPronounce.play(b.dataset.speak));
 document.querySelectorAll("[data-ai]").forEach(b=>b.onclick=()=>runAi(q));}
function selectWord(w){hideSuggestions();$("#q").value=(w.article?w.article+" ":"")+w.word;
 $("#results").innerHTML=card(w);bindResults(w.word);
 $("#results").scrollIntoView({behavior:"smooth",block:"nearest"});}
function renderSuggestions(){const q=$("#q").value.trim();
 suggestItems=q?search(q).slice(0,8):[];activeIdx=-1;
 const box=$("#suggestions");
 if(!q||!suggestItems.length){hideSuggestions();return;}
 box.innerHTML=suggestItems.map((w,i)=>`<button type="button" role="option" class="suggest-item" data-suggest="${i}">
  ${w.article?`<span class="art ${esc(w.article)}">${esc(w.article)}</span>`:""}
  <span class="suggest-word" lang="de">${esc(displayWord(w))}</span>
  <span class="suggest-meaning">${esc(w.meaning.split(";")[0])}</span>
  <span class="suggest-level">${esc(w.level)}</span></button>`).join("");
 box.hidden=false;$("#q").setAttribute("aria-expanded","true");
 box.querySelectorAll("[data-suggest]").forEach(b=>b.onmousedown=e=>{e.preventDefault();selectWord(suggestItems[+b.dataset.suggest]);});}
function render(){const q=$("#q").value.trim();const r=search(q);
 // Exact = headword or exact Bengali/English/Banglish meaning
 // (score >= 900); then no AI box at all. Otherwise AI searches by
 // itself after a debounce -- no extra click (2026-12-30). Guards:
 // cached free, one auto attempt per query, short prefixes with
 // results wait, daily cap inside runAi.
 // AI always searches too, even with a list result: same spelling
 // can be another type/meaning (das Wiedersehen vs wiedersehen verb).
 const showAi=q.length>=2;
 $("#results").innerHTML=q?((showAi?aiBox(q,r):"")+(r.length?r.map(card).join(""):"")+
  (!r.length&&!showAi?`<p class="card ortho-empty">পাওয়া যায়নি। German, বাংলা, English বা Banglish (cha, boi) লিখে দেখো।</p>`:"")):"";
 bindResults(q);
 clearTimeout(aiTimer);
 if(q&&showAi&&
    !(aiState&&normalizeSearch(aiState.query)===normalizeSearch(q))&&
    !aiAutoTried.has(normalizeSearch(q))){
  const cachedRaw=aiCache()[normalizeSearch(q)], cached=cachedRaw&&Array.isArray(cachedRaw.related)?cachedRaw:null;
  aiTimer=setTimeout(()=>{if($("#q").value.trim()===q){
   aiAutoTried.add(normalizeSearch(q));runAi(q);}},cached?0:500);}}
let renderTimer=null;
$("#q").addEventListener("input",()=>{clearTimeout(aiTimer);renderSuggestions();
 clearTimeout(renderTimer);renderTimer=setTimeout(()=>{hideSuggestions();render();},600);});
$("#q").addEventListener("keydown",e=>{
 if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();
  if(!suggestItems.length)return;
  activeIdx=(activeIdx+(e.key==="ArrowDown"?1:-1)+suggestItems.length)%suggestItems.length;
  document.querySelectorAll(".suggest-item").forEach((el,i)=>el.classList.toggle("active",i===activeIdx));}
 else if(e.key==="Enter"){e.preventDefault();
  if(activeIdx>=0&&suggestItems[activeIdx])selectWord(suggestItems[activeIdx]);
  else{hideSuggestions();render();}}
 else if(e.key==="Escape")hideSuggestions();});
$("#q").addEventListener("focus",renderSuggestions);
document.addEventListener("click",e=>{if(!e.target.closest(".ortho-search"))hideSuggestions();});
const init=new URLSearchParams(location.search).get("q"); if(init){$("#q").value=init;render();}
let authMode="login";
function setAuthMode(m){authMode=m;
 $("#tabLogin").classList.toggle("selected",m==="login");
 $("#tabSignup").classList.toggle("selected",m==="signup");
 $("#tabLogin").setAttribute("aria-selected",String(m==="login"));
 $("#tabSignup").setAttribute("aria-selected",String(m==="signup"));
 $("#confirm").hidden=m!=="signup";$("#confirm").required=m==="signup";
 $("#password").autocomplete=m==="signup"?"new-password":"current-password";
 $("#emailSubmit").textContent=m==="signup"?"Sign up":"Login";}
$("#tabLogin").onclick=()=>setAuthMode("login");
$("#tabSignup").onclick=()=>setAuthMode("signup");
function authMsg(t){$("#authMsg").textContent=t;}
function friendlyAuth(e){const c=e&&e.code||"";const map={
 "auth/email-already-in-use":"এই email দিয়ে আগেই account আছে। Login করো।",
 "auth/invalid-email":"Email টা ঠিকমতো লেখো।","auth/weak-password":"Password কমপক্ষে ৬ অক্ষরের হতে হবে।",
 "auth/user-not-found":"এই email-এ কোনো account নেই। Sign up করো।",
 "auth/wrong-password":"Password ভুল। আবার চেষ্টা করো।",
 "auth/invalid-credential":"Email বা password ভুল। আবার চেষ্টা করো।",
 "auth/invalid-login-credentials":"Email বা password ভুল। আবার চেষ্টা করো।",
 "auth/too-many-requests":"অনেকবার চেষ্টা হয়েছে। একটু পরে আবার চেষ্টা করো।",
 "auth/network-request-failed":"Internet connection-এ সমস্যা হচ্ছে।"};
 return map[c]||(e&&/[\u0980-\u09FF]/.test(e.message||"")?e.message:"কিছু একটা ভুল হয়েছে। আবার চেষ্টা করো।");}
$("#googleBtn").onclick=()=>signInGoogle().catch(e=>authMsg(friendlyAuth(e)));
$("#emailForm").onsubmit=async e=>{e.preventDefault();
 const em=$("#email").value.trim(),pw=$("#password").value;
 if(authMode==="signup"){
  if(pw.length<6){authMsg("Password কমপক্ষে ৬ অক্ষরের হতে হবে।");return;}
  if(pw!==$("#confirm").value){authMsg("দুইটা password মিলছে না। আবার লেখো।");return;}
  try{const r=await signUp(em,pw);
   if(r&&r.needsVerification){$("#verifyBox").hidden=false;
    $("#verifyText").textContent=r.email+" — এই email-এ verification link পাঠানো হয়েছে। Link-টায় click করলেই account চালু হবে। Spam folder-ও দেখো।";
    authMsg("Account তৈরি হয়েছে! Email verify করলেই চালু হবে।");}
  }catch(err){authMsg(friendlyAuth(err));}
 }else{
  try{const r=await signIn(em,pw);
   if(r&&r.needsVerification){$("#verifyBox").hidden=false;
    authMsg("আগে email verify করো — verification link তোমার email-এ আছে।");}
  }catch(err){authMsg(friendlyAuth(err));}}};
$("#verifyResend").onclick=async()=>{try{authMsg(await resendVerification());}catch(e){authMsg(friendlyAuth(e));}};
$("#verifyCheck").onclick=async()=>{try{
 if(await checkEmailVerified())location.reload();
 else authMsg("এখনো verify হয়নি। Email-এর link-টায় click করে আবার চেষ্টা করো।");
 }catch(e){authMsg(friendlyAuth(e));}};
$("#verifySignOut").onclick=async()=>{$("#verifyBox").hidden=true;pendingSave=null;
 try{await signOutUser();}catch(e){}};
window.__dictTest={search,conjugateVerb,kapitelOf,card,aiWord,aiBox,renderSuggestions,selectWord,buildChart,chartFromAi,conjChartHtml,pretParadigm};
