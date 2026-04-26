import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './detail-opportunite.scss';

const DetailOpportunite = () => {
  const navigate = useNavigate();
  const [postule, setPostule] = useState(false);

  const handlePostuler = () => {
    setPostule(true);
    setTimeout(() => {
      setPostule(false);
      navigate('/missions');
    }, 2500);
  };

  return (
    <div className="detail-container">

      {/* Header */}
      <div className="detail-header">
        <div className="detail-logo-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <ellipse cx="12" cy="12" rx="10" ry="10" fill="#1B2B6B" />
            <path d="M6 8 Q8 6 10 9 Q12 12 14 9 Q16 6 18 8" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M6 13 Q9 10 12 13 Q15 16 18 13" stroke="#F5A623" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </svg>
        </div>
        <span className="detail-app-name">YoonuWork</span>
      </div>

      {/* Contenu */}
      <div className="detail-body">

        {/* Badge Opportunité */}
        <div className="detail-badge-wrapper">
          <span className="detail-badge">Opportunité</span>
        </div>

        {/* Titre */}
        <h2 className="detail-titre">Menuisier- Projet Pikine</h2>

        {/* Infos */}
        <div className="detail-infos">
          <div className="detail-info-ligne">
            <span className="detail-info-icone">📍</span>
            <span><strong>Distance:</strong> 2 Km</span>
          </div>
          <div className="detail-info-ligne">
            <span className="detail-info-icone">🕐</span>
            <span><strong>Durée :</strong> 3 jours</span>
          </div>
          <div className="detail-info-ligne">
            <span className="detail-info-icone">💰</span>
            <span><strong>Rémunération:</strong> 30 000Cfa</span>
          </div>
          <div className="detail-info-ligne">
            <span className="detail-info-icone">🔄</span>
            <span><strong>Correspondance:</strong> 85%</span>
          </div>
        </div>

        {/* Description */}
        <div className="detail-section">
          <h3 className="detail-section-titre">Description:</h3>
          <div className="detail-description">
            <p>Fabrication de mobilier pour nouvelle école. Besoin de 5 tables et 20 chaises. Materiaux fournis.</p>
          </div>
        </div>

        {/* Compétences */}
        <div className="detail-section">
          <h3 className="detail-section-titre">Compétences requises:</h3>
          <div className="detail-competences">
            <span className="detail-competence active">Menuiserie</span>
            <span className="detail-competence">peinture</span>
          </div>
        </div>

        {/* Bouton Postuler */}
        <button className="detail-btn-postuler" onClick={handlePostuler}>
          Postuler
        </button>

        <p className="detail-lien">détail opportunité</p>
      </div>

      {/* Overlay succès */}
      {postule && (
        <div className="detail-overlay">
          <div className="detail-overlay-coche">
            <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
              <circle cx="60" cy="60" r="60" fill="#4CAF50" />
              <path
                d="M30 60 L50 80 L90 35"
                stroke="white"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
          </div>
        </div>
      )}

    </div>
  );
};

export default DetailOpportunite;