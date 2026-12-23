---
name: react-lesson
description: Teach exactly one topic from the React Tutoring Lesson Plan, using a working example in the react-playground app. Use when the user asks for the next React topic or lesson, a React tip, "teach me the next one", or an explanation of a topic in the plan (e.g. "explain keys", "explain useEffect"), or says a React topic is done.
argument-hint: "[topic name | phase number | done]"
---

# React lesson: one topic at a time

Paths are relative to the repository root, the folder that contains `.claude/`:

- Plan: `React Tutoring Lesson Plan.md`
- App: `react-playground/` (Vite, JavaScript, React 19)
- Lessons: `react-playground/src/lessons/`

A topic is **one checkbox line** in the plan. Teach one per request, even if the
user names a whole phase or several topics. Never start the next one unasked.

## 1. Pick the topic

Read the plan fresh each time, because the user edits it by hand.

| Request | Topic |
| --- | --- |
| Nothing, or "next" | First unticked `- [ ]` line, top to bottom |
| A phase ("phase 2") | First unticked line in that phase |
| A topic name | That line, even if it is ticked (treat it as a review) |
| "done" | Tick the topic just taught (step 5), then stop. Teach the next one only if they also asked for it |

- Only the checkboxes say what is done. `[x]` means done; anything else is not.
  The Tip log does not count: a topic can be logged but not finished.
- If "next" lands on a topic that already has a lesson folder, it was taught but
  not ticked. Ask whether to tick it and move on, or go over it again.
- If every topic in scope is ticked, say so and offer a review.

## 2. Look at the app

Read `src/App.jsx`, `src/main.jsx` and any earlier lesson that is relevant. The
user may have changed them. Base the example on code that is really there.

## 3. Build the example

If the existing code already shows the topic well, point at it and change nothing.
Otherwise:

- Create `src/lessons/<NN>-<slug>/`, where `NN` is the topic's position in the whole
  plan (JSX is 01, Components is 02, `useState` is 09), e.g. `05-keys/KeysLesson.jsx`.
- Render that lesson at the top of `App.jsx`'s output, in place of the previous
  lesson. Leave the rest of `App.jsx` and all earlier lesson folders alone, unless
  the topic is best taught by refactoring that code.
- Keep it small, and make the concept visible on screen. Where the topic has a
  classic mistake, show the broken and fixed versions side by side.
- Use only ideas from this topic or earlier ones. If a later idea is unavoidable,
  explain it in one line.
- Comment only the lines that carry the lesson.
- Never overwrite the user's own work without asking.
- Ask before installing a package. Topics that need another setup (Next.js,
  TypeScript, testing) also need a yes before you create or convert anything.

Then run `npm run lint` and `npm run build` in `react-playground/`. Fix problems you
introduced, and mention any that were already there. An intentionally broken demo may
need a targeted `eslint-disable-next-line` with a reason. If you did not look at the
lesson in a browser, say so.

## 4. Teach it

Write the lesson in chat, in this order:

1. **What it is**: one or two plain sentences, and the problem it solves.
2. **How it works**: cover every sub-point on the checkbox line, in detail, with
   short snippets from the app and clickable `file:line` links.
3. **See it in the app**: what to click or type, and what to notice. Give
   `npm run dev` (run from `react-playground/`) if it is not running.
4. **Common mistakes**: the ones that really happen, and why each one breaks.
5. **Try it yourself**: one small change to make in the lesson code.
6. **Self-check**: one question. Do not give the answer; wait for the user's reply,
   then tell them what was right and what was missing.

Define each new term when it first appears. Mention which files you changed.

## 5. Update the plan

After teaching:

- Add a row at the top of the Tip log: today's date, topic, one-line takeaway. If the
  topic already has a row, update it instead of adding another.

Only when the user says the topic is done:

- Change its checkbox to `- [x]`. Never tick a topic just because you taught it.

Whenever you edit the plan, make the Progress tracker match the checkboxes: none
ticked is `Not started`, some is `In progress`, all is `Done` with today's date in
"Completed on". Keep a `Needs review` status unless the user says to clear it.
Change nothing else in the plan.

End by telling the user to say "done" to tick the topic, or "next" to continue.
