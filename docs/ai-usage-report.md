# AI Usage Report

**Project:** 202340830-MahaAlsubaie-assignment3
**Author:** Maha Alsubaie (202340830)

## 1. Tools Used & Use Cases

| Tool | Model | How I used it |
|---|---|---|
| Claude (Anthropic) | Claude Opus 5.5 | Reviewing my plan against the assignment, generating and refactoring code, explaining code (in Arabic when I needed it), showing design options as screenshots before I chose, finding and fixing bugs, browser tests, Lighthouse, and drafting this documentation |


How I used it, by type of work:

- **Planning:** I wrote my own feature plan (API articles, project explorer,
  smart form, LocalStorage, performance). Claude checked it against my real
  Assignment 2 code and the brief, and pointed out what was already done, what
  was missing (sorting, a real custom form check, a timer) and problems in my
  repo (README file name with a trailing space, empty `.gitignore`).
- **Code generation:** the articles feature, the cache, the smart form, the
  sort, and the CSS for the new cards, buttons and palette.
- **Design suggestions:** for every visual change Claude rendered 2–3 options
  on my real page so I could compare and choose (hero folders, dark-mode
  colours, glass buttons, project cards).
- **Explanations:** step-by-step explanations of each code block, including
  connecting the cache to what I learned about web caching and TTL in my
  networking course.
- **Debugging and testing:** browser tests after every change; 10 bugs found
  and fixed (listed in `technical-documentation.md`, section 12).
- **Documentation:** first drafts of `README.md`, `technical-documentation.md`
  and this report.

## 2. My Decisions and Modifications

These were my choices, not the AI's defaults:

| Step | What the AI offered | What I decided |
|---|---|---|
| Features | Five feature ideas, including a "tools" section | Kept API, explorer, smart form, state and performance; **dropped** the tools idea after thinking about it |
| Cache code | Offered to remove the cache if it was too complex for me | Kept it, asked to understand it and to **improve its quality** (led to the storage factory) |
| Hero decoration | 3 options | Chose the **stacked folders** with ideas / projects / progress |
| Dark-mode folders | First version looked muddy to me | **Rejected it**, chose option 1 of 3 new options |
| Buttons | Suggested gradient tinted glass | Asked for a **glass effect**, then asked for **no gradient** and the same style on **filter buttons** for consistency |
| Project cards | Two layouts (folder / stacked list) | My idea: **folder on laptop, stacked cards on phone** |
| Colours | — | **I supplied the colour palette** |
| Images | Striped placeholder images | **I supplied my own project images** (twice) |
| Evidence | — | Planned to keep only the last artifact; after Claude pointed to the brief, I am submitting **all** of them |



## 3. Benefits & Challenges

Using AI made the process faster because it helped me generate code and explore different implementation options. However, it was sometimes difficult to follow large amounts of new code and decide which suggestions were actually suitable for my project. Some outputs also needed adjustments because they did not work as expected the first time. I had to review the code, test the features myself, and make sure everything worked correctly and matched the assignment requirements.

## 4. Learning Outcomes

I learned how to fetch data from an API and display it on the website. I also learned how to organize code and reduce repetition by reusing functions. Another thing I learned was how to fix CSS issues and adjust the layout to make the website look better. I also gained experience in handling errors and checking data before using it. Finally, I learned some ways to improve website performance and make pages load faster.

## 5. Responsible Use

**Manual testing:** I personally tested the real articles and website functionality in Chrome, Firefox, and Safari. I also tested the website on my phone to verify responsiveness and usability across different screen sizes.

**Verified:** Claude assisted in creating and running 68 automated browser checks (5 test scripts) and Lighthouse tests, achieving scores of 100 / 100 / 100 / 100. I personally tested the real articles and website functionality using Chrome, Firefox, and Safari, and checked the website on my phone to verify responsiveness and usability. All automated tests were re-run after every change.


## 6. Usage Log

| ID | Tool (model) | Date | Purpose | Files affected | What I changed and how I verified it |
|----|--------------|------|---------|----------------|--------------------------------------|
| C01 | Claude (Opus 5.5) | 2026-11-21 | Whole assignment: plan review, all features (A01–A14 below), explanations in Arabic, design options, debugging, tests, Lighthouse, documentation drafts, help with Git and the evidence ZIP | all files in the repo | Chose between options and rejected some (section 2); verified with screenshots, 68 automated checks and Lighthouse in the session. Personally tested the real articles and website functionality using Chrome, and Safari. Also tested the website on  phone view to verify responsive design and usability across screen sizes.
| A01 | Claude (Opus 5.5) | 2026-11-21 | Repo clean-up, `--error` fix, DEV.to articles section | `index.html`, `css/styles.css`, `js/script.js`, `.gitignore`, `README.md` | Read the step-by-step explanation; 22 checks passed |
| A02 | Claude (Opus 5.5) | 2026-11-21 | Storage factory + `articleCache` (my request: understand it and raise quality) | `js/script.js` | 8 cache checks (expired, damaged, blocked storage) |
| A03 | Claude (Opus 5.5) | 2026-11-21 | Hero folder stack (my choice of 3), label alignment, overlap fix | `index.html`, `css/styles.css` | Measured gap to text at 7 screen widths |
| A04 | Claude (Opus 5.5) | 2026-11-21 | Dark-mode folder colours (I rejected the first version) | `css/styles.css` | Screenshots in both themes |
| A05 | Claude (Opus 5.5) | 2026-11-21 | Glass buttons + hero glow (my idea, option 3 of 3) | `css/styles.css` | Focus ring with Tab key, contrast, no hard edge |
| A06 | Claude (Opus 5.5) | 2026-11-21 | Solid glass on all buttons and filters (my request); fixed Bug 1 | `css/styles.css`, `js/script.js` | New test: sections independent (5 checks) |
| A07 | Claude (Opus 5.5) | 2026-11-21 | Applied **my colour palette** site-wide | `css/styles.css`, `index.html`, `projects/*.html` | Contrast measured; before/after screenshots |
| A08 | Claude (Opus 5.5) | 2026-11-21 | Folder cards (laptop) / stacked cards (phone) — my idea; my first images as WebP | `index.html`, `css/styles.css`, `projects/*.html`, `assets/images/` | Search/filter still work (14 checks); 3 screen sizes |
| A09 | Claude (Opus 5.5) | 2026-11-21 | Replaced project images with **my new images** | `assets/images/`, `index.html`, `projects/*.html` | Images load on all pages |
| A10 | Claude (Opus 5.5) | 2026-11-21 | Requirement check; favicon; Lighthouse | `assets/images/favicon.svg`, all pages | Lighthouse 100 ×4 on mobile and desktop |
| A11 | Claude (Opus 5.5) | 2026-11-21 | Smart contact form | `index.html`, `css/styles.css`, `js/script.js` | 22 form checks |
| A12 | Claude (Opus 5.5) | 2026-11-21 | Project sort + dates | `index.html`, `css/styles.css`, `js/script.js` | 11 sort checks |
| A13 | Claude (Opus 5.5) | 2026-11-21 | Documentation drafts; lone-card width fix (Bug 6) | `README.md`, `docs/*.md`, `css/styles.css` 
| A14 | Claude (Opus 5.5) | 2026-11-21 | Browser test scripts (not in the repo) | none | Run in the AI session after each change |

Every artifact folder in the evidence ZIP (`artifacts/A01…A14`) is the code
exactly as the AI produced it at that step, before my own edits.

## 7. Understanding the Code

I can explain in my own words:

- [ ] How `fetch` + `async/await` load the articles, and why `response.ok` is checked
- [ ] What `AbortController` does and why the timeout has its own message
- [ ] Why `latestRequest` stops an old response from replacing a newer one
- [ ] How the article cache works (`savedAt`, 10-minute TTL, deleting expired data)
- [ ] Why cards are built with `textContent` and not `innerHTML`
- [ ] What `createSafeStorage` returns and why `getArea` is a function
- [ ] How `update()` sorts, filters and searches in one place
- [ ] Why `"2025-06"` dates can be compared as text, and why `append` reorders cards
- [ ] Why the selector is `#projects .filter-btn[data-filter]` (Bug 1)
- [ ] How each form field is an object, and what `touched` is for
- [ ] `aria-disabled` vs `disabled`
- [ ] How the email-typo suggestion works
- [ ] How the CSS variables switch between light and dark mode
- [ ] How the glass effect is built (tint, border, `inset` shine, `backdrop-filter`)
- [ ] Why the flap uses a `%` margin, and what margin collapsing is (Bug 4)
- [ ] How one HTML card becomes two layouts with a media query

## 8. Evidence

The **AI Evidence ZIP** `202340830-MahaAlsubaie-assignment3-ai-evidence.zip`
is submitted on Blackboard with the repository link. It contains:

- `conversations/`: the complete, unedited export of the conversation (C01)
- `artifacts/`: A01–A14, each with a `README.md` index

The ZIP and logs are **not** committed to the repository (`.gitignore`).

Example commit message:

```
Add smart contact form with per-field validation

Assisted-by: Claude (Opus 5.5)
```

## 9. Declaration

> I declare that this report and the attached evidence document all of my AI use in this assignment, with complete and unedited conversations, and that I understand and can explain all the code I submitted. I understand that undeclared AI use or a false declaration will be treated as plagiarism according to KFUPM regulations.

**Name:** Maha Alsubaie
**ID:** 202340830
**Date:** 21 - Nov
