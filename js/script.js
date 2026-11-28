/* =========================================================
   Maha Alsubaie — Portfolio Script (Assignment 4)
   Shared by index.html and the project detail pages.

   Each feature lives in its own init function and looks up
   its elements first. If an element is missing (for example
   the contact form on a project page) the function simply
   returns, so one file is safe on every page.
   ========================================================= */

(() => {
  "use strict";

  /* ---------------------------------------------------------
     Shared helpers
     --------------------------------------------------------- */
  const THEME_KEY = "portfolio-theme";
  const NAME_KEY = "portfolio-visitor-name";
  const MAX_NAME_LENGTH = 30;

  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Browser storage can throw (private browsing, blocked site data),
  // so every access goes through safe try/catch wrappers.
  // One factory builds the wrapper for BOTH storages, so the
  // try/catch code is written once instead of twice.
  // getArea is a function because even *reading* window.localStorage
  // can throw when site data is blocked.
  function createSafeStorage(getArea) {
    return {
      get(key) {
        try {
          return getArea().getItem(key);
        } catch {
          return null;
        }
      },
      set(key, value) {
        try {
          getArea().setItem(key, value);
          return true;
        } catch {
          return false;
        }
      },
      remove(key) {
        try {
          getArea().removeItem(key);
        } catch {
          /* nothing to do: the value just stays in the browser */
        }
      },
    };
  }

  const storage = createSafeStorage(() => window.localStorage);        // kept after closing the browser
  const sessionStore = createSafeStorage(() => window.sessionStorage); // cleared when the tab closes

  // Restart a CSS animation that is driven by a class (used for the
  // greeting pop-in and the error shake).
  function replayAnimation(element, className) {
    element.classList.remove(className);
    void element.getBoundingClientRect(); // force a reflow so the browser restarts the animation (also works on SVG)
    element.classList.add(className);
  }

  // A small cache in sessionStorage. Same idea as a web/proxy cache in
  // networking: keep a copy with a timestamp, and treat it as valid only
  // for a limited time (like a TTL). Used by the articles and the updates.
  function createTimedCache(prefix, minutes) {
    const keyFor = (id) => `${prefix}-${id}`;

    return {
      // Returns the saved data (cache HIT) or null (cache MISS).
      read(id) {
        const raw = sessionStore.get(keyFor(id));
        if (!raw) return null; // nothing saved yet

        try {
          const { savedAt, data } = JSON.parse(raw);
          const ageInMinutes = (Date.now() - savedAt) / 60000;
          if (Array.isArray(data) && ageInMinutes < minutes) {
            return data; // fresh and valid
          }
        } catch {
          /* damaged data: treated as a miss below */
        }

        sessionStore.remove(keyFor(id)); // expired or damaged: clean it up
        return null;
      },

      write(id, data) {
        // Storage only holds text, so the object is turned into a JSON string.
        sessionStore.set(keyFor(id), JSON.stringify({ savedAt: Date.now(), data }));
      },
    };
  }

  // Fetches JSON with a time limit. On a bad HTTP status it throws an error
  // that carries the status, so each section can show the right message.
  async function fetchJson(url, timeoutMs) {
    // AbortController lets us cancel the request if it takes too long.
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(url, { signal: controller.signal });

      // fetch() only rejects on network failure, so check the HTTP status too.
      if (!response.ok) {
        const error = new Error(`HTTP ${response.status}`);
        error.status = response.status;
        // GitHub answers 403 (or 429) with "remaining: 0" when its hourly limit is used up.
        error.rateLimited =
          response.status === 429 || response.headers.get("x-ratelimit-remaining") === "0";
        throw error;
      }
      return await response.json();
    } finally {
      clearTimeout(timer); // always stop the timer, success or failure
    }
  }

  /* ---------------------------------------------------------
     1. Scroll reveal animations
        Elements with class "reveal" fade and slide in the first
        time they scroll into view. Children of [data-stagger] get
        an increasing delay so they arrive one after another.
        Runs first so content can never stay hidden by accident.
     --------------------------------------------------------- */
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    document.querySelectorAll("[data-stagger]").forEach((parent) => {
      Array.from(parent.children).forEach((child, index) => {
        child.style.setProperty("--reveal-delay", `${index * 90}ms`);
      });
    });

    // Fallback: no observer support, or the visitor asked for less motion.
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target); // reveal once, then stop watching
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((item) => observer.observe(item));
  }

  /* ---------------------------------------------------------
     2. Dark / light theme toggle (saved in localStorage)
     --------------------------------------------------------- */
  function initTheme() {
    const body = document.body;
    const toggleBtn = document.getElementById("theme-toggle");
    const icon = document.getElementById("theme-icon");

    function applyTheme(theme) {
      const isDark = theme === "dark";
      body.setAttribute("data-theme", isDark ? "dark" : "light");
      if (icon) icon.textContent = isDark ? "☀️" : "🌙";
    }

    const saved = storage.get(THEME_KEY);
    if (saved === "dark" || saved === "light") {
      applyTheme(saved);
    } else {
      const prefersDark =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches;
      applyTheme(prefersDark ? "dark" : "light");
    }

    if (!toggleBtn) return;
    toggleBtn.addEventListener("click", () => {
      const next = body.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      storage.set(THEME_KEY, next);
    });
  }

  /* ---------------------------------------------------------
     3. Smooth scrolling for in-page links
     --------------------------------------------------------- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("href");
        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);
        if (!target) return;

        event.preventDefault();
        target.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      });
    });
  }

  /* ---------------------------------------------------------
     4. Personalised greeting
        - The greeting word depends on the visitor's local time.
        - The visitor can type a name; it is validated, shown in
          the greeting, and remembered in localStorage.
        - "Not you?" forgets the name again.
     --------------------------------------------------------- */
  const GREETINGS = [
    { from: 5, to: 12, text: "Good morning", emoji: "☀️" },
    { from: 12, to: 17, text: "Good afternoon", emoji: "🌤️" },
    { from: 17, to: 22, text: "Good evening", emoji: "🌆" },
  ];
  const NIGHT_GREETING = { text: "Hello", emoji: "🌙" };

  // Letters from any language (so Arabic names work too), spaces,
  // hyphens and apostrophes. No digits or symbols.
  const NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M} '’-]*$/u;

  function getTimeGreeting(date = new Date()) {
    const hour = date.getHours();
    return GREETINGS.find((g) => hour >= g.from && hour < g.to) || NIGHT_GREETING;
  }

  // Returns { name } when valid, or { error } with a friendly message
  // that says what went wrong and what to do next.
  // Shared by the greeting and the contact form; each passes its own
  // message for an empty field.
  function validateName(rawValue, emptyMessage = "Please type your name first, then press “Say hi”.") {
    const name = rawValue.trim().replace(/\s+/g, " ");

    if (!name) {
      return { error: emptyMessage };
    }
    if (name.length > MAX_NAME_LENGTH) {
      return { error: `That name is a little long. Please use ${MAX_NAME_LENGTH} characters or fewer.` };
    }
    if (!NAME_PATTERN.test(name)) {
      return { error: "Names can only contain letters, spaces, hyphens and apostrophes. Please remove any numbers or symbols and try again." };
    }
    return { name };
  }

  function initGreeting() {
    const greetingText = document.getElementById("greeting-text");
    const form = document.getElementById("greeting-form");
    const input = document.getElementById("visitor-name");
    const errorEl = document.getElementById("name-error");
    const note = document.getElementById("greeting-note");
    const noteText = document.getElementById("greeting-note-text");
    const resetBtn = document.getElementById("greeting-reset");

    if (!greetingText || !form || !input || !errorEl || !note || !noteText || !resetBtn) return;

    greetingText.tabIndex = -1; // lets us move keyboard focus here after the name is saved

    function showError(message) {
      errorEl.textContent = message;
      errorEl.hidden = false;
      input.setAttribute("aria-invalid", "true");
      replayAnimation(errorEl, "shake");
    }

    function clearError() {
      errorEl.hidden = true;
      errorEl.textContent = "";
      input.removeAttribute("aria-invalid");
    }

    // Draws the greeting. With a name it hides the form and shows the
    // "Not you?" note; without one it shows the form again.
    function render(name, message, animate) {
      const { text, emoji } = getTimeGreeting();

      greetingText.textContent = "";
      greetingText.append(text);
      if (name) {
        greetingText.append(", ");
        // <bdi> keeps Arabic and English names displaying correctly side by side.
        // textContent (not innerHTML) means whatever was typed can never become markup.
        const nameEl = document.createElement("bdi");
        nameEl.textContent = name;
        greetingText.append(nameEl);
      }
      greetingText.append(` ${emoji}`);

      form.hidden = Boolean(name);
      note.hidden = !name;
      noteText.textContent = message;

      if (animate) replayAnimation(greetingText, "pop-in");
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const result = validateName(input.value);
      if (result.error) {
        showError(result.error);
        input.focus();
        return;
      }

      clearError();
      const saved = storage.set(NAME_KEY, result.name);
      const message = saved
        ? "Nice to meet you!"
        : "Nice to meet you! (Your browser blocked saving, so I'll ask again next visit.)";

      render(result.name, message, true);
      greetingText.focus({ preventScroll: true });
    });

    input.addEventListener("input", clearError);

    resetBtn.addEventListener("click", () => {
      storage.remove(NAME_KEY);
      input.value = "";
      clearError();
      render("", "", true);
      input.focus();
    });

    // First paint: use the saved name if there is a valid one.
    const savedName = storage.get(NAME_KEY);
    const check = savedName ? validateName(savedName) : null;

    if (check && check.name) {
      render(check.name, "Welcome back, nice to see you again.", false);
    } else {
      if (savedName) storage.remove(NAME_KEY); // discard a corrupted or edited value
      render("", "", false);
    }
  }

  /* ---------------------------------------------------------
     5. Project explorer: filter + live search + sort
        Every change runs the same three steps in update():
          1. filter by category   2. search by keywords   3. sort
        A card is shown only if it matches the active category
        AND contains every word typed in the search box.
        The chosen sort order is remembered in localStorage.
     --------------------------------------------------------- */
  const SORT_KEY = "portfolio-project-sort";

  // Dates are stored as "YYYY-MM" (e.g. "2025-06"). In that format,
  // comparing them as text gives the same order as comparing the dates.
  const titleOf = (card) => card.querySelector(".card-title").textContent.trim();
  const SORTERS = {
    newest: (a, b) => b.dataset.date.localeCompare(a.dataset.date),
    oldest: (a, b) => a.dataset.date.localeCompare(b.dataset.date),
    az: (a, b) => titleOf(a).localeCompare(titleOf(b)),
  };

  function initProjectFilter() {
    const grid = document.getElementById("projects-grid");
    const searchInput = document.getElementById("project-search");
    // Only the category buttons inside #projects (the articles section
    // reuses the .filter-btn style for its topic buttons).
    const filterButtons = Array.from(document.querySelectorAll("#projects .filter-btn[data-filter]"));
    const resultsCount = document.getElementById("results-count");
    const emptyState = document.getElementById("no-results");
    const emptyDetail = document.getElementById("no-results-detail");
    const clearBtn = document.getElementById("clear-filters");
    const sortSelect = document.getElementById("project-sort");

    if (!grid || !searchInput || !resultsCount || !emptyState || !emptyDetail || !clearBtn || !sortSelect || !filterButtons.length) {
      return;
    }

    const cards = Array.from(grid.querySelectorAll(".folder-card"));
    // Restore the saved sort, but only if it is still a valid option.
    const savedSort = storage.get(SORT_KEY);
    const state = { category: "all", query: "", sort: savedSort in SORTERS ? savedSort : "newest" };
    sortSelect.value = state.sort;

    // Build each card's searchable text once: title + description + tags.
    const searchText = new Map(
      cards.map((card) => {
        const parts = [
          card.querySelector(".card-title"),
          card.querySelector(".card-desc"),
          ...card.querySelectorAll(".card-tags li"),
        ];
        const text = parts
          .filter(Boolean)
          .map((el) => el.textContent)
          .join(" ")
          .replace(/\s+/g, " ")
          .toLowerCase();
        return [card, text];
      })
    );

    function matches(card) {
      const categories = (card.dataset.category || "").split(" ");
      const inCategory = state.category === "all" || categories.includes(state.category);

      const terms = state.query.toLowerCase().split(/\s+/).filter(Boolean);
      const text = searchText.get(card);

      return inCategory && terms.every((term) => text.includes(term));
    }

    // Explains the empty state in a way that tells the user what to do next.
    function describeEmpty() {
      const query = state.query.trim();
      const activeBtn = filterButtons.find((btn) => btn.classList.contains("is-active"));
      const label = activeBtn ? activeBtn.textContent : "";
      const hasCategory = state.category !== "all";

      if (query && hasCategory) {
        return `Nothing in ${label} matches “${query}”. Try a different keyword, or clear the filters.`;
      }
      if (query) {
        return `Nothing matches “${query}”. Check the spelling or try a different keyword.`;
      }
      return `There are no ${label} projects yet. Pick another category to keep exploring.`;
    }

    function update() {
      let visible = 0;

      // Sort first: append() MOVES existing cards, so the grid takes the new order.
      const sorted = [...cards].sort(SORTERS[state.sort]);
      grid.append(...sorted);

      // Then filter + search decide which cards are shown.
      sorted.forEach((card) => {
        const show = matches(card);
        card.hidden = !show; // a card coming back from display:none replays its entrance animation
        if (show) visible += 1;
      });

      const noun = cards.length === 1 ? "project" : "projects";
      resultsCount.textContent = `Showing ${visible} of ${cards.length} ${noun}`;

      emptyState.hidden = visible > 0;
      if (visible === 0) emptyDetail.textContent = describeEmpty();
    }

    function setCategory(category) {
      state.category = category;
      filterButtons.forEach((btn) => {
        const isActive = (btn.dataset.filter || "all") === category;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });
    }

    searchInput.addEventListener("input", () => {
      state.query = searchInput.value;
      update();
    });

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setCategory(btn.dataset.filter || "all");
        update();
      });
    });

    sortSelect.addEventListener("change", () => {
      state.sort = sortSelect.value;
      storage.set(SORT_KEY, state.sort);
      update();
    });

    clearBtn.addEventListener("click", () => {
      state.query = "";
      searchInput.value = "";
      setCategory("all");
      update();
      searchInput.focus();
    });

    update();
  }

  /* ---------------------------------------------------------
     6. Smart contact form (no backend)
        - Each field has its own rule and its own error line.
        - Errors appear after the visitor leaves a field, then update
          live while they type.
        - The button only "unlocks" when all three fields pass.
          Pressing it early shows every error and focuses the first one.
        - Extras: character counter, "Did you mean …?" for email typos,
          and the name is pre-filled from the greeting.
     --------------------------------------------------------- */
  const CONTACT_EMAIL = "alsubaie.mha@gmail.com"; // shown if sending fails
  const SEND_TIMEOUT_MS = 10000;
  const MESSAGE_MIN = 20;
  const MESSAGE_MAX = 500;
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/; // something@something.xx

  // Common email-domain typos -> the domain the visitor probably meant
  const EMAIL_TYPOS = {
    "gmial.com": "gmail.com",
    "gmai.com": "gmail.com",
    "gamil.com": "gmail.com",
    "gmail.co": "gmail.com",
    "hotmial.com": "hotmail.com",
    "hotmail.co": "hotmail.com",
    "outlok.com": "outlook.com",
    "yaho.com": "yahoo.com",
    "icloud.co": "icloud.com",
    "kfupm.edu": "kfupm.edu.sa",
  };

  function validateEmail(rawValue) {
    const email = rawValue.trim();
    if (!email) {
      return { error: "Please enter your email so I can reply." };
    }
    if (!EMAIL_PATTERN.test(email)) {
      return { error: "That email doesn't look complete. It should look like name@example.com." };
    }
    return { email };
  }

  // Returns the corrected address when the domain is a known typo, otherwise null.
  function suggestEmail(rawValue) {
    const [user, domain] = rawValue.trim().toLowerCase().split("@");
    const fixedDomain = domain && EMAIL_TYPOS[domain];
    return fixedDomain ? `${user}@${fixedDomain}` : null;
  }

  function validateMessage(rawValue) {
    const message = rawValue.trim();
    if (!message) {
      return { error: "Please write a message." };
    }
    if (message.length < MESSAGE_MIN) {
      const missing = MESSAGE_MIN - message.length;
      return { error: `Please write at least ${MESSAGE_MIN} characters (${missing} more to go).` };
    }
    return { message };
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const submitBtn = document.getElementById("contact-submit");
    const formHint = document.getElementById("form-hint");
    const success = document.getElementById("form-success");
    const errorBox = document.getElementById("form-error");
    const successName = document.getElementById("form-success-name");
    const counter = document.getElementById("message-counter");
    const suggestion = document.getElementById("email-suggestion");
    const suggestionBtn = document.getElementById("email-suggestion-btn");

    // One object per field: its input, its error line and its rule.
    const nameField = {
      input: document.getElementById("name"),
      error: document.getElementById("name-field-error"),
      validate: (value) => validateName(value, "Please enter your name."),
      touched: false,
    };
    const emailField = {
      input: document.getElementById("email"),
      error: document.getElementById("email-field-error"),
      validate: validateEmail,
      touched: false,
    };
    const messageField = {
      input: document.getElementById("message"),
      error: document.getElementById("message-field-error"),
      validate: validateMessage,
      touched: false,
    };
    const fields = [nameField, emailField, messageField];

    let hideTimer = null;

    const isValid = (field) => !field.validate(field.input.value).error;

    // Shows (or clears) one field's error. Errors only show once the field
    // is "touched", so visitors aren't told off before they start typing.
    function showFieldError(field) {
      const { error } = field.validate(field.input.value);
      const message = field.touched && error ? error : "";
      field.error.textContent = message;
      field.error.hidden = !message;
      field.input.setAttribute("aria-invalid", String(Boolean(message)));
    }

    // Unlocks the button only when every field passes.
    function updateSubmitState() {
      const allValid = fields.every(isValid);
      submitBtn.setAttribute("aria-disabled", String(!allValid));
      formHint.hidden = allValid;
    }

    function updateCounter() {
      const length = messageField.input.value.length;
      const trimmedLength = messageField.input.value.trim().length;
      counter.textContent = `${length} / ${MESSAGE_MAX}`;
      counter.classList.toggle("is-short", trimmedLength > 0 && trimmedLength < MESSAGE_MIN);
      counter.classList.toggle("is-near-limit", length >= MESSAGE_MAX - 50);
    }

    // Only suggest a fix when the address is otherwise valid.
    function updateSuggestion() {
      const fixed = isValid(emailField) ? suggestEmail(emailField.input.value) : null;
      suggestion.hidden = !fixed;
      suggestionBtn.textContent = fixed || "";
    }

    // Pre-fill the name the visitor already gave in the greeting.
    function prefillName() {
      const savedName = storage.get(NAME_KEY);
      if (savedName && !nameField.input.value) nameField.input.value = savedName;
    }

    fields.forEach((field) => {
      // Leaving a field that has something in it marks it as "touched".
      field.input.addEventListener("blur", () => {
        if (field.input.value.trim()) field.touched = true;
        showFieldError(field);
      });

      field.input.addEventListener("input", () => {
        showFieldError(field); // live, but only for touched fields
        updateSubmitState();
        if (field === emailField) updateSuggestion();
        if (field === messageField) updateCounter();
      });
    });

    suggestionBtn.addEventListener("click", () => {
      emailField.input.value = suggestionBtn.textContent;
      updateSuggestion();
      showFieldError(emailField);
      updateSubmitState();
      emailField.input.focus();
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (form.dataset.sending) return; // ignore double clicks while "sending"

      // Step 1: check every field and show all errors at once.
      fields.forEach((field) => {
        field.touched = true;
        showFieldError(field);
      });

      // Step 2: if anything is wrong, take the visitor straight to it.
      const firstInvalid = fields.find((field) => !isValid(field));
      if (firstInvalid) {
        firstInvalid.input.focus();
        replayAnimation(submitBtn, "shake");
        return;
      }

      // Step 3: all good. Send it to Formspree, which emails it to me.
      sendMessage(nameField.validate(nameField.input.value).name);
    });

    // Puts the form back to its starting state after a successful send.
    function resetForm() {
      form.reset();
      fields.forEach((field) => {
        field.touched = false;
        showFieldError(field);
      });
      prefillName();
      updateCounter();
      updateSuggestion();
      updateSubmitState();
    }

    function setSending(isSending) {
      if (isSending) form.dataset.sending = "true";
      else delete form.dataset.sending;
      submitBtn.textContent = isSending ? "Sending…" : "Send Message";
      if (isSending) submitBtn.setAttribute("aria-busy", "true");
      else submitBtn.removeAttribute("aria-busy");
    }

    async function sendMessage(name) {
      errorBox.hidden = true;
      success.hidden = true;

      // The form address still has the placeholder: say so instead of failing silently.
      if (form.action.includes("FORM_ID")) {
        showSendError("The form isn't connected yet.");
        return;
      }
      if (!navigator.onLine) {
        showSendError("You're offline. Connect to the internet and press Send again.");
        return;
      }

      setSending(true);
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), SEND_TIMEOUT_MS);

      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form), // name, email, message + the hidden fields
          headers: { Accept: "application/json" }, // ask Formspree for JSON instead of its own page
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        // Sent: reset the form and thank the visitor by first name.
        resetForm();
        successName.textContent = `, ${name.split(" ")[0]}`;
        success.hidden = false;
        replayAnimation(success, "pop-in");
        clearTimeout(hideTimer); // avoid an older timer hiding a newer message
        hideTimer = setTimeout(() => {
          success.hidden = true;
        }, 6000);
      } catch (error) {
        // Keep what they typed, so nothing is lost.
        showSendError(
          error.name === "AbortError"
            ? "Sending is taking too long. Please try again."
            : "Your message couldn't be sent. Please try again in a moment."
        );
      } finally {
        clearTimeout(timer);
        setSending(false);
      }
    }

    // Shows a sending problem, with my email address as a backup.
    function showSendError(message) {
      errorBox.textContent = `${message} You can also email me at `;
      const mail = createElement("a", "", CONTACT_EMAIL);
      mail.href = `mailto:${CONTACT_EMAIL}`;
      errorBox.append(mail, ".");
      errorBox.hidden = false;
      replayAnimation(errorBox, "pop-in");
    }

    prefillName();
    updateCounter();
    updateSubmitState();
  }

  /* ---------------------------------------------------------
     7. Programming articles (DEV.to API)
        Flow: choose topic -> use cache if fresh -> otherwise fetch
        -> show cards, or show a friendly error with "Try again".
     --------------------------------------------------------- */
  const ARTICLE_TAG_KEY = "portfolio-article-tag"; // remembered topic (localStorage)
  const ARTICLE_COUNT = 6;                          // how many articles to show
  const ARTICLE_CACHE_MINUTES = 10;                 // reuse a result for 10 minutes
  const ARTICLE_TIMEOUT_MS = 8000;                  // give up after 8 seconds

  // --- 7a. Session cache: avoids calling the API again for the same topic ---
  const articleCache = createTimedCache("portfolio-articles", ARTICLE_CACHE_MINUTES);

  // --- 7b. Fetch from the API and keep only the fields we use ---
  async function fetchArticles(tag) {
    const url = `https://dev.to/api/articles?tag=${encodeURIComponent(tag)}&per_page=${ARTICLE_COUNT}`;
    const data = await fetchJson(url, ARTICLE_TIMEOUT_MS);
    if (!Array.isArray(data)) throw new Error("Unexpected response format");

    return data.map((item) => ({
      title: item.title,
      description: item.description || "",
      url: item.url,
      image: item.cover_image || item.social_image || "",
      minutes: item.reading_time_minutes || 1,
      date: item.readable_publish_date || "",
      author: item.user?.name || "DEV community",
    }));
  }

  // --- 7c. Build one card with DOM methods ---
  // textContent (not innerHTML) means text from the API can never
  // run as HTML or script on my page.
  function createElement(tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  }

  function createArticleCard(article) {
    const card = createElement("a", "article-card");
    card.href = article.url;
    card.target = "_blank";
    card.rel = "noopener noreferrer"; // safe way to open an external link in a new tab

    if (article.image) {
      const img = createElement("img", "article-image");
      img.src = article.image;
      img.alt = ""; // decorative: the title below already describes the article
      img.loading = "lazy";
      img.decoding = "async";
      img.width = 1000; // DEV.to covers are 1000x420; this reserves space and stops layout jumps
      img.height = 420;
      card.append(img);
    }

    const body = createElement("div", "article-body");
    const meta = [article.author, article.date, `${article.minutes} min read`].filter(Boolean).join(" · ");
    body.append(
      createElement("h3", "article-title", article.title),
      createElement("p", "article-desc", article.description),
      createElement("p", "article-meta", meta)
    );
    card.append(body);
    return card;
  }

  // --- 7d. Wire up the section ---
  function initArticles() {
    const section = document.getElementById("articles");
    const grid = document.getElementById("articles-grid");
    if (!section || !grid) return; // not on this page (e.g. project detail pages)

    const loading = document.getElementById("articles-loading");
    const errorBox = document.getElementById("articles-error");
    const errorTitle = document.getElementById("articles-error-title");
    const errorText = document.getElementById("articles-error-text");
    const retryBtn = document.getElementById("articles-retry");
    const status = document.getElementById("articles-status");
    const tagButtons = section.querySelectorAll("[data-tag]");
    const validTags = Array.from(tagButtons, (btn) => btn.dataset.tag);

    // Restore the saved topic, but only if it is still one of the buttons.
    let currentTag = storage.get(ARTICLE_TAG_KEY);
    if (!validTags.includes(currentTag)) currentTag = validTags[0];

    // Each load gets a number. If the visitor clicks topics quickly, an older
    // (slower) response is ignored so it can't replace the newer one.
    let latestRequest = 0;

    // Only one of the three states is visible at a time.
    function showState(state) {
      loading.hidden = state !== "loading";
      grid.hidden = state !== "ready";
      errorBox.hidden = state !== "error";
    }

    function highlightTag(tag) {
      tagButtons.forEach((btn) => {
        const isActive = btn.dataset.tag === tag;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });
    }

    function showError(title, message, canRetry) {
      errorTitle.textContent = title;
      errorText.textContent = message;
      retryBtn.hidden = !canRetry;
      status.textContent = "";
      showState("error");
    }

    function render(articles) {
      if (articles.length === 0) {
        showError("No articles yet", "There are no recent articles for this topic. Try another one.", false);
        return;
      }
      grid.replaceChildren(...articles.map(createArticleCard));
      status.textContent = `Showing ${articles.length} articles on #${currentTag}`;
      showState("ready");
    }

    async function load(tag) {
      const requestId = ++latestRequest;
      currentTag = tag;
      storage.set(ARTICLE_TAG_KEY, tag);
      highlightTag(tag);

      // Step 1: fresh cached copy? Use it, no network needed.
      const cached = articleCache.read(tag);
      if (cached) {
        render(cached);
        return;
      }

      // Step 2: offline? Say so clearly instead of waiting for a timeout.
      if (!navigator.onLine) {
        showError("You're offline", "Connect to the internet, then press Try again.", true);
        return;
      }

      // Step 3: fetch from the API.
      showState("loading");
      status.textContent = "Loading articles…";

      try {
        const articles = await fetchArticles(tag);
        if (requestId !== latestRequest) return; // a newer click already took over
        articleCache.write(tag, articles);
        render(articles);
      } catch (error) {
        if (requestId !== latestRequest) return;
        const tookTooLong = error.name === "AbortError";
        showError(
          "Couldn't load articles",
          tookTooLong
            ? "The article service is taking too long to answer. Please try again."
            : "The article service didn't respond. Check your connection and try again.",
          true
        );
      }
    }

    tagButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.tag !== currentTag || grid.hidden) load(btn.dataset.tag);
      });
    });
    retryBtn.addEventListener("click", () => load(currentTag));

    highlightTag(currentTag);

    // Performance: don't call the API until the visitor scrolls near the section.
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          if (entries[0].isIntersecting) {
            obs.disconnect(); // load once, then stop watching
            load(currentTag);
          }
        },
        { rootMargin: "300px" } // start a little before it's on screen
      );
      observer.observe(section);
    } else {
      load(currentTag); // very old browsers: just load straight away
    }
  }

  /* ---------------------------------------------------------
     8. "A thought behind this" notes on the project folders
        A note peeks out of each folder. Clicking it opens the
        full note as a window (<dialog>) over a blurred page.
        The browser's showModal() gives us for free: Escape to
        close, keyboard focus kept inside, and the ::backdrop.
     --------------------------------------------------------- */
  function initThoughts() {
    document.querySelectorAll(".pc-peek").forEach((peek) => {
      const dialog = document.getElementById(peek.getAttribute("aria-controls"));
      if (!dialog || typeof dialog.showModal !== "function") {
        peek.hidden = true; // very old browser: hide the note instead of a button that does nothing
        return;
      }

      peek.addEventListener("click", () => dialog.showModal());

      dialog.querySelector(".thought-close")?.addEventListener("click", () => dialog.close());

      // A click on the blurred area around the note closes it. The click lands on
      // the <dialog> itself only outside its content box (that area is the backdrop).
      dialog.addEventListener("click", (event) => {
        if (event.target !== dialog) return;
        const box = dialog.getBoundingClientRect();
        const inside =
          event.clientX >= box.left && event.clientX <= box.right &&
          event.clientY >= box.top && event.clientY <= box.bottom;
        if (!inside) dialog.close();
      });

      // Send keyboard focus back to the note that opened the window.
      dialog.addEventListener("close", () => peek.focus({ preventScroll: true }));
    });
  }

  /* ---------------------------------------------------------
     9. What's new in my folder (GitHub API)
        Reads the latest commits of this site's repository, so the
        list updates itself every time I push a change.
        Flow: cache -> offline check -> fetch -> rows or a message.
     --------------------------------------------------------- */
  const UPDATES_COUNT = 5;          // how many updates to show
  const UPDATES_CACHE_MINUTES = 15; // GitHub allows 60 requests an hour without a key
  const UPDATES_TIMEOUT_MS = 8000;

  const updatesCache = createTimedCache("portfolio-updates", UPDATES_CACHE_MINUTES);

  // "2 days ago", "yesterday", "3 weeks ago"... in the visitor's words.
  function timeAgo(date, now = new Date()) {
    const seconds = Math.round((date - now) / 1000); // negative = in the past
    const units = [
      ["year", 31536000],
      ["month", 2592000],
      ["week", 604800],
      ["day", 86400],
      ["hour", 3600],
      ["minute", 60],
    ];
    const formatter = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

    for (const [unit, size] of units) {
      if (Math.abs(seconds) >= size) return formatter.format(Math.round(seconds / size), unit);
    }
    return "just now";
  }

  // Keeps only what the list needs, and skips automatic "Merge ..." commits.
  async function fetchUpdates(repo) {
    // Ask for a few extra in case some are merge commits.
    const url = `https://api.github.com/repos/${repo}/commits?per_page=${UPDATES_COUNT + 5}`;
    const data = await fetchJson(url, UPDATES_TIMEOUT_MS);
    if (!Array.isArray(data)) throw new Error("Unexpected response format");

    return data
      .map((item) => ({
        // Only the first line: the details and the "Assisted-by" line stay on GitHub.
        message: (item.commit?.message || "").split("\n")[0].trim(),
        date: item.commit?.author?.date || "",
        url: item.html_url || "",
      }))
      .filter((update) => update.message && update.date && !update.message.startsWith("Merge "))
      .slice(0, UPDATES_COUNT);
  }

  function createUpdateRow(update) {
    const row = createElement("li", "update-row");
    const link = createElement("a", "update-link");
    link.href = update.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const date = new Date(update.date);
    const time = createElement("time", "update-time", timeAgo(date));
    time.dateTime = update.date;
    time.title = date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

    link.append(createElement("span", "update-message", update.message), time);
    row.append(link);
    return row;
  }

  function initUpdates() {
    const section = document.getElementById("updates");
    const list = document.getElementById("updates-list");
    if (!section || !list) return; // not on this page

    const repo = section.dataset.repo || "";
    const loading = document.getElementById("updates-loading");
    const errorBox = document.getElementById("updates-error");
    const errorText = document.getElementById("updates-error-text");
    const retryBtn = document.getElementById("updates-retry");
    const status = document.getElementById("updates-status");

    function showState(state) {
      loading.hidden = state !== "loading";
      list.hidden = state !== "ready";
      errorBox.hidden = state !== "error";
    }

    function showError(message, canRetry) {
      errorText.textContent = message;
      retryBtn.hidden = !canRetry;
      status.textContent = "";
      showState("error");
    }

    function render(updates) {
      if (updates.length === 0) {
        showError("Nothing new yet. Check back soon!", false);
        return;
      }
      list.replaceChildren(...updates.map(createUpdateRow));
      status.textContent = `Last updated ${timeAgo(new Date(updates[0].date))}`;
      showState("ready");
    }

    async function load() {
      // A wrong repo name in the HTML would only ever fail, so check it first.
      if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) {
        showError("The updates list isn't set up yet.", false);
        return;
      }

      const cached = updatesCache.read(repo);
      if (cached) {
        render(cached);
        return;
      }

      if (!navigator.onLine) {
        showError("You're offline. Connect to the internet, then press Try again.", true);
        return;
      }

      showState("loading");
      status.textContent = "Checking GitHub…";

      try {
        const updates = await fetchUpdates(repo);
        updatesCache.write(repo, updates);
        render(updates);
      } catch (error) {
        if (error.status === 409) {
          // GitHub answers 409 when the repository has no commits yet.
          showError("Nothing new yet. Check back soon!", false);
          return;
        }
        let message = "GitHub didn't respond. Check your connection and try again.";
        if (error.name === "AbortError") message = "GitHub is taking too long to answer. Please try again.";
        else if (error.rateLimited) message = "GitHub needs a short break (too many visits this hour). Please try again later.";
        else if (error.status === 404) message = "I couldn't find this site's repository on GitHub.";
        showError(message, error.status !== 404);
      }
    }

    retryBtn.addEventListener("click", load);

    // Performance: only call GitHub when the visitor scrolls near the section.
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          if (entries[0].isIntersecting) {
            obs.disconnect();
            load();
          }
        },
        { rootMargin: "300px" }
      );
      observer.observe(section);
    } else {
      load();
    }
  }

  /* ---------------------------------------------------------
     Start everything
     --------------------------------------------------------- */
  initScrollReveal();
  initTheme();
  initSmoothScroll();
  initGreeting();
  initProjectFilter();
  initContactForm();
  initArticles();
  initThoughts();
  initUpdates();
})();
