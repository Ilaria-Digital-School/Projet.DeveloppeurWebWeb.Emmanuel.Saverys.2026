
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import data from "../data/allQuestions.json";
import useDocumentMeta from "../component/useDocumentMeta";

// Paramètres utilisés par défaut.
const DEFAULT_SETTINGS = {
  cards: 3,
  openByDefault: true,
  compactMode: false,
  animations: true,
};

// Paramètres du moniteur.
const MONITOR_SETTINGS = {
  cards: 3,
  openByDefault: true,
  compactMode: true,
  animations: true,
};

// Paramètres de l'élève.
const STUDENT_SETTINGS = {
  cards: 3,
  openByDefault: false,
  compactMode: true,
  animations: true,
};

export default function QuestionsExam() {
  const [searchParams] = useSearchParams();

  // Récupère les questions depuis le JSON.
  const questions = data.questions || data;

  // Regroupe les questions par numéro de série.
  const grouped = useMemo(() => {
    const g = {};

    questions.forEach((q) => {
      // Crée un tableau pour cette série si nécessaire.
      if (!g[q.id]) {
        g[q.id] = [];
      }

      // Ajoute la question à sa série.
      g[q.id].push(q);
    });

    return g;
  }, [questions]);

  // Récupère les numéros de série et les trie.
  const series = Object.keys(grouped)
    .map(Number)
    .sort((a, b) => a - b);

  // Récupère la dernière session sauvegardée.
  const saved = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("exam") || "{}");
    } catch {
      return {};
    }
  }, []);

  // Identifie le profil choisi dans l'URL.
  const profile = searchParams.get("profil");

  // Sélectionne les paramètres du profil.
  const profileSettings =
    profile === "monitor"
      ? MONITOR_SETTINGS
      : profile === "student"
        ? STUDENT_SETTINGS
        : null;

  // Mémorise la série actuellement sélectionnée.
  const [serie, setSerie] = useState(saved.serie || series[0]);

  // Garde le numéro affiché dans le champ de saisie.
  const [serieInput, setSerieInput] = useState(
    String(saved.serie || series[0])
  );

  // Mémorise la position de la question actuelle.
  const [index, setIndex] = useState(saved.index || 0);

  // Mémorise les réponses ouvertes ou masquées.
  const [openMap, setOpenMap] = useState({});

  // Charge les paramètres du profil ou ceux sauvegardés.
  const [settings, setSettings] = useState(
    profileSettings || saved.settings || DEFAULT_SETTINGS
  );

  // Contrôle l'ouverture des paramètres.
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Applique les réglages quand le profil change.
  useEffect(() => {
    if (profileSettings) {
      setSettings(profileSettings);
      setOpenMap({});
    }
  }, [profile]);

  // Récupère les questions de la série sélectionnée.
  const current = grouped[serie] || [];

  // Sauvegarde la progression et les paramètres.
  useEffect(() => {
    localStorage.setItem(
      "exam",
      JSON.stringify({
        serie,
        index,
        settings,
      })
    );
  }, [serie, index, settings]);

  // Change de série et remet la navigation à zéro.
  const changeSerie = (newSerie) => {
    const value = Number(newSerie);

    setSerie(value);
    setSerieInput(String(value));
    setIndex(0);
    setOpenMap({});
  };

  // Sélectionne une série au hasard.
  const randomSerie = () => {
    const random = series[Math.floor(Math.random() * series.length)];

    changeSerie(random);
  };

  // Ouvre ou masque la réponse d'une question.
  const toggleAnswer = (index) => {
    setOpenMap((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  // Retourne la classe CSS de la catégorie.
  const getBadge = (cat) => {
    if (cat === "VI" || cat === "VE") return "ve";

    if (cat === "QSER") return "qser";

    return "secours";
  };

  // Affiche trois questions ou celle sélectionnée.
  const visibleQuestions =
    settings.cards === 3 ? current.slice(0, 3) : [current[index]];

  // Définit le titre et la description de la page.
  useDocumentMeta({
    title: "Laboratoire | ECSR Rafa Auto Conduite",
    description:
      "Entraînez-vous avec toutes les séries de questions du permis B. Suivez votre progression et révisez efficacement grâce à notre quiz complet.",
    canonical: "https://ecsr-rafa.com/laboratoire",
  });

  return (
    <div className="exam-page">
      {/* Titre principal de la page. */}
      <div className="exam-header">
        <h1>Laboratoire</h1>
      </div>


      {/* Saisie du numéro de série et accès aux paramètres. */}
      <div className="serie-header">
        <div className="serie-controls">
          <div className="serie-title">
            <span>Série</span>

            <input
              type="number"
              min={series[0]}
              max={series[series.length - 1]}
              value={serieInput}
              onChange={(e) => {
                const value = e.target.value;

                setSerieInput(value);

                // Attend qu'un numéro soit saisi.
                if (value === "") return;

                const number = Number(value);

                // Change de série uniquement si elle existe.
                if (grouped[number]) {
                  setSerie(number);
                  setIndex(0);
                  setOpenMap({});
                }
              }}
            />
          </div>

          <div className="serie-actions">
            {/* Ouvre la fenêtre des paramètres. */}
            <button
              className="settings-btn"
              onClick={() => setSettingsOpen(true)}
              type="button"
              aria-label="Ouvrir les paramètres"
            >
              <span aria-hidden="true">⚙</span>
              <span>Paramètres</span>
            </button>

            {/* Sélectionne une série au hasard. */}
            <button
              className="random-btn"
              onClick={randomSerie}
              title="Sélectionner une série au hasard"
              aria-label="Tirage aléatoire d'une série"
              type="button"
            >
              <span aria-hidden="true">↻</span>
              <span>Tirage aléatoire</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sélection d'une série. */}
      <div className="serie-header">
        <div className="series-select">
          <select
            value={serie}
            onChange={(e) => changeSerie(e.target.value)}
          >
            {series.map((s) => (
              <option key={s} value={s}>
                Série {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Affichage des questions sous forme de cartes. */}
      <div
        className={`questions ${settings.cards === 3 ? "grid-3" : "grid-1"}`}
      >
        {visibleQuestions.map((question, i) => (
          <div
            key={i}
            className={`question-card ${settings.compactMode ? "compact" : ""}`}
          >
            {/* Affiche la catégorie de la question. */}
            <span className={`badge ${getBadge(question.categorie)}`}>
              {question.categorie}
            </span>

            {/* Affiche l'intitulé de la question. */}
            <h3>{question.question}</h3>

            {/* Affiche le bouton si les réponses auto sont désactivées. */}
            {!settings.openByDefault && !openMap[i] && (
              <button
                className="answer-btn"
                onClick={() => toggleAnswer(i)}
                type="button"
              >
                Voir la réponse
              </button>
            )}

            {/* Affiche la réponse selon le paramètre choisi. */}
            {(settings.openByDefault || openMap[i]) && (
              <div className="answer">{question.reponse}</div>
            )}
          </div>
        ))}
      </div>

      {/* Navigation des catégories en mode une carte. */}
      {settings.cards !== 3 && (
        <div className="question-nav">
          {/* Sélectionne VE / VI. */}
          <button
            className={`qbtn q-blue ${index === 0 ? "active" : ""}`}
            onClick={() => {
              setIndex(0);
              setOpenMap({});
            }}
            type="button"
          >
            VE / VI
          </button>

          {/* Sélectionne QSER. */}
          <button
            className={`qbtn q-purple ${index === 1 ? "active" : ""}`}
            onClick={() => {
              setIndex(1);
              setOpenMap({});
            }}
            type="button"
          >
            QSER
          </button>

          {/* Sélectionne les premiers secours. */}
          <button
            className={`qbtn q-green ${index === 2 ? "active" : ""}`}
            onClick={() => {
              setIndex(2);
              setOpenMap({});
            }}
            type="button"
          >
            1ers secours
          </button>
        </div>
      )}

      {/* Fenêtre de configuration des paramètres. */}
      {settingsOpen && (
        <div
          className="settings-overlay"
          onClick={() => setSettingsOpen(false)}
        >
          <div
            className="settings-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="settings-header">
              <h3>Paramètres</h3>

              {/* Ferme les paramètres. */}
              <button
                className="close-settings"
                onClick={() => setSettingsOpen(false)}
                type="button"
                aria-label="Fermer les paramètres"
              >
                ✕
              </button>
            </div>

            {/* Active ou désactive les réponses automatiques. */}
            <label>
              Réponses auto
              <input
                type="checkbox"
                checked={settings.openByDefault}
                onChange={() =>
                  setSettings((prev) => ({
                    ...prev,
                    openByDefault: !prev.openByDefault,
                  }))
                }
              />
            </label>

            {/* Active ou désactive le mode trois cartes. */}
            <label>
              Mode 3 cartes
              <input
                type="checkbox"
                checked={settings.cards === 3}
                onChange={() =>
                  setSettings((prev) => ({
                    ...prev,
                    cards: prev.cards === 3 ? 1 : 3,
                  }))
                }
              />
            </label>

            {/* Active ou désactive l'interface compacte. */}
            <label>
              Interface compacte
              <input
                type="checkbox"
                checked={settings.compactMode}
                onChange={() =>
                  setSettings((prev) => ({
                    ...prev,
                    compactMode: !prev.compactMode,
                  }))
                }
              />
            </label>
          </div>
        </div>
      )}

      {/* Navigation vers la série précédente ou suivante. */}
      <div className="multiChoice-navigation">
        {/* Passe à la série précédente si elle existe. */}
        <button
          className="nav-btn prev"
          disabled={series.indexOf(serie) === 0}
          onClick={() => changeSerie(series[series.indexOf(serie) - 1])}
          type="button"
        >
          ← Série précédente
        </button>

        {/* Passe à la série suivante si elle existe. */}
        <button
          className="nav-btn next"
          disabled={series.indexOf(serie) === series.length - 1}
          onClick={() => changeSerie(series[series.indexOf(serie) + 1])}
          type="button"
        >
          Série suivante →
        </button>
      </div>
    </div>
  );
}
