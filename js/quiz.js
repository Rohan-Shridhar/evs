/* =========================================================================
   quiz.js — builder, runner, results
   ========================================================================= */
(function (window) {
  'use strict';

  var App = window.App = window.App || {};
  var U = App.utils;
  var store = App.store;
  var ui = App.ui;

  var refs = {};
  var run = null;

  /* --------------------------------------------------------------------- */
  /* builder                                                                */
  /* --------------------------------------------------------------------- */
  function checkedTopics() {
    return U.qsa('input', refs.topicChecks)
      .filter(function (input) { return input.checked; })
      .map(function (input) { return Number(input.value); });
  }

  function poolFor(topics) {
    return store.bank.all.filter(function (question) {
      return topics.indexOf(question.topic) !== -1;
    });
  }

  function renderSetup() {
    var storedTopics = store.state.quiz.topics;
    U.clear(refs.topicChecks);

    var head = U.create('li', 'topic-check topic-check-head');
    head.setAttribute('aria-hidden', 'true');
    head.appendChild(U.create('span', null));
    head.appendChild(U.create('span', null, { text: 'Topic' }));
    head.appendChild(U.create('span', null, { text: 'Practised' }));
    head.appendChild(U.create('span', null, { text: 'Bank' }));
    refs.topicChecks.appendChild(head);

    store.bank.topics.forEach(function (name, index) {
      var count = store.bank.topicCounts[index];
      var item = U.create('li', null);
      var label = U.create('label', 'topic-check');
      var input = U.create('input', null, { type: 'checkbox', value: index });
      input.checked = !storedTopics || storedTopics.indexOf(index) !== -1;
      label.appendChild(input);
      label.appendChild(U.create('span', 'topic-check-name', { text: name }));
      label.appendChild(U.create('span', 'topic-check-practised', { text: '0/' + count }));
      label.appendChild(U.create('span', 'topic-check-count', { text: count + ' Q' }));
      item.appendChild(label);
      refs.topicChecks.appendChild(item);
    });

    refs.numQ.value = store.state.quiz.count;
    updateAvail(false);
  }

  function updateAvail(keepValue) {
    var topics = checkedTopics();
    var pool = poolFor(topics);
    var current = U.toInt(refs.numQ.value, 10);

    refs.selectedSummary.textContent = topics.length + ' selected · ' + pool.length + ' questions';
    refs.availText.textContent = pool.length + ' available';
    refs.factPool.textContent = String(pool.length);
    refs.factTopics.textContent = String(topics.length);
    refs.numQ.max = String(Math.max(1, pool.length));

    if (!keepValue && (!current || current > pool.length)) {
      refs.numQ.value = pool.length ? Math.min(10, pool.length) : 0;
    }

    /* Real practice coverage, so topic choice is informed. */
    U.qsa('.topic-check:not(.topic-check-head)', refs.topicChecks).forEach(function (row, index) {
      var practised = U.qs('.topic-check-practised', row);
      if (!practised) return;
      var stats = store.topicStats(index);
      practised.textContent = stats.attempted + '/' + stats.total;
    });

    var overall = store.overallStats();
    if (refs.factPractised) {
      refs.factPractised.textContent = overall.attempted + ' of ' + overall.total;
    }

    store.setQuizPrefs(topics, U.toInt(refs.numQ.value, 10));
  }

  function start() {
    var topics = checkedTopics();
    var pool = poolFor(topics);
    var count = U.toInt(refs.numQ.value, 0);

    if (!topics.length) {
      refs.setupMsg.textContent = 'Select at least one topic.';
      return;
    }
    if (!count || count < 1 || count > pool.length) {
      refs.setupMsg.textContent = 'Enter a number between 1 and ' + pool.length + '.';
      return;
    }

    refs.setupMsg.textContent = '';
    run = {
      list: U.shuffle(pool).slice(0, count),
      idx: 0,
      answers: [],
      locked: false,
      filter: U.REVIEW_FILTER.ALL
    };

    applyFilterUI(U.REVIEW_FILTER.ALL);
    showView('run');
    renderRun();
  }

  /* --------------------------------------------------------------------- */
  /* runner                                                                 */
  /* --------------------------------------------------------------------- */
  function countCorrect() {
    if (!run) return 0;
    return run.answers.reduce(function (total, choice, index) {
      return total + (choice === run.list[index].answer ? 1 : 0);
    }, 0);
  }

  function updateRunMeta() {
    if (!run) return;
    var answered = run.answers.length;
    U.paint(refs.counter, 'Question ' + (run.idx + 1) + ' of ' + run.list.length);
    refs.runScore.textContent = countCorrect() + ' / ' + answered + ' correct';
    refs.bar.style.width = (answered / run.list.length * 100) + '%';
  }

  function renderRun() {
    if (!run) return;
    var question = run.list[run.idx];
    if (!question) return;

    run.locked = false;
    refs.topicTag.textContent = store.bank.topics[question.topic];
    refs.runQText.textContent = question.text;
    ui.fillOptions(refs.runOptions, question, choose);
    refs.runFeedback.classList.add('hidden');
    U.clear(refs.runFeedback);
    refs.quizNext.disabled = true;
    refs.quizNext.textContent = run.idx === run.list.length - 1 ? 'Finish' : 'Next';
    updateRunMeta();
    U.refreshIcons();
  }

  function choose(index) {
    if (!run || run.locked) return;
    var question = run.list[run.idx];
    if (!question) return;

    run.answers[run.idx] = index;
    run.locked = true;

    ui.markAnswer(refs.runOptions, question, index);
    ui.renderFeedback(refs.runFeedback, question, index);
    updateRunMeta();

    refs.quizNext.disabled = false;
    U.announce(index === question.answer
      ? 'Correct.'
      : 'Incorrect. Correct answer: ' + U.LETTERS[question.answer] + '.');
  }

  function next() {
    if (!run || !run.locked) return;
    if (run.idx === run.list.length - 1) {
      finish();
      return;
    }
    run.idx += 1;
    renderRun();
  }

  function quit() {
    if (!run) return;
    if (!window.confirm('End the quiz? Unanswered questions are marked as not answered.')) return;
    finish();
  }

  function finish() {
    if (!run) return;
    if (!run.answers.length) {
      run = null;
      showView('setup');
      refs.setupMsg.textContent = 'Answer at least one question to see results.';
      return;
    }
    showView('result');
    renderResult();
  }

  /* --------------------------------------------------------------------- */
  /* results                                                                */
  /* --------------------------------------------------------------------- */
  function renderResult() {
    var answered = run.answers.length;
    var correct = countCorrect();
    var incorrect = answered - correct;
    var skipped = run.list.length - answered;

    refs.score.textContent = U.formatScore(correct, answered);
    refs.resultCorrect.textContent = String(correct);
    refs.resultIncorrect.textContent = String(incorrect);
    refs.resultSkipped.textContent = String(skipped);

    U.clear(refs.resultRail);
    run.list.forEach(function (question, index) {
      var choice = run.answers[index];
      var state = choice === undefined
        ? U.RAIL_STATE.UNANSWERED
        : (choice === question.answer ? U.RAIL_STATE.CORRECT : U.RAIL_STATE.INCORRECT);
      var cell = U.create('button', 'rail-cell', {
        type: 'button',
        dataset: { index: index, state: state },
        'aria-label': 'Question ' + (index + 1) + ', ' + state
      });
      cell.textContent = String(index + 1);
      cell.addEventListener('click', function () { jumpTo(index); });
      refs.resultRail.appendChild(cell);
    });

    renderReview();
  }

  function reviewState(index) {
    var choice = run.answers[index];
    if (choice === undefined) return { state: 'unanswered', label: 'Not answered', correct: false };
    return choice === run.list[index].answer
      ? { state: 'correct', label: 'Correct', correct: true }
      : { state: 'incorrect', label: 'Incorrect', correct: false };
  }

  function renderReview() {
    U.clear(refs.review);
    var indices = run.list.map(function (_, index) { return index; });

    if (run.filter === U.REVIEW_FILTER.INCORRECT) {
      indices = indices.filter(function (index) { return !reviewState(index).correct; });
    }

    if (!indices.length) {
      refs.review.appendChild(U.create('p', 'review-empty', { text: 'No incorrect answers in this quiz.' }));
      return;
    }

    indices.forEach(function (index) {
      var question = run.list[index];
      var state = reviewState(index);
      var card = U.create('article', 'review-card', { id: 'review-' + index, dataset: { index: index } });

      var head = U.create('div', 'review-head');
      head.appendChild(U.create('span', 'review-id', { text: '#' + (index + 1) }));
      head.appendChild(U.create('h3', 'review-q', { text: question.text }));
      head.appendChild(U.create('span', 'chip', { dataset: { state: state.state }, text: state.label }));
      card.appendChild(head);

      var answerRow = U.create('dl', 'review-row');
      answerRow.appendChild(U.create('dt', null, { text: 'Your answer' }));
      answerRow.appendChild(U.create('dd', state.correct ? 'is-right' : 'is-wrong', {
        text: state.state === 'unanswered'
          ? 'Not answered'
          : U.LETTERS[run.answers[index]] + '. ' + question.options[run.answers[index]]
      }));
      card.appendChild(answerRow);

      if (!state.correct) {
        var correctRow = U.create('dl', 'review-row');
        correctRow.appendChild(U.create('dt', null, { text: 'Correct answer' }));
        correctRow.appendChild(U.create('dd', 'is-right', {
          text: U.LETTERS[question.answer] + '. ' + question.options[question.answer]
        }));
        card.appendChild(correctRow);
      }

      if (question.explanation) {
        card.appendChild(U.create('p', 'review-exp', { text: question.explanation }));
      }

      refs.review.appendChild(card);
    });
  }

  function jumpTo(index) {
    if (!run) return;
    var card = document.getElementById('review-' + index);
    if (!card) {
      applyFilter(U.REVIEW_FILTER.ALL);
      card = document.getElementById('review-' + index);
    }
    if (!card) return;
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    card.classList.add('is-target');
    window.setTimeout(function () { card.classList.remove('is-target'); }, 900);
  }

  function applyFilterUI(mode) {
    refs.filterAll.setAttribute('aria-pressed', mode === U.REVIEW_FILTER.ALL ? 'true' : 'false');
    refs.filterIncorrect.setAttribute('aria-pressed', mode === U.REVIEW_FILTER.INCORRECT ? 'true' : 'false');
  }

  function applyFilter(mode) {
    if (!run) return;
    run.filter = mode;
    applyFilterUI(mode);
    renderReview();
  }

  function restart() {
    run = null;
    showView('setup');
    updateAvail(false);
  }

  function showView(name) {
    refs.setup.classList.toggle('hidden', name !== 'setup');
    refs.runEl.classList.toggle('hidden', name !== 'run');
    refs.result.classList.toggle('hidden', name !== 'result');
  }

  /* --------------------------------------------------------------------- */
  /* init                                                                   */
  /* --------------------------------------------------------------------- */
  function init() {
    refs = {
      setup: document.getElementById('quizSetup'),
      runEl: document.getElementById('quizRun'),
      result: document.getElementById('quizResult'),
      selectedSummary: document.getElementById('selectedSummary'),
      topicChecks: document.getElementById('topicChecks'),
      allBtn: document.getElementById('allBtn'),
      noneBtn: document.getElementById('noneBtn'),
      numQ: document.getElementById('numQ'),
      availText: document.getElementById('availText'),
      setupMsg: document.getElementById('setupMsg'),
      startBtn: document.getElementById('startBtn'),
      factPool: document.getElementById('factPool'),
      factTopics: document.getElementById('factTopics'),
      factPractised: document.getElementById('factPractised'),
      bar: document.getElementById('bar'),
      counter: document.getElementById('counter'),
      topicTag: document.getElementById('topicTag'),
      runScore: document.getElementById('runScore'),
      runQText: document.getElementById('runQText'),
      runOptions: document.getElementById('runOptions'),
      runFeedback: document.getElementById('runFeedback'),
      quitBtn: document.getElementById('quitBtn'),
      quizNext: document.getElementById('quizNext'),
      score: document.getElementById('score'),
      resultCorrect: document.getElementById('resultCorrect'),
      resultIncorrect: document.getElementById('resultIncorrect'),
      resultSkipped: document.getElementById('resultSkipped'),
      resultRail: document.getElementById('resultRail'),
      filterAll: document.getElementById('filterAll'),
      filterIncorrect: document.getElementById('filterIncorrect'),
      review: document.getElementById('review'),
      againBtn: document.getElementById('againBtn')
    };

    refs.topicChecks.addEventListener('change', function () {
      refs.setupMsg.textContent = '';
      updateAvail(false);
    });
    refs.allBtn.addEventListener('click', function () {
      U.qsa('input', refs.topicChecks).forEach(function (input) { input.checked = true; });
      updateAvail(false);
    });
    refs.noneBtn.addEventListener('click', function () {
      U.qsa('input', refs.topicChecks).forEach(function (input) { input.checked = false; });
      updateAvail(false);
    });
    refs.numQ.addEventListener('input', function () {
      store.setQuizPrefs(checkedTopics(), U.toInt(refs.numQ.value, 10));
    });
    refs.startBtn.addEventListener('click', start);
    refs.quizNext.addEventListener('click', next);
    refs.quitBtn.addEventListener('click', quit);
    refs.againBtn.addEventListener('click', restart);
    refs.filterAll.addEventListener('click', function () { applyFilter(U.REVIEW_FILTER.ALL); });
    refs.filterIncorrect.addEventListener('click', function () { applyFilter(U.REVIEW_FILTER.INCORRECT); });

    renderSetup();
  }

  App.quiz = {
    init: init,
    choose: choose,
    next: next,
    /* Re-reads practice coverage without disturbing a quiz in progress. */
    refresh: function () {
      if (run) return;
      U.qsa('.topic-check:not(.topic-check-head)', refs.topicChecks).forEach(function (row, index) {
        var practised = U.qs('.topic-check-practised', row);
        if (practised) {
          var stats = store.topicStats(index);
          practised.textContent = stats.attempted + '/' + stats.total;
        }
      });
      var overall = store.overallStats();
      if (refs.factPractised) refs.factPractised.textContent = overall.attempted + ' of ' + overall.total;
    },
    isRunning: function () { return !!run && !refs.runEl.classList.contains('hidden'); }
  };
})(window);
