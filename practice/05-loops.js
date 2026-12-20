/* PRACTICE — P2.05 Loops · Run: node practice/05-loops.js
   HOW THESE FILES WORK: each task is a small function. You only fill in the body and use `return` to give
   the answer back (a sneak peek; full lesson on functions is next week, P2.06). Run the file: every ✅ = done. */

// --- self-check helper (don't edit) ---
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "✅" : "❌", label, ok ? "" : `→ got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// ★ Return an array 1..n, with "Fizz" for multiples of 3, "Buzz" for 5, "FizzBuzz" for both
function fizzBuzz(n) {
  // your code here
}

// ★★ Count marks ≥ 40 and find the highest. Empty array → { passed: 0, highest: null }
function passStats(marks) {
  // your code here
}

// ★★★ Save `monthly` each month; at the end of each month the total grows by 1% (after the deposit).
//      How many months until total ≥ goal? (use while)
function monthsToGoal(monthly, goal) {
  // your code here
}

check("fizzBuzz 15", fizzBuzz(15), [1, 2, "Fizz", 4, "Buzz", "Fizz", 7, 8, "Fizz", "Buzz", 11, "Fizz", 13, 14, "FizzBuzz"]);
check("passStats", passStats([35, 80, 40, 92, 12]), { passed: 3, highest: 92 });
check("passStats empty", passStats([]), { passed: 0, highest: null });
check("monthsToGoal", monthsToGoal(5000, 100000), 19);
