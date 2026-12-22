
import { useState } from "react";

import {
  FaEnvelope,
  FaLock,
  FaUser,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
  FaArrowLeft,
} from "react-icons/fa";

function InscriptionSite({ onSignup, onBack }) {

  const [signupData, setSignupData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSignupSubmit = (event) => {
    event.preventDefault();

    setError("");

    if (signupData.password !== signupData.confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    onSignup?.(signupData);
  };

  return (
    <form className="auth-form" onSubmit={handleSignupSubmit}>

     
      {/* Prénom et nom */}
      <div className="auth-name-row">

        <div className="auth-field">
          <label htmlFor="signup-firstname">Prénom</label>

          <div className="auth-input-wrapper">
            <FaUser className="auth-input-icon" />

            <input
              id="signup-firstname"
              type="text"
              placeholder="Votre prénom"
              autoComplete="given-name"
              required
              value={signupData.firstname}
              onChange={(event) =>
                setSignupData({
                  ...signupData,
                  firstname: event.target.value,
                })
              }
            />
          </div>
        </div>

        <div className="auth-field">
          <label htmlFor="signup-lastname">Nom</label>

          <div className="auth-input-wrapper">
            <FaUser className="auth-input-icon" />

            <input
              id="signup-lastname"
              type="text"
              placeholder="Votre nom"
              autoComplete="family-name"
              required
              value={signupData.lastname}
              onChange={(event) =>
                setSignupData({
                  ...signupData,
                  lastname: event.target.value,
                })
              }
            />
          </div>
        </div>

      </div>

      {/* E-mail */}
      <div className="auth-field">
        <label htmlFor="signup-email">Adresse e-mail</label>

        <div className="auth-input-wrapper">
          <FaEnvelope className="auth-input-icon" />

          <input
            id="signup-email"
            type="email"
            placeholder="exemple@email.com"
            autoComplete="email"
            required
            value={signupData.email}
            onChange={(event) =>
              setSignupData({
                ...signupData,
                email: event.target.value,
              })
            }
          />
        </div>
      </div>

      {/* Mot de passe */}
      <div className="auth-field">
        <label htmlFor="signup-password">Mot de passe</label>

        <div className="auth-input-wrapper">
          <FaLock className="auth-input-icon" />

          <input
            id="signup-password"
            type={showPassword ? "text" : "password"}
            placeholder="Choisissez un mot de passe"
            autoComplete="new-password"
            minLength={8}
            required
            value={signupData.password}
            onChange={(event) =>
              setSignupData({
                ...signupData,
                password: event.target.value,
              })
            }
          />

          <button
            type="button"
            className="auth-password-toggle"
            aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>

        <small className="auth-hint">8 caractères minimum.</small>
      </div>

      {/* Confirmation */}
      <div className="auth-field">
        <label htmlFor="signup-confirm-password">
          Confirmer le mot de passe
        </label>

        <div className="auth-input-wrapper">
          <FaLock className="auth-input-icon" />

          <input
            id="signup-confirm-password"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirmez votre mot de passe"
            autoComplete="new-password"
            minLength={8}
            required
            value={signupData.confirmPassword}
            onChange={(event) =>
              setSignupData({
                ...signupData,
                confirmPassword: event.target.value,
              })
            }
          />

          <button
            type="button"
            className="auth-password-toggle"
            aria-label={showConfirmPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
      </div>

      {/* Erreur */}
      {error && (
        <div className="auth-error" role="alert">
          {error}
        </div>
      )}

      {/* Création du compte */}
      <button type="submit" className="auth-submit">
        <span>Créer mon compte</span>
        <FaArrowRight />
      </button>

      <p className="auth-terms">
        En créant votre compte, vous acceptez les conditions
        d'utilisation de votre espace personnel.
      </p>

    </form>
  );
}

export default InscriptionSite;
