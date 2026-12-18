/* =========================================================================
   app.js — boot, tabs, theme, keyboard map, shortcuts dialog
   ========================================================================= */
(function (window) {
  'use strict';

  var App = window.App = window.App || {};
  var U = App.utils;
  var store = App.store;

  var refs = {};
  var activeTab = 'practice';
  var practiceWasRunning = true;
  var hiddenWasRunning = false;
  var dialogOpen = false;
  var dialogReturnFocus = null;

  var BOOT_ERROR = 'Could not load the question bank. Check that questions.js sits next to index.html.';

  /* --------------------------------------------------------------------- */
  /* theme                                                                  */
  /* --------------------------------------------------------------------- */
  function resolvedTheme(preference) {
    if (preference === 'light' || preference === 'dark') return preference;
    var dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    return dark ? 'dark' : 'light';
  }

  function applyTheme(preference) {
    var theme = resolvedTheme(preference);
    document.documentElement.setAttribute('data-theme', theme);
    paintThemeIcon(theme);
  }

  function paintThemeIcon(theme) {
    var dark = theme === 'dark';
    U.clear(refs.themeToggle);
    refs.themeToggle.appendChild(U.create('i', null, { 'data-lucide': dark ? 'sun' : 'moon' }));
    refs.themeToggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    refs.themeToggle.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
    U.refreshIcons();
  }

  function toggleTheme() {
    var current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    var next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    store.setTheme(next);
    paintThemeIcon(next);
  }

  /* --------------------------------------------------------------------- */
  /* tabs                                                                   */
  /* --------------------------------------------------------------------- */
  function setTab(name) {
    if (name === activeTab) return;
    activeTab = name;

    [refs.tabPractice, refs.tabQuiz].forEach(function (tab) {
      var selected = tab.dataset.tab === name;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      tab.setAttribute('tabindex', selected ? '0' : '-1');
      document.getElementById(tab.dataset.tab).classList.toggle('is-active', selected);
    });

    if (name === 'quiz') {
      practiceWasRunning = App.practice.isRunning();
      if (practiceWasRunning) store.pauseClock();
      App.practice.stopTicker();
      App.practice.refreshClock();
      App.quiz.refresh();
    } else if (practiceWasRunning) {
      store.resumeClock();
      App.practice.refreshClock();
      App.practice.startTicker();
    }
  }

  function bindTabKeys() {
    refs.tabs.addEventListener('keydown', function (event) {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      var tabs = [refs.tabPractice, refs.tabQuiz];
      var index = tabs.indexOf(document.activeElement);
      if (index === -1) index = 0;
      var nextIndex = (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      tabs[nextIndex].focus();
      setTab(tabs[nextIndex].dataset.tab);
    });
  }

  /* --------------------------------------------------------------------- */
  /* shortcuts dialog                                                       */
  /* --------------------------------------------------------------------- */
  function openShortcuts() {
    if (dialogOpen) return;
    dialogOpen = true;
    dialogReturnFocus = document.activeElement;
    refs.shortcutsDialog.classList.remove('hidden');
    refs.shortcutsClose.focus();
  }

  function closeShortcuts() {
    if (!dialogOpen) return;
    dialogOpen = false;
    refs.shortcutsDialog.classList.add('hidden');
    if (dialogReturnFocus && typeof dialogReturnFocus.focus === 'function') {
      dialogReturnFocus.focus({ preventScroll: true });
    }
  }

  function bindDialog() {
    refs.shortcutsBtn.addEventListener('click', openShortcuts);
    refs.shortcutsClose.addEventListener('click', closeShortcuts);
    refs.shortcutsDialog.addEventListener('click', function (event) {
      if (event.target === refs.shortcutsDialog) closeShortcuts();
    });
    refs.shortcutsDialog.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeShortcuts();
        return;
      }
      if (event.key === 'Tab') {
        event.preventDefault();
        refs.shortcutsClose.focus();
      }
    });
  }

  /* --------------------------------------------------------------------- */
  /* keyboard map                                                           */
  /* --------------------------------------------------------------------- */
  function adjacentTopic(direction) {
    var topics = store.bank.byTopic;
    var topic = store.currentTopic() + direction;
    while (topic >= 0 && topic < topics.length && !topics[topic].length) topic += direction;
    return topic >= 0 && topic < topics.length ? topic : null;
  }

  function routeKey(event) {
    if (dialogOpen) return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    var target = event.target;
    if (target && target.closest && target.closest('input, textarea, select, [contenteditable="true"], [role="tablist"]')) return;

    var key = event.key;

    if (key === '?') {
      event.preventDefault();
      openShortcuts();
      return;
    }

    if (key === ' ') {
      if (activeTab !== 'practice') return;
      event.preventDefault();
      App.practice.toggleClock();
      return;
    }

    var letterIndex = 'abcde'.indexOf((key || '').toLowerCase());
    var digitIndex = '12345'.indexOf(key);
    var choice = letterIndex >= 0 ? letterIndex : (digitIndex >= 0 ? digitIndex : -1);

    if (choice >= 0 && !event.shiftKey) {
      event.preventDefault();
      if (activeTab === 'practice') App.practice.choose(choice);
      else App.quiz.choose(choice);
      return;
    }

    if (key === 'ArrowLeft') {
      event.preventDefault();
      if (activeTab === 'practice') App.practice.step(-1);
      return;
    }

    if (key === 'ArrowRight') {
      event.preventDefault();
      if (activeTab === 'practice') App.practice.step(1);
      else if (!refs.quizNext.disabled) App.quiz.next();
      return;
    }

    if (key === 'ArrowUp' || key === 'ArrowDown') {
      if (activeTab !== 'practice') return;
      event.preventDefault();
      var topic = adjacentTopic(key === 'ArrowDown' ? 1 : -1);
      if (topic === null) return;
      App.practice.selectTopic(topic);
      U.announce('Topic: ' + store.bank.topics[topic]);
    }
  }

  /* --------------------------------------------------------------------- */
  /* boot                                                                   */
  /* --------------------------------------------------------------------- */
  function updateSubtitle(bank) {
    U.clear(refs.appSubtitle);
    refs.appSubtitle.appendChild(U.create('span', null, { text: bank.topics.length + ' topics' }));
    refs.appSubtitle.appendChild(U.create('span', 'dot'));
    refs.appSubtitle.appendChild(U.create('span', null, { text: bank.total + ' questions' }));
  }

  function showBootError() {
    refs.bootError.textContent = BOOT_ERROR;
    refs.bootError.classList.remove('hidden');
  }

  function bindEvents() {
    refs.tabPractice.addEventListener('click', function () { setTab('practice'); });
    refs.tabQuiz.addEventListener('click', function () { setTab('quiz'); });
    bindTabKeys();

    refs.themeToggle.addEventListener('click', toggleTheme);
    bindDialog();
    document.addEventListener('keydown', routeKey);

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        hiddenWasRunning = App.practice.isRunning();
        if (hiddenWasRunning) store.pauseClock();
        App.practice.stopTicker();
        store.saveNow();
        return;
      }
      if (hiddenWasRunning && activeTab === 'practice') {
        store.resumeClock();
        App.practice.refreshClock();
        App.practice.startTicker();
      }
    });

    window.addEventListener('pagehide', function () { store.commitAndSave(); });
  }

  function boot() {
    refs = {
      appSubtitle: document.getElementById('appSubtitle'),
      bootError: document.getElementById('bootError'),
      tabs: U.qs('.tabs'),
      tabPractice: document.getElementById('tabPractice'),
      tabQuiz: document.getElementById('tabQuiz'),
      themeToggle: document.getElementById('themeToggle'),
      shortcutsBtn: document.getElementById('shortcutsBtn'),
      shortcutsDialog: document.getElementById('shortcutsDialog'),
      shortcutsClose: document.getElementById('shortcutsClose'),
      quizNext: document.getElementById('quizNext')
    };

    var globals = U.readBankGlobals();
    if (!globals.topics || !globals.questions) {
      showBootError();
      return;
    }

    var bank = store.buildBank();
    if (!bank.total) {
      showBootError();
      return;
    }

    store.load();
    applyTheme(store.state.theme);
    updateSubtitle(bank);

    App.practice.init();
    App.quiz.init();
    bindEvents();
    U.refreshIcons();
  }

  App.app = { boot: boot };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
