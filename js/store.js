/* =========================================================================
   store.js — question bank, persisted practice state, timing arithmetic
   =========================================================================
   Time is never stored twice: attempts[id].ms holds closed time only, and the
   live segment ({ qid, startAt }) is folded in by commitSegment() whenever the
   active question, topic, pause state or tab changes.
   ========================================================================= */
(function (window) {
  'use strict';

  var App = window.App = window.App || {};
  var U = App.utils;

  var MAX_QUESTION_MS = 8 * 60 * 60 * 1000;
  var MAX_TRIES = 999;
  var SAVE_THROTTLE = 600;
  var HEARTBEAT_SAVE = 4000;

  var store = {};
  var bank = null;
  var state = null;
  var segment = null;
  var saveTimer = null;
  var lastSaveAt = 0;

  /* --------------------------------------------------------------------- */
  /* defaults + bank                                                        */
  /* --------------------------------------------------------------------- */
  function defaults() {
    return {
      v: U.STATE_VERSION,
      theme: 'system',
      practice: { topic: 0, qid: null, running: true, segmentQid: null, attempts: {} },
      quiz: { topics: null, count: 10 }
    };
  }

  function buildBank() {
    var globals = U.readBankGlobals();
    var topics = globals.topics ? globals.topics.slice() : [];
    var raw = globals.questions || [];
    var byTopic = topics.map(function () { return []; });
    var byId = {};
    var all = [];
    var rejected = [];

    raw.forEach(function (record) {
      if (!record || typeof record !== 'object') { rejected.push(null); return; }
      var id = record.id;
      var options = record.options;
      var answer = record.answer;
      var topic = record.topic;

      var valid = typeof id === 'number' && isFinite(id) &&
        !Object.prototype.hasOwnProperty.call(byId, id) &&
        Array.isArray(options) && options.length >= 2 && options.length <= 6 &&
        Number.isInteger(answer) && answer >= 0 && answer < options.length &&
        Number.isInteger(topic) && topic >= 0 && topic < topics.length;

      if (!valid) { rejected.push(id == null ? null : id); return; }

      var question = {
        id: id,
        text: U.cleanText(record.q),
        options: options.map(function (option) { return U.cleanText(option); }),
        answer: answer,
        explanation: U.cleanText(record.explanation),
        topic: topic,
        index: byTopic[topic].length
      };

      byId[id] = question;
      byTopic[topic].push(question);
      all.push(question);
    });

    if (rejected.length) {
      console.warn('[CIE3] Ignored malformed question records:', rejected);
    }

    bank = {
      topics: topics,
      all: all,
      byTopic: byTopic,
      byId: byId,
      topicCounts: byTopic.map(function (list) { return list.length; }),
      total: all.length,
      rejected: rejected
    };

    store.bank = bank;
    return bank;
  }

  function topicHasQuestions(index) {
    return !!(bank.byTopic[index] && bank.byTopic[index].length);
  }

  function pickTopic(preferred) {
    if (topicHasQuestions(preferred)) return preferred;
    for (var i = 0; i < bank.byTopic.length; i++) {
      if (topicHasQuestions(i)) return i;
    }
    return 0;
  }

  function firstQuestionId(topic) {
    var list = bank.byTopic[topic];
    return list && list.length ? list[0].id : null;
  }

  /* --------------------------------------------------------------------- */
  /* persistence                                                            */
  /* --------------------------------------------------------------------- */
  function readRaw() {
    try {
      return window.localStorage.getItem(U.STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function attemptRecord(questionId) {
    var existing = state.practice.attempts[questionId];
    if (existing) return existing;
    var fresh = {
      firstChoice: null,
      firstCorrect: null,
      choice: null,
      correct: null,
      tries: 0,
      ms: 0,
      answeredAt: null
    };
    state.practice.attempts[questionId] = fresh;
    return fresh;
  }

  function validChoice(value, question) {
    return Number.isInteger(value) && value >= 0 && value < question.options.length ? value : null;
  }

  function sanitizeAttempts(rawAttempts) {
    var out = {};
    if (!rawAttempts || typeof rawAttempts !== 'object') return out;

    Object.keys(rawAttempts).forEach(function (key) {
      var question = bank.byId[key];
      if (!question) return;
      var record = rawAttempts[key];
      if (!record || typeof record !== 'object') return;

      var choice = validChoice(record.choice, question);
      var firstChoice = validChoice(record.firstChoice, question);
      if (firstChoice === null && choice !== null && record.firstChoice != null) firstChoice = choice;

      var ms = Number(record.ms);
      if (!isFinite(ms) || ms < 0) ms = 0;

      var answeredAt = Number(record.answeredAt);
      if (!isFinite(answeredAt) || answeredAt <= 0 || answeredAt > Date.now() + 86400000) {
        answeredAt = null;
      }

      out[key] = {
        firstChoice: firstChoice,
        firstCorrect: firstChoice === null ? null : firstChoice === question.answer,
        choice: choice,
        correct: choice === null ? null : choice === question.answer,
        tries: U.clamp(U.toInt(record.tries, 0), 0, MAX_TRIES),
        ms: Math.min(ms, MAX_QUESTION_MS),
        answeredAt: answeredAt
      };
    });

    return out;
  }

  function sanitize(raw) {
    var next = defaults();
    if (!raw || typeof raw !== 'object' || raw.v !== U.STATE_VERSION) return next;

    if (raw.theme === 'light' || raw.theme === 'dark') next.theme = raw.theme;

    var practice = raw.practice && typeof raw.practice === 'object' ? raw.practice : {};
    next.practice.topic = pickTopic(U.clamp(U.toInt(practice.topic, 0), 0, bank.byTopic.length - 1));
    next.practice.attempts = sanitizeAttempts(practice.attempts);

    var questionId = U.toInt(practice.qid, -1);
    var question = bank.byId[questionId];
    if (!question || question.topic !== next.practice.topic) {
      questionId = firstQuestionId(next.practice.topic);
    }
    next.practice.qid = questionId;
    next.practice.segmentQid = questionId;
    next.practice.running = practice.running !== false;

    var quiz = raw.quiz && typeof raw.quiz === 'object' ? raw.quiz : {};
    var topics = Array.isArray(quiz.topics)
      ? quiz.topics.filter(function (t) {
        return Number.isInteger(t) && t >= 0 && t < bank.byTopic.length;
      })
      : [];
    topics = topics.filter(function (t, i) { return topics.indexOf(t) === i; });
    next.quiz.topics = topics.length ? topics : null;
    next.quiz.count = U.clamp(U.toInt(quiz.count, 10), 1, Math.max(1, bank.total));

    return next;
  }

  function save() {
    if (saveTimer) return;
    saveTimer = window.setTimeout(function () {
      saveTimer = null;
      saveNow();
    }, SAVE_THROTTLE);
  }

  function saveNow() {
    if (saveTimer) {
      window.clearTimeout(saveTimer);
      saveTimer = null;
    }
    lastSaveAt = Date.now();
    try {
      window.localStorage.setItem(U.STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* Storage may be full or disabled — the session keeps working in memory. */
    }
  }

  function load() {
    var raw = readRaw();
    var next = defaults();
    if (raw) {
      try {
        next = sanitize(JSON.parse(raw));
      } catch (e) {
        next = defaults();
      }
    } else {
      next.practice.topic = pickTopic(0);
      next.practice.qid = firstQuestionId(next.practice.topic);
      next.practice.segmentQid = next.practice.qid;
    }

    /* A pause is a session decision, not something to inherit after a reload —
       always boot with the clock running. */
    next.practice.running = true;
    next.practice.segmentQid = next.practice.qid;

    state = next;
    store.state = state;
    segment = { qid: state.practice.qid, startAt: Date.now() };

    return state;
  }

  /* --------------------------------------------------------------------- */
  /* timing                                                                 */
  /* --------------------------------------------------------------------- */
  function liveMs(questionId, now) {
    if (!segment || segment.qid !== questionId) return 0;
    if (!state.practice.running || segment.startAt == null) return 0;
    return Math.max(0, now - segment.startAt);
  }

  function commitSegment(now) {
    now = now || Date.now();
    if (!segment || !state.practice.running || segment.startAt == null) return;
    var elapsed = now - segment.startAt;
    if (elapsed > 0) {
      var record = attemptRecord(segment.qid);
      record.ms = Math.min(MAX_QUESTION_MS, record.ms + elapsed);
    }
    segment.startAt = now;
  }

  function questionMs(questionId, now) {
    if (questionId == null) return 0;
    var record = state.practice.attempts[questionId];
    var stored = record ? record.ms : 0;
    return stored + liveMs(questionId, now || Date.now());
  }

  function topicMs(topicIndex, now) {
    var list = bank.byTopic[topicIndex] || [];
    var total = 0;
    for (var i = 0; i < list.length; i++) {
      var record = state.practice.attempts[list[i].id];
      if (record) total += record.ms;
    }
    if (segment && state.practice.running) {
      var active = bank.byId[segment.qid];
      if (active && active.topic === topicIndex) total += liveMs(segment.qid, now || Date.now());
    }
    return total;
  }

  function totalMs(now) {
    var total = 0;
    var attempts = state.practice.attempts;
    Object.keys(attempts).forEach(function (key) { total += attempts[key].ms || 0; });
    if (segment && state.practice.running) total += liveMs(segment.qid, now || Date.now());
    return total;
  }

  /* --------------------------------------------------------------------- */
  /* stats                                                                  */
  /* --------------------------------------------------------------------- */
  function statsFor(list, now) {
    var attempted = 0;
    var firstCorrect = 0;
    var ms = 0;
    list.forEach(function (question) {
      var record = state.practice.attempts[question.id];
      if (record) {
        ms += record.ms || 0;
        if (record.firstChoice !== null) {
          attempted++;
          if (record.firstCorrect === true) firstCorrect++;
        }
      }
      ms += liveMs(question.id, now || Date.now());
    });
    return {
      total: list.length,
      attempted: attempted,
      firstCorrect: firstCorrect,
      remaining: list.length - attempted,
      accuracy: U.formatPercent(firstCorrect, attempted),
      ms: ms
    };
  }

  function topicStats(topicIndex, now) {
    return statsFor(bank.byTopic[topicIndex] || [], now);
  }

  function overallStats(now) {
    return statsFor(bank.all, now);
  }

  function rail(topicIndex) {
    return (bank.byTopic[topicIndex] || []).map(function (question) {
      var record = state.practice.attempts[question.id];
      var outcome = record ? record.firstCorrect : null;
      return {
        id: question.id,
        position: question.index + 1,
        state: outcome === null || outcome === undefined
          ? U.RAIL_STATE.UNANSWERED
          : (outcome ? U.RAIL_STATE.CORRECT : U.RAIL_STATE.INCORRECT)
      };
    });
  }

  /* --------------------------------------------------------------------- */
  /* mutators                                                               */
  /* --------------------------------------------------------------------- */
  function openQuestion(questionId) {
    commitSegment();
    state.practice.qid = questionId;
    state.practice.segmentQid = questionId;
    segment = {
      qid: questionId,
      startAt: state.practice.running ? Date.now() : null
    };
    save();
  }

  function setTopic(topicIndex) {
    commitSegment();
    state.practice.topic = topicIndex;
    var list = bank.byTopic[topicIndex] || [];
    var previous = bank.byId[state.practice.qid];
    var nextId = previous && previous.topic === topicIndex ? previous.id : (list.length ? list[0].id : null);
    openQuestion(nextId);
    saveNow();
    return nextId;
  }

  function pauseClock() {
    if (!state.practice.running) return;
    commitSegment();
    state.practice.running = false;
    if (segment) segment.startAt = null;
    saveNow();
  }

  function resumeClock() {
    if (state.practice.running) return;
    state.practice.running = true;
    segment = { qid: state.practice.qid, startAt: Date.now() };
    saveNow();
  }

  function toggleClock() {
    if (state.practice.running) pauseClock();
    else resumeClock();
    return state.practice.running;
  }

  function resetTime() {
    commitSegment();
    Object.keys(state.practice.attempts).forEach(function (key) {
      state.practice.attempts[key].ms = 0;
    });
    if (segment) segment.startAt = state.practice.running ? Date.now() : null;
    saveNow();
  }

  function recordAttempt(questionId, choice) {
    var question = bank.byId[questionId];
    if (!question) return null;
    var record = attemptRecord(questionId);
    var correct = choice === question.answer;
    if (record.firstChoice === null) {
      record.firstChoice = choice;
      record.firstCorrect = correct;
      record.answeredAt = Date.now();
    }
    record.choice = choice;
    record.correct = correct;
    record.tries = Math.min(MAX_TRIES, (record.tries || 0) + 1);
    save();
    return record;
  }

  function clearAttempt(questionId) {
    var record = state.practice.attempts[questionId];
    if (!record) return;
    record.choice = null;
    record.correct = null;
    save();
  }

  function attempt(questionId) {
    return state.practice.attempts[questionId] || null;
  }

  function setTheme(theme) {
    state.theme = theme;
    saveNow();
  }

  function setQuizPrefs(topics, count) {
    state.quiz.topics = topics;
    state.quiz.count = count;
    save();
  }

  function heartbeat(now) {
    commitSegment(now);
    if (now - lastSaveAt > HEARTBEAT_SAVE) saveNow();
  }

  function commitAndSave() {
    commitSegment();
    saveNow();
  }

  store.buildBank = buildBank;
  store.load = load;
  store.save = save;
  store.saveNow = saveNow;
  store.heartbeat = heartbeat;
  store.commitAndSave = commitAndSave;
  store.commitSegment = commitSegment;

  store.isRunning = function () { return state.practice.running; };
  store.currentQuestion = function () { return bank.byId[state.practice.qid] || null; };
  store.currentTopic = function () { return state.practice.topic; };
  store.questionById = function (id) { return bank.byId[id] || null; };
  store.topicQuestions = function (t) { return bank.byTopic[t] || []; };
  store.firstQuestionId = firstQuestionId;

  store.questionMs = questionMs;
  store.topicMs = topicMs;
  store.totalMs = totalMs;
  store.topicStats = topicStats;
  store.overallStats = overallStats;
  store.rail = rail;

  store.openQuestion = openQuestion;
  store.setTopic = setTopic;
  store.pauseClock = pauseClock;
  store.resumeClock = resumeClock;
  store.toggleClock = toggleClock;
  store.resetTime = resetTime;
  store.recordAttempt = recordAttempt;
  store.clearAttempt = clearAttempt;
  store.attempt = attempt;
  store.setTheme = setTheme;
  store.setQuizPrefs = setQuizPrefs;

  App.store = store;
})(window);
