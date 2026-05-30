import { fragen } from "./questions.ts";

// ============================================================
// QUIZ LOGIK
// Hier läuft das Quiz ab.
// ============================================================

// --- Zustand (State) ---
let aktuelleFrageIndex = 0;
let punkte = 0;

// --- Elemente aus dem HTML holen ---
const startScreen = document.getElementById("start-screen");
const questionScreen = document.getElementById("question-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");

const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreText = document.getElementById("score-text");

// --- Quiz starten ---
startBtn.addEventListener("click", quizStarten);
restartBtn.addEventListener("click", quizStarten);

function quizStarten() {
  aktuelleFrageIndex = 0;
  punkte = 0;
  totalQuestionsSpan.textContent = fragen.length.toString();

  zeigeScreen(questionScreen);
  zeigeFrage();
}

// --- Frage anzeigen ---
function zeigeFrage() {
  const frage = fragen[aktuelleFrageIndex];

  currentQuestionSpan.textContent = (aktuelleFrageIndex + 1).toString();
  questionText.textContent = frage.frage;

  // Alte Antworten löschen
  answersContainer.innerHTML = "";

  // Neue Antwort-Buttons erstellen
  frage.antworten.forEach(function (antwortText, index) {
    const btn = document.createElement("button");
    btn.textContent = antwortText;
    btn.addEventListener("click", function () {
      antwortGewaehlt(index);
    });
    answersContainer.appendChild(btn);
  });
}

// --- Antwort wurde angeklickt ---
function antwortGewaehlt(gewaehltIndex) {
  const frage = fragen[aktuelleFrageIndex];
  const buttons = answersContainer.querySelectorAll("button");

  // Alle Buttons deaktivieren (kein doppeltes Klicken)
  buttons.forEach(function (btn) {
    btn.disabled = true;
  });

  // Richtige und falsche Antwort einfärben
  buttons[frage.richtig].classList.add("richtig");

  if (gewaehltIndex !== frage.richtig) {
    buttons[gewaehltIndex].classList.add("falsch");
  } else {
    punkte++;
  }

  // Kurz warten, dann nächste Frage oder Resultat zeigen
  setTimeout(naechsteFrageOderResultat, 1000);
}

// --- Weiter zur nächsten Frage oder Resultat ---
function naechsteFrageOderResultat() {
  aktuelleFrageIndex++;

  if (aktuelleFrageIndex < fragen.length) {
    zeigeFrage();
  } else {
    zeigeResultat();
  }
}

// --- Resultat anzeigen ---
function zeigeResultat() {
  scoreText.textContent =
    "Du hast " +
    punkte +
    " von " +
    fragen.length +
    " Fragen richtig beantwortet!";
  zeigeScreen(resultScreen);
}

// --- Hilfsfunktion: Screen wechseln ---
function zeigeScreen(screen) {
  startScreen.classList.add("hidden");
  questionScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");

  screen.classList.remove("hidden");
}
