# Week 5 Concept Check (Day 5 · ~25 min · AI-free, closed book)

1. `const` or `let` for: a student's name, a running total, today's VAT rate?
2. Name the 7 primitive types.
3. What does `typeof null` return? How do you correctly check for null?
4. `"250" + 50` = ? `Number("250") + 50` = ?
5. `5 == "5"` and `5 === "5"`: results? Which do we use?
6. List the 6 falsy values.
7. `const qty = 0;` What are `qty || 1` and `qty ?? 1`?
8. Write a ternary: `"Open"` if `hour < 21`, otherwise `"Closed"`.
9. What's wrong: `if (marks >= 40) {…} else if (marks >= 90) {…}`?
10. What happens if you forget `break` in a `switch` case?
11. Fix the off-by-one: `for (let i = 0; i <= items.length; i++)`
12. Read this error and say what's wrong: `TypeError: Cannot read properties of undefined (reading 'price')`

---
<details><summary>Answer key (instructor)</summary>

1. `const`, `let`, `const`
2. string, number, boolean, undefined, null, bigint, symbol
3. `"object"`. Use `value === null`.
4. `"25050"`, `300`
5. `true`, `false`. Use `===`.
6. `false`, `0`, `""`, `null`, `undefined`, `NaN`
7. `1` and `0`
8. `const status = hour < 21 ? "Open" : "Closed";`
9. Wrong order: 95 matches `>= 40` first, so the 90 branch never runs. Put the highest first.
10. It falls through and also runs the next case
11. `i < items.length`
12. The thing before `.price` is `undefined` (e.g. a typo, or an item that doesn't exist)
</details>
