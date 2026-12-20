<!-- ============================================================
     AI LAB: AI as a Socratic Tutor for Mental Models ★
     Phase 2 — Week 8, Day 5 (first ~75 min) · Then: w08-d5-weekly-check.md
     By the end, students can:
       - use AI to question them (not lecture them) until they understand
       - explain closures, `this` and references in their own words
       - judge whether an AI explanation matches what the code actually does
     Prerequisites: P2.18–P2.24, Week 8 Debugging Lab
     ============================================================ -->

# AI Lab: The Socratic Tutor

## ===== 1. WHY QUESTIONS BEAT EXPLANATIONS =====
**Notes:** Reading a perfect explanation of closures feels like understanding. Answering questions about them **is** understanding. Make AI ask, and make yourself answer.

## ===== 2. THE PROMPT =====
```
Act as a Socratic tutor. I'm learning JavaScript [closures / this / references].
Rules: Never give me the answer or explain the concept directly. Ask me ONE question at a time,
based on my previous answer. If I'm wrong, ask a simpler question that shows me why.
Stop when I can explain it correctly in my own words, then give me a 3-question quiz.
Start with this code: [paste one section of w08-d4 token-system.js, the BROKEN version]
```

## ===== 3. ROTATION (pairs, 45 min) =====
Each pair does **3 rounds, 12 minutes each**: one per mental model.

| Round | Code to paste | Topic |
|---|---|---|
| 1 | Section 1 or 5 of the lab | References / shallow copy |
| 2 | Section 2 or 3 | Closures / scope |
| 3 | Section 4 | `this` |

After each round, **without AI**, write your explanation in one sentence and run a tiny experiment in Node that proves it.

✏️ **LIVE CODE:** run round 2 on the projector with a volunteer answering the AI's questions.

## ===== 4. CATCH THE TUTOR (15 min) =====
Ask AI directly: *"Explain why this prints 4 4 4"* (the var loop from P2.21). Then ask: *"Does `let` create a new binding per iteration or per loop?"*
- Check the answers against the code's actual behaviour.
- Log any explanation that is vague, oversimplified, or wrong.

⚠️ **Common mistakes**
- Letting the tutor slip into lecturing. Remind it of the rules.
- Copying the final quiz answers from a second chat. That defeats the whole lab.

## 🧪 TRY IT
1. ★ Finish all 3 rounds and write 3 one-sentence explanations.
2. ★★ Create a 5-question quiz for a classmate on one mental model, with answers you've verified in Node.
3. ★★★ Record where AI's explanation differed from the actual behaviour, with a code proof.

## RECAP: ask the class
1. Why is answering questions better than reading explanations?
2. Which mental model needed the most questions?
3. One-sentence definition of a closure?
4. One-sentence rule for `this`?
5. Did anyone catch the tutor being wrong?
