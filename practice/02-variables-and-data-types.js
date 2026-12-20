/* PRACTICE — P2.02 Variables and data types · Run: node practice/02-variables-and-data-types.js
   Fill in each function so every line prints ✅.
   HOW THESE FILES WORK: each task is a small function. You only fill in the body and use `return` to give
   the answer back (a sneak peek; full lesson on functions is next week, P2.06). Run the file: every ✅ = done. */

// --- self-check helper (don't edit) ---
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// ★ Return the typeof of each value in the array, e.g. ["string", "number", …]
function typesOf(values) {
  // your code here (hint: a for…of loop and an empty array you push into)
}

// ★★ Return true ONLY if value is null (typeof won't help — why?)
function isNull(value) {
  // your code here
}

// ★★ Convert a price that arrives as text ("250") to a number and add 13% VAT. Round to 2 decimals (number).
function withVat(priceText) {
  // your code here (hint: Number(), *, Math.round(x * 100) / 100)
}

// ★★★ Explain in a comment: you copy an object to a new variable and change the copy. What happens to
//      the original, and why? Then make the test below print the value you predict.
const original = { plates: 1 };
const copy = original;
copy.plates = 4;
const myPrediction = undefined; // ← replace with your predicted original.plates

check("typesOf", typesOf(["momo", 180, true, undefined, null]), ["string", "number", "boolean", "undefined", "object"]);
check("isNull(null)", isNull(null), true);
check("isNull({})", isNull({}), false);
check("isNull(undefined)", isNull(undefined), false);
check("withVat('250')", withVat("250"), 282.5);
check("withVat('180')", withVat("180"), 203.4);
check("prediction", myPrediction, original.plates);
