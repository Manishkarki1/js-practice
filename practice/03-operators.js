/* PRACTICE — P2.03 Operators · Run: node practice/03-operators.js
   HOW THESE FILES WORK: each task is a small function. You only fill in the body and use `return` to give
   the answer back (a sneak peek; full lesson on functions is next week, P2.06). Run the file: every ✅ = done. */

// --- self-check helper (don't edit) ---
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// ★ Plates × price + 13% VAT, rounded to 2 decimals (as a number)
function billWithVat(plates, price) {
  // your code here
}

// ★★ Default the quantity to 1 ONLY when it's null/undefined. 0 must stay 0.
function quantityOrDefault(qty) {
  // your code here (hint: ?? not ||)
}

// ★★ Return true only if a and b have the same value AND type
function strictlyEqual(a, b) {
  // your code here
}

// ★★★ "Pass" if marks ≥ 40, else "Fail" — in ONE line with the ternary operator
function passOrFail(marks) {
  // your code here
}

check("bill 3 plates", billWithVat(3, 180), 610.2);
check("bill 0 plates", billWithVat(0, 180), 0);
check("qty undefined", quantityOrDefault(undefined), 1);
check("qty null", quantityOrDefault(null), 1);
check("qty 0 stays 0", quantityOrDefault(0), 0);
check("qty 4", quantityOrDefault(4), 4);
check("strict 5 vs \"5\"", strictlyEqual(5, "5"), false);
check("strict 5 vs 5", strictlyEqual(5, 5), true);
check("passOrFail 40", passOrFail(40), "Pass");
check("passOrFail 39", passOrFail(39), "Fail");
