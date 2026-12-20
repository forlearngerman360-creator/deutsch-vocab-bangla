# Deutsch Wortschatz — বাংলায় জার্মান শব্দ

বাঙালি শিক্ষার্থীদের জন্য open-source জার্মান vocabulary website।
প্রতিদিন ৫, ১০ বা ২০টা শব্দ — বাংলা অর্থ, উদাহরণ sentence, আর article
(der/die/das) practice game সহ। প্রত্যেক user-এর progress তার নিজের
account-এ save থাকে।

## Features

- Email + password account, Google login, password reset email (phone/SMS নেই)
- Level select (A1 এখন, A2/B1 পরে) আর daily target (৫/১০/২০)
- আজকের শব্দ: article color (der = নীল, die = লাল, das = সবুজ), plural,
  বাংলা অর্থ, German উদাহরণ + বাংলা অনুবাদ
- Practice: article game, অর্থ game, flashcard, weak শব্দ revision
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
js/app.js           app logic, games
firebase-config.js  তোমার Firebase config
firestore.rules     database security rules
vercel.json         Vercel settings
```

## License

MIT — free ব্যবহার, বদলানো আর share করা যাবে।
