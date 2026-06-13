# Project 03 — E-Greeting Card

> **🛠️ Stack for this lesson** — Vanilla JavaScript (ES2022) / browser DOM + HTML5 audio · run via Live Server or open `index.html`.
> 📥 Template: [/learn/w2/template/project-03-e-greeting-card](/learn/w2/template/project-03-e-greeting-card)

An interactive greeting card that flips open and closed on click. The HTML and CSS — including the 3D flip animation — are wired. You'll customise the card's content, then write the JavaScript state machine that toggles an `open` class on the front face. The optional audio phase plays a song when the card opens and pauses it when it closes.

**Time:** ~2 hours · **Concept:** Concept 09 (DOM) + Concept 10 (events) capstone

---

## What You'll Build

| # | TODO | What it teaches |
|---|------|------|
| 1 | Replace every `?` placeholder in `index.html` with real content (recipient, message, occasion, your name) | Authoring + escape-handling |
| 2 | In `script.js`, select `.card` and `.front` with `querySelector` | Element selection |
| 3 | Declare `let isOpen = false` to track card state | State variables |
| 4 | Attach a click listener to `.card`. When clicked, if `isOpen`, remove the `open` class from `.front` and flip `isOpen` to false. Otherwise, add `open` and flip to true. | State machine + classList |
| 5 | (Optional) Add an `<audio id="song">` to the HTML and a sibling `audio.play()` / `audio.pause()` call inside the click handler | Audio control |

## Run It

Open `index.html` directly, or use Live Server. Click the card on the page; the front face should rotate. If you implement audio, modern browsers block autoplay until the user interacts — clicking the card *is* the user gesture, so it should work.

## Verify

- [ ] No `?` characters left in the rendered card.
- [ ] Clicking the card flips it open; clicking again flips it closed. Repeat several times — the state stays consistent.
- [ ] If audio is wired: music starts on open, pauses on close.
- [ ] No red errors in the console.

## Stretch

- Trigger `canvas-confetti` (a small library) on each open.
- Add multiple "pages" inside the card — left/right buttons cycle through messages.
- Persist the recipient name in `localStorage` so a returning visitor sees a personalised heading.

## 🗒️ Design-Choice Journal (required)

> **📓 Where this lives now:** open your lesson note for this activity.
> Click **Take Notes** at the top of the lesson page if you don't already have a note —
> it creates one titled `<Lesson title> — <COURSE>` with a scaffold pre-filled from
> the lesson headings. Add an H2 section titled **`Design-Choice Journal`** to that note and put
> your work there. The note persists across devices and is queryable by the AI Tutor.
>
> 💡 **Tip:** open the AI Tutor while viewing your note and ask
> *"help me draft my Design-Choice Journal entry for [decision]"*. The Tutor will append a draft to your note;
> you can drag it into the **Design-Choice Journal** section if it lands elsewhere.

**Prompts to answer in your note:**

For each entry, write 80–150 words covering:
- **Context:** what were you trying to do?
- **Alternatives considered:** at least 2 things you thought about.
- **What you chose** and **why** (cite specific trade-offs — UX, code clarity, lesson alignment).
- **What you'd change next time.**

Required entries:

1. **State management** — you used a single `isOpen` boolean. What other shapes did you consider (`classList.contains('open')` as the source of truth, a `state` object, a string `'open' | 'closed'`)? Why is one variable enough here?
2. **Where did you put `addEventListener`** — on `.card`, `.front`, or `document`? What happened when you tried the other one?
3. **If you implemented audio**, did you create a fresh `Audio` object or reuse the `<audio>` element via `querySelector`? What does each cost you on the second click?
4. **What would you change** about this card if a real user shipped it to their grandma who has slow Wi-Fi? Pick one concrete improvement and say why.

> Generic answers will lose points. Specific trade-offs earn full marks.

## 🪞 Reflect on Your Work

Answer in 2-3 sentences each, in this README under your TODO commits. Your tutor reads these as part of grading.

1. **What did you learn that you didn't know before?** Name the most surprising thing — a CSS class on the wrong element, an autoplay block, a state desync.
2. **How did you collaborate with AI?** If you used Claude / ChatGPT / Cursor / Copilot, what part of the work did *you* contribute — the prompt, the verification, the design decision, the bug-fix? If you didn't use AI, what was the hardest thing to figure out alone?
3. **How do you know your code works?** Describe one specific test — clicks you watched, an audio cue, a console log.

> AI is a great collaborator. Owning your thinking, verifying the output, and explaining your design choices is what *learning* looks like in this course.

## Submit

When the Verify checklist is green, head to **[/learn/w2/certification](/learn/w2/certification)** and submit your project link. Make sure your **Design-Choice Journal** section is filled in inside your lesson note.

<!-- claude-template-fix: readme-v3 -->

<!-- claude-template-fix: notes-migration-v1 -->
