let currentQuestionIndex = 0;
let score = 0;
let answered = false;
let userAnswers = [];
let progressText = null;
let questionText = null;
let optionsContainer = null;
let scoreText = null;
let nextBtn = null;
let quizContainer = null;
let resultContainer = null;
let finalScoreText = null;
let restartBtn = null;

if (typeof document !== "undefined") {
  progressText = document.getElementById("progress-text");
  questionText = document.getElementById("question-text");
  optionsContainer = document.getElementById("options-container");
  scoreText = document.getElementById("score-text");
  nextBtn = document.getElementById("next-btn");
  quizContainer = document.getElementById("quiz-container");
  resultContainer = document.getElementById("result-container");
  finalScoreText = document.getElementById("final-score-text");
  restartBtn = document.getElementById("restart-btn");
}
function calculateScore(userAnswers, correctAnswers) {
  if (!Array.isArray(userAnswers) || !Array.isArray(correctAnswers)) {
    return 0;
  }

  let totalScore = 0;
  for (let i = 0; i < correctAnswers.length; i++) {
    if (userAnswers[i] !== undefined && userAnswers[i] === correctAnswers[i]) {
      totalScore++;
    }
  }
  return totalScore;
}

function loadQuestion() {
  answered = false;
  nextBtn.disabled = true;

  const currentQuestion = questions[currentQuestionIndex];
  progressText.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
  questionText.textContent = currentQuestion.question;
  scoreText.textContent = `Score: ${score}`;
  optionsContainer.innerHTML = "";

  currentQuestion.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-btn";
    button.textContent = option;
    button.addEventListener("click", () => selectOption(index, button));
    optionsContainer.appendChild(button);
  });

  nextBtn.textContent =
    currentQuestionIndex === questions.length - 1 ? "Finish" : "Next";
}

function selectOption(selectedIndex, clickedButton) {
  if (answered) return;
  answered = true;

  const correctIndex = questions[currentQuestionIndex].answer;
  const allOptionButtons = optionsContainer.querySelectorAll(".option-btn");

  allOptionButtons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === correctIndex) {
      btn.classList.add("correct");
    }
  });

  userAnswers[currentQuestionIndex] = selectedIndex;
  const correctAnswers = questions.map((q) => q.answer);
  score = calculateScore(userAnswers, correctAnswers);
  scoreText.textContent = `Score: ${score}`;

  if (selectedIndex !== correctIndex) {
    clickedButton.classList.add("wrong");
  }

  nextBtn.disabled = false;
}

function handleNext() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  quizContainer.hidden = true;
  resultContainer.hidden = false;
  finalScoreText.textContent = `You scored ${score} out of ${questions.length}.`;
}

function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  answered = false;
  userAnswers = [];
  resultContainer.hidden = true;
  quizContainer.hidden = false;
  loadQuestion();
}

if (typeof document !== "undefined") {
  nextBtn.addEventListener("click", handleNext);
  restartBtn.addEventListener("click", restartQuiz);
  loadQuestion();
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { calculateScore };
}