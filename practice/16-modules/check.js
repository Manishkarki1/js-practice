/* PRACTICE — P2.16 Modules · Run: node practice/16-modules/check.js
   ★   Create utils/fares.js that EXPORTS (named) busFare(age, isStudent): under 5 → 0, students or 60+ → 15, else 25.
   ★★  Create utils/shop.js with ONE default export (a function greeting(name) → "Namaste, <name>!")
       and TWO named exports: SHOP_NAME = "Momo Express" and OPEN_HOUR = 10.
   ★★★ Create app.js that IMPORTS from both files and prints:
       "Namaste, Sita! Momo Express opens at 10. Your fare: Rs 15"   → run: node practice/16-modules/app.js

   (This check file loads your modules with import(…) — a dynamic import. You don't need to understand it yet.) */

function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

const fares = await import("./utils/fares.js").catch(() => ({}));
const shop = await import("./utils/shop.js").catch(() => ({}));

check("fares.js exports busFare", typeof fares.busFare, "function");
if (fares.busFare) {
  check("fare child", fares.busFare(4, false), 0);
  check("fare student", fares.busFare(20, true), 15);
  check("fare senior", fares.busFare(65, false), 15);
  check("fare adult", fares.busFare(30, false), 25);
}
check("shop.js default export", typeof shop.default, "function");
if (shop.default) check("greeting", shop.default("Sita"), "Namaste, Sita!");
check("SHOP_NAME", shop.SHOP_NAME, "Momo Express");
check("OPEN_HOUR", shop.OPEN_HOUR, 10);
