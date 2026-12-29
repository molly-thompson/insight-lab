

//quiz logic

import {
  initializeQuiz,
  resetQuiz,
  getCurrentQuestion,
  getQuestionCount,
  getCurrentIndex,
  answerCurrentQuestion,
  getQuizState,
} from "./modules/quiz-logic.js";
import { presentResults } from "./modules/results.js";
import {
  getOptionId,
  getOptionText,
} from "./modules/utils/quiz-data-utils.js";
import { setHidden, toggleScreens } from "./modules/utils/dom-utils.js";

// small helper to get DOM elements
function $id(id) {
  return document.getElementById(id);
}

const welcomeScreen = $id("welcome-screen");
const quizScreen = $id("quiz-screen");
const startAssessmentButton = $id("start-assessment-button");
const quizHeading = $id("quiz-heading");
const questionCounter = $id("question-counter");
const progressBar = $id("progress-bar");
const quizProgressContainer = $id("quiz-progress-container");
const resultsSection = $id("results");
const homeLogo = $id("home-logo");

// Show the quiz and start it
function startAssessment() {
  if (!welcomeScreen || !quizScreen) return;
  toggleScreens({
    hide: [welcomeScreen, resultsSection],
    show: [quizScreen],
  });
  if (quizHeading) quizHeading.focus();
  startQuiz();
}
if (homeLogo) {
  homeLogo.addEventListener("click", function (event) {
    event.preventDefault();

    resetQuiz();

    toggleScreens({
      hide: [quizScreen],
      show: [welcomeScreen],
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

if (startAssessmentButton) {
  startAssessmentButton.addEventListener("click", startAssessment);
}

document.addEventListener("quiz:restart", startAssessment);

function updateProgress(index) {
  const totalQuestions = getQuestionCount();
  if (!questionCounter || !progressBar || totalQuestions === 0) {
    return;
  }

  const currentQuestionNumber = index + 1;
  const progressPercentage = (currentQuestionNumber / totalQuestions) * 100;

  questionCounter.textContent = `Question ${currentQuestionNumber} of ${totalQuestions}`;
  progressBar.style.width = `${progressPercentage}%`;
  progressBar.textContent = `${Math.round(progressPercentage)}%`;
  progressBar.setAttribute(
    "aria-valuenow",
    String(Math.round(progressPercentage)),
  );
}
function startQuiz() {
  setHidden(quizProgressContainer, false);

  initializeQuiz();
  renderQuestion();
}

export function renderQuestionMarkup(question, currentIndex) {
  let optionsHtml = "";
  for (let i = 0; i < question.options.length; i++) {
    const option = question.options[i];
    const ansId = getOptionId(option, `${question.id}_${i}`);
    const text = getOptionText(option);
    optionsHtml += `<button class="quiz-option btn btn-outline-primary w-100 text-start" data-ansid="${ansId}" data-index="${i}">${text}</button>`;
  }

  return `
    <section class="quiz-card">
      <h2>Question ${currentIndex + 1}</h2>
      <p>${question.text}</p>
      <div class="quiz-options d-grid gap-4">${optionsHtml}</div>
    </section>
  `;
}

export function bindOptionHandlers(main, onSelect) {
  const buttons = main.querySelectorAll(".quiz-option");
  for (const btn of buttons) {
    btn.addEventListener("click", () => {
      onSelect(btn.dataset.ansid);
    });
    btn.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      btn.click();
    });
  }
}

function renderQuestion() {
  const question = getCurrentQuestion();
  const main = $id("quiz-content");
  if (!main || !question) return;

  const currentIndex = getCurrentIndex();
  updateProgress(currentIndex);
  main.innerHTML = renderQuestionMarkup(question, currentIndex);
  bindOptionHandlers(main, handleAnswer);

  const first = main.querySelector(".quiz-option");
  if (first) first.focus();
}

function handleAnswer(ansId) {
  const result = answerCurrentQuestion(ansId);
  if (result.next) {
    renderQuestion();
  } else {
    const { activeQuestions, userAnswers } = getQuizState();
    presentResults({ questions: activeQuestions, answers: userAnswers });
  }
}

// end quiz code
