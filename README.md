# Deutsch Wortschatz — বাংলায় জার্মান শব্দ

বাঙালি শিক্ষার্থীদের জন্য open-source জার্মান vocabulary website।
প্রতিদিন ৫, ১০ বা ২০টা শব্দ — বাংলা অর্থ, উদাহরণ sentence, আর article
(der/die/das) practice game সহ। প্রত্যেক user-এর progress তার নিজের
account-এ save থাকে।

## শব্দের source

A1 শব্দভাণ্ডার এসেছে **Goethe-Institut-এর পরীক্ষার Wortliste** থেকে
(Goethe-Zertifikat A1 Start Deutsch 1 Wortliste, Deutsch/English/বাংলা) —
বাংলা অর্থ ওই তালিকা থেকেই, উদাহরণ sentence গুলো নিজেদের বানানো।
A2 শব্দ এসেছে Goethe-Zertifikat A2 Wortliste থেকে
(https://www.goethe.de/pro/relaunch/prf/de/Goethe-Zertifikat_A2_Wortliste.pdf) —
শুধু A1-এ নেই এমন নতুন শব্দ, যাতে level গুলোর মধ্যে double না হয়।
B1 শব্দ এসেছে Goethe-Zertifikat B1 Wortliste থেকে
(https://www.goethe.de/pro/relaunch/prf/de/Goethe-Zertifikat_B1_Wortliste.pdf) —
শুধু A1/A2-তে নেই এমন নতুন শব্দ। মোট শব্দ: A1 ৮৪১ + A2 ৭৩০ + B1 ১৯২৬ = ৩৪৯৭ (Trennbare Verben ১৬৮টা mark করা, Library-তে আলাদা filter)।

## Features

- Email + password account, Google login, password reset email (phone/SMS নেই)
- Level select (A1 + A2 + B1) আর daily target (৫/১০/২০)
- আজকের শব্দ: article color (der = নীল, die = লাল, das = সবুজ), plural,
  বাংলা অর্থ, German উদাহরণ + বাংলা অনুবাদ
- Practice: combined article card (article + অর্থ দুইটাই বেছে check, তারপর
  card flip করে details), অর্থ game, flashcard, weak শব্দ revision
- Mascot Tia-র ভিতরে AI ("Ask me 💬"): শব্দের নতুন example, ব্যাখ্যা,
  নিজের sentence check, আর যেকোনো প্রশ্ন — game-এর মাঝখানে জিজ্ঞেস করলে
  Tia কোন শব্দ নিয়ে প্রশ্ন তা জানে, কিন্তু উত্তর দেওয়ার আগে শুধু hint দেয়
- Streak, শেখা শব্দ আর weak শব্দের হিসাব — সব account অনুযায়ী আলাদা

## এখনই try করো (demo mode)

কোনো setup ছাড়াই `index.html` browser-এ খুললেই চলবে, অথবা:

```bash
npx serve .
```

Demo mode-এ account আর progress শুধু তোমার browser-এ থাকে।

## সবার জন্য live করো (free)

### 1. Firebase project বানাও

1. [console.firebase.google.com](https://console.firebase.google.com)-এ গিয়ে
   নতুন project বানাও (Spark free plan, card লাগবে না)।
2. **Authentication → Sign-in method**-এ **Email/Password** আর **Google** চালু করো।
3. **Firestore Database** বানাও (production mode), তারপর **Rules** tab-এ
   এই repo-র `firestore.rules` file-এর লেখাটা বসিয়ে Publish করো।
   এতে প্রত্যেকে শুধু নিজের data-ই দেখতে পারবে।
4. **Project settings → Your apps → Web app** যোগ করে config টা নাও,
   আর `firebase-config.js` file-এ `YOUR_...` জায়গাগুলোতে বসিয়ে দাও।

### 2. Vercel-এ deploy করো

1. Code টা GitHub-এ push করো।
2. [vercel.com](https://vercel.com)-এ **Add New → Project** দিয়ে repo টা import করো।
   কোনো build command লাগবে না — এটা plain HTML/CSS/JS।
3. Deploy শেষে যে domain পাবে, সেটা Firebase Console-এর
   **Authentication → Settings → Authorized domains**-এ যোগ করো,
   নাহলে Google login কাজ করবে না।

ব্যস। Vercel Hobby + Firebase Spark — দুটোই free দিয়ে শুরু।

### 3. Tia-র AI চালু করো (free, optional)

AI ছাড়াও website পুরোপুরি চলবে; Tia তখন বলবে "AI এখনো চালু হয়নি"।
চালু করতে:

1. [aistudio.google.com](https://aistudio.google.com)-এ Google account দিয়ে
   login করে **Get API key → Create API key** দিয়ে free Gemini API key বানাও
   (card লাগবে না; Flash-Lite model-এ দিনে প্রায় ৫০০টা request free)।
2. Vercel-এ তোমার project খুলে **Settings → Environment Variables**-এ যোগ করো:
   - Name: `GEMINI_API_KEY`
   - Value: তোমার key টা
   - (Optional) Name: `GEMINI_MODEL`, Value: অন্য model চাইলে তার নাম
     (default: `gemini-3.5-flash-lite`)
3. **Deployments** থেকে latest deployment টা **Redeploy** করো, যাতে নতুন
   environment variable টা চালু হয়।

⚠️ Key টা কখনো code-এ বা GitHub-এ বসাবে না — repo open source, key সবাই
দেখে ফেলবে। Key শুধু Vercel-এর Environment Variables-এই থাকবে, আর
`api/ai.js` serverless function সেটা ব্যবহার করে AI call করে।
User অনেক বেড়ে গেলে পরে paid plan ভাবা যাবে।

## নতুন শব্দ যোগ করো

`js/data.js` file-এ `WORDS` list-এ নতুন entry যোগ করলেই হবে:

```js
{ id:"a1-buch", level:"A1", topic:"Schule", type:"noun", word:"Buch",
  article:"das", plural:"die Bücher", meaning:"বই",
  example:"Das Buch ist neu.", exampleBn:"বইটা নতুন।" }
```

- Noun হলে `article` আর `plural` দাও; verb/other হলে লাগবে না।
- A2/B1 শব্দ যোগ হলে `LEVELS` list-এ `available: true` করে দাও।

## Project structure

```
index.html          page structure
css/styles.css      design
js/data.js          vocabulary list
js/auth.js          account + progress (Firebase / demo)
js/app.js           app logic, games, Ask-Tia panel
api/ai.js           Ask-Tia AI endpoint (Vercel serverless, Gemini)
logo.svg            Tia logo (header + favicon)
firebase-config.js  তোমার Firebase config
firestore.rules     database security rules
vercel.json         Vercel settings
```

## License

MIT — free ব্যবহার, বদলানো আর share করা যাবে।

<!-- AI (Ask Tia) enabled via GEMINI_API_KEY env var on Vercel. -->

## ছোট domain: de-vocabbangla.web.app (Firebase Hosting)

Website দুই address-এ চলে: মূলটা Vercel-এ
(`deutsch-vocab-bangla.vercel.app`, API সহ) আর ছোটটা Firebase
Hosting-এ (`de-vocabbangla.web.app`, শুধু static file)। ছোট
address থেকে `/api/*` call গুলো নিজে থেকেই Vercel-এ যায়
(`js/api-base.js`), আর Vercel function গুলো ওই origin-এর জন্য
CORS header দেয় (`api/_cors.js`)। Account/progress দুই
address-এই একই Firebase project-এর, তাই একই।

Deploy (প্রথমবার):

1. Firebase Console → **Hosting → Add another site** → site ID
   `de-vocabbangla` (এতে `de-vocabbangla.web.app` তৈরি হবে)।
2. **Authentication → Settings → Authorized domains**-এ
   `de-vocabbangla.web.app` আর `de-vocabbangla.firebaseapp.com`
   যোগ করো (Google login-এর জন্য; `/__/auth` Firebase Hosting
   নিজেই serve করে, আর `firebase-config.js` web.app-এ
   authDomain হিসাবে ওই hostname-ই ব্যবহার করে)।
3. Google Cloud Console → APIs & Services → Credentials → OAuth
   Web client-এ Authorized JavaScript origin
   `https://de-vocabbangla.web.app` আর redirect URI
   `https://de-vocabbangla.web.app/__/auth/handler` যোগ করো।
4. Code push-এর পর static copy deploy:
   `./build-hosting.sh && npx firebase-tools deploy --only hosting --project deutsch-vocab-bangla`
   (প্রথমবার `npx firebase-tools login` লাগবে।)

এরপর প্রতিবার website update-এ Vercel auto-deploy-এর পাশাপাশি
step 4 আবার চালালেই ছোট domain-ও update হবে।
