
import React, { useEffect, useState } from 'react';

const Loader = () => {

  // État permettant de stocker le chemin du logo une fois chargé
  const [logoSrc, setLogoSrc] = useState(null);

  // Chargement du logo au montage du composant
  useEffect(() => {

    // Import dynamique du logo pour ne le charger qu'à la demande
    import('../assets/logo-BiWEc0AR.webp').then((mod) => {

      // Création d'un objet Image pour vérifier le chargement du fichier
      const img = new Image();

      // Attribution du chemin du logo à l'image
      img.src = mod.default;

      // Mise à jour de l'état lorsque l'image est entièrement chargée
      img.onload = () => setLogoSrc(mod.default);

    });

  }, []); // Tableau vide : exécution uniquement au montage du composant

  return (
    <div className="loader-overlay">

      <div className="loader-container">

        {/* Affichage du logo ou d'une image de remplacement */}
        <img
          src={logoSrc || '/assets/logo-placeholder.webp'}
          alt="Chargement..."
          className="loader-logo"
          width={315}
          height={315}

          // Apparition progressive du logo une fois chargé
          style={{
            opacity: logoSrc ? 1 : 0,
            transition: 'opacity 0.3s ease-in-out'
          }}
        />

        {/* Effet lumineux décoratif autour du logo */}
        <div className="loader-glow"></div>

      </div>

    </div>
  );
};

export default Loader;
