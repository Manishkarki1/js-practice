/* PRACTICE — P2.21 Closures · Run: node practice/21-closures.js */

// --- self-check helper (don't edit) ---
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// ★ makeMultiplier(3) returns a function that multiplies by 3
function makeMultiplier(n) {
  // your code here
}

// ★★ createCart() with PRIVATE items: add(dish, price), total(), count()
function createCart() {
  // your code here
}

// ★★★ once(fn): returns a function that calls fn only the FIRST time; later calls return the first result
function once(fn) {
  // your code here
}

const triple = makeMultiplier?.(3);
check("triple(5)", typeof triple === "function" ? triple(5) : undefined, 15);
const cart = createCart() ?? {};
cart.add?.("Veg", 150);
cart.add?.("Buff", 200);
check("cart total", cart.total?.(), 350);
check("cart count", cart.count?.(), 2);
check("items private", cart.items, undefined);
let calls = 0;
const init = once((x) => { calls++; return x * 2; });
check("once first", init?.(5), 10);
check("once second", init?.(99), 10);
check("ran once", calls, 1);
