<!-- ============================================================
     AI LAB: AI as a Practice Generator
     Phase 2 — Week 6, Day 5 (first ~75 min) · Then: w06-d5-weekly-check.md
     By the end, students can:
       - ask AI for graded practice problems on a specific topic
       - verify AI-made test cases (AI answer keys are often wrong)
       - use AI as a reviewer of THEIR solution, not as the solver
     Prerequisites: P2.06–P2.08
     ============================================================ -->

# AI Lab: Make Your Own Practice

## ===== 1. THE PROMPT =====
**Notes:** AI can produce endless practice at exactly your level. But **its expected answers are sometimes wrong**, so you verify them by running your solution.
```
I'm in week 6 of JavaScript. I know: variables, conditions, loops, functions, arrays (map, filter, find, reduce, sort), objects.
I DON'T know yet: classes, async, DOM.
Give me 3 practice problems about [arrays of objects], easy → hard, using a Nepali context (momo shop, bus, college).
For each: the task, a sample input, and the expected output. Don't give solutions.
```
⚠️ The "I don't know yet" line matters. Without it, AI uses things you haven't learned.

## ===== 2. SOLVE → VERIFY → REVIEW (pairs, 45 min) =====
For each problem:
1. **Solve it yourself** (no AI). Run it on the sample input.
2. Does your output match AI's expected output? If not, **who's wrong?** Work it out by hand.
3. Only then ask AI to **review** (not rewrite) your solution:
```
Here is my solution. Don't rewrite it. Point out (1) bugs, (2) edge cases I missed (empty array, missing fields),
(3) one readability improvement. [paste]
```
4. Test every edge case it mentions, by actually running it.

| Problem | My output = AI's expected? | If not, who was wrong? | Edge cases AI found | Did they really break my code? |
|---|---|---|---|---|

✏️ **LIVE CODE:** do problem 1 end-to-end on the projector, including checking AI's expected output by hand.

## ===== 3. SHARE (15 min) =====
Each pair shares the best problem they got, and any wrong expected output they caught. Collect them into a class problem bank.

## 🧪 TRY IT
1. ★ Generate and solve 3 problems on **objects**.
2. ★★ Catch at least one wrong expected output or wrong edge-case claim. Log it.
3. ★★★ Write a problem yourself for a classmate, with a correct expected output. Test it before sharing.

## RECAP: ask the class
1. Why tell AI what you *don't* know yet?
2. How do you check an AI answer key?
3. "Review" vs "rewrite": why ask for review?
4. What edge cases come up again and again?
5. Did anyone catch AI being wrong today?
