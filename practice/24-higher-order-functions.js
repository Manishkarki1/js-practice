/* PRACTICE — P2.24 Higher-order functions · Run: node practice/24-higher-order-functions.js */

// --- self-check helper (don't edit) ---
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// ★ Write your own every and reduce (no built-in .every / .reduce inside!)
function myEvery(array, test) {
  // your code here
}
function myReduce(array, fn, start) {
  // your code here
}

// ★★ Call fn n times with the round number (1..n); return an array of the results
function repeat(fn, n) {
  // your code here
}

// ★★★ pipe(...fns) returns a function that passes a value through every fn, left to right.
//      Then build slugify = pipe(trim, lowercase, dashes) from 3 small arrow functions.
function pipe(...fns) {
  // your code here
}
const slugify = undefined; // ← pipe(...)

check("myEvery true", myEvery([2, 4], (n) => n % 2 === 0), true);
check("myEvery false", myEvery([2, 5], (n) => n % 2 === 0), false);
check("myEvery empty", myEvery([], () => false), true);
check("myReduce", myReduce([180, 200], (sum, p) => sum + p, 0), 380);
check("repeat", repeat((round) => `Table ${round}`, 3), ["Table 1", "Table 2", "Table 3"]);
check("slugify", typeof slugify === "function" ? slugify("  Buff Jhol Momo ") : undefined, "buff-jhol-momo");
