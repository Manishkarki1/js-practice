/* PRACTICE — P2.09 Template literals · Run: node practice/09-template-literals.js */

// --- self-check helper (don't edit) ---
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// ★ (7, 3, "Chicken Momo", 180) → "Order #007 — 3 × Chicken Momo = Rs 540"
function orderLine(orderNo, plates, dish, price) {
  // your code here (template literal + padStart)
}

// ★★ "  Buff Jhol Momo " → "buff-jhol-momo"
function slugify(text) {
  // your code here (trim, toLowerCase, split + join or replaceAll)
}

// ★★★ One line per item "2 × Buff Momo  Rs 400", then a final line "Total: Rs 760". Join lines with "\n".
function receipt(items) {
  // your code here (map + join)
}

check("orderLine", orderLine(7, 3, "Chicken Momo", 180), "Order #007 — 3 × Chicken Momo = Rs 540");
check("slugify", slugify("  Buff Jhol Momo "), "buff-jhol-momo");
check("receipt", receipt([{ plates: 2, dish: "Buff Momo", price: 200 }, { plates: 2, dish: "Veg Momo", price: 180 }]),
  "2 × Buff Momo  Rs 400\n2 × Veg Momo  Rs 360\nTotal: Rs 760");
