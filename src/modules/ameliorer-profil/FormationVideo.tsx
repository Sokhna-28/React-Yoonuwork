import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ameliorer-profil.scss';

const FormationVideo = () => {
  const navigate = useNavigate();
  const [playing, setPlaying] = useState(false);
  const leconActuelle = 3;
  const totalLecons = 8;

  return (
    <div className="video-container">

      {/* Header */}
      <div className="profil-header">
        <div className="profil-logo-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <ellipse cx="12" cy="12" rx="10" ry="10" fill="#1B2B6B" />
            <path d="M6 8 Q8 6 10 9 Q12 12 14 9 Q16 6 18 8" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M6 13 Q9 10 12 13 Q15 16 18 13" stroke="#F5A623" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </svg>
        </div>
        <span className="profil-app-name">YoonuWork</span>
      </div>

      {/* Corps */}
      <div className="video-body">

        {/* Badge Formation */}
        <div className="video-badge">FORMATION</div>

        {/* Titre module */}
        <h2 className="video-module-titre">Menuiserie &nbsp;&nbsp; -Module 2</h2>

        {/* Progression */}
        <p className="video-progression-label">Progression: {leconActuelle}/{totalLecons} leçons</p>
        <div className="video-barre">
          <div className="video-barre-remplie" style={{ width: `${(leconActuelle / totalLecons) * 100}%` }} />
        </div>

        {/* Lecteur vidéo */}
        <p className="video-lecon-titre">Les types de bois</p>
        <div className="video-player" onClick={() => setPlaying(!playing)}>
          <div className="video-play-btn">
            {playing ? (
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
                <rect x="6" y="4" width="4" height="16" rx="1" fill="white"/>
                <rect x="14" y="4" width="4" height="16" rx="1" fill="white"/>
              </svg>
            ) : (
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
                <path d="M8 5 L19 12 L8 19 Z" fill="white"/>
              </svg>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="video-nav">
          <button className="video-btn-precedent" onClick={() => navigate(-1)}>
            ← Précedent
          </button>
          <button className="video-btn-suivant" onClick={() => navigate('/formation/module3')}>
            Suivant →
          </button>
        </div>

        {/* Accueil */}
        <button className="video-btn-accueil" onClick={() => navigate('/menu')}>
          Page d'accueil
        </button>

      </div>
    </div>
  );
};

export default FormationVideo;