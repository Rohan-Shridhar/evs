/* =========================================================================
   practice.js — syllabus navigator, question rail, active question, clock
   ========================================================================= */
(function (window) {
  'use strict';

  var App = window.App = window.App || {};
  var U = App.utils;
  var store = App.store;
  var ui = App.ui;

  var refs = {};
  var ticker = null;
  var topicTimeNodes = {};

  /* --------------------------------------------------------------------- */
  /* helpers                                                                */
  /* --------------------------------------------------------------------- */
  /* Swaps only the icon, so text labels beside it survive. */
  function setButtonIcon(button, name) {
    if (!button) return;
    U.qsa('svg, i', button).forEach(function (node) { node.remove(); });
    button.insertBefore(ui.iconEl(name), button.firstChild);
  }

  function railCellState(outcome) {
    if (outcome === null || outcome === undefined) return U.RAIL_STATE.UNANSWERED;
    return outcome ? U.RAIL_STATE.CORRECT : U.RAIL_STATE.INCORRECT;
  }

  /* --------------------------------------------------------------------- */
  /* rendering                                                              */
  /* --------------------------------------------------------------------- */
  function render() {
    var snap = U.focusSnapshot();
    renderSyllabus();
    renderRail();
    renderQuestion();
    updateMetrics();
    U.focusRestore(snap);
    U.refreshIcons();
  }

  function updateMetrics() {
    var stats = store.overallStats();
    U.paint(refs.metricAttempted, stats.attempted + '/' + stats.total);
    U.paint(refs.metricCorrect, String(stats.firstCorrect));
    U.paint(refs.metricAccuracy, stats.accuracy);
    U.paint(refs.metricRemaining, String(stats.remaining));
  }

  function renderSyllabus() {
    var current = store.currentTopic();
    U.clear(refs.syllabusList);
    topicTimeNodes = {};

    store.bank.topics.forEach(function (name, index) {
      var stats = store.topicStats(index);
      var item = U.create('li', null);

      var button = U.create('button', 'topic-row', {
        type: 'button',
        dataset: { topic: index },
        'aria-current': index === current ? 'true' : 'false'
      });

      var indexEl = U.create('span', 'topic-index', { text: (index + 1 < 10 ? '0' : '') + (index + 1) });

      var copy = U.create('span', 'topic-copy');
      copy.appendChild(U.create('span', 'topic-name', { text: name }));

      var sub = U.create('span', 'topic-sub');
      sub.appendChild(U.create('span', 'sub-progress', { text: stats.attempted + '/' + stats.total }));
      sub.appendChild(U.create('span', 'sub-accuracy', { text: stats.accuracy }));
      copy.appendChild(sub);

      var time = U.create('span', 'topic-time', { text: U.formatDuration(stats.ms) });
      topicTimeNodes[index] = time;

      var bar = U.create('span', 'topic-bar' + (stats.attempted ? '' : ' is-empty'));
      var fill = U.create('i');
      fill.style.width = (stats.total ? (stats.attempted / stats.total) * 100 : 0) + '%';
      bar.appendChild(fill);

      button.appendChild(indexEl);
      button.appendChild(copy);
      button.appendChild(time);
      button.appendChild(bar);
      item.appendChild(button);
      refs.syllabusList.appendChild(item);
    });

    refs.syllabusCount.textContent = String(store.bank.topics.length);
  }

  function renderRail() {
    var topic = store.currentTopic();
    var items = store.rail(topic);
    var currentId = store.state.practice.qid;

    U.clear(refs.questionRail);
    refs.railEmpty.classList.toggle('hidden', items.length > 0);
    refs.questionRail.classList.toggle('hidden', items.length === 0);

    items.forEach(function (item) {
      var isCurrent = item.id === currentId;
      var cell = U.create('button', 'rail-cell', {
        type: 'button',
        dataset: { qid: item.id, state: item.state },
        'aria-current': isCurrent ? 'true' : 'false',
        tabindex: isCurrent ? '0' : '-1',
        'aria-label': 'Question ' + item.position + ', ' + item.state
      });
      cell.textContent = String(item.position);
      refs.questionRail.appendChild(cell);
    });
  }

  function renderQuestion() {
    var question = store.currentQuestion();
    var attempt = question ? store.attempt(question.id) : null;

    if (!question) {
      refs.qText.textContent = 'No question selected.';
      U.clear(refs.qOptions);
      return;
    }

    refs.qTopic.textContent = store.bank.topics[question.topic];
    refs.qId.textContent = 'Q' + question.id;
    refs.qPosition.textContent = (question.index + 1) + ' of ' + store.topicQuestions(question.topic).length;
    refs.qText.textContent = question.text;

    ui.fillOptions(refs.qOptions, question, choose);

    refs.qFeedback.classList.add('hidden');
    U.clear(refs.qFeedback);
    refs.tryAgainBtn.classList.toggle('hidden', !(attempt && attempt.choice !== null));

    if (attempt && attempt.choice !== null) {
      ui.markAnswer(refs.qOptions, question, attempt.choice);
      ui.renderFeedback(refs.qFeedback, question, attempt.choice);
    }

    updateFooter(question);
    updateQuestionTime();
  }

  function updateFooter(question) {
    var topicList = store.topicQuestions(question.topic);
    var isLastOfTopic = question.index === topicList.length - 1;
    var firstTopic = -1;
    var lastTopic = -1;

    store.bank.byTopic.forEach(function (list, index) {
      if (!list.length) return;
      if (firstTopic === -1) firstTopic = index;
      lastTopic = index;
    });

    var atStart = question.index === 0 && question.topic === firstTopic;
    var atEnd = isLastOfTopic && question.topic === lastTopic;

    refs.prevBtn.disabled = atStart;
    refs.paneNext.disabled = atEnd;

    U.clear(refs.paneNext);
    refs.paneNext.appendChild(document.createTextNode(isLastOfTopic ? 'Next topic' : 'Next question'));
    refs.paneNext.appendChild(ui.iconEl('chevron-right'));
  }

  /* Applies the outcome to the options + reveals the feedback block. */
  function applyAnswer(question, choice, announceResult) {
    var correct = choice === question.answer;

    ui.markAnswer(refs.qOptions, question, choice);
    ui.renderFeedback(refs.qFeedback, question, choice);

    if (announceResult) {
      U.announce(correct
        ? 'Correct. ' + (question.explanation || '')
        : 'Incorrect. Correct answer: ' + U.LETTERS[question.answer] + '. ' + (question.explanation || ''));
    }
  }

  function updateRailCell(questionId) {
    var cell = U.qs('.rail-cell[data-qid="' + questionId + '"]', refs.questionRail);
    if (!cell) return;
    var attempt = store.attempt(questionId);
    var question = store.questionById(questionId);
    var state = railCellState(attempt ? attempt.firstCorrect : null);
    cell.dataset.state = state;
    cell.setAttribute('aria-label', 'Question ' + (question ? question.index + 1 : '') + ', ' + state);
  }

  function updateSyllabusRow(topicIndex) {
    var row = U.qs('.topic-row[data-topic="' + topicIndex + '"]', refs.syllabusList);
    if (!row) return;
    var stats = store.topicStats(topicIndex);
    var progress = U.qs('.sub-progress', row);
    var accuracy = U.qs('.sub-accuracy', row);
    var bar = U.qs('.topic-bar', row);
    var fill = bar ? U.qs('i', bar) : null;
    if (progress) progress.textContent = stats.attempted + '/' + stats.total;
    if (accuracy) accuracy.textContent = stats.accuracy;
    if (bar) bar.classList.toggle('is-empty', !stats.attempted);
    if (fill) fill.style.width = (stats.total ? (stats.attempted / stats.total) * 100 : 0) + '%';
    if (topicTimeNodes[topicIndex]) U.paint(topicTimeNodes[topicIndex], U.formatDuration(stats.ms));
  }

  /* --------------------------------------------------------------------- */
  /* actions                                                                */
  /* --------------------------------------------------------------------- */
  function choose(index) {
    var question = store.currentQuestion();
    if (!question) return;
    var attempt = store.attempt(question.id);
    if (attempt && attempt.choice !== null) return;

    store.recordAttempt(question.id, index);
    applyAnswer(question, index, true);
    refs.tryAgainBtn.classList.remove('hidden');

    updateRailCell(question.id);
    updateSyllabusRow(question.topic);
    updateMetrics();
    store.saveNow();
  }

  function tryAgain() {
    var question = store.currentQuestion();
    if (!question) return;

    store.clearAttempt(question.id);
    refs.tryAgainBtn.classList.add('hidden');
    refs.qFeedback.classList.add('hidden');
    U.clear(refs.qFeedback);

    ui.unlockOptions(refs.qOptions, question);

    var first = U.qs('.option', refs.qOptions);
    if (first) first.focus({ preventScroll: true });
    U.announce('Answer cleared. Select an option.');
  }

  function gotoQuestion(questionId) {
    if (store.state.practice.qid === questionId) return;
    store.openQuestion(questionId);
    render();
    store.saveNow();
  }

  function step(delta) {
    var question = store.currentQuestion();
    if (!question) return;

    var topicList = store.topicQuestions(question.topic);
    var nextIndex = question.index + delta;

    if (nextIndex >= 0 && nextIndex < topicList.length) {
      gotoQuestion(topicList[nextIndex].id);
      return;
    }

    var direction = delta > 0 ? 1 : -1;
    var topic = question.topic + direction;

    while (topic >= 0 && topic < store.bank.byTopic.length && !store.bank.byTopic[topic].length) {
      topic += direction;
    }
    if (topic < 0 || topic >= store.bank.byTopic.length) return;

    selectTopic(topic);
  }

  function selectTopic(topicIndex) {
    if (topicIndex === store.currentTopic()) return;
    if (!store.bank.byTopic[topicIndex] || !store.bank.byTopic[topicIndex].length) return;
    store.setTopic(topicIndex);
    render();
  }

  function resetTime() {
    if (!window.confirm('Clear all recorded practice time? Answers are kept.')) return;
    store.resetTime();
    render();
    tick();
  }

  /* --------------------------------------------------------------------- */
  /* clock                                                                  */
  /* --------------------------------------------------------------------- */
  function setClockUI() {
    var running = store.isRunning();

    refs.clockStatus.dataset.state = running ? 'running' : 'paused';
    refs.clockStatus.textContent = running ? 'Running' : 'Paused';
    refs.practiceClock.classList.toggle('is-paused', !running);
    refs.headerClockWrap.dataset.state = running ? 'running' : 'paused';

    refs.clockToggle.setAttribute('aria-pressed', running ? 'false' : 'true');
    refs.clockToggleTitle.textContent = running ? 'Pause' : 'Resume';
    setButtonIcon(refs.clockToggle, running ? 'pause' : 'play');

    refs.headerClockToggle.setAttribute('aria-pressed', running ? 'false' : 'true');
    refs.headerClockToggle.setAttribute('aria-label', running ? 'Pause practice timer' : 'Resume practice timer');
    refs.headerClockToggle.title = running ? 'Pause practice timer' : 'Resume practice timer';
    setButtonIcon(refs.headerClockToggle, running ? 'pause' : 'play');

    U.refreshIcons();
  }

  function updateQuestionTime() {
    var question = store.currentQuestion();
    if (!question) return;
    var ms = store.questionMs(question.id);
    U.paint(refs.paneQTime, U.formatDuration(ms));
    U.paint(refs.clockQuestion, U.formatDuration(ms));
  }

  /* Only six text nodes are touched here — never a full re-render. */
  function tick() {
    var now = Date.now();
    var question = store.currentQuestion();
    var topic = store.currentTopic();

    U.paint(refs.headerClock, U.formatClock(store.totalMs(now)));
    U.paint(refs.practiceClock, U.formatClock(store.totalMs(now)));
    U.paint(refs.clockTopic, U.formatClock(store.topicMs(topic, now)));

    if (question) {
      var ms = store.questionMs(question.id, now);
      U.paint(refs.paneQTime, U.formatDuration(ms));
      U.paint(refs.clockQuestion, U.formatDuration(ms));
    }

    if (topicTimeNodes[topic]) {
      U.paint(topicTimeNodes[topic], U.formatDuration(store.topicMs(topic, now)));
    }

    store.heartbeat(now);
  }

  function startTicker() {
    if (ticker || !store.isRunning()) return;
    ticker = window.setInterval(tick, 1000);
  }

  function stopTicker() {
    if (!ticker) return;
    window.clearInterval(ticker);
    ticker = null;
  }

  function refreshClock() {
    setClockUI();
    tick();
  }

  function toggleClock() {
    var running = store.toggleClock();
    setClockUI();

    if (running) {
      startTicker();
      tick();
      U.announce('Practice time running');
    } else {
      stopTicker();
      tick();
      U.announce('Practice time paused');
    }
  }

  /* --------------------------------------------------------------------- */
  /* init                                                                   */
  /* --------------------------------------------------------------------- */
  function init() {
    refs = {
      metricAttempted: document.getElementById('metricAttempted'),
      metricCorrect: document.getElementById('metricCorrect'),
      metricAccuracy: document.getElementById('metricAccuracy'),
      metricRemaining: document.getElementById('metricRemaining'),
      practiceClock: document.getElementById('practiceClock'),
      clockStatus: document.getElementById('clockStatus'),
      clockToggle: document.getElementById('clockToggle'),
      clockToggleTitle: document.getElementById('clockToggleLabel'),
      clockReset: document.getElementById('clockReset'),
      clockQuestion: document.getElementById('clockQuestion'),
      clockTopic: document.getElementById('clockTopic'),
      headerClock: document.getElementById('headerClock'),
      headerClockWrap: document.getElementById('headerClockWrap'),
      headerClockToggle: document.getElementById('headerClockToggle'),
      syllabusList: document.getElementById('syllabusList'),
      syllabusCount: document.getElementById('syllabusCount'),
      questionRail: document.getElementById('questionRail'),
      railEmpty: document.getElementById('railEmpty'),
      qTopic: document.getElementById('qTopic'),
      qId: document.getElementById('qId'),
      qPosition: document.getElementById('qPosition'),
      paneQTime: document.getElementById('paneQTime'),
      qText: document.getElementById('qText'),
      qOptions: document.getElementById('qOptions'),
      qFeedback: document.getElementById('qFeedback'),
      tryAgainBtn: document.getElementById('tryAgainBtn'),
      prevBtn: document.getElementById('prevBtn'),
      paneNext: document.getElementById('paneNext')
    };

    refs.syllabusList.addEventListener('click', function (event) {
      var row = event.target.closest('[data-topic]');
      if (row) selectTopic(Number(row.dataset.topic));
    });

    refs.questionRail.addEventListener('click', function (event) {
      var cell = event.target.closest('[data-qid]');
      if (cell) gotoQuestion(Number(cell.dataset.qid));
    });

    refs.prevBtn.addEventListener('click', function () { step(-1); });
    refs.paneNext.addEventListener('click', function () { step(1); });
    refs.tryAgainBtn.addEventListener('click', tryAgain);
    refs.clockToggle.addEventListener('click', toggleClock);
    refs.headerClockToggle.addEventListener('click', toggleClock);
    refs.clockReset.addEventListener('click', resetTime);

    render();
    setClockUI();
    tick();
    startTicker();
  }

  App.practice = {
    init: init,
    render: render,
    tick: tick,
    refreshClock: refreshClock,
    toggleClock: toggleClock,
    choose: choose,
    step: step,
    selectTopic: selectTopic,
    commitAndSave: store.commitAndSave,
    startTicker: startTicker,
    stopTicker: stopTicker,
    isRunning: function () { return store.isRunning(); }
  };
})(window);
