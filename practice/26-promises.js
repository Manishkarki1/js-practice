/* PRACTICE — P2.26 Promises · Run: node practice/26-promises.js */

// --- self-check helper (don't edit) ---
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// ★ delay(ms, value) resolves with value after ms
function delay(ms, value) {
  // your code here (new Promise + setTimeout)
}

// ★★ checkAge(age): after 20ms, resolve "Welcome" if age ≥ 18, otherwise reject new Error("Too young")
function checkAge(age) {
  // your code here
}

// ★★★ Same student data as P2.25, but promise-based. Write getGrade(id) as ONE flat chain with ONE .catch
//      that turns any error into the string "Error: <message>".
const STUDENTS = { 1: "Sita", 2: "Ram" };
const MARKS = { Sita: [85, 92, 78], Ram: [55, 62, 70] };
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const findStudent = (id) =>
  wait(20).then(() => {
    if (!STUDENTS[id]) throw new Error("No student");
    return STUDENTS[id];
  });
const loadMarks = (name) => wait(20).then(() => MARKS[name]);
function getGrade(id) {
  // your code here
}

async function runChecks() {
  check("delay", await delay?.(30, "momo"), "momo");
  check("adult", await checkAge?.(20)?.catch((e) => e.message), "Welcome");
  check("minor rejects", await checkAge?.(15)?.then(() => "resolved", (e) => e.message), "Too young");
  check("Sita", await getGrade(1), "A");
  check("missing", await getGrade(9), "Error: No student");
}
runChecks().catch((e) => check("no crash", e.message, undefined));
