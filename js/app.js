const STORAGE_KEY = "pulsecraft-quiz-progress";

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveProgress(progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

let progress = loadProgress();
let currentModuleId = null;
let currentQuestionIndex = 0;
let currentScore = 0;
let currentAnswers = [];
let currentPersona = localStorage.getItem("pulsecraft-persona") || null;

const gateScreen = document.getElementById("gate-screen");
const personaScreen = document.getElementById("persona-screen");
const homeScreen = document.getElementById("home-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const screens = [gateScreen, personaScreen, homeScreen, quizScreen, resultScreen];
function showScreen(target) {
  screens.forEach((s) => s.classList.add("hidden"));
  target.classList.remove("hidden");
}

const crewSidebar = document.getElementById("crew-sidebar");
function setCrewVisible(visible, moduleId) {
  if (!visible) {
    crewSidebar.classList.add("hidden");
    return;
  }
  crewSidebar.classList.remove("hidden");
  renderCrewPanel(moduleId || "lobby");
}

document.getElementById("enter-btn").addEventListener("click", () => {
  const name = document.getElementById("name-input").value.trim();
  if (!name) return;
  localStorage.setItem("pulsecraft-user", name);
  if (currentPersona) {
    renderHome();
  } else {
    renderPersonaSelect();
  }
});

document.querySelectorAll(".persona-card").forEach((card) => {
  card.addEventListener("click", () => {
    currentPersona = card.dataset.persona;
    localStorage.setItem("pulsecraft-persona", currentPersona);
    renderHome();
  });
});

document.getElementById("change-persona-link").addEventListener("click", renderPersonaSelect);
document.getElementById("back-to-home").addEventListener("click", renderHome);
document.getElementById("restart-all").addEventListener("click", () => {
  progress = {};
  saveProgress(progress);
  renderHome();
});

function renderPersonaSelect() {
  showScreen(personaScreen);
  setCrewVisible(true, "lobby");
}

function renderHome() {
  showScreen(homeScreen);
  setCrewVisible(false);

  const user = localStorage.getItem("pulsecraft-user") || "there";
  document.getElementById("welcome-name").textContent = user;

  const personaInfo = PERSONAS[currentPersona] || PERSONAS.sales;
  document.getElementById("current-persona-label").textContent =
    `${personaInfo.icon} ${personaInfo.title} track`;

  const list = document.getElementById("module-list");
  list.innerHTML = "";

  const completedCount = MODULES.filter((m) => progress[m.id]?.completed).length;
  document.getElementById("overall-progress").textContent =
    `${completedCount} / ${MODULES.length} modules completed`;

  if (completedCount === MODULES.length) {
    document.getElementById("master-badge").classList.remove("hidden");
  } else {
    document.getElementById("master-badge").classList.add("hidden");
  }

  MODULES.forEach((mod) => {
    const entry = progress[mod.id];
    const card = document.createElement("div");
    card.className = "module-card" + (entry?.completed ? " completed" : "");

    card.innerHTML = `
      <div class="module-card-header">
        <h3>${mod.icon} ${mod.title}</h3>
        ${entry?.completed ? `<span class="badge">✓ ${entry.score}/${mod.total}</span>` : ""}
      </div>
      <p>${mod.description}</p>
      <p class="persona-hook">${mod.personaHook[currentPersona] || ""}</p>
      <button class="start-btn" data-id="${mod.id}">
        ${entry?.completed ? "Retake quiz" : "Start quiz"}
      </button>
    `;
    list.appendChild(card);
  });

  list.querySelectorAll(".start-btn").forEach((btn) => {
    btn.addEventListener("click", () => startModule(btn.dataset.id));
  });
}

function startModule(moduleId) {
  currentModuleId = moduleId;
  currentQuestionIndex = 0;
  currentScore = 0;
  currentAnswers = [];
  showScreen(quizScreen);
  setCrewVisible(true, moduleId);
  renderQuestion();
}

function renderQuestion() {
  const mod = MODULES.find((m) => m.id === currentModuleId);
  const question = mod.questions[currentQuestionIndex];

  document.getElementById("quiz-module-title").innerHTML =
    `${mod.icon} ${mod.title}`;
  document.getElementById("quiz-module-desc").textContent = mod.description;
  document.getElementById("quiz-progress").textContent =
    `Question ${currentQuestionIndex + 1} of ${mod.questions.length}`;
  document.getElementById("quiz-question").textContent = question.q;

  const optionsEl = document.getElementById("quiz-options");
  optionsEl.innerHTML = "";
  document.getElementById("explanation-box").classList.add("hidden");

  question.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => selectAnswer(i, question, btn, optionsEl));
    optionsEl.appendChild(btn);
  });

  document.getElementById("next-btn").classList.add("hidden");
}

function selectAnswer(selected, question, btn, optionsEl) {
  const allBtns = optionsEl.querySelectorAll(".option-btn");
  allBtns.forEach((b) => (b.disabled = true));

  const wasCorrect = selected === question.answer;
  allBtns[question.answer].classList.add("correct");
  if (!wasCorrect) {
    btn.classList.add("incorrect");
  } else {
    currentScore++;
  }

  currentAnswers.push({
    q: question.q,
    selectedText: question.options[selected],
    correctText: question.options[question.answer],
    wasCorrect,
    explanation: question.explanation,
    sourceLabel: question.sourceLabel,
  });

  const box = document.getElementById("explanation-box");
  box.classList.remove("hidden", "is-correct", "is-incorrect");
  box.classList.add(wasCorrect ? "is-correct" : "is-incorrect");
  box.innerHTML = `
    ${wasCorrect ? "✓ Correct — " : "✗ Not quite — "}${question.explanation}
    <span class="source-label">${question.sourceLabel}</span>
  `;

  document.getElementById("next-btn").classList.remove("hidden");
}

document.getElementById("next-btn").addEventListener("click", () => {
  const mod = MODULES.find((m) => m.id === currentModuleId);
  currentQuestionIndex++;
  if (currentQuestionIndex < mod.questions.length) {
    renderQuestion();
  } else {
    finishModule(mod);
  }
});

function finishModule(mod) {
  progress[mod.id] = {
    completed: true,
    score: currentScore,
    total: mod.questions.length,
  };
  saveProgress(progress);

  showScreen(resultScreen);
  setCrewVisible(true, mod.id);

  document.getElementById("result-title").textContent = `${mod.icon} ${mod.title} complete`;
  document.getElementById("result-score").textContent =
    `You scored ${currentScore} / ${mod.questions.length}`;

  const reviewList = document.getElementById("review-list");
  reviewList.innerHTML = "";
  currentAnswers.forEach((a) => {
    const item = document.createElement("div");
    item.className = "review-item";
    item.innerHTML = `
      <div class="review-q">${a.q}</div>
      <div class="review-answer ${a.wasCorrect ? "correct" : "incorrect"}">
        Your answer: ${a.selectedText}
      </div>
      ${!a.wasCorrect ? `<div class="review-answer correct">Correct answer: ${a.correctText}</div>` : ""}
    `;
    reviewList.appendChild(item);
  });
}

// Entry point
(function init() {
  const existingUser = localStorage.getItem("pulsecraft-user");
  if (existingUser && currentPersona) {
    renderHome();
  } else if (existingUser) {
    renderPersonaSelect();
  }
})();
