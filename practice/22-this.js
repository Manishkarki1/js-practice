/* PRACTICE — P2.22 this · Run: node practice/22-this.js */
"use strict"; // must be the FIRST statement in the file, or it does nothing (a silent trap!)

// --- self-check helper (don't edit) ---
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// ★ Predict what each returns ("Momo Express" or "undefined error"), then run to check.
const shop = { name: "Momo Express", getName() { return this.name; } };
const loose = shop.getName;
const other = { name: "Other Shop", getName: shop.getName };
const predictions = {
  methodCall: undefined, // shop.getName()
  looseCall: undefined, //  loose()         → use the string "error" if it throws
  borrowed: undefined, //   other.getName()
  bound: undefined, //      loose.bind(shop)()
};

// ★★ Fix BOTH ways: readyLaterBind uses bind, readyLaterArrow uses an arrow function.
const kitchen = {
  name: "Kitchen 1",
  readyLaterBind(callback) {
    setTimeout(function () { callback(`${this?.name} is ready`); }, 0); // ← fix with bind
  },
  readyLaterArrow(callback) {
    setTimeout(function () { callback(`${this?.name} is ready`); }, 0); // ← fix with an arrow
  },
};

// ★★★ board(...names) adds every name to this.passengers using forEach + an arrow; returns passengers.length
const bus = {
  passengers: [],
  board(...names) {
    // your code here
  },
};

function run(fn) {
  try {
    return fn();
  } catch {
    return "error";
  }
}
check("predictions", predictions, { methodCall: run(() => shop.getName()), looseCall: run(() => loose()), borrowed: run(() => other.getName()), bound: run(() => loose.bind(shop)()) });
kitchen.readyLaterBind((msg) => check("bind fix", msg, "Kitchen 1 is ready"));
kitchen.readyLaterArrow((msg) => check("arrow fix", msg, "Kitchen 1 is ready"));
check("board", bus.board("Sita", "Ram"), 2);
check("passengers", bus.passengers, ["Sita", "Ram"]);
