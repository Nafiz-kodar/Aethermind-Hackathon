# Learnora: every lesson listens

**A platform for children's language skills, helping identify the signs of dyslexia early.**

Learnora covers the four language skills (reading, writing, listening and speaking) for children from Grade 1 to Grade 5. Teachers assign ready-made lessons by class and level, and every child gets their own version of each lesson. Every lesson also watches for early signs of dyslexia. Parents and teachers see how each child is doing and what to do next.

> **Aethermind 2026: The National Innovation Challenge** (BUCC, BRAC University)
> Category: **Education (Edtech)** · SDG target: **4.5** (equal access to education for children with disabilities), with **4.1.1(a)** (minimum reading level in the early grades)
> Team **LEXIC**: Nafiz Ahmed Nafi (Product, Design & AI) · Md Rafid Bin Hassan (Data, Research & Business)

🔗 **Live demo:** _add the Netlify URL here after deploying_

---

## What this repo holds (Round 1)

This is the **static frontend mockup** for Round 1: plain HTML, CSS and a little JavaScript for navigation. All results on screen are **simulated**.

There is **no backend, database, API or AI code** in this repo. The Aethermind rulebook does not allow that code before **11 December 2026, 12:00 PM**. It will be added during the build phase.

## Screens

Open `site/index.html` (or the live demo) to see every screen as a thumbnail. Click a screen to open it, then use the **← →** keys to move between screens.

| # | Screen | Who · device |
|---|---|---|
| 01 | Create a classroom: class (Grade 1–5), starting level, school year, the four skills, seats | Teacher · desktop |
| 01b | Curriculum map: Grade 2 terms, units, year goals, levels, support track | Teacher · desktop |
| 02 | Lesson library: class → term → unit, Unit 6 "Monsoon and rivers" | Teacher · desktop |
| 03 | Assign a lesson and the week 7 re-check (Term check consent) | Teacher · desktop |
| 04 | Child home: today's lesson, my four skills, my practice | Child · tablet |
| 05a | Read: short passage, words light up, sound-by-sound help | Child · tablet |
| 05b | Write: on-screen board, or write on paper and upload a photo | Child · tablet |
| 05c | Listen: pick the picture, then build the sentence | Child · tablet |
| 05d | Speak: retell a story in order, recorded, with feedback | Child · tablet |
| 05e | Grade 1 sound game: "sh" or "ch", then trace "sh" | Child · tablet |
| 06 | Same lesson, two versions: two children at different levels, with reasons | Teacher · desktop |
| 07 | Insights: class × four skills grid, group ideas, alerts, Term check results | Teacher · desktop |
| 08 | Weekly parent report on the four skills (English + বাংলা) | Parent · phone |
| 09 | Plans: school plans, learning-centre plan, free plan, parent plan | School / parent · desktop |

## Folder structure

```
.
├── site/                      ← the website (Netlify publishes this folder)
│   ├── index.html             landing page with all screens
│   ├── 404.html               "page not found" page
│   ├── screens/               the 14 product screens (01 … 09)
│   ├── css/
│   │   ├── tokens.css         design tokens (colours, spacing, type)
│   │   └── app.css            components and app layouts
│   ├── js/
│   │   └── app.js             icons, teacher sidebar, screen navigation, fit-to-window
│   ├── data/
│   │   ├── mock.js            simulated class data (Grade 2B, 32 children)
│   │   ├── curriculum.js      Grade 1–5 curriculum outline
│   │   └── demo-units.js      the two demo units
│   └── assets/                companion illustrations (SVG)
├── netlify.toml               Netlify settings (no build step)
├── LICENSE                    MIT
└── README.md
```

## Run it locally

You don't need to install anything. Either open `site/index.html` in a browser, or serve the folder:

```sh
cd site
python3 -m http.server 8080
# then open http://localhost:8080
```

Fonts (Andika, Lexend, Fredoka, Hind Siliguri) load from Google Fonts, so the first load needs internet.

## Deploy to Netlify

The site has no build step. `netlify.toml` tells Netlify to publish the `site/` folder.

**Option A: from GitHub (recommended, updates on every push)**
1. Push this repo to GitHub (public).
2. In Netlify: **Add new site → Import an existing project → GitHub** and pick this repo.
3. Leave the build command empty. The publish directory is read from `netlify.toml` (`site`).
4. Click **Deploy**. You can rename the site under **Site configuration → Change site name** (for example `learnora-demo.netlify.app`).

**Option B: drag and drop**
Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drop the `site/` folder.

**Option C: Netlify CLI**
```sh
npm install -g netlify-cli
netlify login
netlify deploy --prod      # uses netlify.toml, publishes site/
```

## Built with

HTML, CSS and vanilla JavaScript. No frameworks and no build tools.

## License

[MIT](LICENSE) © 2026 Team LEXIC
