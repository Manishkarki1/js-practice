/* PRACTICE — P2.14 Destructuring · Run: node practice/14-destructuring.js */

// --- self-check helper (don't edit) ---
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// ★ Return "<route>: Rs <fare>" — destructure route and fare in ONE line first
function busLabel(bus) {
  // your code here
}

// ★★ Destructure in the parameter list, with college defaulting to "StudyPort"
function describe(person) {
  // your code here → "Sita studies at StudyPort"
}

// ★★★ [["Sita", 82], ["Ram", 35]] → ["Sita"] (marks ≥ 40). Destructure each pair in the callback.
function passedNames(pairs) {
  // your code here
}

check("busLabel", busLabel({ route: "Kalanki → Chabahil", fare: 30, seats: 40 }), "Kalanki → Chabahil: Rs 30");
check("describe default", describe({ name: "Sita" }), "Sita studies at StudyPort");
check("describe given", describe({ name: "Ram", college: "TU" }), "Ram studies at TU");
check("passedNames", passedNames([["Sita", 82], ["Ram", 35], ["Gita", 40]]), ["Sita", "Gita"]);
