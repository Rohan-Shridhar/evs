/* =========================================================================
   utils.js — constants, formatters, small DOM helpers
   ========================================================================= */
(function (window) {
  'use strict';

  var App = window.App = window.App || {};

  var LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  var STORAGE_KEY = 'cie3.practice.v1';
  var STATE_VERSION = 1;

  var RAIL_STATE = { UNANSWERED: 'unanswered', CORRECT: 'correct', INCORRECT: 'incorrect' };
  var OPTION_STATE = { IDLE: 'idle', CORRECT: 'correct', WRONG: 'wrong', MUTED: 'muted' };
  var THEME = { LIGHT: 'light', DARK: 'dark', SYSTEM: 'system' };
  var REVIEW_FILTER = { ALL: 'all', INCORRECT: 'incorrect' };

  var FOOTER_JUNK = /\s*(CIE\s*3\s*Competitive\s*Coding|Practice Question Bank)[\s\S]*$/i;

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* Strips the page-footer text that was pasted into some explanation fields,
     e.g. "... exponential running time. CIE 3 Competitive Coding – Practice
     Question Bank      Page 2" and the topic heading that follows it. */
  function cleanText(value) {
    if (value == null) return '';
    var s = String(value);
    s = s.replace(FOOTER_JUNK, '');
    s = s.replace(/\s*Page\s+\d+\s*$/i, '');
    s = s.replace(/\s{2,}/g, ' ');
    return s.trim();
  }

  /* questions.js declares its data with top-level `const`, which lives in the
     global lexical scope rather than on `window`. Read both shapes. */
  function readBankGlobals() {
    var topics = Array.isArray(window.TOPICS)
      ? window.TOPICS
      : (typeof TOPICS !== 'undefined' && Array.isArray(TOPICS) ? TOPICS : null);
    var questions = Array.isArray(window.QUESTIONS)
      ? window.QUESTIONS
      : (typeof QUESTIONS !== 'undefined' && Array.isArray(QUESTIONS) ? QUESTIONS : null);
    return { topics: topics, questions: questions };
  }

  function pad2(n) {
    return (n < 10 ? '0' : '') + n;
  }

  /* Always HH:MM:SS — the practice clock and topic totals. */
  function formatClock(ms) {
    var total = Math.floor(Math.max(0, ms || 0) / 1000);
    var h = Math.floor(total / 3600);
    var m = Math.floor((total % 3600) / 60);
    var s = total % 60;
    return pad2(h) + ':' + pad2(m) + ':' + pad2(s);
  }

  /* Compact M:SS (H:MM:SS past an hour) — per-question durations. */
  function formatDuration(ms) {
    var total = Math.floor(Math.max(0, ms || 0) / 1000);
    var h = Math.floor(total / 3600);
    var m = Math.floor((total % 3600) / 60);
    var s = total % 60;
    if (h > 0) return h + ':' + pad2(m) + ':' + pad2(s);
    return m + ':' + pad2(s);
  }

  function formatPercent(numerator, denominator) {
    if (!denominator) return '—';
    return Math.round((numerator / denominator) * 100) + '%';
  }

  function formatScore(correct, total) {
    return correct + ' / ' + total + ' — ' + formatPercent(correct, total);
  }

  function clamp(n, lo, hi) {
    return Math.min(hi, Math.max(lo, n));
  }

  function toInt(value, fallback) {
    var n = parseInt(value, 10);
    return isFinite(n) ? n : fallback;
  }

  function shuffle(list) {
    var copy = list.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function qs(selector, root) {
    return (root || document).querySelector(selector);
  }

  function qsa(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  /* create('button', 'option', { text: 'A', dataset: { choice: 0 } }) */
  function create(tag, className, props) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (!props) return el;
    Object.keys(props).forEach(function (key) {
      var value = props[key];
      if (value == null || value === false) return;
      if (key === 'text') {
        el.textContent = value;
      } else if (key === 'dataset') {
        Object.keys(value).forEach(function (dataKey) {
          el.dataset[dataKey] = value[dataKey];
        });
      } else if (key === 'icon') {
        var i = document.createElement('i');
        i.setAttribute('data-lucide', value);
        el.appendChild(i);
      } else if (key === 'onClick') {
        el.addEventListener('click', value);
      } else {
        el.setAttribute(key, value === true ? '' : value);
      }
    });
    return el;
  }

  function clear(node) {
    if (!node) return;
    node.replaceChildren();
  }

  /* Cheap text write for the 1s timer tick: skips writes when unchanged. */
  function paint(node, text) {
    if (!node) return;
    if (node.__lastText === text) return;
    node.__lastText = text;
    node.textContent = text;
  }

  function refreshIcons() {
    if (!window.lucide || typeof window.lucide.createIcons !== 'function') return;
    try {
      window.lucide.createIcons({
        attrs: { 'stroke-width': '1.8', 'aria-hidden': 'true', focusable: 'false' }
      });
    } catch (e) {
      /* Icons are decorative; never let them break the view. */
    }
  }

  function announce(text) {
    var node = document.getElementById('srStatus');
    if (!node) return;
    node.textContent = '';
    window.setTimeout(function () { node.textContent = text; }, 60);
  }

  /* Keeps keyboard focus on the same rail cell / topic row across re-renders. */
  function focusSnapshot() {
    var active = document.activeElement;
    if (!active || !active.dataset) return null;
    if (active.dataset.qid) return { type: 'qid', value: active.dataset.qid };
    if (active.dataset.topic) return { type: 'topic', value: active.dataset.topic };
    return null;
  }

  function focusRestore(snap) {
    if (!snap) return;
    var selector = snap.type === 'qid'
      ? '[data-qid="' + snap.value + '"]'
      : '[data-topic="' + snap.value + '"]';
    var node = document.querySelector(selector);
    if (node) node.focus({ preventScroll: true });
  }

  App.utils = {
    LETTERS: LETTERS,
    STORAGE_KEY: STORAGE_KEY,
    STATE_VERSION: STATE_VERSION,
    RAIL_STATE: RAIL_STATE,
    OPTION_STATE: OPTION_STATE,
    THEME: THEME,
    REVIEW_FILTER: REVIEW_FILTER,
    esc: esc,
    cleanText: cleanText,
    readBankGlobals: readBankGlobals,
    formatClock: formatClock,
    formatDuration: formatDuration,
    formatPercent: formatPercent,
    formatScore: formatScore,
    clamp: clamp,
    toInt: toInt,
    shuffle: shuffle,
    qs: qs,
    qsa: qsa,
    create: create,
    clear: clear,
    paint: paint,
    refreshIcons: refreshIcons,
    announce: announce,
    focusSnapshot: focusSnapshot,
    focusRestore: focusRestore
  };
})(window);
