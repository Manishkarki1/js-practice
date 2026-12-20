/* PRACTICE — P2.28 Event loop · Run: node practice/28-event-loop.js */

// --- self-check helper (don't edit) ---
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// ★ Predict the order of the letters pushed below BEFORE running. Write it as a string, e.g. "ABCDEF".
const order = [];
order.push("A");
setTimeout(() => order.push("B"), 0);
Promise.resolve().then(() => order.push("C"));
(async () => {
  order.push("D");
  await null;
  order.push("E");
})();
order.push("F");
const myPrediction = ""; // ← your prediction

// ★★ Explain in a comment why E comes before B, even though the setTimeout was scheduled first.

// ★★★ Make the 0ms timer below fire MORE than 100ms late by adding ONE line of synchronous code after it.
//      Explain why it's late in a comment. (lateBy is measured for you.)
let lateBy = 0;
const scheduledAt = Date.now();
setTimeout(() => {
  lateBy = Date.now() - scheduledAt;
}, 0);
// your line here

setTimeout(() => {
  check("prediction", myPrediction, order.join(""));
  check("timer was > 100ms late", lateBy > 100, true);
}, 300);
