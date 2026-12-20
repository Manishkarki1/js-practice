/* PRACTICE — P2.04 Conditions · Run: node practice/04-conditions.js
   HOW THESE FILES WORK: each task is a small function. You only fill in the body and use `return` to give
   the answer back (a sneak peek; full lesson on functions is next week, P2.06). Run the file: every ✅ = done. */

// --- self-check helper (don't edit) ---
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// ★ 0–11 → "Good morning", 12–16 → "Good afternoon", 17–23 → "Good evening"
function greeting(hour) {
  // your code here
}

// ★★ Ticket: Rs 400 normally, Rs 250 for students, Rs 200 on Tuesday for everyone (cheapest wins)
function ticketPrice(isStudent, day) {
  // your code here
}

// ★★★ Rewrite this if/else chain as a LOOKUP OBJECT (no if/else allowed), with "Unknown day" as fallback.
//     Saturday → "Closed", Friday → "10 AM – 5 PM", Sunday–Thursday → "10 AM – 9 PM"
function openingHours(day) {
  // your code here
}

check("hour 7", greeting(7), "Good morning");
check("hour 12", greeting(12), "Good afternoon");
check("hour 17", greeting(17), "Good evening");
check("hour 23", greeting(23), "Good evening");
check("adult Monday", ticketPrice(false, "Monday"), 400);
check("student Monday", ticketPrice(true, "Monday"), 250);
check("adult Tuesday", ticketPrice(false, "Tuesday"), 200);
check("student Tuesday", ticketPrice(true, "Tuesday"), 200);
check("hours Saturday", openingHours("Saturday"), "Closed");
check("hours Friday", openingHours("Friday"), "10 AM – 5 PM");
check("hours Sunday", openingHours("Sunday"), "10 AM – 9 PM");
check("hours typo", openingHours("Sundy"), "Unknown day");
