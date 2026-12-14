const main = document.getElementById("main");
const id = new URLSearchParams(location.search).get("t");
const topic = TOPICS.find(t => t.id === id);
if (!topic) {
  main.innerHTML = "<h1>Topic quizzes</h1><p>50 questions per topic, with an explanation after each answer.</p>" +
    TOPICS.map(t => `<div class="card"><h2>${t.name}</h2><a class="btn" href="quiz.html?t=${t.id}">Start 50 questions</a></div>`).join("");
} else {
  document.title = topic.name + " quiz";
  const qs = QUESTIONS[id].map(q => ({ ...q, picked: null }));
  main.innerHTML = `<h1>${topic.name}</h1><div class="bar"><span id="prog">Answered 0 / 50</span><span id="score">Score 0</span></div>`;
  const upd = () => {
    const done = qs.filter(q => q.picked !== null), ok = done.filter(q => q.picked === q.a).length;
    prog.textContent = `Answered ${done.length} / ${qs.length}`; score.textContent = `Score ${ok}`;
  };
  qs.forEach((q, i) => main.append(renderQuestion(q, i + 1, true, upd)));
  main.insertAdjacentHTML("beforeend", '<p><a class="btn alt" href="quiz.html">All topics</a> <a class="btn" href="exam.html">Try the exam simulator</a></p>');
}
