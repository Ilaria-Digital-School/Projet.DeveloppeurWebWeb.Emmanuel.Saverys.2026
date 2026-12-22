
import { useState } from "react";

import {
    FaArrowRight,
    FaArrowLeft,
    FaFileUpload,
    FaShieldAlt,
    FaInfoCircle,
    FaChevronDown,
} from "react-icons/fa";

// ======================================================
// CHAMP DE TÉLÉVERSEMENT DE DOCUMENT
// ======================================================

const FileField = ({ id, label, hint, required = false }) => (
    <div className="auth-field auth-document-field">
        <label htmlFor={id}>
            {label}
            {required && <span> *</span>}
        </label>

        {hint && <small className="auth-hint">{hint}</small>}

        <div className="auth-input-wrapper">
            <FaFileUpload className="auth-input-icon" />

            <input
                id={id}
                name={id}
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                required={required}
            />
        </div>
    </div>
);

// ======================================================
// INSCRIPTION AUTO-ÉCOLE
// ======================================================

function InscriptionAutoEcole({ onSignup, onBack }) {
    const [candidate, setCandidate] = useState({
        firstname: "",
        lastname: "",
        email: "",
        phone: "",
        birthdate: "",
        address: "",
        postalCode: "",
        city: "",
        outsideEU: false,
        hasPermit: false,
        isHosted: false,
    });

    const [showRgpd, setShowRgpd] = useState(false);

    // Mise à jour des informations du candidat
    const updateCandidate = (event) => {
        const { name, value, type, checked } = event.target;

        setCandidate((previous) => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    // Calcul de l'âge du candidat
    const age = candidate.birthdate
        ? (() => {
            const today = new Date();
            const birth = new Date(candidate.birthdate);

            let result = today.getFullYear() - birth.getFullYear();

            const birthdayNotReached =
                today.getMonth() < birth.getMonth() ||
                (today.getMonth() === birth.getMonth() &&
                    today.getDate() < birth.getDate());

            if (birthdayNotReached) result--;

            return result;
        })()
        : null;

    // Envoi du dossier
    const handleSubmit = (event) => {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        formData.append("type", "auto-ecole");

        onSignup?.(formData);
    };

    return (
        <form
            className="auth-form auth-auto-ecole"
            onSubmit={handleSubmit}
        >
            {/* RETOUR */}
            <button
                type="button"
                className="auth-back"
                onClick={onBack}
            >
                <FaArrowLeft />
                <span>Retour aux inscriptions</span>
            </button>

            {/* PRÉSENTATION */}
            <div className="auth-form-intro">
                <h2>Constituez votre dossier d'inscription</h2>

                <p>
                    Renseignez vos informations et transmettez les documents
                    nécessaires à votre inscription chez ECSR Rafa.
                </p>
            </div>

            {/* 1. INFORMATIONS PERSONNELLES */}
            <div className="auth-form-section">
                <h3>1. Informations personnelles</h3>

                <div className="auth-name-row">
                    <div className="auth-field">
                        <label htmlFor="candidate-firstname">Prénom *</label>

                        <input
                            id="candidate-firstname"
                            name="firstname"
                            type="text"
                            autoComplete="given-name"
                            placeholder="Votre prénom"
                            required
                            value={candidate.firstname}
                            onChange={updateCandidate}
                        />
                    </div>

                    <div className="auth-field">
                        <label htmlFor="candidate-lastname">Nom *</label>

                        <input
                            id="candidate-lastname"
                            name="lastname"
                            type="text"
                            autoComplete="family-name"
                            placeholder="Votre nom"
                            required
                            value={candidate.lastname}
                            onChange={updateCandidate}
                        />
                    </div>
                </div>

                <div className="auth-field">
                    <label htmlFor="candidate-email">Adresse e-mail *</label>

                    <input
                        id="candidate-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="exemple@email.com"
                        required
                        value={candidate.email}
                        onChange={updateCandidate}
                    />
                </div>

                <div className="auth-field">
                    <label htmlFor="candidate-phone">Téléphone *</label>

                    <input
                        id="candidate-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="06 00 00 00 00"
                        required
                        value={candidate.phone}
                        onChange={updateCandidate}
                    />
                </div>

                <div className="auth-field">
                    <label htmlFor="candidate-birthdate">
                        Date de naissance *
                    </label>

                    <input
                        id="candidate-birthdate"
                        name="birthdate"
                        type="date"
                        required
                        value={candidate.birthdate}
                        onChange={updateCandidate}
                    />
                </div>

                <div className="auth-field">
                    <label htmlFor="candidate-address">Adresse *</label>

                    <input
                        id="candidate-address"
                        name="address"
                        type="text"
                        autoComplete="street-address"
                        placeholder="Numéro et nom de rue"
                        required
                        value={candidate.address}
                        onChange={updateCandidate}
                    />
                </div>

                <div className="auth-name-row">
                    <div className="auth-field">
                        <label htmlFor="candidate-postal">Code postal *</label>

                        <input
                            id="candidate-postal"
                            name="postalCode"
                            type="text"
                            autoComplete="postal-code"
                            required
                            value={candidate.postalCode}
                            onChange={updateCandidate}
                        />
                    </div>

                    <div className="auth-field">
                        <label htmlFor="candidate-city">Ville *</label>

                        <input
                            id="candidate-city"
                            name="city"
                            type="text"
                            autoComplete="address-level2"
                            required
                            value={candidate.city}
                            onChange={updateCandidate}
                        />
                    </div>
                </div>
            </div>

            {/* 2. SITUATION DU CANDIDAT */}
            <div className="auth-form-section">
                <h3>2. Votre situation</h3>

                <p className="auth-hint">
                    Cochez uniquement les cases correspondant à votre situation.
                    Si une affirmation ne vous concerne pas, laissez-la décochée.
                </p>

                <label className="auth-checkbox">
                    <input
                        type="checkbox"
                        name="outsideEU"
                        checked={candidate.outsideEU}
                        onChange={updateCandidate}
                    />

                    <span>
                        Je suis résident(e) étranger(ère) hors Union européenne.
                    </span>
                </label>

                {candidate.outsideEU && (
                    <FileField
                        id="residencePermit"
                        label="Titre de séjour en cours de validité"
                        required
                    />
                )}

                <label className="auth-checkbox">
                    <input
                        type="checkbox"
                        name="hasPermit"
                        checked={candidate.hasPermit}
                        onChange={updateCandidate}
                    />

                    <span>
                        Je possède déjà une catégorie de permis de conduire.
                    </span>
                </label>

                {candidate.hasPermit && (
                    <FileField
                        id="existingPermit"
                        label="Copie de votre permis de conduire"
                        required
                    />
                )}
            </div>

            {/* 3. DOCUMENTS OBLIGATOIRES */}
            <div className="auth-form-section">
                <h3>3. Documents obligatoires</h3>

                <p className="auth-hint">
                    Merci de fournir les documents suivants pour constituer
                    votre dossier.
                </p>

                <FileField
                    id="identityFront"
                    label="Pièce d'identité — Recto"
                    required
                />

                <FileField
                    id="identityBack"
                    label="Pièce d'identité — Verso"
                    required
                />

                <FileField
                    id="addressProof"
                    label="Justificatif de domicile de moins de 6 mois"
                    hint="Facture d'eau, téléphone, électricité, gaz, attestation de titulaire de contrat EDF ou dernier avis d'imposition."
                    required
                />

                <FileField
                    id="assr"
                    label="ASSR2 ou ASR"
                    required
                />

                {/* ATTESTATION JDC : ENTRE 17 ET 25 ANS */}
                {age !== null && age >= 17 && age <= 25 && (
                    <FileField
                        id="jdc"
                        label="Attestation de participation à la JDC"
                        required
                    />
                )}

                {/* E-PHOTO ANTS */}
                <FileField
                    id="ephoto"
                    label="E-photo agréée ANTS avec signature numérique"
                    hint="Le téléversement est facultatif. Si vous ne pouvez pas joindre votre e-photo ici, vous devrez obligatoirement l'apporter directement à l'auto-école pour finaliser votre dossier. Veillez à ce que le document soit correctement cadré et lisible."
                />
            </div>

            {/* 4. JUSTIFICATIF D'HÉBERGEMENT */}
            <div className="auth-form-section">
                <h3>4. Justificatif d'hébergement</h3>

                <p className="auth-hint">
                    ( Si votre justificatif de domicile est au nom de vos parents,
                    aucune attestation d'hébergement supplémentaire n'est nécessaire !)<br />
                    Votre justificatif de domicile est-il à votre nom ?
                    Si ce n'est pas le cas et que vous êtes hébergé(e) par
                    une autre personne, cochez la case ci-dessous.
                    
                </p>

                <label className="auth-checkbox">
                    <input
                        type="checkbox"
                        name="isHosted"
                        checked={candidate.isHosted}
                        onChange={updateCandidate}
                    />

                    <span>
                        Mon justificatif de domicile n'est pas à mon nom :
                        je suis hébergé(e) chez une autre personne.
                    </span>
                </label>

                {candidate.isHosted && (
                    <>
                        <div className="auth-info">
                            <strong>Attestation d'hébergement</strong>

                            <p>
                                L'attestation devra être remplie et signée
                                directement à l'auto-école. Vous n'avez donc
                                pas besoin de la téléverser ici.
                            </p>
                        </div>

                        <FileField
                            id="hostIdentityFront"
                            label="Pièce d'identité de l'hébergeant — Recto "
                            hint="Copie datée et signée par l'hébergeant."
                            required
                        />

                        <FileField
                            id="hostIdentityBack"
                            label="Pièce d'identité de l'hébergeant — Verso "
                            hint="Copie datée et signée par l'hébergeant."
                            required
                        />
                    </>
                )}
            </div>

            {/* 5. RESPONSABLE LÉGAL : CANDIDAT MINEUR */}
            {age !== null && age < 18 && (
                <div className="auth-form-section">
                    <h3>5. Responsable légal</h3>

                    <p className="auth-hint">
                        Si vous êtes mineur(e), la pièce d'identité recto-verso
                        de votre responsable légal est également nécessaire.
                    </p>

                    <div className="auth-field">
                        <label htmlFor="guardian-name">
                            Nom et prénom du responsable légal *
                        </label>

                        <input
                            id="guardian-name"
                            name="guardianName"
                            type="text"
                            required
                        />
                    </div>

                    <FileField
                        id="guardianIdentityFront"
                        label="Pièce d'identité du responsable légal — Recto"
                        required
                    />

                    <FileField
                        id="guardianIdentityBack"
                        label="Pièce d'identité du responsable légal — Verso"
                        required
                    />
                </div>
            )}

            {/* 6. PROTECTION DES DONNÉES - RGPD */}
            <div className="auth-form-section auth-rgpd-section">
                <h3>
                    <FaShieldAlt />
                    Protection des données
                </h3>

                <label className="auth-checkbox auth-rgpd-checkbox">
                    <input
                        type="checkbox"
                        name="privacyAcknowledgement"
                        value="accepted"
                        required
                    />

                    <span>
                        Je reconnais avoir pris connaissance de l'utilisation
                        de mes informations par ECSR Rafa afin de traiter
                        ma demande d'inscription.
                        <strong> *</strong>
                    </span>
                </label>

                <button
                    type="button"
                    className="auth-rgpd-more"
                    onClick={() => setShowRgpd((previous) => !previous)}
                    aria-expanded={showRgpd}
                >
                    <FaInfoCircle />

                    <span>
                        {showRgpd ? "Masquer les informations" : "En savoir plus"}
                    </span>

                    <FaChevronDown
                        className={showRgpd ? "is-open" : ""}
                    />
                </button>

                {showRgpd && (
                    <div className="auth-rgpd-details">
                        <p>
                            Les données collectées sont utilisées par ECSR Rafa
                            pour étudier et traiter votre demande d'inscription.
                            Elles sont accessibles uniquement aux personnes
                            habilitées et conservées pendant la durée nécessaire
                            à cette finalité et aux obligations légales applicables.
                        </p>

                        <p>
                            Conformément au RGPD, vous pouvez demander l'accès,
                            la rectification ou l'effacement de vos données,
                            ainsi que l'exercice des autres droits applicables,
                            en contactant ECSR Rafa.
                        </p>

                        <a href="/politique-cookies#mentions-legales">
                            Consulter notre politique de confidentialité
                        </a>
                    </div>
                )}
            </div>

            {/* ENVOI DU DOSSIER */}
            <button type="submit" className="auth-submit">
                <span>Envoyer mon dossier</span>
                <FaArrowRight />
            </button>

            <p className="auth-terms">
                Les champs marqués d'un astérisque (*) sont obligatoires.
                Vérifiez vos informations et vos documents avant l'envoi
                de votre dossier.
            </p>
        </form>
    );
}

export default InscriptionAutoEcole;
