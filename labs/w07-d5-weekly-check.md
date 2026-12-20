# Week 7 Concept Check (Day 5 · ~25 min · AI-free, closed book)

1. Write `"Hi Sita, you owe Rs 540"` with a template literal using `name` and `total`.
2. Why put `defer` on a `<script>` in the head?
3. `querySelector` vs `querySelectorAll`: what does each return?
4. `textContent` vs `innerHTML`: which one is safe for user input, and why?
5. What's wrong: `button.addEventListener("click", save());`
6. Name 2 browser default actions you might stop with `preventDefault()`.
7. What is event delegation, and why is it useful for lists?
8. Inside a form submit handler, how do you read the value of the field named `phone`?
9. How do you save an array in localStorage, and read it back?
10. Destructure `name` and `marks` from `student` in one line.
11. `const b = { ...a, plates: 3 };` What is `b`? Did `a` change?
12. `function sum(...nums) {}`: what is `nums` when you call `sum(1, 2, 3)`?

---
<details><summary>Answer key (instructor)</summary>

1. `` `Hi ${name}, you owe Rs ${total}` ``
2. So it runs after the HTML is parsed and the elements exist
3. The first match (or `null`) · all matches (a NodeList)
4. `textContent`. `innerHTML` parses HTML, so injected `<script>` / `onerror` code could run (XSS).
5. It calls `save` immediately and passes its return value. Use `save` (no brackets).
6. Following a link · submitting/reloading a form · typing a key into a box
7. One listener on the parent; check `event.target`. Works for items added or re-rendered later.
8. `new FormData(form).get("phone")` (or `form.elements.phone.value`)
9. `localStorage.setItem(key, JSON.stringify(arr))` / `JSON.parse(localStorage.getItem(key))`
10. `const { name, marks } = student;`
11. A new object: a copy of `a` with `plates` set to 3. `a` is unchanged.
12. `[1, 2, 3]`
</details>
