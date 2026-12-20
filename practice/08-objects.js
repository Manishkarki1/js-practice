/* PRACTICE — P2.08 Objects · Run: node practice/08-objects.js */

// --- self-check helper (don't edit) ---
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// ★ Complete the bus object: bookSeat() reduces seatsLeft by 1 and returns true, or returns false if full.
const bus = {
  route: "Ratnapark → Koteshwor",
  fare: 25,
  seatsLeft: 2,
  bookSeat() {
    // your code here (use this.seatsLeft)
  },
};

// ★★ Build { customer: total } from an array of orders
function totalsByCustomer(orders) {
  // your code here
}

// ★★★ Count students per band: A (≥ 80), B (≥ 60), C (≥ 40), Fail
function countBands(students) {
  // your code here
}

check("book 1", bus.bookSeat(), true);
check("book 2", bus.bookSeat(), true);
check("book 3 (full)", bus.bookSeat(), false);
check("seats left", bus.seatsLeft, 0);
check("totals", totalsByCustomer([{ customer: "Sita", total: 540 }, { customer: "Ram", total: 200 }, { customer: "Sita", total: 100 }]), { Sita: 640, Ram: 200 });
check("bands", countBands([{ marks: 91 }, { marks: 85 }, { marks: 65 }, { marks: 12 }]), { A: 2, B: 1, Fail: 1 });
