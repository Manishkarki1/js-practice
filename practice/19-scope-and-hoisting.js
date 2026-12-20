/* PRACTICE — P2.19 Scope & hoisting · Run: node practice/19-scope-and-hoisting.js */

// --- self-check helper (don't edit) ---
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// ★ Predict each value (write it in the array), then run. Use the string "ReferenceError" for errors.
//   1) inside a block: { const x = 1; }  then x outside → ?
//   2) console.log(v); var v = 5;   → ?
//   3) console.log(l); let l = 5;   → ?
//   4) function f() { return 1; }  f() called BEFORE its line → ?
//   5) a var declared inside an if block, read after the if → visible? (true/false)
const predictions = [undefined, undefined, undefined, undefined, undefined];

// ★★ This counter never goes up. Fix it (hint: shadowing) without changing the function name.
let visits = 0;
function addVisit() {
  let visits = 0;
  visits++;
  return visits;
}

// ★★★ In a comment, explain why `console.log(x); var x = 5;` prints undefined
//      but the let version throws. (No test — discuss with your partner.)

check("predictions", predictions, ["ReferenceError", undefined, "ReferenceError", 1, true]);
addVisit();
addVisit();
check("visits after 2 calls", visits, 2);
