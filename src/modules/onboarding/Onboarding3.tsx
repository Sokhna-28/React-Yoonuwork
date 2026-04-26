import React from 'react';
import { useNavigate } from 'react-router-dom';
import './onboarding.scss';

const Onboarding3 = () => {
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

        {/* Icone diplome */}
        <div className="onboarding-icone-wrapper">
          <div className="onboarding-icone-cercle">
            <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
              <polygon points="36,10 66,26 36,42 6,26" fill="#F5A623" opacity="0.9"/>
              <path d="M16 32 L16 50 Q36 58 56 50 L56 32" fill="#F5A623" opacity="0.5"/>
              <rect x="32" y="42" width="8" height="14" rx="2" fill="#F5A623"/>
              <circle cx="36" cy="26" r="7" fill="white" opacity="0.5"/>
              <path d="M60 26 L60 40" stroke="#F5A623" strokeWidth="3" strokeLinecap="round"/>
              <circle cx="60" cy="43" r="3" fill="#F5A623"/>
            </svg>
          </div>
        </div>

        {/* Texte */}
        <div className="onboarding-texte">
          <h2 className="onboarding-titre">
            Formez-vous et évoluer
          </h2>
          <p className="onboarding-description">
            Suivez des formations courtes et pratiques pour trouver un emploi stable et bien rémunéré
          </p>
        </div>

        {/* Pagination */}
        <div className="onboarding-pagination">
          <span className="onboarding-dot" />
          <span className="onboarding-dot" />
          <span className="onboarding-dot active" />
        </div>

      </div>

      {/* Bouton */}
      <button
        className="onboarding-btn"
        onClick={() => navigate('/menu')}
      >
        Suivant
      </button>

    </div>
  );
};

export default Onboarding3;