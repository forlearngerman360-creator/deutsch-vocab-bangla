// Username + friend-chat helpers (pure, unit-tested).
// A username is how friends find each other — never email.
// Format: 3-20 chars, lowercase letters / numbers / underscore,
// must start with a letter. Stored without "@"; shown as @name.
export const USERNAME_RE = /^[a-z][a-z0-9_]{2,19}$/;

export function normalizeUsername(value) {
  const v = String(value || "").trim().toLowerCase()
    .replace(/^@+/, "").replace(/\s+/g, "");
  return USERNAME_RE.test(v) ? v : "";
}
export function usernameProblem(value) {
  const raw = String(value || "").trim().replace(/^@+/, "");
  if (!raw) return "Username টা লেখো।";
  if (raw.length < 3 || raw.length > 20)
    return "Username ৩ থেকে ২০ অক্ষরের হতে হবে।";
  if (!/^[a-zA-Z]/.test(raw))
    return "Username অক্ষর দিয়ে শুরু হতে হবে।";
  if (!/^[a-zA-Z0-9_]+$/.test(raw))
    return "শুধু ইংরেজি অক্ষর, সংখ্যা আর _ দেওয়া যাবে।";
  return "";
}
export function suggestUsername(name) {
  const base = String(name || "").toLowerCase()
    .replace(/[^a-z0-9_]+/g, "_").replace(/^_+|_+$/g, "")
    .replace(/^([0-9])/, "u$1").slice(0, 20);
  return normalizeUsername(base.length >= 3 ? base : "");
}
// One chat per pair, same id from both sides.
export function chatPairId(uidA, uidB) {
  return [String(uidA), String(uidB)].sort().join("_");
}
export function cleanChatText(value) {
  return String(value || "").replace(/\s+\n/g, "\n").trim().slice(0, 2000);
}
