import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './accueil.scss';

const Accueil = () => {
  const navigate = useNavigate();
  const [langue, setLangue] = useState<'francais' | 'anglais'>('francais');

  return (
    <div className="accueil-container">

      {/* Header */}
      <div className="accueil-header">
        <div className="accueil-logo-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <ellipse cx="12" cy="12" rx="10" ry="10" fill="#1B2B6B" />
            <path d="M6 8 Q8 6 10 9 Q12 12 14 9 Q16 6 18 8" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M6 13 Q9 10 12 13 Q15 16 18 13" stroke="#F5A623" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </svg>
        </div>
        <span className="accueil-app-name">YoonuWork</span>
      </div>

      {/* Illustration centrale */}
      <div className="accueil-illustration">
        <div className="accueil-photo">
          <svg width="120" height="120" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="60" fill="#2A3E8C" />
            {/* Silhouette groupe de personnes */}
            <circle cx="40" cy="48" r="12" fill="#F5A623" />
            <circle cx="60" cy="42" r="14" fill="#E8E8E8" />
            <circle cx="80" cy="48" r="12" fill="#F5A623" />
            <ellipse cx="40" cy="75" rx="16" ry="12" fill="#F5A623" />
            <ellipse cx="60" cy="80" rx="18" ry="14" fill="#D0D0D0" />
            <ellipse cx="80" cy="75" rx="16" ry="12" fill="#F5A623" />
          </svg>
        </div>
        <p className="accueil-tagline">Votre chemin vers le travail decent</p>
      </div>

      {/* Choix de langue */}
      <div className="accueil-langue">
        <p className="accueil-langue-title">Langue</p>
        <div className="accueil-langue-options">
          <label className="accueil-radio-label">
            <input
              type="radio"
              name="langue"
              value="francais"
              checked={langue === 'francais'}
              onChange={() => setLangue('francais')}
            />
            <span>Francais</span>
          </label>
          <label className="accueil-radio-label">
            <input
              type="radio"
              name="langue"
              value="anglais"
              checked={langue === 'anglais'}
              onChange={() => setLangue('anglais')}
            />
            <span>Anglais</span>
          </label>
        </div>
      </div>

      {/* Boutons */}
      <div className="accueil-actions">
        <button className="accueil-btn-primary" onClick={() => navigate('/choix-profil')}>
  S&apos;inscrire
</button>
        <button className="accueil-btn-secondary" onClick={() => navigate('/connexion')}>
          Se connecter
        </button>
      </div>

    </div>
  );
};

export default Accueil;