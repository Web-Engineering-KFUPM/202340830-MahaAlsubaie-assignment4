# 202340830-MahaAlsubaie-assignment3

**Web Engineering — Assignment 3: Advanced Functionality**

**Name:** Maha Alsubaie
**Student ID:** 202340830

**Live site (optional):** _add your GitHub Pages / Netlify / Vercel link here_

## Description

This is the third version of my personal portfolio, built with plain HTML, CSS
and JavaScript. The theme is a **folder**: ideas, projects and progress "tucked
inside my folder". Assignment 3 builds on Assignments 1 and 2 and adds:

- live **programming articles** from an external API,
- a **project explorer** that can be filtered, searched and sorted,
- a **smart contact form** that checks every field before it can be sent,
- more **remembered preferences**,
- **performance** work (Lighthouse 100 in every category),
- a new **colour palette**, **glass** buttons and **folder-style** project cards.

There are no frameworks, libraries, build tools or backend. Everything runs in
the browser from static files.

## What's New in Assignment 3

| Requirement | Feature |
|---|---|
| **API integration** | **Programming articles** from the free DEV.to API. Pick a topic (JavaScript, CSS, Web Dev, UX). Shows loading cards while fetching, and a friendly message with a *Try again* button if the API fails, times out (8 s), or the visitor is offline. |
| **Complex logic** | **Project explorer:** category filter + live search + **sort** (newest, oldest, A–Z) all work together in one update step. |
| **Complex logic** | **Smart contact form:** each field has its own rule and error message, a character counter, a *"Did you mean …gmail.com?"* fix for common email typos, and the button only unlocks when every field passes. |
| **State management** | Remembers the theme, the visitor's name (also pre-fills the form), the chosen **article topic** and the chosen **project sort**. Articles are cached for 10 minutes per tab. |
| **Performance** | Images converted to WebP (Seraj image: 100 KB PNG → 11 KB; GSR: 20 KB → 6 KB), lazy-loaded with fixed sizes (no layout jumps); articles only load when you scroll near them; unused files removed. **Lighthouse: 100 / 100 / 100 / 100** on mobile and desktop. |
| **Design** | New palette (lavender, lime, sky, orchid, lemon), glass buttons, a folder stack in the hero, and project cards that look like folders on a laptop and stacked cards on a phone. |

## Features Carried Over

- Personalised greeting (time of day + saved name), with Arabic names supported
- Dark / light mode, saved in `localStorage`
- Scroll-reveal animations that respect *Reduce motion*
- Two project detail pages (Seraj and GSR Hackathon)
- Works without JavaScript (content stays visible; interactive controls are hidden)

## How to Run Locally

1. Clone or download this repository:
   ```bash
   git clone https://github.com/<your-username>/202340830-MahaAlsubaie-assignment3.git
   ```
2. Open the folder in VS Code and start the **Live Server** extension
   (right-click `index.html` → *Open with Live Server*).
3. The site opens at `http://127.0.0.1:5500/`.

Opening `index.html` directly (double-click) also works for the rest of the
site. Live Server is recommended because it is closest to how the site runs
online, and some browsers block API requests from pages opened as files.

**Requirements:** any current browser (Chrome, Edge, Firefox or Safari) and an
internet connection for the articles. Nothing to install or build.

### Trying the features

- **Articles:** scroll to *Reading* and pick a topic. Reload: your topic is
  remembered. To see the error message, open DevTools → Network → *Offline*,
  then pick a different topic.
- **Project explorer:** click *UI/UX* or *Web*, type `figma` or `wordpress` in
  the search box, and change *Sort*. Type `zzz` to see the empty state.
- **Smart form:** type `Maha123` as the name, `you@gmial.com` as the email, or a
  very short message, and watch the messages. Press *Send Message* early to see
  every problem at once.
- **Greeting:** type your name and press *Say hi*. It is remembered and
  pre-filled in the contact form.
- **Theme:** use the 🌙 / ☀️ button. Everything has a dark version.
- **Phone layout:** resize the window below 700 px. The project folders turn
  into stacked cards.

## Folder Structure

```
202340830-MahaAlsubaie-assignment3/
├── README.md
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
│   └── images/
│       ├── favicon.svg
│       ├── seraj.webp
│       └── gsr-hackathon.webp
├── projects/
│   ├── seraj.html
│   └── gsr-hackathon.html
├── docs/
│   ├── ai-usage-report.md
│   └── technical-documentation.md
└── .gitignore
```

## Technical Documentation

How each feature works, the design decisions behind it, and the testing are in
[`docs/technical-documentation.md`](docs/technical-documentation.md).

## AI Usage Summary

I used **Claude** (Anthropic, Claude Opus 5.5) throughout this assignment: to
plan features, generate and refactor code, explain it to me (in Arabic when I
needed it), compare design options as screenshots before choosing, find and fix
bugs, run browser tests and Lighthouse, and draft this documentation. I chose
between the options, rejected designs I did not like, and supplied my own
colour palette and project images.

The usage log, what I changed, how I verified it, and my declaration are in
[`docs/ai-usage-report.md`](docs/ai-usage-report.md). The full conversation and
the unedited AI output are submitted separately in the AI Evidence ZIP on
Blackboard, not in this repository.
