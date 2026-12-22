
import { useEffect, useState} from "react";
import { NavLink } from "react-router-dom";

// ==========================================
// HORAIRES NORMAUX
// ==========================================

const schedule = {
  0: null,
  1: [{ open: "17:00", close: "19:00" }],
  2: [
    { open: "09:00", close: "12:00" },
    { open: "14:00", close: "18:00" },
  ],
  3: [{ open: "09:00", close: "14:00" }],
  4: [
    { open: "09:00", close: "12:00" },
    { open: "14:00", close: "18:00" },
  ],
  5: [
    { open: "09:00", close: "12:00" },
    { open: "14:00", close: "18:00" },
  ],
  6: [
    { open: "09:00", close: "12:00" },
    { open: "14:00", close: "18:00" },
  ],
};

// ==========================================
// EXCEPTIONS + RÉOUVERTURE
// ==========================================

const exceptions = [
  {
    // Vacances
    start: "2026-07-25",
    end: "2026-07-30",
    closed: true,
    reason: "exceptionnellement",
    reopen: {
      date: "2026-07-31",
      time: "09:00",
    },
  },

  {
    date: "2026-04-22",
    closed: false,
    override: [
      { open: "09:00", close: "12:00" },
      { open: "14:00", close: "15:00" },
    ],
    reason: "Horaires modifiés",
  },

  {
    // Fermeture exceptionnelle
    date: "2026-04-22",
    closed: true,
    reason: "exceptionnellement (intempéries)",
  },

  // Jours fériés 2026
  {
    date: "2026-01-01",
    closed: true,
    reason: "Jour férié (Nouvel An)",
  },
  {
    date: "2026-04-06",
    closed: true,
    reason: "Jour férié (Lundi de Pâques)",
  },
  {
    date: "2026-05-01",
    closed: true,
    reason: "Jour férié (Fête du travail)",
  },
  {
    date: "2026-05-08",
    closed: true,
    reason: "Jour férié (Victoire 1945)",
  },
  {
    date: "2026-05-14",
    closed: true,
    reason: "Jour férié (Ascension)",
  },
  {
    date: "2026-05-25",
    closed: true,
    reason: "Jour férié (Lundi de Pentecôte)",
  },
  {
    date: "2026-07-14",
    closed: true,
    reason: "Jour férié (Fête nationale)",
  },
  {
    date: "2026-08-15",
    closed: true,
    reason: "Jour férié (Assomption)",
  },
  {
    date: "2026-11-01",
    closed: true,
    reason: "Jour férié (Toussaint)",
  },
  {
    date: "2026-11-11",
    closed: true,
    reason: "Jour férié (Armistice)",
  },
  {
    date: "2026-12-25",
    closed: true,
    reason: "Jour férié (Noël)",
  },
];

// ==========================================
// OUTILS DE FORMATAGE
// ==========================================

// Convertit HH:mm en minutes
const timeToMinutes = (time) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

// Récupère l'heure française
const getNowInFrance = () => {
  const now = new Date();

  return new Date(
    now.toLocaleString("en-US", {
      timeZone: "Europe/Paris",
    })
  );
};

// Formate YYYY-MM-DD
const formatKeyDate = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");

  return `${y}-${m}-${d}`;
};

// Formate une heure
const formatTime = (time) => time.replace(":", "h");

// Formate une date lisible
const formatDate = (dateStr) => {
  const d = new Date(dateStr);

  return d.toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
};

// ==========================================
// RÉCUPÉRATION DES EXCEPTIONS
// ==========================================

const getException = (key) => {
  return exceptions.find((ex) => {
    if (ex.date) return ex.date === key;

    if (ex.start && ex.end) {
      return key >= ex.start && key <= ex.end;
    }

    return false;
  });
};

// ==========================================
// PROCHAIN JOUR OUVERT
// ==========================================

const getNextOpeningDay = (date) => {
  for (let i = 1; i <= 7; i++) {
    const next = new Date(date);
    next.setDate(date.getDate() + i);

    const key = formatKeyDate(next);
    const day = next.getDay();
    const exception = getException(key);

    if (!exception?.closed && schedule[day]) {
      const slots = exception?.override || schedule[day];
      const firstSlot = slots[0];

      return {
        dayName: next.toLocaleDateString("fr-FR", {
          weekday: "long",
        }),
        time: firstSlot.open,
      };
    }
  }

  return null;
};

// ==========================================
// HOOK PRINCIPAL
// ==========================================

export const useStatusHours = () => {
  const [status, setStatus] = useState("");

  useEffect(() => {
    const updateStatus = () => {
      const now = getNowInFrance();
      const todayKey = formatKeyDate(now);
      const day = now.getDay();

      const currentMinutes =
        now.getHours() * 60 + now.getMinutes();

      const exception = getException(todayKey);
      const todaySchedule =
        exception?.override || schedule[day];

      // Fermeture totale + réouverture
      if (exception?.closed) {
        if (exception.reopen) {
          setStatus(
            `Fermé - ${exception.reason}, réouverture ${formatDate(
              exception.reopen.date
            )} à ${formatTime(exception.reopen.time)}`
          );
        } else {
          setStatus(`Fermé - ${exception.reason}`);
        }

        return;
      }

      // Fermé toute la journée
      if (!todaySchedule) {
        const next = getNextOpeningDay(now);

        setStatus(
          `Fermé - ouvre ${next.dayName} à ${formatTime(next.time)}`
        );

        return;
      }

      // Recherche du créneau actuel
      const currentSlot = todaySchedule.find(
        (slot) =>
          currentMinutes >= timeToMinutes(slot.open) &&
          currentMinutes <= timeToMinutes(slot.close)
      );

      if (currentSlot) {
        if (exception?.reason && exception?.override) {
          setStatus(
            `Ouvert jusqu'à ${formatTime(currentSlot.close)} (${exception.reason})`
          );
        } else {
          setStatus(
            `Ouvert jusqu'à ${formatTime(currentSlot.close)}`
          );
        }

        return;
      }

      // Recherche du prochain créneau aujourd'hui
      const nextSlot = todaySchedule.find(
        (slot) => currentMinutes < timeToMinutes(slot.open)
      );

      if (nextSlot) {
        if (exception?.reason && exception?.override) {
          setStatus(
            `Fermé - ouvre à ${formatTime(nextSlot.open)} (${exception.reason})`
          );
        } else {
          setStatus(
            `Fermé - ouvre à ${formatTime(nextSlot.open)}`
          );
        }

        return;
      }

      // Recherche du prochain jour ouvert
      const next = getNextOpeningDay(now);

      setStatus(
        `Fermé - ouvre ${next.dayName} à ${formatTime(next.time)}`
      );
    };

    updateStatus();

    const interval = setInterval(updateStatus, 60000);

    return () => clearInterval(interval);
  }, []);

  return status;
};

// ==========================================
// ICÔNES DE LA BARRE
// ==========================================

const StatusIcon = ({ type }) => {
  const common = {
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  // Contact
  if (type === "contact") {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    );
  }

  // Stage post-permis
  if (type === "stage") {
    return (
      <svg {...common}>
        <path d="m2 9 10-5 10 5-10 5L2 9Z" />
        <path d="M6 11v5c3 3 9 3 12 0v-5" />
        <path d="M22 9v6" />
      </svg>
    );
  }

  // Connexion
  if (type === "login") {
    return (
      <svg {...common}>
        <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
        <path d="m10 17 5-5-5-5" />
        <path d="M15 12H3" />
      </svg>
    );
  }

  // Logo Google multicolore
  if (type === "google") {
    return (
      <svg
        width="17"
        height="17"
        viewBox="0 0 48 48"
        aria-hidden="true"
      >
        <path
          fill="#4285F4"
          d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z"
        />
        <path
          fill="#34A853"
          d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.5H5.8v5.3A20 20 0 0 0 24 44Z"
        />
        <path
          fill="#FBBC05"
          d="M12.6 27.6a12 12 0 0 1 0-7.2v-5.3H5.8a20 20 0 0 0 0 17.8l6.8-5.3Z"
        />
        <path
          fill="#EA4335"
          d="M24 11.9c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 5.8 29.5 4 24 4A20 20 0 0 0 5.8 15.1l6.8 5.3c1.6-4.9 6.1-8.5 11.4-8.5Z"
        />
      </svg>
    );
  }

  return null;
};

// ==========================================
// LIEN DE LA BARRE
// ==========================================
const StatusLink = ({
  href,
  type,
  label,
  shortLabel,
  target,
  rel,
}) => (
  <a
    href={href}
    className={`status-link status-${type}`}
    target={target}
    rel={rel}
  >
    <StatusIcon type={type} />

    <span className="status-label">{label}</span>
    <span className="status-short">{shortLabel}</span>

    {type !== "google" && (
      <span className="status-arrow">↗</span>
    )}
  </a>
);

// ==========================================
// COMPOSANT BARRE DE STATUT
// ==========================================

const UseStatusHours = () => {
  const status = useStatusHours();
  const isOpen = status.includes("Ouvert");

  return (
    <div className="status-bar">

      {/* ACTIONS GAUCHE */}
      <div className="status-actions status-left">

        <StatusLink
          href="/contact#contact-formulaire"
          type="contact"
          label="Formulaire de contact"
          shortLabel="Contact"
        />

        <StatusLink
          href="/contact#stage-post-permis"
          type="stage"
          label="Stage post-permis"
          shortLabel="Stage"
        />

      </div>

      {/* STATUT CENTRAL */}
      {/* STATUT CENTRAL */}
      <div
        className={`status-center ${isOpen ? "open" : "closed"}`}
        aria-live="polite"
      >
        <NavLink to="/#horaires" className="status-link">
          <span className="status-indicator" />
          <span>{status}</span>
        </NavLink>
      </div>

      {/* ACTIONS DROITE */}
      <div className="status-actions status-right">
        <StatusLink
          href="https://www.google.com/maps/place/ECSR+-+%C3%89cole+de+Conduite+et+de+S%C3%A9curit%C3%A9+Routi%C3%A8re+RAFA/@45.7404739,-0.663505,17.45z/data=!4m8!3m7!1s0x480103f11b5b3261:0xdaf1d38c5441129f!8m2!3d45.7412407!4d-0.6625389!9m1!1b1!16s%2Fg%2F11t9lm_fbf?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D"
          type="google"
          label="Notez-nous sur Google"
          shortLabel="Avis Google"
          target="_blank"
          rel="noopener noreferrer"
        />
        <StatusLink
          href="/AuthPage"
          type="login"
          label="Se connecter"
          shortLabel="Connexion"
        />

      </div>

    </div>
  );
};

export default UseStatusHours;
