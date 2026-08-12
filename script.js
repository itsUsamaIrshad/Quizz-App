// ==================== DOM ELEMENTS ====================

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const scorePercentage = document.getElementById("score-percentage");
const resultMessage = document.getElementById("result-message");
const progressBar = document.getElementById("progress");
const answerStatus = document.getElementById("answer-status");
const questionCount = document.getElementById("question-count");

// ==================== QUESTIONS ====================

const quizQuestions = [
  {
    question: "Which language is primarily used to style web pages?",
    answers: [
      { text: "HTML", correct: false },
      { text: "CSS", correct: true },
      { text: "JavaScript", correct: false },
      { text: "Python", correct: false },
    ],
  },

  {
    question: "Which company developed the Android operating system?",
    answers: [
      { text: "Apple", correct: false },
      { text: "Microsoft", correct: false },
      { text: "Google", correct: true },
      { text: "IBM", correct: false },
    ],
  },

  {
    question: "How many continents are there on Earth?",
    answers: [
      { text: "5", correct: false },
      { text: "6", correct: false },
      { text: "7", correct: true },
      { text: "8", correct: false },
    ],
  },

  {
    question: "Which HTML tag is used to create a hyperlink?",
    answers: [
      { text: "<link>", correct: false },
      { text: "<a>", correct: true },
      { text: "<href>", correct: false },
      { text: "<url>", correct: false },
    ],
  },

  {
    question:
      "Which method is used to add an element to the end of a JavaScript array?",
    answers: [
      { text: "push()", correct: true },
      { text: "pop()", correct: false },
      { text: "shift()", correct: false },
      { text: "slice()", correct: false },
    ],
  },
];

// ==================== QUIZ STATE ====================

let currentQuestionIndex = 0;

let score = 0;

let answerDisabled = false;

// ==================== INITIAL SETUP ====================

totalQuestionsSpan.textContent = quizQuestions.length;

maxScoreSpan.textContent = quizQuestions.length;

questionCount.textContent = quizQuestions.length;

// ==================== EVENT LISTENERS ====================

startButton.addEventListener("click", startQuiz);

nextButton.addEventListener("click", nextQuestion);

restartButton.addEventListener("click", restartQuiz);

// ==================== START QUIZ ====================

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;

  scoreSpan.textContent = score;

  showScreen(quizScreen);
  /////////////// go to select screen

  showQuestion();
}

// ==================== SHOW QUESTION ====================

function showQuestion() {
  answerDisabled = false;
  nextButton.disabled = true;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  // Question number

  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  // Progress

  const progressPercent =
    ((currentQuestionIndex + 1) / quizQuestions.length) * 100;

  progressBar.style.width = progressPercent + "%";

  // Question

  questionText.textContent = currentQuestion.question;

  // Remove old answers

  answersContainer.innerHTML = "";

  // Create new answers

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");

    button.textContent = answer.text;

    button.classList.add("answer-btn");

    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);

    answersContainer.appendChild(button);
  });
}

// ==================== SELECT ANSWER ====================

function selectAnswer(event) {
  if (answerDisabled) {
    return;
  }

  answerDisabled = true;

  const selectedButton = event.target;

  const isCorrect = selectedButton.dataset.correct === "true";

  const answerButtons = answersContainer.querySelectorAll(".answer-btn");

  // Show correct answer

  answerButtons.forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
  });

  // Check selected answer

  if (isCorrect) {
    score++;

    scoreSpan.textContent = score;

    answerStatus.textContent = "Correct!";
  } else {
    selectedButton.classList.add("incorrect");

    answerStatus.textContent = "Incorrect!";
  }

  nextButton.disabled = false;
}

// ==================== NEXT QUESTION ====================

function nextQuestion() {
  currentQuestionIndex++;

  if (currentQuestionIndex < quizQuestions.length) {
    showQuestion();
  } else {
    showResults();
  }
}

// ==================== SHOW RESULTS ====================

function showResults() {
  showScreen(resultScreen);

  finalScoreSpan.textContent = score;

  const percentage = Math.round((score / quizQuestions.length) * 100);

  scorePercentage.textContent = percentage + "%";

  if (percentage === 100) {
    resultMessage.textContent = "Perfect! You're a genius! ";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Excellent! You know your stuff! ";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good job! Keep learning! ";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad! You can do better! ";
  } else {
    resultMessage.textContent = "Keep studying and try again! ";
  }
}

// ==================== RESTART QUIZ ====================

function restartQuiz() {
  currentQuestionIndex = 0;

  score = 0;

  scoreSpan.textContent = score;

  progressBar.style.width = "0%";

  showScreen(startScreen);
}

// ==================== SCREEN CONTROLLER ====================

function showScreen(screen) {
  startScreen.classList.remove("active");

  quizScreen.classList.remove("active");

  resultScreen.classList.remove("active");

  screen.classList.add("active");
}
