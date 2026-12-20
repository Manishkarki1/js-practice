/* PRACTICE — P2.15 Spread / rest · Run: node practice/15-spread-rest.js */

// --- self-check helper (don't edit) ---
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// ★ Return ["Ratnapark", ...stopsA, ...stopsB] style — no push/unshift
function allStops(stopsA, stopsB) {
  // your code here
}

// ★★ Return a NEW cart with item `id` set to `qty`. The original must not change.
function updateQty(cart, id, qty) {
  // your code here (map + {...item, qty})
}

// ★★★ Average of any number of arguments; 0 when called with none
function average(...numbers) {
  // your code here
}

check("allStops", allStops(["Jamal", "Lainchaur"], ["Balaju"]), ["Ratnapark", "Jamal", "Lainchaur", "Balaju"]);
const cart = [{ id: 1, qty: 1 }, { id: 2, qty: 2 }];
check("updateQty", updateQty(cart, 2, 5), [{ id: 1, qty: 1 }, { id: 2, qty: 5 }]);
check("original unchanged", cart, [{ id: 1, qty: 1 }, { id: 2, qty: 2 }]);
check("average", average(80, 90, 70), 80);
check("average none", average(), 0);
