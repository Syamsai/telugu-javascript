# JavaScript తెలుగులో

An animated JavaScript course in Telugu, from the basics to advanced topics. It is written for Telugu speakers who want to understand concepts, not memorise answers. Technical terms and interview questions stay in English, because that is what learners meet in code and in interviews. A switch at the top right shows the whole course in **Telugu, English, or both**.

- **9 phases, 53 lessons** in a clear order, each phase ending with a small project idea
- **Animations** you can play, pause and step through: call stack, closures, event loop, prototypes, rendering, and more
- **12 hands-on labs**, for example garbage collection, event bubbling, debounce and a sandboxed XSS attack
- **193 interview questions** with Telugu answers, each linked to its lesson
- **29 whiteboard answers**: interview questions explained by a sketch that draws itself while the narration runs, with a 30-second answer, the points to mention, the usual mistake and follow-up questions
- **Playground** to edit and run code, a **glossary**, search (Ctrl K), quizzes and saved progress
- Light and dark themes, mobile layout, keyboard control (← → for steps, Space to play)
- The lesson sidebar collapses with the **☰ Lessons** button, and the choice is remembered

Plain HTML, CSS and JavaScript. There is no build step and there are no packages to install.

**🌐 Live site:** https://syamsai.github.io/telugu-javascript/

## Preview locally

```powershell
git clone https://github.com/Syamsai/telugu-javascript.git
cd telugu-javascript
python -m http.server 8000
# open http://localhost:8000
```

## Deployment (GitHub Pages)

This repo is published with GitHub Pages, free for public repositories:

- **Source:** Settings → Pages → Build and deployment → **Deploy from a branch**, branch `main`, folder `/ (root)`.
- **Redeploy:** every push to `main` publishes automatically, usually within a minute or two. Progress shows in the **Actions** tab as *pages build and deployment*.
- **No build step:** the files are served as they are. `.nojekyll` tells Pages to skip Jekyll.
- **Sub-path safe:** all paths are relative, so the site works under `https://<user>.github.io/<repo-name>/`.

To host your own copy, fork the repo (or push this folder to a new public repo) and choose the same Pages source. The site appears at `https://<your-username>.github.io/<repo-name>/`.

## Languages

The switch at the top right has three settings, and the choice is remembered:

| Setting | What the learner sees |
|---|---|
| తెలుగు | Telugu, with technical terms in English |
| English | Everything in English |
| తెలుగు + English | Explanations in Telugu with the English under each one. Buttons, short headings, code comments and labels inside drawings stay in Telugu, because two languages do not fit there |

Telugu is the source text. The English lives in `js/en/`: one file per lesson file, `site.js` for the roadmap and glossary, and `ui.js` for buttons and messages. After changing a lesson, list the English that is missing with:

```powershell
node tools/i18n.mjs
```

## Whiteboard

Each file in `js/boards/` holds interview questions that are answered with a hand-drawn sketch. A board is plain data, a list of steps with narration and shapes, and `js/board.js` draws it line by line. No images or video are used. The format and all shapes are described at the top of `js/board.js`. Text is written as `"Telugu ~~ English"`.

## Files

| Path | What it holds |
|---|---|
| `js/roadmap.js` | Phases and lesson order |
| `js/lessons/*.js` | Lesson content, one file per phase |
| `js/labs.js` | Interactive labs |
| `js/glossary.js` | Glossary terms |
| `js/boards/*.js` | Whiteboard questions and sketches |
| `js/board.js` | Whiteboard engine: shapes, icons, drawing, playback |
| `js/i18n.js`, `js/en/*.js` | Language switch and the English text |
| `js/viz.js` | Animation player; the animation format is documented at the top |
| `js/views.js` | Pages and routing |
| `js/core.js` | Shared helpers |
| `tools/` | Content checkers |

## Add or change a lesson

Add a `TJS.lesson({...})` entry in the matching file under `js/lessons/`, then add its `id` to a phase in `js/roadmap.js`.

```js
TJS.lesson({
  id: "my-lesson", min: 8,
  t: "Title", te: "Telugu subtitle",
  steps: [
    { k: "concept", t: "Step title", b: "Text with **bold** and `code`." },
    { k: "example", t: "Example", b: "…", code: "console.log(1 + 1);", out: "2" }
  ],
  quiz: [["Question", ["Option A", "Option B"], 1, "Explanation"]],
  qa: [[1, "Interview question in English", "Telugu answer"]]
});
```

`k` is the step type: `concept`, `how`, `example`, `real`, `trade`, `pitfall` or `lab`.

Check your work with Node.js:

```powershell
node tools/check.mjs
```

It checks the lesson structure, the English text and the boards, confirms all 193 questions are covered, and runs every example that has an `out` value to confirm the printed output is right.

## Sources

The question list follows the topics in NamasteDev's *JavaScript Interview Questions Guide*. The whiteboard questions are common interview questions collected from public lists; their answers and sketches were written for this course. The explanations, examples, animations and labs here were written separately, and the PDF is not included. This project is not affiliated with NamasteDev.

Where the guide is outdated or imprecise, the lessons teach the current position:

| Question | What the lessons say |
|---|---|
| 16 | `let` and `const` are hoisted, but stay in the temporal dead zone until declared |
| 53 | Property flags default to `false` with `defineProperty`, but `true` for normal assignment |
| 67 | Prefer `Object.create` or `class` over `Object.setPrototypeOf` |
| 98 | `mouseenter` does not bubble; `mouseover` does |
| 108 | `fetch` is a Web API, not part of the JavaScript language |
| 111 | Web workers cannot use `localStorage` or `sessionStorage` |
| 113 | Do not load polyfill.io; the domain was compromised in 2024 |
| 144 | Object key order is defined by the language |
| 153 | JSPerf is no longer available |
| 180 | `X-XSS-Protection` is deprecated; use CSP |
| 184 | Keep session tokens in `HttpOnly` cookies, not Web Storage |
| 188 | New objects start in the young generation |

## Corrections welcome

The Telugu and the English were written with AI help, so a fluent Telugu reader will spot things that sound unnatural. If you find one, please open an issue or a pull request.
