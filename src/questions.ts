// ============================================================
// FRAGEN
// Hier können Besucher neue Fragen hinzufügen!
//
// Aufbau einer Frage:
// {
//   frage:    "Der Fragetext",
//   antworten: ["Option A", "Option B", "Option C", "Option D"],
//   richtig:   0   <- Index der richtigen Antwort (0 = erste)
// }
// ============================================================

export const fragen = [
  {
    frage: "Wofür steht die Abkürzung ISE AG?",
    antworten: [
      "Intelligente Systeme Einsiedeln AG",
      "Individuelle Service Experten AG",
      "Informatik Solutions Einsiedeln AG",
      "Interne Software Engineering AG",
    ],
    richtig: 2,
  },
  {
    frage: "In welcher Stadt hat die ISE AG ihren Hauptsitz?",
    antworten: ["Zürich", "Schwyz", "Einsiedeln", "Luzern"],
    richtig: 2,
  },
  {
    frage: "Wie alt ist die ISE AG ungefähr?",
    antworten: [
      "Unter 10 Jahre",
      "Etwa 15 Jahre",
      "Etwa 20 Jahre",
      "Über 30 Jahre",
    ],
    richtig: 3,
  },
  {
    frage: "Wie viele Mitarbeitende hat die ISE AG ungefähr?",
    antworten: ["Unter 5", "Etwa 10", "Über 20", "Über 100"],
    richtig: 2,
  },
];
