/* PRACTICE — P2.29 Concurrency & async errors · Run: node practice/29-concurrency-and-async-errors.js */

// --- self-check helper (don't edit) ---
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function branchOrders(branch, ms, fail = false) {
  await wait(ms);
  if (fail) throw new Error(`${branch} unavailable`);
  return { branch, orders: ms };
}

// ★ Load these three in PARALLEL and return the total orders (~200ms, not ~450ms):
//    branchOrders("Thamel", 100), branchOrders("Patan", 150), branchOrders("Baneshwor", 200)
async function totalOrders() {
  // your code here
}

// ★★ With allSettled, return ["Thamel: 100 orders", "Bhaktapur: unavailable"] from:
//     branchOrders("Thamel", 100) and branchOrders("Bhaktapur", 50, true)
async function branchReport() {
  // your code here
}

// ★★★ withTimeout(promise, ms): settles like `promise`, or rejects with Error("Timed out") after ms (Promise.race)
function withTimeout(promise, ms) {
  // your code here
}

async function runChecks() {
  const start = Date.now();
  check("total", await totalOrders(), 450);
  check("parallel (< 300ms)", Date.now() - start < 300, true);
  check("report", await branchReport(), ["Thamel: 100 orders", "Bhaktapur: unavailable"]);
  const fast = withTimeout(wait(20).then(() => "done"), 200);
  check("fast enough", await Promise.resolve(fast).catch((e) => e.message), "done");
  const slow = withTimeout(wait(300), 50);
  check("too slow", await Promise.resolve(slow).then(() => "resolved", (e) => e.message), "Timed out");
}
runChecks().catch((e) => check("no crash", e.message, undefined));
