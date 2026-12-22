
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const CreateTarif = ({ leftTitle, leftItems = [], rightTitle, rightItems = [] }) => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  // Regroupe toutes les prestations.
  const services = [
    ...leftItems.map((item) => ({ ...item, category: leftTitle })),
    ...rightItems.map((item) => ({ ...item, category: rightTitle })),
  ];
  
  // Bloque le scroll lorsque le mode focus est ouvert.
  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedIndex]);
  const selected = selectedIndex !== null ? services[selectedIndex] : null;

  // Ouvre une prestation.
  const openService = (index) => {
    if (services[index]) setSelectedIndex(index);
  };

  // Passe à la prestation suivante ou précédente.
  const navigate = (direction) => {
    setSelectedIndex((current) =>
      current === null
        ? null
        : (current + direction + services.length) % services.length // Calcule le nouvel index du service en fonction du sens de navigation,
    );
  };

  // Gère les raccourcis clavier.
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowLeft") navigate(-1);
      if (event.key === "ArrowRight") navigate(1);
    };

    // Ajoute un écouteur pour détecter les touches du clavier,
    // puis le supprime au démontage du composant pour éviter les écouteurs inutiles.
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  // Affiche les prestations d'une catégorie.
  const renderItems = (items, offset) =>
    items.map((item, index) => (
      <button
        type="button"
        className="tarif-row"
        key={`${offset + index}-${item.label}`} // Génère une clé unique pour identifier chaque élément et optimiser son rendu dans React.
        onClick={(event) => {
          event.stopPropagation();
          openService(offset + index);
        }}
      >
        <span className="tarif-label">
          <span>{item.label}</span>
          {item.note && <small>{item.note}</small>}
        </span>

        <span className="tarif-row-action">
          <span className="tarif-row-hint">Détails ↗</span>
          <span className="tarif-price">{item.price}</span>
        </span>
      </button>
    ));

  // Toute la catégorie ouvre sa première prestation.
  const renderCategory = (title, items, offset) => (
    <div
      className="tarif-column"
      onClick={() => openService(offset)}
      role="group"
      aria-label={`${title} : découvrir les prestations`}
    >
      <div className="tarif-column-heading">
        <h3>{title}</h3>
        <span className="tarif-column-hint">
          Découvrir les prestations <span>↗</span>
        </span>
      </div>

      {renderItems(items, offset)}
    </div>
  );

  return (
    <>
      {/* Liste des tarifs */}
      <section className="tarif-section">
        <div className="tarif-wrapper">
          {renderCategory(leftTitle, leftItems, 0)}
          {renderCategory(rightTitle, rightItems, leftItems.length)}
        </div>
      </section>

      {/* Fenêtre de détails */}
      {selected &&
        createPortal(
          <div
            className="tarif-focus-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedIndex(null);
              }
            }}
          >
            <article
              className="tarif-focus-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="tarif-focus-title"
            >
              <button
                type="button"
                className="tarif-focus-close"
                onClick={() => setSelectedIndex(null)}
                aria-label="Fermer"
              >
                ×
              </button>

              <div className="tarif-focus-content">
                <div className="tarif-focus-top">
                  <span className="tarif-focus-category">
                    {selected.category}
                  </span>
                  <span className="tarif-focus-counter">
                    {String(selectedIndex + 1).padStart(2, "0")} / {services.length}
                  </span>
                </div>


                <h2 id="tarif-focus-title">{selected.label}</h2>
                <div className="tarif-focus-price">{selected.price}</div>

                {selected.note && (
                  <span className="tarif-focus-note">{selected.note}</span>
                )}

                <div className="tarif-focus-divider" />

                <div className="tarif-focus-description">
                  <strong>À propos de cette prestation</strong>
                  <p>
                    {selected.description ||
                      `Pour obtenir davantage d'informations sur ${selected.label.toLowerCase()}, contactez notre équipe ECSR Rafa.`}
                  </p>
                </div>

                {selected.link && (
                  <a
                    className="tarif-focus-link"
                    href={selected.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Accéder au formulaire et être recontacté lors de la prochaine session. ↗
                  </a>
                )}

                <div className="tarif-focus-navigation">
                  <button type="button" onClick={() => navigate(-1)}>
                    ← Précédent
                  </button>
                  <button type="button" onClick={() => navigate(1)}>
                    Suivant →
                  </button>
                </div>
              </div>
            </article>
          </div>,
          document.body
        )}
    </>
  );
};

export default CreateTarif;
