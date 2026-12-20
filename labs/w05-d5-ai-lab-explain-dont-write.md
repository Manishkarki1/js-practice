<!-- ============================================================
     AI LAB: Explain, Don't Write
     Phase 2 — Week 5, Day 5 (first ~75 min) · Then: w05-d5-weekly-check.md
     By the end, students can:
       - use AI to explain code line by line, and predict output before running it
       - catch an AI explanation that is wrong, by running the code
       - solve a problem AI-free, then compare with AI's version
     Prerequisites: P2.01–P2.05, Week 1 AI lab
     ============================================================ -->

# AI Lab: Explain, Don't Write

## ===== 1. WHY "EXPLAIN" FIRST =====
**Notes:** If AI writes your loop, *you* learn nothing and *you* can't fix it on exam day. If AI explains a loop you wrote (or one it wrote), you learn faster than from any book. Week 5 rule: **AI explains, you write.**

## ===== 2. PREDICT → ASK → RUN (pairs, 30 min) =====
For each snippet: (1) write your prediction, (2) ask AI to explain it **without running it**, (3) run it in Node. Who was right: you, AI, or both?

```js
// A
console.log("3" + 4 + 5, 3 + 4 + "5");
// B
let n = 0; for (let i = 0; i < 5; i++) { if (i === 2) continue; n += i; } console.log(n);
// C
const qty = 0; console.log(qty || 1, qty ?? 1);
// D
console.log(typeof NaN, typeof null, Array.isArray([]));
// E
let x = 10; while (x > 0) { x -= 3; } console.log(x);
```
**Prompt:**
```
I'm in week 5 of learning JavaScript. Without running it, explain line by line what this code prints and why.
Then ask me one question to check I understood.
[snippet]
```
| Snippet | My prediction | AI's prediction | Actual | Who was right? |
|---|---|---|---|---|

✏️ **LIVE CODE:** do snippet A together on the projector.

## ===== 3. AI-FREE FIRST, THEN COMPARE (30 min) =====
1. **No AI:** write a program that prints, for bills of Rs 450, 1200 and 3500, the discount: 0% under Rs 1000, 5% from 1000, 10% from 3000.
2. **Then** ask AI to write the same program.
3. Compare: Which is easier to read? Did AI handle exactly Rs 1000 correctly (the boundary)? Did it add anything you didn't ask for?

⚠️ **Common mistakes**
- Accepting an AI explanation without running the code. Snippet E is a classic place where explanations go wrong.
- Asking "is my code correct?" Better: "What input would break this code?"

## 🧪 TRY IT
1. ★ Add 2 entries to your AI log from today.
2. ★★ Ask AI for 3 "predict the output" questions about loops. Solve them, then run them.
3. ★★★ Find a snippet where AI's explanation was wrong or vague. Show the proof.

## RECAP: ask the class
1. What's the Week 5 rule for AI?
2. Why predict before running?
3. How do you check an AI explanation?
4. What's a better question than "is my code correct?"
5. Which snippet surprised you most?
