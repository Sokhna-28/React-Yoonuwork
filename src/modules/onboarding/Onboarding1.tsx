import React from 'react';
import { useNavigate } from 'react-router-dom';
import './onboarding.scss';

const Onboarding1 = () => {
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

        {/* Icone */}
        <div className="onboarding-icone-wrapper">
          <div className="onboarding-icone-cercle">
            <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
              <rect x="16" y="8" width="40" height="56" rx="6" fill="#F5A623" opacity="0.15" />
              <rect x="20" y="4" width="32" height="8" rx="4" fill="#F5A623" />
              <rect x="20" y="60" width="32" height="8" rx="4" fill="#F5A623" />
              <path d="M20 12 Q36 28 52 12" stroke="#F5A623" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M20 60 Q36 44 52 60" stroke="#F5A623" strokeWidth="3" fill="none" strokeLinecap="round" />
              <circle cx="36" cy="36" r="6" fill="#F5A623" />
            </svg>
          </div>
        </div>

        {/* Texte */}
        <div className="onboarding-texte">
          <h2 className="onboarding-titre">
            Découvrez des missions près de chez vous
          </h2>
          <p className="onboarding-description">
            Trouver des opportunités de travail à proximité, adaptées à vos compétences
          </p>
        </div>

        {/* Pagination */}
        <div className="onboarding-pagination">
          <span className="onboarding-dot active" />
          <span className="onboarding-dot" />
          <span className="onboarding-dot" />
        </div>

      </div>

      {/* Bouton */}
      <button
        className="onboarding-btn"
        onClick={() => navigate('/onboarding2')}
      >
        Suivant
      </button>

    </div>
  );
};

export default Onboarding1;