/* PRACTICE — P2.06 Functions · Run: node practice/06-functions.js */

// --- self-check helper (don't edit) ---
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// ★ Average of total over subjects, rounded to 2 decimals
function calculateGPA(total, subjects) {
  // your code here
}

// ★★ "9841234567" → "+977 984-123-4567". countryCode defaults to "+977".
//     Hint: phone.slice(0, 3)
function formatPhone(phone, countryCode) {
  // your code here (add the default value in the parameter list)
}

// ★★★ rule is a FUNCTION that takes a price and returns the new price. Round the result to a whole number.
function applyDiscount(price, rule) {
  // your code here
}
// Write 3 rules as arrow functions:
const tenPercentOff = undefined; // ← (price) => …
const flat50Off = undefined;
const studentHalfPrice = undefined;

check("GPA", calculateGPA(14.6, 4), 3.65);
check("phone default", formatPhone("9841234567"), "+977 984-123-4567");
check("phone custom", formatPhone("9841234567", "+91"), "+91 984-123-4567");
check("10% off 250", applyDiscount(250, tenPercentOff), 225);
check("flat 50 off 250", applyDiscount(250, flat50Off), 200);
check("half price 250", applyDiscount(250, studentHalfPrice), 125);
