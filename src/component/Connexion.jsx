
import { useState } from "react";

import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
} from "react-icons/fa";

function Connexion({ onLogin }) {

  // État du formulaire
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  // Affichage du mot de passe
  const [showPassword, setShowPassword] = useState(false);

  // Gestion des erreurs
  const [error, setError] = useState("");

  // Soumission du formulaire
  const handleLoginSubmit = (event) => {
    event.preventDefault();

    setError("");

    onLogin?.(loginData);
  };

  return (
    <form
      className="auth-form"
      onSubmit={handleLoginSubmit}
    >

      {/* Adresse e-mail */}
      <div className="auth-field">

        <label htmlFor="login-email">
          Adresse e-mail
        </label>

        <div className="auth-input-wrapper">

          <FaEnvelope className="auth-input-icon" />

          <input
            id="login-email"
            type="email"
            placeholder="exemple@email.com"
            autoComplete="email"
            required
            value={loginData.email}
            onChange={(event) =>
              setLoginData({
                ...loginData,
                email: event.target.value,
              })
            }
          />

        </div>
      </div>

      {/* Mot de passe */}
      <div className="auth-field">

        <label htmlFor="login-password">
          Mot de passe
        </label>

        <div className="auth-input-wrapper">

          <FaLock className="auth-input-icon" />

          <input
            id="login-password"
            type={showPassword ? "text" : "password"}
            placeholder="Votre mot de passe"
            autoComplete="current-password"
            required
            value={loginData.password}
            onChange={(event) =>
              setLoginData({
                ...loginData,
                password: event.target.value,
              })
            }
          />

          {/* Afficher / masquer le mot de passe */}
          <button
            type="button"
            className="auth-password-toggle"
            aria-label={
              showPassword
                ? "Masquer le mot de passe"
                : "Afficher le mot de passe"
            }
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>

        </div>
      </div>

      {/* Message d'erreur */}
      {error && (
        <div className="auth-error" role="alert">
          {error}
        </div>
      )}

      {/* Bouton de connexion */}
      <button type="submit" className="auth-submit">

        <span>Se connecter</span>

        <FaArrowRight />

      </button>

    </form>
  );
}

export default Connexion;
