
import React from "react";
import { Link } from "react-router-dom";

const CreateFormAvis = () => {
  return (
    <section className="avis-section">
      {/* BLOC GOOGLE : CONSERVÉ À L'IDENTIQUE */}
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

      {/* SÉPARATEUR */}
      <div className="avis-separator" aria-hidden="true">
        <span />
      </div>

     {/* PARTAGER SON AVIS */}
<a
  href="mailto:contact@ecsr-rafa.com?subject=Mon%20avis%20sur%20ECSR%20Rafa"
  className="satisfaction-btn"
>
  <span className="satisfaction-btn__top">
    <span className="satisfaction-btn__logo" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" />
        <path d="m8 12 2.5 2.5L16 9" />
      </svg>
    </span>

    <span className="satisfaction-btn__heading">
      Et si on en parlait ?
      <small>Partagez votre expérience avec nous !</small>
    </span>

    <span className="satisfaction-btn__arrow">↗</span>
  </span>

  <span className="satisfaction-btn__intro">
    <strong>
      Votre expérience mérite peut-être d'être partagée !
    </strong>

    Vous avez suivi une formation chez ECSR Rafa ? Vous souhaitez
    partager votre ressenti et aider les futurs élèves à faire leur choix ?
    Nous serions ravis de vous lire !
  </span>

  <span className="satisfaction-btn__benefits">
    <span>
      <strong>Racontez votre expérience</strong>
      Votre parcours, les moniteurs, l'accompagnement et les leçons…
    </span>

    <span>
      <strong>Partagez votre avis</strong>
      Avec votre accord, votre témoignage pourra être publié sur notre site.
    </span>
  </span>

  <span className="satisfaction-btn__bottom">
    <span>Envoyer mon témoignage</span>
    <span aria-hidden="true">↗</span>
  </span>

  <span className="satisfaction-btn__note">
    Un simple e-mail suffit. Merci de contribuer à faire connaître notre auto-école !
  </span>
</a>
    </section>
  );
};

export default CreateFormAvis;
