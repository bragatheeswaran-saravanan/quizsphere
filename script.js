function calculateScore(questionsOrAnswers, userAnswers) {
  if (!Array.isArray(questionsOrAnswers) || !Array.isArray(userAnswers)) {
    return 0;
  }

  let total = 0;
  const len = Math.min(questionsOrAnswers.length, userAnswers.length);

  for (let idx = 0; idx < len; idx++) {
    const item = questionsOrAnswers[idx];
    const selected = userAnswers[idx];

    if (selected === undefined || selected === null) continue;

    // Case 1: Both arguments are parallel arrays (e.g., [1, 2, 3, 0] vs [1, 2, 3, 0] in test.js)
    if (typeof item === "number" || typeof item === "string") {
      if (selected === item) total++;
      continue;
    }

    // Case 2: First argument is an array of question objects
    if (!item || typeof item !== "object") continue;

    const expected =
      item.answer !== undefined
        ? item.answer
        : item.correctAnswer !== undefined
          ? item.correctAnswer
          : item.correct;

    if (expected === undefined) continue;

    if (typeof expected === "number") {
      if (selected === expected) total++;
    } else if (
      (Array.isArray(item.options) && item.options[selected] === expected) ||
      selected === expected
    ) {
      total++;
    }
  }

  return total;
}

if (typeof document !== "undefined" && typeof questions !== "undefined") {
  let currentIndex = 0;
  let userAnswers = [];

  const quizCard = document.getElementById("quiz-card");
  const resultCard = document.getElementById("result-card");
  const questionCounter = document.getElementById("question-counter");
  const liveScore = document.getElementById("live-score");
  const progressFill = document.getElementById("progress-fill");
  const questionText = document.getElementById("question-text");
  const optionsContainer = document.getElementById("options-container");
  const feedbackText = document.getElementById("feedback-text");
  const nextBtn = document.getElementById("next-btn");
  const restartBtn = document.getElementById("restart-btn");

  const letters = ["A", "B", "C", "D"];

  function getCorrectIndex(q) {
    return typeof q.answer === "number" ? q.answer : q.options.indexOf(q.answer);
  }
function renderQuestion() {
    const currentQ = questions[currentIndex];
    const total = questions.length;

    questionCounter.textContent = `Question ${currentIndex + 1} of ${total}`;
    liveScore.textContent = `Score: ${calculateScore(questions, userAnswers)}`;
    progressFill.style.width = `${(currentIndex / total) * 100}%`;

    questionText.textContent = currentQ.question;
    optionsContainer.innerHTML = "";
    feedbackText.textContent = "";
    nextBtn.disabled = true;
    nextBtn.textContent =
      currentIndex === total - 1 ? "Finish Quiz →" : "Next Question →";

    currentQ.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";

      const tag = document.createElement("span");
      tag.className = "option-tag";
      tag.textContent = letters[idx] || idx + 1;

      const label = document.createElement("span");
      label.textContent =
        typeof optText === "object" && optText !== null
          ? (optText.text ?? optText.label ?? "")
          : (optText ?? "");

      btn.append(tag, label);
      btn.addEventListener("click", () => handleAnswer(idx));
      optionsContainer.appendChild(btn);
    });
  }

  function handleAnswer(selectedIdx) {
    const currentQ = questions[currentIndex];
    const correctIdx = getCorrectIndex(currentQ);
    userAnswers[currentIndex] = selectedIdx;

    const buttons = optionsContainer.querySelectorAll(".option-btn");
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === correctIdx) btn.classList.add("correct");
      if (idx === selectedIdx && selectedIdx !== correctIdx) {
        btn.classList.add("wrong");
      }
    });

    if (selectedIdx === correctIdx) {
      feedbackText.textContent = "Correct!";
      feedbackText.style.color = "#34d399";
    } else {
      const correctLabel =
        correctIdx >= 0 && currentQ.options[correctIdx] !== undefined
          ? currentQ.options[correctIdx]
          : "N/A";
      feedbackText.textContent = `Incorrect — Answer: ${correctLabel}`;
      feedbackText.style.color = "#f87171";
    }

    liveScore.textContent = `Score: ${calculateScore(questions, userAnswers)}`;
    nextBtn.disabled = false;
  }
  function showResults() {
    const finalScore = calculateScore(questions, userAnswers);
    const total = questions.length;
    const accuracy = total > 0 ? Math.round((finalScore / total) * 100) : 0;

    const prevBest = Number(localStorage.getItem("quizsphere_best") || 0);
    const bestScore = Math.max(prevBest, finalScore);
    localStorage.setItem("quizsphere_best", String(bestScore));

    progressFill.style.width = "100%";
    quizCard.classList.add("hidden");
    resultCard.classList.remove("hidden");

    document.getElementById("final-score-text").textContent =
      `You scored ${finalScore} out of ${total}`;
    document.getElementById("accuracy-value").textContent = `${accuracy}%`;
    document.getElementById("best-score-value").textContent = `${bestScore} / ${total}`;
    document.getElementById("result-title").textContent =
      accuracy >= 80 ? "Outstanding!" : accuracy >= 50 ? "Well Done!" : "Keep Practicing!";
  }

  nextBtn.addEventListener("click", () => {
    currentIndex++;
    if (currentIndex < questions.length) {
      renderQuestion();
    } else {
      showResults();
    }
  });

  restartBtn.addEventListener("click", () => {
    currentIndex = 0;
    userAnswers = [];
    resultCard.classList.add("hidden");
    quizCard.classList.remove("hidden");
    renderQuestion();
  });

  renderQuestion();
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { calculateScore };
}