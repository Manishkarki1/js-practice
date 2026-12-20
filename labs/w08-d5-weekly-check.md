# Week 8 Concept Check (Day 5 · ~25 min · AI-free, closed book)

1. Named vs default export: write the import line for each.
2. Why does an ES module import need `./` and `.js`?
3. When does `finally` run? What's wrong with an empty `catch {}`?
4. `const a = { n: 1 }; const b = a; b.n = 5;` What is `a.n`? Draw it.
5. When is `{ ...obj }` not enough? What do you use instead?
6. Why is `{ x: 1 } === { x: 1 }` false?
7. What's printed: `console.log(v); var v = 3;` And with `let`?
8. What is a closure, in one sentence?
9. Why does `for (var i…) setTimeout(() => log(i))` print the same number 3 times?
10. `const f = obj.method; f();` Why is `this` undefined? Give 2 fixes.
11. What does `super(...)` do in a class constructor?
12. Write `myMap(array, fn)` with a loop.

---
<details><summary>Answer key (instructor)</summary>

1. `import { thing } from "./file.js"` · `import anyName from "./file.js"`
2. Without `./` Node looks for an npm package. Node ESM and browsers don't guess extensions.
3. Always (success or error). An empty catch hides failures silently.
4. `5`: both variables point to the same object
5. When there are nested objects/arrays (spread is shallow). Use `structuredClone`.
6. Two different objects in memory; `===` compares references
7. `undefined`; with `let`: ReferenceError (temporal dead zone)
8. A function that remembers the variables from where it was created, even after that outer function has returned
9. `var` creates one shared `i`; the callbacks run later, when `i` has already reached its final value
10. Nothing is left of the dot at call time. Fixes: `obj.method.bind(obj)`, call it as `obj.method()`, or wrap it in an arrow `() => obj.method()`
11. Calls the parent class's constructor (it must come before `this`)
12. `function myMap(arr, fn) { const out = []; for (const x of arr) out.push(fn(x)); return out; }`
</details>
