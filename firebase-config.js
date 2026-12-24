// Firebase config for deutsch-vocab-bangla (Spark free plan).
// Public identifiers, not secrets; security comes from Firestore rules
// (users/{uid} owner-only) and Authentication settings.
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBt8xDE2o-sI48ulqCxCJftdxOrYu5bdXo",
  // Same-domain auth: /__/auth/* is proxied to Firebase via vercel.json
  // rewrites, so Google redirect sign-in keeps its storage on this
  // domain (cross-site authDomain storage gets partitioned/blocked).
  authDomain: /\.(web\.app|firebaseapp\.com)$/.test(location.hostname)
    ? location.hostname // Firebase Hosting serves /__/auth itself
    : "deutsch-vocab-bangla.vercel.app",
  projectId: "deutsch-vocab-bangla",
  storageBucket: "deutsch-vocab-bangla.firebasestorage.app",
  messagingSenderId: "1067677484161",
  appId: "1:1067677484161:web:b044314c9886b320707980",
};
