/* PRACTICE — P2.17 Error handling · Run: node practice/17-error-handling.js */

// --- self-check helper (don't edit) ---
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// ★ Return the parsed JSON, or `fallback` if the text is not valid JSON
function safeParse(text, fallback) {
  // your code here (try/catch)
}

// ★★ Throw an Error with a clear message if marks is not a number, or is outside 0–100. Otherwise return marks.
function checkMarks(marks) {
  // your code here
}

// ★★★ 1. Write class OutOfStockError extends Error (set this.name = "OutOfStockError" and this.dish).
//      2. orderDish(stock, dish): throw OutOfStockError if stock[dish] is 0; throw a normal Error if the dish
//         is unknown (not in stock); otherwise reduce stock[dish] by 1 and return "Ordered <dish>".
//      3. tryOrder(stock, dish): return orderDish(...) — but if it throws OutOfStockError, return
//         "Sorry, <dish> is sold out". Re-throw any OTHER error.
// your code here

function throws(fn) {
  try {
    fn();
    return false;
  } catch (error) {
    return error instanceof Error && error.message.length > 0;
  }
}
check("safeParse ok", safeParse("[1,2]", []), [1, 2]);
check("safeParse bad", safeParse("{oops", []), []);
check("checkMarks 75", checkMarks(75), 75);
check("checkMarks \"75\" throws", throws(() => checkMarks("75")), true);
check("checkMarks 101 throws", throws(() => checkMarks(101)), true);
if (typeof tryOrder === "function") {
  const stock = { veg: 1, buff: 0 };
  check("order veg", tryOrder(stock, "veg"), "Ordered veg");
  check("veg now sold out", tryOrder(stock, "veg"), "Sorry, veg is sold out");
  check("buff sold out", tryOrder(stock, "buff"), "Sorry, buff is sold out");
  check("unknown re-thrown", throws(() => tryOrder(stock, "pizza")), true);
} else {
  check("★★★ tryOrder written", false, true);
}
