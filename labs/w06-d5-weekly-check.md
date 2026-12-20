# Week 6 Concept Check (Day 5 · ~25 min · AI-free, closed book)

1. Rewrite as an arrow function: `function double(n) { return n * 2; }`
2. What does this return, and why? `const f = (n) => { n * 2 }; f(4)`
3. `console.log` vs `return`: what's the difference?
4. What's a pure function? Give an example.
5. Index of the last item of `arr`? (2 ways)
6. `map`, `filter`, `find`: what does each return?
7. `[10, 9, 1000].sort()` gives `[10, 1000, 9]`. Why? Fix it.
8. Name 2 array methods that mutate, and 2 that don't.
9. `[1, 2, 3].reduce((sum, n) => sum + n, 0)` = ? What is the `0` for?
10. `const key = "price";` How do you read `item`'s price using `key`?
11. `const order = { status: "new" }; order.status = "done";` Error or not? Why?
12. Turn `{ dish: "Momo", price: 180 }` into JSON text, and back.

---
<details><summary>Answer key (instructor)</summary>

1. `const double = (n) => n * 2;`
2. `undefined`: braces with no `return`
3. `console.log` shows a value to a human. `return` gives the value back to the code that called it.
4. Same input → same output, no side effects. E.g. `(a, b) => a + b`
5. `arr[arr.length - 1]`, `arr.at(-1)`
6. New transformed array · new array of the items that passed · the first matching item (or `undefined`)
7. It sorts as text. `.sort((a, b) => a - b)`
8. Mutate: `push`, `pop`, `sort`, `splice`… · Don't: `map`, `filter`, `slice`, `toSorted`…
9. `6`. It's the starting value of `sum`.
10. `item[key]`
11. No error. `const` blocks reassigning the variable, not changing its properties.
12. `JSON.stringify(obj)` / `JSON.parse(text)`
</details>
