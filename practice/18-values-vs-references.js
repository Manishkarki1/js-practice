/* PRACTICE — P2.18 Values vs references · Run: node practice/18-values-vs-references.js */

// --- self-check helper (don't edit) ---
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// ★ Predict, then fill in: let a = [1]; let b = a; b.push(2); — what is a?
const predictionA = undefined; // ← e.g. [1] or [1, 2]

// ★★ Return a NEW cart with the item added. The original cart must NOT change.
function addToCart(cart, item) {
  cart.push(item); // ❌ mutates — fix me
  return cart;
}

// ★★★ Deep-clone a classroom { name, students: [{ name, marks }] } so editing the clone never affects the original
function cloneClassroom(classroom) {
  // your code here
}

check("prediction", predictionA, [1, 2]);
const cart = [{ dish: "Veg" }];
const newCart = addToCart(cart, { dish: "Buff" });
check("new cart", newCart, [{ dish: "Veg" }, { dish: "Buff" }]);
check("original untouched", cart, [{ dish: "Veg" }]);
check("different array", newCart !== cart, true);
const room = { name: "Batch A", students: [{ name: "Sita", marks: 80 }] };
const copy = cloneClassroom(room);
if (copy) copy.students[0].marks = 0;
check("original marks safe", room.students[0].marks, 80);
check("clone changed", copy?.students[0].marks, 0);
