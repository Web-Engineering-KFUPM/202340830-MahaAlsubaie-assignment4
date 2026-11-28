# 202340830-MahaAlsubaie-assignment4
 
**Web Engineering — Assignment 4: Personal Web Application (final version)**
 
**Name:** Maha Alsubaie
**Student ID:** 202340830
 
**Live site:** https://mha-20.github.io/202340830-MahaAlsubaie-assignment4/
**Repository:** https://github.com/mha-20/202340830-MahaAlsubaie-assignment4
 
## Description
 
This is the final version of my personal portfolio. The theme is a **folder**:
my ideas, projects and progress are "tucked inside my folder". Projects look
like folders on a desk, and each one hides a small note about the thinking
behind it.
 
Assignment 4 brings Assignments 1–3 together into a finished, deployed site and
adds:
 
- **"A thought behind this" notes.** A note peeks out of each project folder.
  It lifts and tilts on hover, and a click opens it as a window over a
  blurred page.
- **What's New in My Folder?** A section that reads this repository's latest
  commits from the GitHub API, so the site shows its own progress without
  me editing it by hand.
- **A working contact form.** Messages are delivered to my email through
  Formspree, with clear messages if sending fails.
- **Contact links** (GitHub, LinkedIn, email) in the footer of every page.
- **Polish:** a compact header on phones, a layout fix for small screens
  (320 px), tidier HTML, and shared helper functions in the JavaScript.
It is built with plain HTML, CSS and JavaScript. There are no frameworks,
libraries, build tools or server of my own.
 
## Features
 
| Area | What it does |
|---|---|
| **Project folders** | Filter by category, search as you type, and sort by newest, oldest or A–Z. Your sort choice is remembered. |
| **A thought behind this** | A note tucked into each folder. Hover to lift it; click to read it in a window. Closes with ×, Escape, or a click on the blurred area. |
| **What's New** | The latest 5 commits from GitHub, with "2 days ago"-style dates. Cached for 15 minutes, loaded only when you scroll near it, with friendly messages if GitHub is busy or you are offline. |
| **Reading** | Programming articles from the DEV.to API, by topic (JavaScript, CSS, Web Dev, UX). Your topic is remembered. |
| **Contact form** | Every field is checked as you type, with a *"Did you mean …gmail.com?"* fix. Sent through Formspree; if sending fails, your text is kept and my email is shown instead. |
| **Greeting** | Says good morning/afternoon/evening, remembers your name (Arabic names work), and pre-fills the contact form. |
| **Theme** | Light and dark mode, remembered between visits. |
| **Accessibility** | Keyboard friendly, visible focus, screen-reader labels, and animations turn off with *Reduce motion*. |
| **No JavaScript** | All content stays readable; only the interactive extras are hidden. |
 
## User Guide
 
A quick tour of the site:
 
1. **Say hi.** Type your name in the greeting box and press *Say hi*. The site
   remembers it and fills it in on the contact form.
2. **Explore the projects.** Use *All / UI/UX / Web*, type in the search box
   (try `figma`), or change *Sort*. Click a folder to open its project page.
3. **Read a thought.** Point at the small cream note sticking out of a folder,
   then click it. Close it with ×, Escape, or a click outside the note.
4. **See what's new.** Scroll to *What's New in My Folder?* to see my latest
   updates. *See the full history on GitHub* opens the full list.
5. **Read an article.** In *Reading*, pick a topic. Each card opens the article
   on DEV.to in a new tab.
6. **Send me a message.** Fill in the form. The button unlocks when every field
   is valid. You will see a thank-you message when it is sent.
7. **Switch the theme** with the 🌙 / ☀️ button in the header.
**If something doesn't load:** the *What's New* and *Reading* sections need the
internet. If they can't load, they show a message and a *Try again* button.
The rest of the site works offline.
 
## How to Run Locally
 
**Requirements:** a current browser (Chrome, Edge, Firefox or Safari) and an
internet connection for the articles, updates and contact form. There is
nothing to install or build.
 
1. Clone the repository:
```bash
git clone https://github.com/mha-20/202340830-MahaAlsubaie-assignment4.git
cd 202340830-MahaAlsubaie-assignment4
```
2. Start a local server. Either:
   - **VS Code:** install the **Live Server** extension, right-click
     `index.html` → *Open with Live Server*. The site opens at
     `http://127.0.0.1:5500/`.
   - **Python:** run `python -m http.server 8000` in the folder, then open
     `http://localhost:8000/`.
Opening `index.html` directly (double-click) shows the site too, but some
browsers block the API requests and the form from pages opened as files, so a
local server is recommended.
 
## Deployment
 
The site is hosted on **GitHub Pages** from the `main` branch:
 
1. Repository **Settings → Pages**.
2. **Source:** *Deploy from a branch* → `main` / `(root)` → **Save**.
3. After a minute the site is live at the address at the top of this file.
   Every push to `main` updates it automatically.
**Configuration:** the *What's New* section reads the repository named in the
`data-repo` attribute of `<section id="updates">` in `index.html`, and the
contact form sends to the Formspree address in the form's `action`. Change
these two values to reuse the code for another repository or inbox.
 
## Folder Structure
 
```
202340830-MahaAlsubaie-assignment4/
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
├── presentation/
│   ├── slides.pdf
│   └── demo-video.mp4
└── .gitignore
```
 
## External Services
 
| Service | Used for | Key needed? |
|---|---|---|
| [GitHub REST API](https://docs.github.com/en/rest/commits/commits) | *What's New* (latest commits) | No (60 requests an hour per visitor) |
| [DEV.to API](https://developers.forem.com/api) | *Reading* (articles) | No |
| [Formspree](https://formspree.io/) | Delivering contact form messages to my email | No (form address only) |
| GitHub Pages | Hosting | — |
 
## Technical Documentation
 
How each feature works, the design decisions behind it, testing, and known
limitations are in
[`docs/technical-documentation.md`](docs/technical-documentation.md).
 
## AI Usage Summary
 
I used **Claude** (Anthropic, Claude Opus 5.5) in this assignment to review my
Assignment 3 code, brainstorm and build the new features, test the site in a
browser, and draft documentation. I chose the features (and rejected a "pin
maker" idea), designed how the thought notes behave, wrote the thoughts behind
my projects myself, and made the commits myself. Commits with AI-assisted code
include an `Assisted-by: Claude (Opus 5.5)` line.
 
The full log, what I changed, how I verified it, and my declaration are in
[`docs/ai-usage-report.md`](docs/ai-usage-report.md). The full conversation and
the unedited AI output are submitted in the AI Evidence ZIP on Blackboard, not
in this repository.

# Conversation export (C01) — pending

I requested the full export of my Claude conversation (C01) from
Settings > Privacy > Export data on 28 November 2026 at [time].
Claude says the export can take up to 12 hours to be ready.

The complete, unedited conversation will be added to this folder as soon as
the export arrives, and I will resubmit this ZIP.

 
## Author
 
**Maha Alsubaie** · Software Engineering, KFUPM
[GitHub](https://github.com/mha-20) ·
[LinkedIn](https://www.linkedin.com/in/maha-alsubaie-2a0994245) ·
[alsubaie.mha@gmail.com](mailto:alsubaie.mha@gmail.com)
 
