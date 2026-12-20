/* PRACTICE — P2.33 Code quality · Run: node practice/33-code-quality.js
   ★   Rename every variable so the code reads like English (r can stay — the tests call it).
   ★★  Remove the duplicated loop: extract a reusable helper. Replace var with const/let and == with ===.
   ★★★ Do it in 5 SMALL steps. Run this file after EVERY step — all ✅ must stay ✅ (that's your safety net). */

// --- self-check helper (don't edit) ---
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// The messy report. It WORKS — your job is to make it readable without changing what it returns.
function r(x) {
  var s = "";
  var tt = 0;
  for (var i = 0; i < x.length; i++) {
    if (x[i].st == "delivered") {
      s = s + x[i].c + ": Rs " + x[i].a + "\n";
      tt = tt + x[i].a;
    }
  }
  var tt2 = 0;
  for (var i = 0; i < x.length; i++) {
    if (x[i].st == "pending") {
      tt2 = tt2 + x[i].a;
    }
  }
  s = s + "Delivered total: Rs " + tt + "\n";
  s = s + "Pending total: Rs " + tt2 + "\n";
  s = s + "VAT on delivered: Rs " + Math.round(tt * 0.13);
  return s;
}

const ORDERS = [
  { c: "Sita", a: 540, st: "delivered" },
  { c: "Ram", a: 200, st: "pending" },
  { c: "Gita", a: 960, st: "delivered" },
  { c: "Hari", a: 180, st: "cancelled" },
];
// The "golden master": the exact output BEFORE refactoring. It must never change.
const EXPECTED = "Sita: Rs 540\nGita: Rs 960\nDelivered total: Rs 1500\nPending total: Rs 200\nVAT on delivered: Rs 195";
check("same output as before", r(ORDERS), EXPECTED);
check("empty input", r([]), "Delivered total: Rs 0\nPending total: Rs 0\nVAT on delivered: Rs 0");
