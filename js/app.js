(function () {
  const header = document.querySelector(".site-header");
  const currentPage = location.pathname.split("/").pop() || "index.html";
  const links = [
    { href: "index.html", label: "Notes" },
    { href: "quiz.html", label: "Topic practice" },
    { href: "exam.html", label: "Exam" }
  ];
  const nav = document.createElement("nav");
  nav.className = "site-nav";
  nav.setAttribute("aria-label", "Main navigation");

  const brand = document.createElement("a");
  brand.className = "site-name";
  brand.href = "index.html";
  brand.textContent = "Aptitude notes";
  nav.append(brand);

  const pageLinks = document.createElement("div");
  pageLinks.className = "site-links";
  links.forEach((item) => {
    const link = document.createElement("a");
    link.href = item.href;
    link.textContent = item.label;
    if (item.href === currentPage || (currentPage === "index.html" && item.href === "index.html")) {
      link.setAttribute("aria-current", "page");
    }
    pageLinks.append(link);
  });
  nav.append(pageLinks);

  const themeButton = document.createElement("button");
  themeButton.type = "button";
  themeButton.className = "theme-toggle";
  nav.append(themeButton);
  header.append(nav);
  const announcer = document.createElement("div");
  announcer.className = "visually-hidden";
  announcer.id = "app-announcer";
  announcer.setAttribute("role", "status");
  announcer.setAttribute("aria-live", "polite");
  announcer.setAttribute("aria-atomic", "true");
  document.body.append(announcer);

  function isDark() {
    const theme = document.documentElement.dataset.theme;
    return theme ? theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function updateThemeButton() {
    const dark = isDark();
    themeButton.textContent = dark ? "Use light theme" : "Use dark theme";
  }

  try {
    const savedTheme = localStorage.getItem("aptitude-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      document.documentElement.dataset.theme = savedTheme;
    }
  } catch (error) {
    console.error("Could not read the saved color theme.", error);
    reportStorageIssue();
  }
  updateThemeButton();
  themeButton.addEventListener("click", () => {
    const nextTheme = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem("aptitude-theme", nextTheme);
    } catch (error) {
      console.error("Could not save the selected color theme.", error);
      reportStorageIssue();
    }
    updateThemeButton();
  });

  const contents = document.querySelector(".contents");
  if (contents) {
    const mobileContents = window.matchMedia("(max-width: 52rem)");
    const syncContents = () => {
      contents.open = !mobileContents.matches;
    };
    syncContents();
    if (typeof mobileContents.addEventListener === "function") {
      mobileContents.addEventListener("change", syncContents);
    } else {
      mobileContents.addListener(syncContents);
    }
  }

  function reportStorageIssue() {
    if (document.body.querySelector(".storage-notice")) return;
    const notice = document.createElement("p");
    notice.className = "storage-notice";
    notice.setAttribute("role", "status");
    notice.textContent = "Browser storage is unavailable. Exam progress and scores may not be saved.";
    document.body.prepend(notice);
  }

  function readStorage(key) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.error("Could not read saved study data.", error);
      reportStorageIssue();
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error("Could not save study data.", error);
      reportStorageIssue();
      return false;
    }
  }

  function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function announce(message) {
    announcer.textContent = "";
    window.setTimeout(() => {
      announcer.textContent = message;
    }, 20);
  }

  function renderQuestion(question, number, selected, revealAnswer, onSelect) {
    const section = createElement("section", "question-panel");
    const heading = createElement("h2", "question-title", `Question ${number}`);
    heading.tabIndex = -1;
    const prompt = createElement("p", "question-prompt", question.q);
    const options = createElement("div", "option-list");
    options.setAttribute("role", "group");
    options.setAttribute("aria-label", "Answer choices");

    question.o.forEach((text, index) => {
      const choice = document.createElement("button");
      choice.type = "button";
      choice.className = "answer-option";
      choice.setAttribute("aria-pressed", String(selected === index));
      if (selected === index) choice.classList.add("is-selected");
      if (revealAnswer && index === question.a) choice.classList.add("is-correct");
      if (revealAnswer && selected === index && index !== question.a) choice.classList.add("is-incorrect");
      choice.append(createElement("span", "option-letter", `${String.fromCharCode(65 + index)}.`));
      choice.append(createElement("span", "option-text", text));
      const markerText = index === question.a ? "Correct answer" : "Your answer";
      const marker = createElement("span", "answer-marker", markerText);
      marker.setAttribute("aria-hidden", "true");
      choice.append(marker);
      if (revealAnswer) choice.disabled = true;
      choice.addEventListener("click", () => onSelect(index));
      options.append(choice);
    });

    const feedback = createElement("div", "question-feedback");
    feedback.setAttribute("aria-label", "Answer feedback");
    feedback.tabIndex = revealAnswer ? 0 : -1;
    if (revealAnswer) {
      const status = selected === null ? "Not answered." : selected === question.a ? "Correct." : "Not correct.";
      feedback.append(createElement("p", "answer-status", status));
      feedback.append(createElement("p", "answer-explanation", question.e));
    }

    section.append(heading, prompt, options, feedback);
    return section;
  }

  window.App = {
    createElement,
    announce,
    readStorage,
    renderQuestion,
    writeStorage,
    reportStorageIssue
  };
})();
