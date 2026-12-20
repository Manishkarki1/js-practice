# Debugging Lab: Off-by-One and `undefined`
**Phase 2 · Week 6 · Day 4 · 2 hours** · Prereqs: P2.05–P2.08

`daily-report.js` runs **without crashing**, but the owner says every number is wrong. No error message will help you today. You'll need `console.log`, careful reading, and a calculator.

## What the owner expects
```
Order totals: [ 360, 200, 630, 440 ]
Revenue (paid): 1430
Plates per dish: { 'Chicken Momo': 3, 'Buff Jhol Momo': 1, 'Veg Momo': 3, 'Paneer C-Momo': 2 }
Biggest order: { id: 3, customer: 'Gita', … }
Unpaid customers: [ 'Ram' ]
First order is still id 1? true
```

## Method: compare expected vs actual, one function at a time
1. **Work out by hand** what each function should return (paper and calculator).
2. Add `console.log` **inside** the function: print each item and the running total on every loop round.
3. Find the **first** round where the actual value differs from your hand calculation. That's where the bug is.
4. Fix it, re-run, and compare with the expected output.

## Run sheet
| Time | Activity |
|---|---|
| 0:00–0:15 | Calculate the expected numbers by hand together (it builds intuition) |
| 0:15–1:25 | Pairs fix functions 1–5. **There are 7 bugs**, and some functions have 2. |
| 1:25–1:45 | Each pair explains one bug: "the value was __ because __" |
| 1:45–2:00 | Recap: build a class list of "silent bug patterns" |

## Hint ladder
1. `orderTotal`: at which index does the loop start? Print `i` each round.
2. `revenue`: what is `sum` on the very first call of the reduce callback? Print it.
3. `platesPerDish`: what is `counts["Chicken Momo"]` the first time you see a dish? What is `undefined + 2`?
4. `biggestOrder`: what is the last valid index of an array of length 4?
5. `biggestOrder`: after calling it, print `orders[0].id`. Why did it change?
6. `unpaidCustomers`: what does a callback with `{ }` and no `return` give back?

**No AI for the first hour.** In the last 20 minutes you may ask AI to review your fixed file. Did it find anything you missed?
