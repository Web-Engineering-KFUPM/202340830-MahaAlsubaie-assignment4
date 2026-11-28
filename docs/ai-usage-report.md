# AI Usage Report
 
**Project:** 202340830-MahaAlsubaie-assignment4
**Author:** Maha Alsubaie (202340830)
 
## 1. Tools Used & Use Cases
 
| Tool | Model | How I used it |
|---|---|---|
| Claude (Anthropic) | Claude Opus 5.5 | Reviewing my Assignment 3 code against the Assignment 4 brief, brainstorming and building the new features, explaining code (in Arabic), testing in a browser, helping with Git, GitHub Pages and Formspree, and drafting the documentation |
 
How I used it, by type of work:
 
- **Code review:** I uploaded my Assignment 3 project. Claude compared it with
  the brief and listed what to fix: the contact form said "received" without
  sending anything, the name limit didn't match the code, uneven
  indentation, no footer links, and no live deployment.
- **Brainstorming:** Claude suggested ideas for the innovation part. I rejected
  most of them and proposed my own three ideas, then picked two after
  discussing them (see section 2).
- **Code generation:** the thought notes and their window, the *What's New*
  section (GitHub API), the shared cache and fetch helpers, the footer links,
  the Formspree connection and the phone layout fixes.
- **Design:** I described how the notes should look and move; Claude built it
  and showed me screenshots.
- **Explanations:** what each part does and why, in Arabic, including the
  `<dialog>` element, the GitHub rate limit and the spam trap.
- **Debugging and testing:** automated browser tests after every change; 8 new
  bugs found and fixed (listed in `technical-documentation.md`, section 12).
- **Setup help:** step-by-step guidance for Formspree, Git commits and
  GitHub Pages.
- **Documentation:** first drafts of `README.md`, `technical-documentation.md`
  and this report.
## 2. My Decisions and Modifications
 
These were my choices, not the AI's defaults:
 
| Step | What the AI offered | What I decided |
|---|---|---|
| Innovation idea | Arabic/English switch | **Rejected it**: it didn't feel innovative to me |
| Innovation idea | A "pin maker" where visitors design a pin | First asked that crafts be shown only as a **hobby, not as my business** (which I haven't launched); then **dropped the whole idea** |
| Innovation idea | — | **My own three ideas:** "A thought behind this", "Pick a folder for me" and "What's New in My Folder?" |
| Choosing | Kept "Thought", postponed "Pick a folder" (only 2 projects), suggested reading *What's New* from GitHub automatically | Chose **"Thought" + What's New linked to GitHub**, and dropped the pin maker |
| The thoughts | — | **I wrote the thought behind each project myself** (in Arabic); Claude only translated them |
| Note design | A bright yellow note shown inside the card by a button | **Rejected it.** My design: a **softer pastel** note, only its **edge peeking** out of the folder, **lifting and tilting on hover**, and opening **like a window over a blurred page** on click |
| Footer | — | Chose GitHub, LinkedIn and email, and supplied my links |
| Contact form | Formspree or just changing the message | Chose **Formspree** so messages really arrive; created the account and form myself |
| Commits | A ready-made repository with 8 commits | **Rejected it: I made the commits myself** from step folders, and reviewed each change |
 
## 3. Benefits & Challenges
 
AI helped me save time when implementing new features and turning my ideas into working code. It also helped me understand unfamiliar code through explanations in Arabic and guided me through technical tasks step by step.

However, I faced several challenges during the assignment. Managing Git commits and organizing different project versions was difficult, especially when I wanted to review each feature separately. Setting up Formspree and deploying the website using GitHub Pages also required several steps and troubleshooting.

Another challenge was reviewing AI-generated changes. I had to check how each change affected the existing project, make sure it matched my design decisions, and fix issues before accepting it. This taught me that using AI does not remove the need to review and understand the code.
 
## 4. Learning Outcomes
 
Through this assignment, I learned how to use Git commits to organize code changes and keep track of previous versions. I also learned how to connect a contact form to Formspree and configure it to receive real messages by email.

I gained practical experience deploying a website using GitHub Pages. Another important lesson was learning how to review AI-generated code, test changes before accepting them, and make sure new features do not break existing functionality.

Overall, I learned that using AI effectively requires understanding, reviewing, and verifying the generated code rather than accepting it without checking.
 
## 5. Responsible Use & Verification
 
**Reviewing AI output:** I checked every feature in the browser before
accepting it, rejected the ideas and designs that didn't fit me (section 2),
and asked for changes until the notes matched what I had in mind. I made the
commits myself, which let me see what changed in each step with `git diff`.
 
**Automated checks (run by Claude in the session):** 28 browser checks for the
site (notes, window, What's New, cards, articles, phones, no JavaScript) and
11 for the contact form, with GitHub, DEV.to and Formspree simulated. All
passed after every change. Each of the 8 step versions was also checked for
JavaScript errors.
 
**My own checks on the live site:**
 
- Sent a real message through the contact form and received it by email
- Published the site on GitHub Pages and opened it
- Opened the live website on GitHub Pages and verified that it loaded correctly.
- Tested the navigation and footer links to make sure they opened the correct pages and destinations.
- Checked the project cards and their links to confirm they opened the intended project pages.
- Tested the website on my phone to check its mobile layout and responsiveness.

**Originality and integrity:** the ideas for the innovation features, the
thoughts behind the projects, the colours and the final design decisions are
mine. Commits with AI-assisted code carry an `Assisted-by: Claude (Opus 5.5)`
line.
 
## 6. Usage Log
 
| ID | Tool (model) | Date | Purpose | Files affected | What I changed and how I verified it |
|----|--------------|------|---------|----------------|--------------------------------------|
| C01 | Claude (Opus 5.5) | 2026-11-26 to 2026-11-28 | Whole assignment: code review, ideas, all features (A01–A14 below), explanations in Arabic, debugging, tests, Git / GitHub Pages / Formspree help, documentation drafts | all files in the repo | Rejected several ideas and designs and gave my own (section 2); verified with screenshots and automated checks in the session, and on the live site myself (section 5) |
| A01 | Claude (Opus 5.5) | 2026-11-26 | Clean-up: indentation, name limit 40 → 30, `presentation/` folder | `index.html`, `projects/*.html` | Compared before/after; site unchanged visually |
| A02 | Claude (Opus 5.5) | 2026-11-26 | "Pin maker" craft section | `index.html`, `css/styles.css`, `js/script.js` | **Rejected**: not used in the final site |
| A03 | Claude (Opus 5.5) | 2026-11-27 | First version of "A thought behind this" (button + yellow note) and *What's New* from GitHub; shared cache and fetch helpers; phone header and 320 px fixes | `index.html`, `css/styles.css`, `js/script.js`, `projects/*.html` | Kept What's New and the helpers; **replaced the note design** later (A05); 24 checks |
| A04 | Claude (Opus 5.5) | 2026-11-27 | **My thoughts** translated into English; note fitting on narrow cards and phones | `index.html`, `css/styles.css` | Checked the translation kept my meaning; 24 checks |
| A05 | Claude (Opus 5.5) | 2026-11-27 | **My note design**: pastel colour, peeking edge, hover tilt, window with blurred background | `index.html`, `css/styles.css`, `js/script.js` | Screenshots of each state; 28 checks |
| A06 | Claude (Opus 5.5) | 2026-11-27 | Footer links (my GitHub, LinkedIn, email) | `index.html`, `projects/*.html`, `css/styles.css` | Fixed a typo in my email; links checked |
| A07 | Claude (Opus 5.5) | 2026-11-27 | Contact form sending through Formspree, with error messages and spam trap | `index.html`, `css/styles.css`, `js/script.js` | 11 form checks |
| A08 | Claude (Opus 5.5) | 2026-11-27 | Connected **my Formspree form** | `index.html` | Real message received in my email from the live site |
| A09 | Claude (Opus 5.5) | 2026-11-28 | README draft | `README.md` | Used the AI-generated draft without modifications |
| A10 | Claude (Opus 5.5) | 2026-11-28 | Technical documentation draft | `docs/technical-documentation.md` | Used the AI-generated draft without modifications |
| A11 | Claude (Opus 5.5) | 2026-11-27 | A ready-made Git repository with 8 commits | none | **Rejected**: I made the commits myself |
| A12 | Claude (Opus 5.5) | 2026-11-28 | 8 step folders + a commit guide, so I could commit each feature myself | all site files | Committed each step myself after reviewing it |
| A13 | Claude (Opus 5.5) | 2026-11-28 | Draft of this report | `docs/ai-usage-report.md` | Wrote sections 3, 4 and parts of 5 myself; Reviewed and edited the AI-generated draft, adding my own answers, experiences, and verification details |
| A14 | Claude (Opus 5.5) | 2026-11-26 to 2026-11-28 | Browser test scripts (not in the repo) | none | Run in the AI session after each change |
 
Every artifact folder in the evidence ZIP (`artifacts/A01…A14`) is the output
exactly as the AI produced it at that step, before my own edits.
 
**Presentation:** I plan to use AI to help draft the presentation script. I will review and edit the script to make sure it reflects my own understanding and explanation of the project.
 
## 7. Understanding the Code
 
I can explain in my own words:
 
- [x] Why the project card became an `<article>` with a "stretched" link
- [x] How the hover lift and tilt work (`--note-tilt`, `transform`)
- [x] What `showModal()` gives for free (Escape, focus, `::backdrop`)
- [x] How *What's New* gets the commits, and why only the first line is shown
- [x] What GitHub's rate limit is, and how the cache helps
- [x] How the form is sent to Formspree (`FormData`, `Accept: application/json`)
- [x] What the `_gotcha` spam trap does
- [x] Why `minmax(min(340px, 100%), 1fr)` fixed the small-screen overflow
## 8. Evidence
 
The **AI Evidence ZIP** `202340830-MahaAlsubaie-assignment4-ai-evidence.zip`
is submitted on Blackboard with the repository link. It contains:
 
- `conversations/`: the complete, unedited export of the conversation (C01)
- `artifacts/`: A01–A14, each exactly as the AI produced it
The ZIP and logs are **not** committed to the repository (`.gitignore`).
 
Example commit message from this repository:
 
```
Add 'A thought behind this' notes to the project folders
 
Assisted-by: Claude (Opus 5.5)
```
 
## 9. Declaration
 
> I declare that this report and the attached evidence document all of my AI use in this assignment, with complete and unedited conversations, and that I understand and can explain all the code I submitted. I understand that undeclared AI use or a false declaration will be treated as plagiarism according to KFUPM regulations.
 
**Name:** Maha Alsubaie
**ID:** 202340830
**Date:** 28 November 2026
 
