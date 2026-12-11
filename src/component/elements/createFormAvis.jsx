import React, { useState } from "react";
import emailjs from "@emailjs/browser";

export const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
export const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
export const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const initialForm = {
  nom: "",
  prenom: "",
  avis: "",
  moniteur: "",
  rating: 0,
  autorisation: "",
};

const CreateFormAvis = () => {
  const [formData, setFormData] = useState(initialForm);
  const [formMsg, setFormMsg] = useState("");
  const [isError, setIsError] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value })); // Met à jour le champ concerné en conservant les autres valeurs du formulaire.
    setFormMsg("");
  };

  const handleRating = (rating) => {
    setFormData((prev) => ({ ...prev, rating }));
    setFormMsg("");
  };

  const sendWithMailto = () => {
    const subject = encodeURIComponent("Nouvel avis client");
    const body = encodeURIComponent(
      `Nom : ${formData.nom}
Prénom : ${formData.prenom}
Moniteur : ${formData.moniteur}
Note : ${formData.rating}/5
Autorisation de publication : ${formData.autorisation}

Avis :
${formData.avis}`
    );

    window.location.href = `mailto:saveryse@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formData,
        EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setIsError(false);
        setFormMsg("Merci pour votre avis ! ⭐");
        setFormData(initialForm);
      })
      .catch(() => {
        setIsError(true);
        setFormMsg(
          "Le service d’envoi est indisponible. Votre messagerie va s’ouvrir."
        );
        sendWithMailto();
      });
  };

  return (
    <section className="avis-section">
      {/* Bloc Google : enrichi sur ordinateur, compact sur mobile. */}
      <a
        href="https://www.google.com/maps/place/ECSR+-+%C3%89cole+de+Conduite+et+de+S%C3%A9curit%C3%A9+Routi%C3%A8re+RAFA/@45.7404739,-0.663505,17.45z/data=!4m8!3m7!1s0x480103f11b5b3261:0xdaf1d38c5441129f!8m2!3d45.7412407!4d-0.6625389!9m1!1b1!16s%2Fg%2F11t9lm_fbf?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D"
        target="_blank"
        rel="noopener noreferrer"
        className="google-review-btn"
      >
        <span className="google-review-btn__top">
          <span className="google-review-btn__logo" aria-hidden="true">
            G
          </span>

          <span className="google-review-btn__heading">
            Votre avis compte !
            <small>Partagez votre expérience sur Google</small>
          </span>

          <span className="google-review-btn__arrow">↗</span>
        </span>

        <span className="google-review-btn__intro">

          <strong>
            Quelques mots de votre part peuvent faire toute la différence.
          </strong>

          Vos retours permettent aussi à ECSR Rafa de valoriser le travail de
          son équipe et d'améliorer continuellement son accompagnement.
        </span>

        <span className="google-review-btn__benefits">
          <span>
            <strong>Un avis qui compte</strong>
            Aidez les futurs élèves à choisir leur auto-école.
          </span>

          <span>
            <strong>Votre expérience à partager</strong>
            Faites connaître votre ressenti sur votre formation.
          </span>
        </span>

        <span className="google-review-btn__bottom">
          <span className="google-review-btn__stars">★★★★★</span>
          <span>Déposer un avis sur Google</span>
          <span aria-hidden="true">↗</span>
        </span>

        <span className="google-review-btn__note">
          Merci de prendre quelques instants pour partager votre expérience.
        </span>
      </a>

      {/* Séparateur adaptatif : vertical sur ordinateur, horizontal sur mobile. */}
      <div className="avis-separator" aria-hidden="true">
        <span />
      </div>

      <div className="form-container">
        <h2>Livre D'or !</h2>

        <form onSubmit={handleSubmit} className="avis-form">
          <div className="name-row">
            <div className="form-group">
              <input
                type="text"
                name="nom"
                value={formData.nom}
                placeholder="Nom"
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <input
                type="text"
                name="prenom"
                value={formData.prenom}
                placeholder="Prénom"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="moniteur">Moniteur</label>

            <select
              id="moniteur"
              name="moniteur"
              value={formData.moniteur}
              onChange={handleChange}
              required
            >
              <option value="">Sélectionnez un moniteur</option>
              <option value="Rabah">Rabah</option>
              <option value="Ilhem">Ilhem</option>
              <option value="Tous">Tous</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="rating">Note</label>

            <div className="stars" role="group" aria-label="Votre note">
              {[5, 4, 3, 2, 1].map((star) => (
                <button
                  key={star}
                  type="button"
                  className={`star ${formData.rating >= star ? "filled" : ""
                    }`}
                  onClick={() => handleRating(star)}

                  aria-label={`${star} étoile${star > 1 ? "s" : ""}`}  // Définit un libellé accessible qui adapte le singulier ou le pluriel selon le nombre d'étoiles.
                  aria-pressed={formData.rating === star}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="avis">Votre avis</label>

            <textarea
              id="avis"
              name="avis"
              value={formData.avis}
              onChange={handleChange}
              placeholder="Écrivez votre avis ici..."
              rows="5"
              required
            />
          </div>

          <div className="form-group">
            <label>
              Autorisez-vous la publication de votre avis sur le site ?
            </label>

            <div className="publication-choice">
              {["oui", "non"].map((choice) => (
                <button
                  key={choice}
                  type="button"
                  className={`choice-btn ${formData.autorisation === choice ? "active" : ""
                    }`}
                  aria-pressed={formData.autorisation === choice}
                  onClick={() => {
                    setFormData((prev) => ({
                      ...prev,
                      autorisation: choice,
                    }));

                    setFormMsg("");
                  }}
                >
                  {choice === "oui" ? "Oui" : "Non"}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="btn-submit">
            Envoyer mon avis
          </button>

          {formMsg && (
            <p
              className={
                isError ? "form-message error" : "form-message success"
              }
            >
              {formMsg}
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default CreateFormAvis;