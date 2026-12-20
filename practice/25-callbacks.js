/* PRACTICE — P2.25 Callbacks · Run: node practice/25-callbacks.js */

// --- self-check helper (don't edit) ---
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// ★ countdown(from, onTick, onDone): call onTick(n) every 100ms for n = from … 1, then onDone().
//    Use setInterval + clearInterval.
function countdown(from, onTick, onDone) {
  // your code here
}

// ★★ Error-first callback: after 50ms, call callback(new Error("Invalid number")) if phone does not start
//     with "98", otherwise callback(null, { phone, token: "abc123" }).
function fakeLogin(phone, callback) {
  // your code here
}

// ★★★ Using the fake async steps below, write getGrade(id, callback) with NESTED callbacks:
//      findStudent → loadMarks → average → callback(null, "A" if avg ≥ 80, "B" if ≥ 60, else "C").
//      Pass any error straight to callback. Feel the pyramid!
const STUDENTS = { 1: "Sita", 2: "Ram" };
const MARKS = { Sita: [85, 92, 78], Ram: [55, 62, 70] };
function findStudent(id, cb) {
  setTimeout(() => (STUDENTS[id] ? cb(null, STUDENTS[id]) : cb(new Error("No student"))), 20);
}
function loadMarks(name, cb) {
  setTimeout(() => cb(null, MARKS[name]), 20);
}
function getGrade(id, callback) {
  // your code here
}

const ticks = [];
countdown(3, (n) => ticks.push(n), () => check("countdown", ticks, [3, 2, 1]));
fakeLogin("9841234567", (error, user) => check("login ok", user?.token, "abc123"));
fakeLogin("9741234567", (error) => check("login fails", error?.message, "Invalid number"));
getGrade(1, (error, grade) => check("Sita grade", grade, "A"));
getGrade(2, (error, grade) => check("Ram grade", grade, "B"));
getGrade(9, (error) => check("missing student", error?.message, "No student"));
