const $ = id => document.getElementById(id);
const letters = ['A','B','C','D'];

// Tabs
document.querySelectorAll('.tab').forEach(b => b.onclick = () => {
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t === b));
  document.querySelectorAll('.panel').forEach(p => p.classList.toggle('active', p.id === b.dataset.tab));
});

// Practice tab: 6 sections, questions in order
TOPICS.forEach((name, t) => {
  const qs = QUESTIONS.filter(q => q.topic === t);
  const d = document.createElement('details');
  d.innerHTML = `<summary>${t + 1}. ${name} <span>${qs.length} questions</span></summary>` +
    qs.map(q => `<div class="pq"><h4>Q${q.id}. ${esc(q.q)}</h4><ul>` +
      q.options.map((o, i) => `<li class="${i === q.answer ? 'correct' : ''}">${letters[i]}. ${esc(o)}</li>`).join('') +
      `</ul><p class="exp">${esc(q.explanation)}</p></div>`).join('');
  $('sectionList').appendChild(d);
});

// Quiz setup
TOPICS.forEach((name, t) => {
  const n = QUESTIONS.filter(q => q.topic === t).length;
  const l = document.createElement('label');
  l.className = 'topic-check';
  l.innerHTML = `<input type="checkbox" value="${t}" checked> ${name} <small>${n}</small>`;
  $('topicChecks').appendChild(l);
});
const checks = () => [...document.querySelectorAll('#topicChecks input')];
const selected = () => checks().filter(c => c.checked).map(c => +c.value);
const pool = () => QUESTIONS.filter(q => selected().includes(q.topic));
function updateAvail() {
  const n = pool().length;
  $('availText').textContent = `(${n} available)`;
  $('numQ').max = n;
  if (+$('numQ').value > n && n) $('numQ').value = n;
}
checks().forEach(c => c.onchange = updateAvail);
$('allBtn').onclick = () => { checks().forEach(c => c.checked = true); updateAvail(); };
$('noneBtn').onclick = () => { checks().forEach(c => c.checked = false); updateAvail(); };
updateAvail();

// Quiz run
let list = [], idx = 0, answers = [];
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

$('startBtn').onclick = () => {
  const p = pool(), n = parseInt($('numQ').value, 10);
  if (!p.length) return $('setupMsg').textContent = 'Select at least one topic.';
  if (!n || n < 1) return $('setupMsg').textContent = 'Enter a valid number of questions.';
  $('setupMsg').textContent = '';
  list = shuffle(p).slice(0, Math.min(n, p.length));
  idx = 0; answers = [];
  show('run'); render();
};
function show(id) { ['setup', 'run', 'result'].forEach(x => $(x).classList.toggle('hidden', x !== id)); }

function render() {
  const q = list[idx];
  $('counter').textContent = `Question ${idx + 1} of ${list.length}`;
  $('topicTag').textContent = TOPICS[q.topic];
  $('bar').style.width = (idx / list.length * 100) + '%';
  $('qText').textContent = q.q;
  $('feedback').classList.add('hidden');
  $('nextBtn').disabled = true;
  $('nextBtn').textContent = idx === list.length - 1 ? 'Finish' : 'Next';
  $('opts').innerHTML = '';
  q.options.forEach((o, i) => {
    const b = document.createElement('button');
    b.className = 'opt'; b.textContent = `${letters[i]}. ${o}`;
    b.onclick = () => choose(i);
    $('opts').appendChild(b);
  });
}
function choose(i) {
  const q = list[idx];
  answers[idx] = i;
  [...$('opts').children].forEach((b, k) => {
    b.disabled = true;
    if (k === q.answer) b.classList.add('correct');
    else if (k === i) b.classList.add('wrong');
  });
  $('feedback').innerHTML = `<b>${i === q.answer ? '✓ Correct.' : '✗ Incorrect.'}</b> ${esc(q.explanation)}`;
  $('feedback').classList.remove('hidden');
  $('nextBtn').disabled = false;
}
$('nextBtn').onclick = () => { idx++; idx < list.length ? render() : finish(); };
$('quitBtn').onclick = () => { if (confirm('End the quiz now? Unanswered questions will be skipped.')) { list = list.slice(0, answers.length); list.length ? finish() : show('setup'); } };

function finish() {
  const score = list.filter((q, i) => answers[i] === q.answer).length;
  $('score').textContent = `${score} / ${list.length} (${Math.round(score / list.length * 100)}%)`;
  $('review').innerHTML = list.map((q, i) => {
    const ok = answers[i] === q.answer;
    return `<div class="rev ${ok ? 'ok' : 'no'}"><p><b>Q${i + 1}. ${esc(q.q)}</b></p>` +
      `<p>Your answer: ${esc(q.options[answers[i]])}</p>` +
      (ok ? '' : `<p>Correct: ${esc(q.options[q.answer])}</p>`) +
      `<p>${esc(q.explanation)}</p></div>`;
  }).join('');
  show('result');
}
$('againBtn').onclick = () => { show('setup'); updateAvail(); };

function esc(s) { return String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])); }
