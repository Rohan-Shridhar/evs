// =========================================================================
// MAIN APPLICATION LOGIC (State, Rendering, Search, Theme & Drill Mode)
// =========================================================================

document.addEventListener("DOMContentLoaded", () => {
  // Combine all syllabus modules
  const ALL_MODULES = [...CORE_MODULES, ...PROJECT_MODULES];

  // Persistent State keys
  const STORAGE_KEY_MASTERED = "rohan_prep_mastered_v1";
  const STORAGE_KEY_THEME = "rohan_prep_theme_v1";

  let state = {
    activeModuleId: ALL_MODULES[0].id,
    mode: "study", // "study" | "flashcards"
    searchQuery: "",
    masteredTopics: new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_MASTERED) || "[]")),
    drillCards: [],
    drillIndex: 0,
    drillFilter: "all"
  };

  // DOM References
  const sidebar = document.getElementById("sidebar");
  const sidebarOverlay = document.getElementById("sidebar-overlay");
  const menuToggle = document.getElementById("menu-toggle");
  const moduleNav = document.getElementById("module-nav");
  const studyView = document.getElementById("study-view");
  const drillView = document.getElementById("drill-view");
  const topBanner = document.getElementById("top-banner");

  const activeModuleBadge = document.getElementById("active-module-badge");
  const activeModuleTitle = document.getElementById("active-module-title");
  const activeModuleDesc = document.getElementById("active-module-desc");

  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search");

  const progressPercent = document.getElementById("progress-percent");
  const progressBarFill = document.getElementById("progress-bar-fill");
  const progressCount = document.getElementById("progress-count");

  // Drill Mode DOM
  const drillModuleFilter = document.getElementById("drill-module-filter");
  const fcCategory = document.getElementById("fc-category");
  const fcCounter = document.getElementById("fc-counter");
  const fcQuestion = document.getElementById("fc-question");
  const fcAnswerBox = document.getElementById("fc-answer-box");
  const fcAnswer = document.getElementById("fc-answer");
  const fcRevealBtn = document.getElementById("fc-reveal");
  const fcPrevBtn = document.getElementById("fc-prev");
  const fcNextBtn = document.getElementById("fc-next");
  const shuffleDrillBtn = document.getElementById("shuffle-drill-btn");

  // -----------------------------------------------------------------------
  // 1. THEME MANAGEMENT
  // -----------------------------------------------------------------------
  const savedTheme = localStorage.getItem(STORAGE_KEY_THEME) || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(STORAGE_KEY_THEME, next);
  }

  document.getElementById("theme-toggle-desktop").addEventListener("click", toggleTheme);
  document.getElementById("theme-toggle-mobile").addEventListener("click", toggleTheme);

  // -----------------------------------------------------------------------
  // 2. MOBILE SIDEBAR DRAWER
  // -----------------------------------------------------------------------
  function openSidebar() {
    sidebar.classList.add("open");
    sidebarOverlay.classList.add("open");
  }

  function closeSidebar() {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("open");
  }

  menuToggle.addEventListener("click", openSidebar);
  sidebarOverlay.addEventListener("click", closeSidebar);

  // -----------------------------------------------------------------------
  // 3. PROGRESS TRACKER
  // -----------------------------------------------------------------------
  function saveMastered() {
    localStorage.setItem(STORAGE_KEY_MASTERED, JSON.stringify([...state.masteredTopics]));
    updateProgressUI();
    renderNav();
  }

  function updateProgressUI() {
    const allTopics = ALL_MODULES.flatMap(m => m.topics);
    const total = allTopics.length;
    const completed = allTopics.filter(t => state.masteredTopics.has(t.id)).length;
    const pct = total === 0 ? 0 : Math.round((completed / total) * 100);

    progressPercent.textContent = `${pct}%`;
    progressBarFill.style.width = `${pct}%`;
    progressCount.textContent = `${completed} / ${total} topics mastered`;
  }

  document.getElementById("reset-progress").addEventListener("click", () => {
    if (confirm("Reset all topic mastery checkboxes?")) {
      state.masteredTopics.clear();
      saveMastered();
      renderStudyView();
    }
  });

  // -----------------------------------------------------------------------
  // 4. SIDEBAR NAVIGATION
  // -----------------------------------------------------------------------
  function renderNav() {
    moduleNav.innerHTML = "";
    ALL_MODULES.forEach((mod, idx) => {
      const completedInMod = mod.topics.filter(t => state.masteredTopics.has(t.id)).length;
      const btn = document.createElement("button");
      btn.className = `nav-item ${mod.id === state.activeModuleId && !state.searchQuery ? "active" : ""}`;
      btn.innerHTML = `
        <span class="nav-item-left">
          <span>${idx + 1}.</span>
          <span class="nav-item-title">${mod.title}</span>
        </span>
        <span class="nav-badge">${completedInMod}/${mod.topics.length}</span>
      `;
      btn.addEventListener("click", () => {
        state.activeModuleId = mod.id;
        state.searchQuery = "";
        searchInput.value = "";
        clearSearchBtn.classList.remove("visible");
        if (state.mode !== "study") switchMode("study");
        renderNav();
        renderStudyView();
        closeSidebar();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      moduleNav.appendChild(btn);
    });
  }

  // -----------------------------------------------------------------------
  // 5. STUDY NOTES VIEW & SEARCH
  // -----------------------------------------------------------------------
  function renderStudyView() {
    studyView.innerHTML = "";
    let topicsToRender = [];

    if (state.searchQuery.trim() !== "") {
      const q = state.searchQuery.toLowerCase();
      activeModuleBadge.textContent = "Global Search";
      activeModuleTitle.textContent = `Results for "${state.searchQuery}"`;
      activeModuleDesc.textContent = "Showing matching topics across all 6 syllabus modules and your projects.";

      ALL_MODULES.forEach(mod => {
        mod.topics.forEach(topic => {
          const haystack = `${topic.title} ${topic.subtitle} ${topic.content}`.toLowerCase();
          if (haystack.includes(q)) {
            topicsToRender.push({ ...topic, moduleTitle: mod.title });
          }
        });
      });
    } else {
      const currentMod = ALL_MODULES.find(m => m.id === state.activeModuleId) || ALL_MODULES[0];
      activeModuleBadge.textContent = currentMod.badge;
      activeModuleTitle.textContent = currentMod.title;
      activeModuleDesc.textContent = currentMod.description;
      topicsToRender = currentMod.topics;
    }

    if (topicsToRender.length === 0) {
      studyView.innerHTML = `
        <div class="topic-card" style="padding: 2rem; text-align: center; color: var(--text-secondary);">
          No matching concepts found. Try searching for <code>React</code>, <code>JWT</code>, <code>ACID</code>, <code>Gridcraft</code>, or <code>Envguard</code>.
        </div>
      `;
      return;
    }

    topicsToRender.forEach((topic, index) => {
      const isMastered = state.masteredTopics.has(topic.id);
      const card = document.createElement("article");
      // Open first card by default, or all cards during search
      const shouldOpen = index === 0 || state.searchQuery.trim() !== "";
      card.className = `topic-card ${isMastered ? "mastered" : ""} ${shouldOpen ? "open" : ""}`;

      const moduleTag = topic.moduleTitle
        ? `<span class="tag-pill" style="margin-bottom:0.25rem;">${topic.moduleTitle}</span>`
        : "";

      card.innerHTML = `
        <div class="topic-header">
          <div class="topic-title-wrap">
            <input type="checkbox" class="mastery-checkbox" ${isMastered ? "checked" : ""} title="Mark topic as mastered" />
            <div>
              ${moduleTag}
              <div class="topic-title">${topic.title}</div>
              <div class="topic-subtitle">${topic.subtitle}</div>
            </div>
          </div>
          <span class="chevron">&#9660;</span>
        </div>
        <div class="topic-body">
          ${topic.content}
        </div>
      `;

      // Toggle accordion on header click (except checkbox)
      const header = card.querySelector(".topic-header");
      const checkbox = card.querySelector(".mastery-checkbox");

      checkbox.addEventListener("click", (e) => {
        e.stopPropagation();
        if (checkbox.checked) {
          state.masteredTopics.add(topic.id);
          card.classList.add("mastered");
        } else {
          state.masteredTopics.delete(topic.id);
          card.classList.remove("mastered");
        }
        saveMastered();
      });

      header.addEventListener("click", () => {
        card.classList.toggle("open");
      });

      // Attach copy buttons inside code blocks
      card.querySelectorAll(".copy-code-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const codeText = btn.closest(".code-wrapper").querySelector("code").innerText;
          navigator.clipboard.writeText(codeText).then(() => {
            btn.textContent = "Copied!";
            setTimeout(() => (btn.textContent = "Copy"), 1500);
          });
        });
      });

      studyView.appendChild(card);
    });
  }

  // Expand / Collapse All
  document.getElementById("expand-all-btn").addEventListener("click", () => {
    document.querySelectorAll(".topic-card").forEach(c => c.classList.add("open"));
  });

  document.getElementById("collapse-all-btn").addEventListener("click", () => {
    document.querySelectorAll(".topic-card").forEach(c => c.classList.remove("open"));
  });

  // Search Input Handlers
  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    clearSearchBtn.classList.toggle("visible", state.searchQuery.length > 0);
    if (state.mode !== "study") switchMode("study");
    renderNav();
    renderStudyView();
  });

  clearSearchBtn.addEventListener("click", () => {
    state.searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.classList.remove("visible");
    renderNav();
    renderStudyView();
  });

  // Keyboard shortcut '/' to focus search
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
    }
  });

  // -----------------------------------------------------------------------
  // 6. MODE SWITCHING & ACTIVE RECALL DRILL MODE
  // -----------------------------------------------------------------------
  function switchMode(newMode) {
    state.mode = newMode;
    document.querySelectorAll(".mode-tab").forEach(tab => {
      tab.classList.toggle("active", tab.dataset.mode === newMode);
    });

    if (newMode === "study") {
      topBanner.classList.remove("hidden");
      studyView.classList.remove("hidden");
      drillView.classList.add("hidden");
    } else {
      topBanner.classList.add("hidden");
      studyView.classList.add("hidden");
      drillView.classList.remove("hidden");
      loadDrillCards();
    }
    closeSidebar();
  }

  document.querySelectorAll(".mode-tab").forEach(tab => {
    tab.addEventListener("click", () => switchMode(tab.dataset.mode));
  });

  // Populate Drill Filter Dropdown
  ALL_MODULES.forEach(mod => {
    const opt = document.createElement("option");
    opt.value = mod.id;
    opt.textContent = mod.title;
    drillModuleFilter.appendChild(opt);
  });

  function loadDrillCards() {
    const filter = drillModuleFilter.value;
    const cards = [];

    ALL_MODULES.forEach(mod => {
      if (filter === "all" || filter === mod.id) {
        mod.topics.forEach(topic => {
          (topic.flashcards || []).forEach(fc => {
            cards.push({
              category: mod.title,
              q: fc.q,
              a: fc.a
            });
          });
        });
      }
    });

    state.drillCards = cards;
    state.drillIndex = 0;
    renderFlashcard();
  }

  function renderFlashcard() {
    if (state.drillCards.length === 0) {
      fcQuestion.textContent = "No questions available for this filter.";
      return;
    }
    const card = state.drillCards[state.drillIndex];
    fcCategory.textContent = card.category;
    fcCounter.textContent = `${state.drillIndex + 1} / ${state.drillCards.length}`;
    fcQuestion.textContent = card.q;
    fcAnswer.textContent = card.a;
    fcAnswerBox.classList.add("hidden");
    fcRevealBtn.textContent = "Reveal Answer";
  }

  fcRevealBtn.addEventListener("click", () => {
    const isHidden = fcAnswerBox.classList.toggle("hidden");
    fcRevealBtn.textContent = isHidden ? "Reveal Answer" : "Hide Answer";
  });

  fcPrevBtn.addEventListener("click", () => {
    if (state.drillCards.length === 0) return;
    state.drillIndex = (state.drillIndex - 1 + state.drillCards.length) % state.drillCards.length;
    renderFlashcard();
  });

  fcNextBtn.addEventListener("click", () => {
    if (state.drillCards.length === 0) return;
    state.drillIndex = (state.drillIndex + 1) % state.drillCards.length;
    renderFlashcard();
  });

  shuffleDrillBtn.addEventListener("click", () => {
    for (let i = state.drillCards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [state.drillCards[i], state.drillCards[j]] = [state.drillCards[j], state.drillCards[i]];
    }
    state.drillIndex = 0;
    renderFlashcard();
  });

  drillModuleFilter.addEventListener("change", loadDrillCards);

  // -----------------------------------------------------------------------
  // INITIALIZE APP
  // -----------------------------------------------------------------------
  updateProgressUI();
  renderNav();
  renderStudyView();
});