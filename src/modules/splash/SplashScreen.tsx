import React from 'react';
import { useNavigate } from 'react-router-dom';
import './splash-screen.scss';

const SplashScreen = () => {
  const navigate = useNavigate();

  const handleCommencer = () => {
    navigate('/accueil');
  };

  return (
    <div className="splash-container">

      {/* Header */}
      <div className="splash-header">
        <div className="splash-logo-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <ellipse cx="12" cy="12" rx="10" ry="10" fill="#1B2B6B" />
            <path
              d="M6 8 Q8 6 10 9 Q12 12 14 9 Q16 6 18 8"
              stroke="white"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M6 13 Q9 10 12 13 Q15 16 18 13"
              stroke="#F5A623"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <span className="splash-app-name">YoonuWork</span>
      </div>

      {/* Illustration centrale */}
      <div className="splash-illustration">
        <div className="splash-circle">
          <svg width="110" height="110" viewBox="0 0 100 100">
            <ellipse cx="50" cy="50" rx="45" ry="45" fill="#2A3E8C" />
            <path
              d="M20 30 Q30 20 40 35 Q50 50 60 35 Q70 20 80 30"
              stroke="#F5A623"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M20 50 Q35 38 50 50 Q65 62 80 50"
              stroke="white"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M20 68 Q35 58 50 68 Q65 78 80 68"
              stroke="#F5A623"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
            <text x="38" y="92" fill="#F5A623" fontSize="11" fontWeight="700">Yoonu</text>
            <text x="62" y="92" fill="white" fontSize="11" fontWeight="700">Work</text>
          </svg>
        </div>
        <p className="splash-tagline">Votre chemin vers le travail decent</p>
      </div>

      {/* Bouton Commencer */}
      <button className="splash-btn" onClick={handleCommencer}>
        Commencer
      </button>

    </div>
  );
};

export default SplashScreen;