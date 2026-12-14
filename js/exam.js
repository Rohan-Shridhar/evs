(function () {
  const main = document.getElementById("main");
  const EXAM_KEY = "aptitude-exam-progress";
  const SCORES_KEY = "aptitude-exam-scores";
  let state = null;
  let timerId = null;

  function savedExam() {
    const saved = App.readStorage(EXAM_KEY);
    if (!saved || saved.version !== 1 || !Array.isArray(saved.questions) || !saved.questions.length) return null;
    const valid = saved.questions.every((item) =>
      item &&
      QUESTIONS[item.topicId] &&
      Number.isInteger(item.index) &&
      item.index >= 0 &&
      item.index < QUESTIONS[item.topicId].length &&
      (item.picked === null || (Number.isInteger(item.picked) && item.picked >= 0 && item.picked < QUESTIONS[item.topicId][item.index].o.length))
    );
    if (!valid || !Number.isFinite(saved.deadline) || !Number.isInteger(saved.currentIndex)) return null;
    return {
      version: 1,
      questions: saved.questions.map((item) => ({ topicId: item.topicId, index: item.index, picked: item.picked })),
      currentIndex: Math.min(Math.max(saved.currentIndex, 0), saved.questions.length - 1),
      deadline: saved.deadline,
      startedAt: Number.isFinite(saved.startedAt) ? saved.startedAt : Date.now()
    };
  }

  function allQuestionRefs() {
    return TOPICS.flatMap((topic) => QUESTIONS[topic.id].map((question, index) => ({ topicId: topic.id, index })));
  }

  function setup(message) {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
    state = null;
    main.replaceChildren();

    const heading = App.createElement("h1", "", "Exam practice");
    const intro = App.createElement("p", "page-intro", "Choose topics and a question count. The exam allows one minute per question.");
    const form = document.createElement("form");
    form.className = "setup-form";
    form.noValidate = true;

    const fieldset = document.createElement("fieldset");
    fieldset.className = "topic-choices";
    fieldset.append(App.createElement("legend", "", "Topics"));
    const choices = App.createElement("div", "topic-choice-list");
    TOPICS.forEach((topic) => {
      const wrapper = App.createElement("label", "checkbox-label");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.name = "topic";
      checkbox.value = topic.id;
      checkbox.checked = true;
      wrapper.append(checkbox, App.createElement("span", "", topic.name));
      choices.append(wrapper);
    });
    fieldset.append(choices);

    const countField = App.createElement("div", "field-row");
    const countLabel = App.createElement("label", "", "Number of questions");
    const countInput = document.createElement("input");
    countInput.type = "number";
    countInput.id = "question-count";
    countInput.name = "question-count";
    countInput.min = "1";
    countInput.max = String(allQuestionRefs().length);
    countInput.step = "1";
    countInput.value = "20";
    countLabel.append(countInput);
    countField.append(countLabel);

    const notice = App.createElement("p", "notice");
    notice.id = "setup-message";
    notice.setAttribute("role", "status");
    notice.hidden = !message;
    notice.textContent = message || "";

    const startButton = App.createElement("button", "button button-primary", "Start exam");
    startButton.type = "submit";
    form.append(fieldset, countField, notice, startButton);

    const content = App.createElement("section", "setup-content");
    content.append(heading, intro, form);

    const side = App.createElement("aside", "setup-aside");
    side.append(App.createElement("h2", "section-heading", "Saved activity"));
    const saved = savedExam();
    if (saved) {
      const resumeText = App.createElement("p", "", `${saved.questions.length} question exam in progress.`);
      const resumeButton = App.createElement("button", "button button-secondary", "Continue exam");
      resumeButton.type = "button";
      resumeButton.addEventListener("click", () => resume(saved));
      const discardButton = App.createElement("button", "text-button", "Discard saved exam");
      discardButton.type = "button";
      discardButton.addEventListener("click", () => {
        try {
          localStorage.removeItem(EXAM_KEY);
        } catch (error) {
          console.error("Could not remove saved exam progress.", error);
          App.reportStorageIssue();
        }
        setup("Saved exam discarded.");
      });
      side.append(resumeText, resumeButton, discardButton);
    } else {
      side.append(App.createElement("p", "", "No exam is in progress."));
    }
    renderHistory(side);

    const layout = App.createElement("div", "setup-layout");
    layout.append(content, side);
    main.append(layout);

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const selectedTopics = [...form.querySelectorAll('input[name="topic"]:checked')].map((input) => input.value);
      const pool = selectedTopics.flatMap((id) =>
        (QUESTIONS[id] || []).map((question, index) => ({ topicId: id, index }))
      );
      const count = Number(countInput.value);
      if (!selectedTopics.length) {
        showMessage(notice, "Select at least one topic.");
        return;
      }
      if (!Number.isInteger(count) || count < 1) {
        showMessage(notice, "Enter a whole number greater than zero.");
        countInput.focus();
        return;
      }
      if (count > pool.length) {
        showMessage(notice, `There are ${pool.length} available questions in the selected topics.`);
        countInput.focus();
        return;
      }
      begin(shuffle(pool).slice(0, count));
    });
  }

  function showMessage(element, message) {
    element.textContent = message;
    element.hidden = false;
  }

  function renderHistory(container) {
    const scores = App.readStorage(SCORES_KEY);
    if (!Array.isArray(scores) || !scores.length) {
      container.append(App.createElement("p", "history-empty", "Past scores will appear here."));
      return;
    }
    container.append(App.createElement("h2", "section-heading", "Past scores"));
    const list = App.createElement("ol", "score-history");
    scores.slice(0, 5).forEach((score) => {
      if (!score || !Number.isFinite(score.percent) || !Number.isFinite(score.date)) return;
      const row = App.createElement("li", "score-history-row");
      const date = document.createElement("time");
      date.dateTime = new Date(score.date).toISOString();
      date.textContent = new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(score.date);
      row.append(date, App.createElement("span", "", `${score.correct}/${score.total} · ${score.percent}%`));
      list.append(row);
    });
    container.append(list);
  }

  function shuffle(items) {
    const shuffled = [...items];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const other = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
    }
    return shuffled;
  }

  function begin(questionRefs) {
    state = {
      version: 1,
      questions: questionRefs.map((item) => ({ ...item, picked: null })),
      currentIndex: 0,
      startedAt: Date.now(),
      deadline: Date.now() + questionRefs.length * 60 * 1000
    };
    saveState();
    renderExam();
    startTimer();
  }

  function resume(saved) {
    state = saved;
    renderExam();
    startTimer();
  }

  function saveState() {
    if (state) App.writeStorage(EXAM_KEY, state);
  }

  function renderExam(focusHeading) {
    if (!state) return;
    const current = state.questions[state.currentIndex];
    const question = QUESTIONS[current.topicId][current.index];
    const answeredCount = state.questions.filter((item) => item.picked !== null).length;
    const layout = App.createElement("div", "exam-layout");
    const work = App.createElement("section", "exam-work");
    const header = App.createElement("div", "exam-heading");
    const title = App.createElement("h1", "", "Exam");
    const timer = App.createElement("p", "timer-wrap", "Time remaining ");
    const timerValue = App.createElement("time", "timer", formatTime(state.deadline - Date.now()));
    timerValue.id = "exam-timer";
    timerValue.setAttribute("aria-live", "off");
    timer.append(timerValue);
    header.append(title, timer);

    const progress = App.createElement("div", "progress-line");
    progress.append(App.createElement("p", "progress-label", `Question ${state.currentIndex + 1} of ${state.questions.length} · ${answeredCount} answered`));
    const bar = document.createElement("progress");
    bar.max = state.questions.length;
    bar.value = answeredCount;
    bar.setAttribute("aria-label", "Questions answered");
    progress.append(bar);

    const topic = TOPICS.find((item) => item.id === current.topicId);
    const topicLabel = App.createElement("p", "question-topic", topic ? topic.name : "Topic");
    const panel = App.renderQuestion(question, state.currentIndex + 1, current.picked, false, (choice) => {
      current.picked = choice;
      App.announce(`Answer recorded for question ${state.currentIndex + 1}.`);
      saveState();
      renderExam(false);
      const selectedOption = document.querySelectorAll(".answer-option")[choice];
      if (selectedOption) selectedOption.focus();
    });
    const controls = App.createElement("div", "flow-controls");
    const previous = App.createElement("button", "button button-secondary", "Previous");
    previous.type = "button";
    previous.disabled = state.currentIndex === 0;
    previous.addEventListener("click", () => moveTo(state.currentIndex - 1));
    const next = App.createElement("button", "button button-secondary", state.currentIndex === state.questions.length - 1 ? "Review and submit" : "Next");
    next.type = "button";
    next.addEventListener("click", () => {
      if (state.currentIndex === state.questions.length - 1) {
        openConfirmation();
      } else {
        moveTo(state.currentIndex + 1);
      }
    });
    const submit = App.createElement("button", "button button-primary", "Submit exam");
    submit.type = "button";
    submit.addEventListener("click", openConfirmation);
    controls.append(previous, next, submit);
    work.append(header, progress, topicLabel, panel, controls);

    const palette = App.createElement("aside", "question-palette");
    palette.append(App.createElement("h2", "section-heading", "Question palette"));
    const legend = App.createElement("p", "palette-legend", "Answered questions are marked.");
    palette.append(legend);
    const paletteButtons = App.createElement("div", "palette-grid");
    paletteButtons.setAttribute("aria-label", "Choose a question");
    paletteButtons.setAttribute("role", "group");
    state.questions.forEach((item, index) => {
      const button = App.createElement("button", "palette-button", String(index + 1));
      button.type = "button";
      button.classList.toggle("is-answered", item.picked !== null);
      button.classList.toggle("is-current", index === state.currentIndex);
      button.setAttribute("aria-label", `Question ${index + 1}, ${item.picked === null ? "unanswered" : "answered"}`);
      if (index === state.currentIndex) button.setAttribute("aria-current", "step");
      button.addEventListener("click", () => moveTo(index));
      paletteButtons.append(button);
    });
    palette.append(paletteButtons);
    layout.append(work, palette);
    main.replaceChildren(layout);
    if (focusHeading) main.querySelector(".question-title").focus();
  }

  function moveTo(index) {
    if (!state || index < 0 || index >= state.questions.length) return;
    state.currentIndex = index;
    saveState();
    renderExam(true);
  }

  function openConfirmation() {
    if (!state || document.getElementById("submit-dialog")) return;
    const unanswered = state.questions.filter((item) => item.picked === null).length;
    const dialog = document.createElement("dialog");
    dialog.id = "submit-dialog";
    dialog.className = "confirm-dialog";
    dialog.setAttribute("aria-labelledby", "submit-dialog-title");
    const title = App.createElement("h2", "", "Submit this exam?");
    title.id = "submit-dialog-title";
    const detail = App.createElement("p", "", unanswered ? `${unanswered} question${unanswered === 1 ? " is" : "s are"} unanswered. You can still return to the exam.` : "You can still return to the exam.");
    const actions = App.createElement("div", "dialog-actions");
    const cancel = App.createElement("button", "button button-secondary", "Continue exam");
    cancel.type = "button";
    cancel.addEventListener("click", () => dialog.close());
    const confirm = App.createElement("button", "button button-primary", "Submit exam");
    confirm.type = "button";
    confirm.addEventListener("click", () => {
      dialog.close();
      finishExam(false);
    });
    actions.append(cancel, confirm);
    dialog.append(title, detail, actions);
    dialog.addEventListener("close", () => dialog.remove());
    dialog.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        dialog.close();
      }
    });
    main.append(dialog);
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    confirm.focus();
  }

  function startTimer() {
    if (timerId !== null) clearInterval(timerId);
    updateTimer();
    timerId = window.setInterval(updateTimer, 1000);
  }

  function updateTimer() {
    if (!state) return;
    const remaining = state.deadline - Date.now();
    const output = document.getElementById("exam-timer");
    if (output) output.textContent = formatTime(remaining);
    if (remaining <= 0) finishExam(true);
  }

  function formatTime(milliseconds) {
    const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000));
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  function finishExam(timedOut) {
    if (!state) return;
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
    const finishedState = state;
    state = null;
    try {
      localStorage.removeItem(EXAM_KEY);
    } catch (error) {
      console.error("Could not clear saved exam progress.", error);
      App.reportStorageIssue();
    }
    showResults(finishedState, timedOut);
  }

  function showResults(result, timedOut) {
    const correct = result.questions.filter((item) => item.picked === QUESTIONS[item.topicId][item.index].a).length;
    const total = result.questions.length;
    const topicScores = TOPICS.map((topic) => {
      const questions = result.questions.filter((item) => item.topicId === topic.id);
      if (!questions.length) return null;
      const topicCorrect = questions.filter((item) => item.picked === QUESTIONS[item.topicId][item.index].a).length;
      return { id: topic.id, name: topic.name, correct: topicCorrect, total: questions.length };
    }).filter(Boolean);
    const record = {
      date: Date.now(),
      correct,
      total,
      percent: Math.round((100 * correct) / total),
      topics: topicScores
    };
    const previousScores = App.readStorage(SCORES_KEY);
    App.writeStorage(SCORES_KEY, [record].concat(Array.isArray(previousScores) ? previousScores : []).slice(0, 10));

    const heading = App.createElement("h1", "", "Exam results");
    const score = App.createElement("p", "result-score", `Score: ${correct} of ${total} (${record.percent}%)`);
    const status = App.createElement("p", "page-intro", timedOut ? "Time is up. Your answers have been submitted." : "Review the topic scores and answers below.");
    const topicsHeading = App.createElement("h2", "section-heading", "Score by topic");
    const topicList = App.createElement("ul", "topic-scores");
    topicScores.forEach((item) => {
      const row = App.createElement("li", "topic-score-row");
      row.append(App.createElement("span", "", item.name), App.createElement("strong", "", `${item.correct} / ${item.total}`));
      topicList.append(row);
    });
    const reviewHeading = App.createElement("h2", "section-heading", "Answer review");
    const filterLabel = App.createElement("label", "filter-label");
    const filter = document.createElement("input");
    filter.type = "checkbox";
    filter.id = "wrong-only";
    filterLabel.append(filter, App.createElement("span", "", "Show wrong answers only"));
    const reviewList = App.createElement("div", "review-list");
    const reviewItems = result.questions.map((item, index) => {
      const question = QUESTIONS[item.topicId][item.index];
      const wrapper = App.createElement("div", "review-item");
      wrapper.dataset.correct = String(item.picked === question.a);
      wrapper.dataset.answered = String(item.picked !== null);
      const topic = TOPICS.find((candidate) => candidate.id === item.topicId);
      wrapper.append(App.createElement("p", "question-topic", topic ? topic.name : "Topic"));
      wrapper.append(App.renderQuestion(question, index + 1, item.picked, true, function () {}));
      reviewList.append(wrapper);
      return wrapper;
    });
    const noWrong = App.createElement("p", "notice", "There are no wrong answers to show.");
    noWrong.hidden = true;
    filter.addEventListener("change", () => {
      let visible = 0;
      reviewItems.forEach((item) => {
        item.hidden = filter.checked && (item.dataset.correct !== "false" || item.dataset.answered !== "true");
        if (!item.hidden) visible += 1;
      });
      noWrong.hidden = visible !== 0;
    });

    const actions = App.createElement("div", "result-actions");
    const again = App.createElement("button", "button button-primary", "Create another exam");
    again.type = "button";
    again.addEventListener("click", () => setup());
    const notes = document.createElement("a");
    notes.className = "text-link";
    notes.href = "index.html";
    notes.textContent = "Return to notes";
    actions.append(again, notes);

    main.replaceChildren(heading, score, status, topicsHeading, topicList, actions, reviewHeading, filterLabel, noWrong, reviewList);
    main.focus();
  }

  window.addEventListener("beforeunload", saveState);
  setup();
})();
