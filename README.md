# Learnora

## **Language-skills learning for Grades 1–5, with early identification of dyslexia built into every lesson.**


[![Live demo](https://img.shields.io/badge/demo-learnora--lexic.netlify.app-1f7a8c)](https://learnora-lexic.netlify.app/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**Live demo:** https://learnora-lexic.netlify.app/

---

## Overview

Learnora is a learning platform for primary-school children that covers all four language skills: **reading, writing, listening and speaking**. Teachers assign curriculum-aligned lessons by class and level, and each child receives a version of the lesson adapted to their level. As children work, every lesson also records patterns linked to dyslexia, so at-risk learners can be identified and supported early rather than after years of falling behind.

Teachers, children and parents each have their own view:

- **Teachers** set up classrooms, assign lessons, run term checks and see class-wide insights with recommended next steps.
- **Children** work through short, friendly activities designed for tablets, with on-screen support when they need it.
- **Parents** receive a weekly report on their child's progress, in English and Bangla.

## Competition

| | |
|---|---|
| **Event** | Aethermind 2026: The National Innovation Challenge (BUCC, BRAC University) |
| **Category** | Education (EdTech) |
| **SDG alignment** | Target **4.5**: equal access to education for children with disabilities<br>Indicator **4.1.1(a)**: minimum proficiency in reading in the early grades |
| **Team** | LEXIC |

### Team LEXIC

| Member | Role |
|---|---|
| Nafiz Ahmed Nafi | Product, Design & AI |
| Md Rafid Bin Hassan | Data, Research & Business |

## Project status

This repository contains the **Round 1 interactive prototype**: a static frontend that shows the full product experience. All data and results shown are simulated.

Under the competition rules, backend, database, API and AI code is developed in the build phase, which opens on **11 December 2026**. That code will be added to this repository then.

## Screens

The [live demo](https://learnora-lexic.netlify.app/) opens on the Learnora home page. It includes an animated read-aloud demo, previews of each skill, and pricing. From **Try the demo**, visitors enter the app as a teacher, a child or a parent. Inside the app, the **← / →** arrow keys move between the 14 screens.

| # | Screen | User | Device |
|---|---|---|---|
| 01 | [Create a classroom](https://learnora-lexic.netlify.app/screens/01-create-classroom.html): grade, starting level, school year, skills and seats | Teacher | Desktop |
| 01b | [Curriculum map](https://learnora-lexic.netlify.app/screens/01b-curriculum.html): terms, units, year goals, levels and support track | Teacher | Desktop |
| 02 | [Lesson library](https://learnora-lexic.netlify.app/screens/02-lesson-library.html): browse by class, term and unit | Teacher | Desktop |
| 03 | [Assign a lesson and term check](https://learnora-lexic.netlify.app/screens/03-assign-term-check.html): scheduling and consent for the week 7 re-check | Teacher | Desktop |
| 04 | [Child home](https://learnora-lexic.netlify.app/screens/04-child-home.html): today's lesson, skill progress and practice | Child | Tablet |
| 05a | [Read](https://learnora-lexic.netlify.app/screens/05a-child-read.html): guided passage with word highlighting and sound-by-sound help | Child | Tablet |
| 05b | [Write](https://learnora-lexic.netlify.app/screens/05b-child-write.html): on-screen writing board or photo upload of handwritten work | Child | Tablet |
| 05c | [Listen](https://learnora-lexic.netlify.app/screens/05c-child-listen.html): picture matching and sentence building | Child | Tablet |
| 05d | [Speak](https://learnora-lexic.netlify.app/screens/05d-child-speak.html): recorded story retelling with feedback | Child | Tablet |
| 05e | [Grade 1 sound game](https://learnora-lexic.netlify.app/screens/05e-child-g1-sounds.html): phoneme discrimination and letter tracing | Child | Tablet |
| 06 | [Personalisation](https://learnora-lexic.netlify.app/screens/06-personalisation.html): one lesson adapted for two children at different levels | Teacher | Desktop |
| 07 | [Teacher insights](https://learnora-lexic.netlify.app/screens/07-teacher-insights.html): class-by-skill overview, grouping suggestions, alerts and term check results | Teacher | Desktop |
| 08 | [Parent portal](https://learnora-lexic.netlify.app/screens/08-parent-portal.html): weekly progress report in English and Bangla | Parent | Phone |
| 09 | [Plans](https://learnora-lexic.netlify.app/screens/09-plans.html): school, learning-centre, free and parent plans | School / Parent | Desktop |

## Tech stack

- HTML, CSS and vanilla JavaScript, with no frameworks or build tools
- A shared design-token layer (`css/tokens.css`) for colour, spacing and typography
- Accessibility-minded typefaces chosen for early and struggling readers: Andika, Lexend, Fredoka and Hind Siliguri (for Bangla)
- Hosted on Netlify

## Repository structure

```
.
├── site/                 Website root (published by Netlify)
│   ├── index.html        Learnora home page
│   ├── 404.html          Not-found page
│   ├── screens/          The 14 product screens
│   ├── css/              Design tokens, app components and home page styles
│   ├── js/               Icons, app navigation and the home page demo
│   ├── data/             Simulated class, curriculum and lesson data
│   └── assets/           Illustrations
├── netlify.toml          Hosting configuration and HTTP headers
├── LICENSE
└── README.md
```

## Running locally

No installation is needed. Serve the `site/` folder with any static web server:

```sh
cd site
python3 -m http.server 8080
```

Then open http://localhost:8080. Fonts load from Google Fonts, so the first load needs an internet connection.

## Deployment

The site is deployed on Netlify from the `main` branch, so every push to `main` is published automatically. `netlify.toml` sets the publish directory to `site/`, and there is no build step.

## License

Released under the [MIT License](LICENSE). © 2026 Team LEXIC.
