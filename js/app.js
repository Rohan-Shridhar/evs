// Shared: header + question renderer. Used by quiz.js and exam.js.
document.querySelector("header").innerHTML =
  '<nav><b>Aptitude Revision</b><a href="index.html">Notes</a><a href="quiz.html">Topic quizzes</a><a href="exam.html">Exam simulator</a></nav>';

const L = "ABCD";
function shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// Renders one question card. instant=true reveals the answer on click (quiz); false just records the pick (exam).
function renderQuestion(q, n, instant, onPick) {
  const el = document.createElement("section");
  el.className = "card q";
  el.innerHTML = `<p>${n}. ${q.q}</p>`;
  const exp = document.createElement("div"); exp.className = "exp"; exp.hidden = true; exp.textContent = q.e;
  const btns = q.o.map((t, i) => {
    const b = document.createElement("button");
    b.className = "opt"; b.textContent = `${L[i]}. ${t}`;
    b.onclick = () => {
      if (el.dataset.done) { if (!instant) { btns.forEach(x => x.classList.remove("sel")); b.classList.add("sel"); q.picked = i; onPick && onPick(); } return; }
      q.picked = i;
      if (instant) { reveal(el, q, btns, exp); onPick && onPick(); } else { btns.forEach(x => x.classList.remove("sel")); b.classList.add("sel"); el.dataset.done = "1"; onPick && onPick(); }
    };
    el.append(b); return b;
  });
  el.append(exp); el._r = () => reveal(el, q, btns, exp);
  return el;
}
function reveal(el, q, btns, exp) {
  el.dataset.done = "1";
  btns.forEach((b, i) => { b.disabled = true; b.classList.remove("sel"); if (i === q.a) b.classList.add("ok"); else if (i === q.picked) b.classList.add("no"); });
  exp.hidden = false;
}
