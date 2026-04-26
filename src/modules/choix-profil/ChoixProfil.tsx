import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './choix-profil.scss';

type Profil = 'jeune' | 'employeur' | 'formation' | null;

const ChoixProfil = () => {
  const navigate = useNavigate();
  const [profilSelectionne, setProfilSelectionne] = useState<Profil>(null);

  const profils = [
    {
      id: 'jeune' as Profil,
      titre: 'Jeune en recherche d\'emploi',
      description: 'Trouve des missions et developpe tes competences',
      icone: (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <rect x="4" y="10" width="28" height="20" rx="3" fill="#F5A623" />
          <rect x="12" y="6" width="12" height="6" rx="2" fill="#F5A623" />
          <rect x="15" y="18" width="6" height="8" rx="1" fill="white" />
        </svg>
      ),
    },
    {
      id: 'employeur' as Profil,
      titre: 'Employeur',
      description: 'Publie des offres et trouve des talents',
      icone: (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <rect x="3" y="8" width="30" height="22" rx="3" fill="#F5A623" />
          <rect x="3" y="8" width="30" height="7" rx="3" fill="#E09520" />
          <rect x="8" y="20" width="8" height="6" rx="1" fill="white" />
          <rect x="20" y="20" width="8" height="6" rx="1" fill="white" />
        </svg>
      ),
    },
    {
      id: 'formation' as Profil,
      titre: 'Centre de Formation',
      description: 'Propose des formations et accompagne les jeunes',
      icone: (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <polygon points="18,4 34,14 18,24 2,14" fill="#F5A623" />
          <path d="M8 18 L8 28 Q18 32 28 28 L28 18" fill="#F5A623" stroke="#E09520" strokeWidth="1" />
          <circle cx="18" cy="14" r="4" fill="white" />
        </svg>
      ),
    },
  ];

  return (
    <div className="choix-container">

      {/* Header */}
      <div className="choix-header">
        <div className="choix-logo-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <ellipse cx="12" cy="12" rx="10" ry="10" fill="#1B2B6B" />
            <path d="M6 8 Q8 6 10 9 Q12 12 14 9 Q16 6 18 8" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M6 13 Q9 10 12 13 Q15 16 18 13" stroke="#F5A623" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </svg>
        </div>
        <span className="choix-app-name">YoonuWork</span>
      </div>

      {/* Cartes profils */}
      <div className="choix-cartes">
        {profils.map((profil) => (
          <div
            key={profil.id}
            className={`choix-carte ${profilSelectionne === profil.id ? 'active' : ''}`}
            onClick={() => setProfilSelectionne(profil.id)}
          >
            <div className="choix-carte-icone">{profil.icone}</div>
            <div className="choix-carte-texte">
              <p className="choix-carte-titre">{profil.titre}</p>
              <p className="choix-carte-description">{profil.description}</p>
            </div>
            <div className="choix-carte-radio">
              <div className={`choix-radio-cercle ${profilSelectionne === profil.id ? 'selected' : ''}`} />
            </div>
          </div>
        ))}
      </div>

      {/* Bouton Continuer */}
      <button
        className={`choix-btn ${profilSelectionne ? 'active' : 'disabled'}`}
        disabled={!profilSelectionne}
        onClick={() => navigate('/inscription')}
      >
        Continuer
      </button>

    </div>
  );
};

export default ChoixProfil;