import React from 'react';
import { useNavigate } from 'react-router-dom';
import './onboarding.scss';

const Onboarding2 = () => {
  const navigate = useNavigate();

  return (
    <div className="onboarding-container">

      {/* Header */}
      <div className="onboarding-header">
        <div className="onboarding-logo-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <ellipse cx="12" cy="12" rx="10" ry="10" fill="#1B2B6B" />
            <path d="M6 8 Q8 6 10 9 Q12 12 14 9 Q16 6 18 8" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M6 13 Q9 10 12 13 Q15 16 18 13" stroke="#F5A623" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </svg>
        </div>
        <span className="onboarding-app-name">YoonuWork</span>
      </div>

      {/* Contenu */}
      <div className="onboarding-content">

        {/* Icone flamme */}
        <div className="onboarding-icone-wrapper">
          <div className="onboarding-icone-cercle">
            <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
              <path d="M36 8 C36 8 50 22 50 36 C50 46 44 52 36 56 C28 52 22 46 22 36 C22 22 36 8 36 8Z" fill="#F5A623" opacity="0.2"/>
              <path d="M36 14 C36 14 46 26 46 36 C46 43 42 48 36 51 C30 48 26 43 26 36 C26 26 36 14 36 14Z" fill="#F5A623" opacity="0.5"/>
              <path d="M36 22 C36 22 42 30 42 37 C42 41 39.5 44 36 46 C32.5 44 30 41 30 37 C30 30 36 22 36 22Z" fill="#F5A623"/>
              <circle cx="36" cy="40" r="5" fill="white" opacity="0.6"/>
            </svg>
          </div>
        </div>

        {/* Texte */}
        <div className="onboarding-texte">
          <h2 className="onboarding-titre">
            Valoriser vos compétences
          </h2>
          <p className="onboarding-description">
            Trouver des opportunités de travail à proximité, adaptées à vos compétences
          </p>
        </div>

        {/* Pagination */}
        <div className="onboarding-pagination">
          <span className="onboarding-dot" />
          <span className="onboarding-dot active" />
          <span className="onboarding-dot" />
        </div>

      </div>

      {/* Bouton */}
      <button
        className="onboarding-btn"
        onClick={() => navigate('/onboarding3')}
      >
        Suivant
      </button>

    </div>
  );
};

export default Onboarding2;