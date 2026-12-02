const questions = document.querySelectorAll('.question');
const resultEl = document.getElementById('result');
let answered = 0;
let correctCount = 0;

questions.forEach(question => {
  const correct = question.dataset.correct;
  const options = question.querySelectorAll('.option');

  options.forEach(btn => {
    btn.addEventListener('click', () => {
      // защита от повторного клика по тому же вопросу
      if (question.dataset.done) return;
      question.dataset.done = 'true';
      answered++;

      const chosen = btn.dataset.answer;

      options.forEach(opt => {
        opt.disabled = true;
        if (opt.dataset.answer === correct) opt.classList.add('correct');
        else if (opt === btn) opt.classList.add('wrong');
      });

      if (chosen === correct) correctCount++;

      if (answered === questions.length) {
        resultEl.textContent = `Правильных отве́тов: ${correctCount} из ${questions.length}`;
      }
    });
  });
});
