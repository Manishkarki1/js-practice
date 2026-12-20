# Week 9 Concept Check (Day 5 · ~25 min · AI-free, closed book)

1. Why can't JavaScript just "wait" for a slow server?
2. What's the error-first callback convention?
3. The 3 states of a Promise?
4. What's wrong: `.then((dish) => { checkStock(dish); })`
5. What does an `async` function always return?
6. What's wrong: `ids.forEach(async (id) => await save(id)); console.log("all saved");`
7. Order of output: `console.log(1); setTimeout(() => console.log(2)); Promise.resolve().then(() => console.log(3)); console.log(4);`
8. Three independent API calls of 300 ms each: how long sequentially vs with `Promise.all`?
9. `Promise.all` vs `Promise.allSettled`?
10. Does `fetch` reject on a 404? What do you check?
11. What 3 things does a JSON POST with fetch need?
12. What does debouncing do? Give one use.

---
<details><summary>Answer key (instructor)</summary>

1. It has one thread. Waiting would freeze the page (no clicks, no rendering).
2. `callback(error, result)`: check `error` first
3. Pending, fulfilled, rejected
4. No `return`, so the next `.then` gets `undefined` and doesn't wait for `checkStock`
5. A Promise
6. `forEach` doesn't wait for async callbacks, so "all saved" prints first. Use `for…of` with `await`, or `Promise.all`.
7. `1 4 3 2`
8. ~900 ms vs ~300 ms
9. `all` rejects as soon as one fails · `allSettled` waits for all and reports each result
10. No. Check `response.ok` (or `response.status`).
11. `method: "POST"`, a `Content-Type: application/json` header, `body: JSON.stringify(data)`
12. Runs a function only after calls stop for N ms. E.g. search-as-you-type, auto-save.
</details>
