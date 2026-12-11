
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

// ==========================================
// CONFIGURATION
// ==========================================

const CONSENT_KEY = "cookieConsent";
const POPUP_DELAY = 1500;

const EDUCATIONAL_PATHS = [
  "/quiz-synthese",
  "/quiz-academique",
  "/laboratoire",
];

// ==========================================
// COOKIE CONSENT
// ==========================================

const CookieConsent = () => {
  const [show, setShow] = useState(false);
  const location = useLocation();

  // ==========================================
  // VÉRIFICATION DU CONSENTEMENT
  // ==========================================

  useEffect(() => {
    // Si l'utilisateur a déjà accepté, aucune popup.
    const consent = localStorage.getItem(CONSENT_KEY);

    if (consent === "accepted") return;

    // Attend 5 secondes avant d'afficher la popup.
    const timer = setTimeout(() => {
      setShow(true);
    }, POPUP_DELAY);

    // Nettoyage du timer si le composant est démonté.
    return () => clearTimeout(timer);
  }, []);

  // ==========================================
  // DÉTECTION DE LA PAGE ACTUELLE
  // ==========================================

  const currentPath = location.pathname
    .replace(/\/+$/, "")
    .toLowerCase();

  const isEducationalTool = EDUCATIONAL_PATHS.includes(currentPath);

  // ==========================================
  // ACCEPTER LES COOKIES
  // ==========================================

  const acceptCookies = () => {
    localStorage.setItem(CONSENT_KEY, "accepted");

    window.dispatchEvent(new Event("cookieConsentChanged"));

    setShow(false);
  };

  // ==========================================
  // REFUSER LES COOKIES
  // ==========================================

  const rejectCookies = () => {
    // Le refus n'est pas enregistré.
    // La popup ne reviendra qu'après un rechargement
    // ou une nouvelle visite du site.

    setShow(false);
  };

  // Ne rien afficher avant la fin du délai.
  if (!show) return null;

  // ==========================================
  // COOKIE GATE - OUTILS PÉDAGOGIQUES
  // ==========================================

  if (isEducationalTool) {
    return (
      <div className="cookie-gate">
        <div className="cookie-gate__backdrop" />

        <div
          className="cookie-gate__modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-gate-title"
        >
       

          <span className="cookie-gate__eyebrow">
            ECSR RAFA · ESPACE PÉDAGOGIQUE
          </span>

          <h2 id="cookie-gate-title">
            Bienvenue dans votre espace pédagogique
          </h2>

          <p>
            Nos outils pédagogiques utilisent certaines préférences
            techniques pour assurer leur bon fonctionnement et
            améliorer votre expérience d'apprentissage.
          </p>

          <div className="cookie-gate__notice">
            <span aria-hidden="true">ⓘ</span>

            <p>
              Google Analytics nous permet également de mesurer
              la fréquentation de nos outils. Ces statistiques
              sont facultatives et ne conditionnent pas votre accès.
            </p>
          </div>

          <div className="cookie-gate__actions">
            <button
              type="button"
              className="cookie-gate__accept"
              onClick={acceptCookies}
            >
              Accepter les cookies
              <span aria-hidden="true">→</span>
            </button>

            <button
              type="button"
              className="cookie-gate__reject"
              onClick={rejectCookies}
            >
              Continuer sans cookies Analytics
            </button>
          </div>

          <Link
            to="/politique-cookies"
            className="cookie-gate__link"
            target="_blank"
            rel="noopener noreferrer"
          >
            En savoir plus sur nos cookies
          </Link>
        </div>
      </div>
    );
  }

  // ==========================================
  // POPUP CLASSIQUE - AUTRES PAGES
  // ==========================================

  return (
    <div
      className="cookie-popup"
      role="dialog"
      aria-label="Gestion des cookies"
    >
      <p>
        Nous utilisons des cookies afin d'assurer le bon fonctionnement du site,
        améliorer votre expérience et mesurer sa fréquentation avec Google
        Analytics uniquement après votre consentement.{" "}

        <Link
          to="/politique-cookies"
          target="_blank"
          rel="noopener noreferrer"
        >
          En savoir plus
        </Link>
      </p>

      <div className="cookie-actions">
        <button
          type="button"
          className="accept-btn"
          onClick={acceptCookies}
        >
          Accepter
        </button>

        <button
          type="button"
          className="reject-btn"
          onClick={rejectCookies}
        >
          Refuser
        </button>
      </div>
    </div>
  );
};

export default CookieConsent;
