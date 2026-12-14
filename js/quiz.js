(function () {
  const main = document.getElementById("main");
  const topicId = new URLSearchParams(location.search).get("t");
  const topic = TOPICS.find((item) => item.id === topicId);

  function showTopics(message) {
    document.title = "Topic practice | General aptitude";
    main.replaceChildren();
    const heading = App.createElement("h1", "", "Topic practice");
    const intro = App.createElement("p", "page-intro", "Choose a topic to work through its questions one at a time.");
    main.append(heading, intro);
    if (message) main.append(App.createElement("p", "notice", message));

    const list = App.createElement("ul", "topic-list");
    TOPICS.forEach((item) => {
      const row = App.createElement("li", "topic-row");
      const link = document.createElement("a");
      link.href = `quiz.html?t=${encodeURIComponent(item.id)}`;
      link.textContent = item.name;
      const count = App.createElement("span", "topic-count", `${QUESTIONS[item.id].length} questions`);
      row.append(link, count);
      list.append(row);
    });
    main.append(list);
  }

  if (!topic || !Array.isArray(QUESTIONS[topic.id])) {
    showTopics(topicId ? "That topic is not available. Choose one from the list." : "");
    return;
  }

  document.title = `${topic.name} practice | General aptitude`;
  const questions = QUESTIONS[topic.id];
  const answers = questions.map(() => null);
  let currentIndex = 0;
  let showingResults = false;

  function answerCurrent(choice) {
    if (answers[currentIndex] !== null) return;
    const question = questions[currentIndex];
    answers[currentIndex] = choice;
    App.announce(`${choice === question.a ? "Correct." : "Not correct."} ${question.e}`);
    showQuestion(false);
    document.getElementById("next-question").focus();
  }

  function showQuestion(focusHeading) {
    main.replaceChildren();
    const heading = App.createElement("h1", "", topic.name);
    const intro = App.createElement("p", "page-intro", "Select an answer to see the explanation. Use 1–4 to answer and Enter to move on.");
    const progressLine = App.createElement("div", "progress-line");
    const progressText = App.createElement("p", "progress-label", `Question ${currentIndex + 1} of ${questions.length} · ${answers.filter((value) => value !== null).length} answered`);
    const progress = document.createElement("progress");
    progress.max = questions.length;
    progress.value = currentIndex + 1;
    progress.setAttribute("aria-label", "Quiz progress");
    progressLine.append(progressText, progress);

    const selected = answers[currentIndex];
    const panel = App.renderQuestion(questions[currentIndex], currentIndex + 1, selected, selected !== null, answerCurrent);

    const controls = App.createElement("div", "flow-controls");
    const previous = App.createElement("button", "button button-secondary", "Previous");
    previous.type = "button";
    previous.disabled = currentIndex === 0;
    previous.addEventListener("click", () => {
      currentIndex -= 1;
      showQuestion(true);
    });

    const next = App.createElement("button", "button button-primary", currentIndex === questions.length - 1 ? "Finish topic" : "Next");
    next.type = "button";
    next.id = "next-question";
    next.disabled = selected === null;
    next.addEventListener("click", () => {
      if (selected === null) return;
      if (currentIndex === questions.length - 1) {
        showResults();
      } else {
        currentIndex += 1;
        showQuestion(true);
      }
    });

    controls.append(previous, next);
    main.append(heading, intro, progressLine, panel, controls);
    if (focusHeading) main.querySelector(".question-title").focus();
  }

  function showResults() {
    showingResults = true;
    const correct = answers.filter((answer, index) => answer === questions[index].a).length;
    main.replaceChildren();
    const heading = App.createElement("h1", "", `${topic.name} complete`);
    const score = App.createElement("p", "result-score", `Score: ${correct} of ${questions.length}`);
    const actions = App.createElement("p", "result-actions");
    const retake = document.createElement("a");
    retake.className = "text-link";
    retake.href = `quiz.html?t=${encodeURIComponent(topic.id)}`;
    retake.textContent = "Practice this topic again";
    const allTopics = document.createElement("a");
    allTopics.className = "text-link";
    allTopics.href = "quiz.html";
    allTopics.textContent = "Choose another topic";
    actions.append(retake, allTopics);
    const reviewHeading = App.createElement("h2", "section-heading", "Answer review");
    main.append(heading, score, actions, reviewHeading);

    questions.forEach((question, index) => {
      main.append(App.renderQuestion(question, index + 1, answers[index], true, function () {}));
    });
    main.focus();
  }

  document.addEventListener("keydown", (event) => {
    if (showingResults) return;
    const target = event.target;
    if (event.key >= "1" && event.key <= "4" && answers[currentIndex] === null) {
      const choiceIndex = Number(event.key) - 1;
      if (choiceIndex < questions[currentIndex].o.length) {
        event.preventDefault();
        answerCurrent(choiceIndex);
      }
    } else if (event.key === "Enter" && !(target instanceof HTMLButtonElement) && answers[currentIndex] !== null) {
      event.preventDefault();
      document.getElementById("next-question").click();
    }
  });

  showQuestion(false);
})();
