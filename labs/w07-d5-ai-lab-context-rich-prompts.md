<!-- ============================================================
     AI LAB: Context-Rich Prompts for Debugging Front-End Code
     Phase 2 — Week 7, Day 5 (first ~75 min) · Then: w07-d5-weekly-check.md
     By the end, students can:
       - write a bug report AI can actually use (symptom, expected, evidence, code, what I tried)
       - compare answers from a vague prompt vs a context-rich one
       - verify AI's fix in the browser before accepting it
     Prerequisites: P2.10–P2.13, Week 7 Debugging Lab
     ============================================================ -->

# AI Lab: Context Is Everything

## ===== 1. WHY AI GIVES GENERIC ANSWERS =====
**Notes:** AI can't see your screen, your Console, or your other files. If you give it "my button doesn't work", it guesses, and you get 10 generic tips. Give it **evidence** and you get the actual cause.

## ===== 2. THE BUG-REPORT PROMPT TEMPLATE =====
```
Context: Plain HTML + JavaScript (no frameworks), week 7 of a course. Running with Live Server in Chrome.
Goal: [what should happen]
Actual: [what happens instead]
Evidence: [exact Console error with line number / what Elements or Application tab shows]
Code: [ONLY the relevant HTML + JS, not the whole project]
Tried: [what you already checked]
Ask: Explain the root cause first. Then the smallest fix. Don't rewrite the file.
```

## ===== 3. EXPERIMENT (pairs, 40 min) =====
Use the **original broken** `w07-d4-debug-lab-button-does-nothing/` (copy it so you don't lose your fixed version).

| Round | Prompt | Did AI find the real cause? | How many fixes did it suggest? | Did it change things you didn't ask for? |
|---|---|---|---|---|
| A | "my menu is empty and buttons don't work, fix it" + whole `app.js` | | | |
| B | Template above, filled in for **one** symptom (the Console error) | | | |
| C | Template for the "filter after search breaks Add" symptom (bug 7) | | | |

**Verify every fix in the browser** before marking it ✅. Did any "fix" introduce a new bug?

✏️ **LIVE CODE:** run rounds A and B on the projector and compare the two answers side by side.

## ===== 4. WHAT NOT TO PASTE =====
⚠️ Never paste API keys, passwords, `.env` files, customer phone numbers or real personal data. Replace them with fake values first.

## 🧪 TRY IT
1. ★ Save your filled-in template as a snippet you'll reuse all course.
2. ★★ Use it on a real bug from your Project 1. Log the result.
3. ★★★ Find a case where AI's "smallest fix" wasn't the root cause (it hid the symptom). Explain the difference.

## RECAP: ask the class
1. Name the 6 parts of the bug-report prompt.
2. Why paste only the relevant code?
3. Why ask for the root cause *before* the fix?
4. Which round got the best answer, and why?
5. What must never go into a prompt?
