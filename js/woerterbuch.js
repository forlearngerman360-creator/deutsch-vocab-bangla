import {WORDS} from "./data.js";
import {initAuth,signIn,signUp,signInGoogle,loadProgress,saveProgress} from "./auth.js";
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
    .replace(/chh/g, "c").replace(/ch/g, "c")
    .replace(/(^| )ks/g, "$1k") // ক্ষমা: kshoma = khoma
    .replace(/sh/g, "s").replace(/zh/g, "j").replace(/jh/g, "j")
    .replace(/ph/g, "f").replace(/bh/g, "b").replace(/v/g, "b")
    .replace(/kh/g, "k").replace(/gh/g, "g")
    .replace(/th/g, "t").replace(/dh/g, "d")
    .replace(/z/g, "j")
    .replace(/aa+/g, "a").replace(/ee+/g, "i").replace(/ii+/g, "i")
    .replace(/oo+/g, "u").replace(/uu+/g, "u")
    .replace(/ng(?=[bcdfgjklmnpqrstvwxz])/g, "n")
    .replace(/oy/g, "oi").replace(/ay/g, "ai").replace(/ey/g, "ei")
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
  const variants = raw.flatMap((t) => [
    /[^aeiou]$/.test(t) && t.length >= 2 ? t + "o" : "",
    t.includes("ny") ? t.replace(/ny/g, "nno") : "",
  ]).map(banglishFold).filter(Boolean);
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
      imperative: impDu || source === "engine" ? {
        du: cap(join(impDu, 1)) + "!",
        ihr: cap(impIhr) + "!",
        sie: cap(impSie) + "!",
      } : null,
    },
  };
}

let user=null,pendingSave=null;
initAuth(u=>{user=u;$("#authState").textContent=u?"✓ Login করা আছে":"Login ছাড়াই search করো";if(u&&pendingSave){saveWord(pendingSave);pendingSave=null;$("#loginBox").hidden=true;}});
function score(w,q){
 const n=normalizeSearch(w.word), senses=w.meaning.split(";").map(s=>normalizeSearch(s.trim())), eng=normalizeSearch(w.english||"");
 if(n===q)return 1000; if(senses.includes(q))return 930; if(eng.split(/[,; ]+/).includes(q))return 925;
 const bq=/^[a-z0-9 ]+$/.test(q)?banglishFold(q):""; if(bq&&banglishForms(w.meaning).tokens.includes(bq))return 900;
 if(n.startsWith(q))return 850; if(eng.includes(q))return 720; if(normalizeSearch(w.meaning).includes(q))return 700;
 if(normalizeSearch(w.example||"").includes(q))return 500; return 0;}
function search(q){q=normalizeSearch(q);if(!q)return[];return WORDS.map(w=>[score(w,q),w]).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]).slice(0,30).map(x=>x[1]);}
async function saveWord(w){
 if(!user){pendingSave=w;$("#loginBox").hidden=false;$("#loginBox").scrollIntoView({behavior:"smooth"});return;}
 const p=await loadProgress(user.uid)||{}; p.learned=[...new Set([...(p.learned||[]),w.id])];
 p.learnedAt={...(p.learnedAt||{}),[w.id]:new Date().toISOString().slice(0,10)};
 await saveProgress(user.uid,p); const b=document.querySelector(`[data-save="${w.id}"]`); if(b){b.textContent="✓ আমার শব্দে save হয়েছে";b.disabled=true;}}
function card(w){
 const conj=w.type==="verb"?conjugateVerb(w):null; const vf=conj&&conj.verbForms;
 const ex=(w.examples&&w.examples.length?w.examples:[{de:w.example,bn:w.exampleBn}]).filter(e=>e.de);
 return `<article class="card"><div class="head"><span class="art ${esc(w.article||"")}">${esc(w.article||"")}</span><h2 lang="de">${esc(w.word)}</h2>
 <button class="icon" data-speak="${esc((w.article?w.article+" ":"")+w.word)}" aria-label="উচ্চারণ শোনো">🔊</button><span class="lvl">${w.level}</span></div>
 <p class="mean">${esc(w.meaning)} ${w.english?`<span class="en">· ${esc(w.english)}</span>`:""}</p>
 ${w.plural&&w.plural!=="—"?`<p>Plural: <b lang="de">${esc(w.plural)}</b></p>`:""}
 ${ex.map(e=>`<p class="ex"><span lang="de">${esc(e.de)}</span><br><span class="bn">${esc(e.bn||"")}</span></p>`).join("")}
 ${vf?`<h3>Verb conjugation</h3><div class="conj">${["ich","du","er","wir","ihr","sie"].map(p=>`<span>${p} <b lang="de">${esc(vf[p]||"")}</b></span>`).join("")}</div><p>Präteritum: <b lang="de">${esc(vf.preterite||"")}</b> · Perfekt: <b lang="de">${esc(vf.perfect||"")}</b></p>`:""}
 <button class="save" data-save="${w.id}">＋ Save word — আমার শব্দে রাখো</button></article>`;}
function render(){const q=$("#q").value.trim();const r=search(q);
 $("#results").innerHTML=q?(r.length?r.map(card).join(""):`<p class="empty">পাওয়া যায়নি। German, বাংলা, English বা Banglish (cha, boi) লিখে দেখো।</p>`):"";
 document.querySelectorAll("[data-save]").forEach(b=>b.onclick=()=>saveWord(WORDS.find(w=>w.id===b.dataset.save)));
 document.querySelectorAll("[data-speak]").forEach(b=>b.onclick=()=>window.DeutschPronounce&&DeutschPronounce.play(b.dataset.speak));}
$("#q").addEventListener("input",render);
const init=new URLSearchParams(location.search).get("q"); if(init){$("#q").value=init;render();}
$("#googleBtn").onclick=()=>signInGoogle().catch(()=>alert("Login হয়নি, আবার চেষ্টা করো"));
$("#emailForm").onsubmit=async e=>{e.preventDefault();const em=$("#email").value,pw=$("#password").value;
 try{await signIn(em,pw);}catch{try{await signUp(em,pw);}catch{alert("Login/signup হয়নি — password অন্তত 6 অক্ষর দাও");}}};
window.__dictTest={search,conjugateVerb};
