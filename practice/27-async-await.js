/* PRACTICE — P2.27 async / await · Run: node practice/27-async-await.js */

// --- self-check helper (don't edit) ---
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// ★ verifyAge(age): await wait(20); return "Welcome" for age ≥ 18. For under-18s THROW an Error("Too young")
//    inside a try, catch it, and return "Sorry: Too young".
async function verifyAge(age) {
  // your code here
}

// ★★ getStudentReport(id): await findStudent, then loadMarks; return { name, average } (average rounded)
const STUDENTS = { 1: "Sita", 2: "Ram" };
const MARKS = { Sita: [85, 92, 78], Ram: [55, 62, 70] };
async function findStudent(id) {
  await wait(20);
  if (!STUDENTS[id]) throw new Error("No student");
  return STUDENTS[id];
}
async function loadMarks(name) {
  await wait(20);
  return MARKS[name];
}
async function getStudentReport(id) {
  // your code here
}

// ★★★ retry(fn, times): await fn(); if it throws, try again — up to `times` attempts in total.
//      If every attempt fails, throw the last error.
async function retry(fn, times) {
  // your code here
}

async function runChecks() {
  check("adult", await verifyAge(20), "Welcome");
  check("minor", await verifyAge(12), "Sorry: Too young");
  check("report", await getStudentReport(2), { name: "Ram", average: 62 });
  let calls = 0;
  const flaky = async () => {
    calls++;
    if (calls < 3) throw new Error("network");
    return "ok";
  };
  check("retry succeeds on 3rd try", await retry(flaky, 5), "ok");
  check("tried 3 times", calls, 3);
  const alwaysFails = async () => {
    throw new Error("down");
  };
  check("retry gives up", await Promise.resolve(retry(alwaysFails, 2)).then(() => "resolved", (e) => e.message), "down");
}
runChecks().catch((e) => check("no crash", e.message, undefined));
