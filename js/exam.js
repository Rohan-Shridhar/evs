const main = document.getElementById("main");
function setup() {
  main.innerHTML = `<h1>Exam simulator</h1><div class="card"><h2>Pick topics</h2>
    <div class="grid">${TOPICS.map(t => `<label><input type="checkbox" value="${t.id}" checked> ${t.name}</label>`).join("")}</div>
    <p><label>Number of questions <input id="n" type="number" min="1" value="20"></label></p>
    <p id="msg" class="exp" hidden></p><button class="btn" id="go">Start exam</button></div>`;
  go.onclick = () => {
    const ids = [...main.querySelectorAll("input[type=checkbox]:checked")].map(c => c.value);
    const pool = ids.flatMap(i => QUESTIONS[i]);
    const n = Math.floor(+document.getElementById("n").value);
    const msg = document.getElementById("msg");
    if (!ids.length || !(n > 0)) { msg.hidden = false; msg.textContent = "Select at least one topic and enter a number above 0."; return; }
    start(shuffle(pool).slice(0, Math.min(n, pool.length)).map(q => ({ ...q, picked: null })));
  };
}
function start(qs) {
  main.innerHTML = `<h1>Exam</h1><div class="bar"><span id="prog">Answered 0 / ${qs.length}</span><button class="btn" id="sub">Submit</button></div>`;
  const els = qs.map((q, i) => { const e = renderQuestion(q, i + 1, false, () => prog.textContent = `Answered ${qs.filter(x => x.picked !== null).length} / ${qs.length}`); main.append(e); return e; });
  sub.onclick = () => {
    const un = qs.filter(q => q.picked === null).length;
    if (un && !confirm(`${un} unanswered. Submit anyway?`)) return;
    els.forEach(e => e._r());
    const ok = qs.filter(q => q.picked === q.a).length;
    const r = document.createElement("div"); r.className = "card";
    r.innerHTML = `<h2>Score: ${ok} / ${qs.length} (${Math.round(100 * ok / qs.length)}%)</h2><p>Scroll down to review explanations.</p><button class="btn" id="again">New exam</button>`;
    main.prepend(r); again.onclick = setup; scrollTo(0, 0); sub.disabled = true;
  };
}
setup();
