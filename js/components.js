/* =========================================================================
   components.js — shared option list + answer feedback
   Used by both Practice and Quiz so the two tabs never drift apart.
   ========================================================================= */
(function (window) {
  'use strict';

  var App = window.App = window.App || {};
  var U = App.utils;

  function iconEl(name) {
    var i = document.createElement('i');
    i.setAttribute('data-lucide', name);
    return i;
  }

  function buildOption(question, index, onSelect) {
    var option = U.create('button', 'option', {
      type: 'button',
      dataset: { choice: index, state: U.OPTION_STATE.IDLE },
      'aria-pressed': 'false',
      'aria-label': U.LETTERS[index] + '. ' + question.options[index]
    });
    option.appendChild(U.create('span', 'option-key', { text: U.LETTERS[index] }));
    option.appendChild(U.create('span', 'option-text', { text: question.options[index] }));
    option.appendChild(U.create('span', 'option-mark'));
    option.addEventListener('click', function () { onSelect(index); });
    return option;
  }

  function fillOptions(root, question, onSelect) {
    U.clear(root);
    question.options.forEach(function (_, index) {
      root.appendChild(buildOption(question, index, onSelect));
    });
  }

  /* Locks the option list and paints the outcome. Nothing is revealed before
     this runs, which is the whole point: answers appear only after a click. */
  function markAnswer(root, question, choice) {
    U.qsa('.option', root).forEach(function (option, index) {
      option.disabled = true;
      option.setAttribute('aria-disabled', 'true');

      var mark = U.qs('.option-mark', option);
      U.clear(mark);

      if (index === question.answer) {
        option.dataset.state = U.OPTION_STATE.CORRECT;
        option.setAttribute('aria-label', U.LETTERS[index] + '. ' + question.options[index] + ' — correct answer');
        mark.appendChild(iconEl('check'));
      } else if (index === choice) {
        option.dataset.state = U.OPTION_STATE.WRONG;
        option.setAttribute('aria-label', U.LETTERS[index] + '. ' + question.options[index] + ' — your answer, incorrect');
        mark.appendChild(iconEl('x'));
      } else {
        option.dataset.state = U.OPTION_STATE.MUTED;
      }

      option.setAttribute('aria-pressed', index === choice ? 'true' : 'false');
    });

    U.refreshIcons();
  }

  function unlockOptions(root, question) {
    U.qsa('.option', root).forEach(function (option, index) {
      option.disabled = false;
      option.removeAttribute('aria-disabled');
      option.dataset.state = U.OPTION_STATE.IDLE;
      option.setAttribute('aria-pressed', 'false');
      option.setAttribute('aria-label', U.LETTERS[index] + '. ' + question.options[index]);
      U.clear(U.qs('.option-mark', option));
    });
  }

  function renderFeedback(container, question, choice) {
    var correct = choice === question.answer;
    U.clear(container);

    var head = U.create('p', 'feedback-head', { dataset: { verdict: correct ? 'correct' : 'wrong' } });
    head.appendChild(iconEl(correct ? 'check-circle-2' : 'x-circle'));
    head.appendChild(document.createTextNode(correct ? 'Correct' : 'Incorrect'));
    container.appendChild(head);

    if (!correct) {
      var answerLine = U.create('p', 'feedback-answer');
      answerLine.appendChild(document.createTextNode('Correct answer: '));
      answerLine.appendChild(U.create('b', null, {
        text: U.LETTERS[question.answer] + '. ' + question.options[question.answer]
      }));
      container.appendChild(answerLine);
    }

    if (question.explanation) {
      container.appendChild(U.create('p', 'feedback-body', { text: question.explanation }));
    }

    container.classList.remove('hidden');
    U.refreshIcons();
  }

  App.ui = {
    iconEl: iconEl,
    buildOption: buildOption,
    fillOptions: fillOptions,
    markAnswer: markAnswer,
    unlockOptions: unlockOptions,
    renderFeedback: renderFeedback
  };
})(window);
