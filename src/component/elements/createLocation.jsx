
import React from "react";

// Section de localisation avec aperçu Google Maps
const CreateLocation = ({ address, title, text }) => {
  const encodedAddress = encodeURIComponent(address);

  const mapUrl = `https://maps.google.com/maps?width=800&height=500&hl=fr&q=${encodedAddress}&t=&z=15&ie=UTF8&iwloc=B&output=embed`;

  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;

  return (
    <section className="create-location">
      <div className="location-wrapper">

        {/* Aperçu Google Maps */}
        <a
          href={mapLink}
          target="_blank"
          rel="noopener noreferrer"
          className="map-container"
          aria-label={`Voir ${address} sur Google Maps`}
        >
          <iframe
            src={mapUrl}
            title={`Localisation : ${address}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </a>

        {/* Informations de localisation */}
        <div className="location-text">
          <h2>{title}</h2>
          <p>{text}</p>
          <span className="address">{address}</span>
        </div>

      </div>
    </section>
  );
};

export default CreateLocation;
