
import React from "react";
import PdfReg from "/PDF/questions-verifications.pdf";
import laboImg from "../../assets/labo.png";
import quizzAca from "../../assets/quizzAca.png";
import quizzSynth from "../../assets/quizzSynth.png";
import laboImgStudent from "../../assets/laboImgStudent.png";
import useDocumentMeta from "../useDocumentMeta";

const CreateMultiChoice = () => {
  // Profils disponibles dans le laboratoire.
  const laboratoryRoles = [
    {
      id: "monitor",
      className: "multiChoice-lab-role--monitor",
      label: "ACCOMPAGNEMENT",
      title: "Moniteur",
      description:
        "Un espace dédié au moniteur pour accompagner les élèves dans leur préparation et suivre leur apprentissage des questions du permis.",
      image: laboImg,
      imageAlt: "Aperçu du laboratoire pour le moniteur",
      ariaLabel: "Accéder au laboratoire en tant que moniteur",
    },
    {
      id: "student",
      className: "multiChoice-lab-role--student",
      label: "APPRENTISSAGE",
      title: "Élève",
      description:
        "Un espace pour s'entraîner aux questions du permis, progresser à son rythme et renforcer ses connaissances grâce aux différentes séries.",
      image: laboImgStudent,
      imageAlt: "Aperçu du laboratoire pour l'élève",
      ariaLabel: "Accéder au laboratoire en tant qu'élève",
    },
  ];

  // Méthodes de quiz disponibles.
  const quizMethods = [
    {
      id: "academic",
      method: "MÉTHODE 01",
      title: "Quiz Méthode Académique",
      image: quizzAca,
      imageAlt: "Aperçu du quiz méthode académique",
      features: [
        "100 séries · 3 questions par série",
        "300 questions et 300 réponses exactes",
        "Formulation officielle identique",
        "Apprentissage précis et académique",
      ],
      buttonLabel: "Accéder au Quiz Académique",
      href: "/quiz-academique",
    },
    {
      id: "synthesis",
      method: "MÉTHODE 02",
      title: "Quiz Méthode Synthèse",
      image: quizzSynth,
      imageAlt: "Aperçu du quiz méthode synthèse",
      features: [
        "158 questions optimisées",
        "142 doublons ou questions similaires supprimés",
        "Notions identiques couvertes",
        "Apprentissage rapide et efficace",
      ],
      buttonLabel: "Accéder au Quiz Synthèse",
      href: "/quiz-synthese",
    },
  ];

  // Référencement de la page.
  useDocumentMeta({
    title: "Méthodes d'apprentissage | ECSR Rafa Auto Conduite",
    description:
      "Découvrez nos différentes méthodes d'apprentissage des questions du permis B : laboratoire, quiz académique, quiz synthèse et PDF officiel.",
    canonical: "https://ecsr-rafa.com/quiz-permis-page",
  });

  return (
    <main className="multiChoice-page">
      {/* Présentation de la page et accès au PDF officiel. */}
      <header className="multiChoice-hero">

        <h1>Choisissez votre méthode d’apprentissage</h1>

        <p>
          Nous proposons trois façons de préparer efficacement les questions
          du permis : un laboratoire d'entraînement et deux formats de quiz
          adaptés à différents profils d’apprentissage.
          <strong> Totalement gratuit.</strong>
        </p>

        <a
          href={PdfReg}
          target="_blank"
          rel="noopener noreferrer"
          className="multiChoice-btn"
        >
          Consulter le PDF officiel
        </a>
      </header>

      {/* Regroupe toutes les méthodes d'apprentissage. */}
      <div className="multiChoice-container">
        {/* LABORATOIRE */}
        <section
          className="multiChoice-card multiChoice-card--primary"
          aria-labelledby="multiChoice-lab-title"
        >
          <div className="multiChoice-lab-header">
            <span className="multiChoice-section-tag">
              ESPACE D'ENTRAÎNEMENT
            </span>

            <h2 id="multiChoice-lab-title">Laboratoire</h2>

            <p>
              Un espace de travail intégré au site pour s'entraîner
              progressivement aux questions du permis. Les questions sont
              organisées en séries afin de faciliter les révisions et le suivi
              des progrès.
            </p>
          </div>

          {/* Accès au laboratoire selon le profil choisi. */}
          <div className="multiChoice-lab-roles">
            {laboratoryRoles.map((role) => (
              <a
                key={role.id}
                href={`/laboratoire?profil=${role.id}`}
                className={`multiChoice-lab-role ${role.className}`}
                aria-label={role.ariaLabel}
              >
                <div className="multiChoice-lab-role__visual">
                  <img
                    src={role.image}
                    alt={role.imageAlt}
                    className="multiChoice-lab-role__image"
                    loading="lazy"
                  />
                </div>

                <div className="multiChoice-lab-role__content">
                  <span className="multiChoice-lab-role__label">
                    {role.label}
                  </span>

                  <h3>{role.title}</h3>

                  <p>{role.description}</p>

                  <span className="multiChoice-lab-role__link">
                    Accéder à l'espace
                    <span aria-hidden="true"> →</span>
                  </span>
                </div>
              </a>
            ))}
          </div>

          {/* Statistiques et accès général au laboratoire. */}
          <div className="multiChoice-lab-footer">
            <div className="multiChoice-card__stats">
              <span className="multiChoice-stats-number">100</span>
              <span>séries disponibles</span>

              <span className="multiChoice-stats-separator">·</span>

              <span className="multiChoice-stats-number">3</span>
              <span>questions par série</span>
            </div>

            <a
              href="/laboratoire"
              target="_blank"
              rel="noopener noreferrer"
              className="multiChoice-btn secondary"
            >
              Accéder au laboratoire
            </a>
          </div>
        </section>

        {/* QUIZ ACADÉMIQUE ET QUIZ SYNTHÈSE */}
        <div className="multiChoice-bottom">
          {quizMethods.map((quiz) => (
            // Toute la carte est cliquable.
            <a
              key={quiz.id}
              href={quiz.href}
              className={`multiChoice-card multiChoice-card--quiz multiChoice-card--${quiz.id}`}
              aria-label={`Accéder à ${quiz.title}`}
            >
              <div className="multiChoice-quiz-header">
                <span className="multiChoice-section-tag">
                  {quiz.method}
                </span>

                <h3>{quiz.title}</h3>
              </div>

              <div className="multiChoice-card__body">
                {/* Aperçu visuel du quiz. */}
                <div className="multiChoice-card__visual">
                  <img
                    src={quiz.image}
                    alt={quiz.imageAlt}
                    className="multiChoice-image"
                    loading="lazy"
                  />
                </div>

                <div className="multiChoice-card__info">
                  <div className="card-content">
                    {quiz.features.map((feature, index) => (
                      <p key={`${quiz.id}-feature-${index}`}>
                        {feature}
                      </p>
                    ))}
                  </div>

                  {/* Bouton visuel : la carte entière est déjà cliquable. */}
                  <span className="multiChoice-btn secondary">
                    {quiz.buttonLabel}
                    <span aria-hidden="true"> →</span>
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
};

export default CreateMultiChoice;
