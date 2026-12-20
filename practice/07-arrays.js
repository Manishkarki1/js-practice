/* PRACTICE — P2.07 Arrays · Run: node practice/07-arrays.js */

// --- self-check helper (don't edit) ---
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// ★ Add 5 bonus marks to each, but never above 100. Return a NEW array.
function addBonus(marks) {
  // your code here (map + Math.min)
}

// ★★ Names of students who passed (marks ≥ 40), sorted A–Z
function passedNames(students) {
  // your code here (filter → map → toSorted)
}

// ★★★ Count orders per dish with reduce: ["Veg","Buff","Veg"] → { Veg: 2, Buff: 1 }
function countByDish(orders) {
  // your code here
}

const marks = [35, 97, 60];
check("bonus", addBonus(marks), [40, 100, 65]);
check("original untouched", marks, [35, 97, 60]);
check("passed", passedNames([{ name: "Sita", marks: 82 }, { name: "Hari", marks: 30 }, { name: "Anita", marks: 55 }]), ["Anita", "Sita"]);
check("count", countByDish(["Veg", "Buff", "Veg", "Chicken", "Veg"]), { Veg: 3, Buff: 1, Chicken: 1 });
check("count empty", countByDish([]), {});
