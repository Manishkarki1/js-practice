/* PRACTICE — P2.20 Execution context & call stack · Run: node practice/20-execution-context-call-stack.js */

// --- self-check helper (don't edit) ---
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// ★ Predict the order these log, as an array of strings, then run to check.
const log = [];
function a() { log.push("a start"); b(); log.push("a end"); }
function b() { log.push("b start"); c(); log.push("b end"); }
function c() { log.push("c"); }
a();
const predictedOrder = []; // ← fill in

// ★★ sumTo(4) = 4 + 3 + 2 + 1 = 10, recursively. What is the base case?
function sumTo(n) {
  // your code here
}

// ★★★ Total price of every item in a category AND all its child categories (recursive)
//      category = { items: [{ price }], children: [category, …] }
function totalPrice(category) {
  // your code here
}

check("call order", predictedOrder, log);
check("sumTo(4)", sumTo(4), 10);
check("sumTo(0)", sumTo(0), 0);
const menuTree = {
  items: [{ price: 100 }],
  children: [
    { items: [{ price: 180 }, { price: 200 }], children: [] },
    { items: [], children: [{ items: [{ price: 150 }], children: [] }] },
  ],
};
check("totalPrice", totalPrice(menuTree), 630);
