/* PRACTICE — P2.23 Prototypes & classes · Run: node practice/23-prototypes-and-classes.js */

// --- self-check helper (don't edit) ---
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// ★   class Bus: constructor(route, fare, seats); book() reduces seats by 1 and returns true, or false if 0 seats.
// ★★  Add a getter isFull, and a static cheapest(buses) that returns the bus with the lowest fare.
// ★★★ class NightBus extends Bus: its `price` getter returns fare × 1.5 (Bus.price returns fare). Use super.
// your code here

if (typeof Bus === "undefined" || typeof NightBus === "undefined") {
  check("classes written", false, true);
} else {
  const day = new Bus("Ratnapark → Koteshwor", 25, 1);
  check("book 1", day.book(), true);
  check("book when full", day.book(), false);
  check("isFull", day.isFull, true);
  const night = new NightBus("Ratnapark → Koteshwor", 30, 10);
  check("night price", night.price, 45);
  check("night is a Bus", night instanceof Bus, true);
  const cheap = Bus.cheapest([new Bus("A", 40, 5), new Bus("B", 20, 5), night]);
  check("cheapest", cheap.route, "B");
}
