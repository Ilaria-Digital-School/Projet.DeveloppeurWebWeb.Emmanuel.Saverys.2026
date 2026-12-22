import { useState, useEffect } from "react";

import {
    FaArrowLeft,
    FaCheckCircle,
} from "react-icons/fa";

import Connexion from "../component/Connexion";
import Inscription from "../component/Inscription";

function AuthPage({ onLogin, onSignup }) {
    const [activeTab, setActiveTab] = useState("login");

    // Gestion de l'onglet actif
    useEffect(() => {
        const handleHashChange = () => {
            setActiveTab(
                window.location.hash === "#site" ? "signup" : "login"
            );
        };

        handleHashChange();

        window.addEventListener("hashchange", handleHashChange);

        return () => {
            window.removeEventListener("hashchange", handleHashChange);
        };
    }, []);

    const isLogin = activeTab === "login";

    // Navigation entre connexion et inscription
    const handleTabChange = (tab) => {
        setActiveTab(tab);

        const url = window.location.pathname + window.location.search;

        window.history.pushState(
            null,
            "",
            tab === "signup" ? `${url}#site` : url
        );
    };

    return (
        <main className="auth-page">

            {/* ARRIÈRE-PLAN */}
            <div className="auth-background">
                <span className="auth-decoration auth-decoration-one" />
                <span className="auth-decoration auth-decoration-two" />
                <span className="auth-decoration auth-decoration-three" />
            </div>

            <div className="auth-container">

                {/* RETOUR AU SITE */}
                <a href="/" className="auth-back">
                    <FaArrowLeft />
                    <span>Retour au site</span>
                </a>

                <div className="auth-brand"></div>

                <section className="auth-card">

                    {/* EN-TÊTE */}
                    <div className="auth-header">

                        <span className="auth-eyebrow">
                            ESPACE PERSONNEL
                        </span>

                        <h1>
                            {isLogin ? (
                                <>Ravi de vous <span>revoir !</span></>
                            ) : (
                                <>Rejoignez notre <span>espace !</span></>
                            )}
                        </h1>

                        <p>
                            {isLogin
                                ? "Connectez-vous pour accéder à votre espace personnel."
                                : "Créez votre compte pour profiter de votre espace personnel."
                            }
                        </p>

                    </div>

                    {/* NAVIGATION */}
                    <div className="auth-tabs">

                        <button
                            type="button"
                            className={isLogin ? "active" : ""}
                            onClick={() => handleTabChange("login")}
                        >
                            Connexion
                        </button>

                        <button
                            type="button"
                            className={!isLogin ? "active" : ""}
                            onClick={() => handleTabChange("signup")}
                        >
                            Inscription
                        </button>

                    </div>

                    {/* FORMULAIRE DIRECT */}
                    {isLogin ? (
                        <Connexion onLogin={onLogin} />
                    ) : (
                        <Inscription onSignup={onSignup} />
                    )}

                    {/* SÉCURITÉ */}
                    <div className="auth-footer">
                        <FaCheckCircle />
                        <span>
                            Vos informations personnelles sont protégées.
                        </span>
                    </div>

                </section>

                {/* PIED DE PAGE */}
                <p className="auth-copyright">
                    © {new Date().getFullYear()} ECSR Rafa · Tous droits réservés
                </p>

            </div>
        </main>
    );
}

export default AuthPage;