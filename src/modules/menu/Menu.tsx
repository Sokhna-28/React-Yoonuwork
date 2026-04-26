import React from 'react';
import { useNavigate } from 'react-router-dom';
import './menu.scss';

const Menu = () => {
  const navigate = useNavigate();

  const options = [
    {
      id: 'travail',
      titre: 'Trouver un travail immédiat',
      description: 'Missions disponibles près de chez vous',
      couleur: '#1b2b6b',
      icone: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <rect x="2" y="8" width="28" height="20" rx="3" fill="white" opacity="0.9"/>
          <rect x="10" y="4" width="12" height="6" rx="2" fill="white" opacity="0.7"/>
          <rect x="13" y="16" width="6" height="8" rx="1" fill="#1b2b6b"/>
        </svg>
      ),
    },
    {
      id: 'ia',
      titre: 'Discuter avec notre IA',
      description: 'Correction du CV et simuler des entretiens',
      couleur: '#1b2b6b',
      icone: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <rect x="4" y="6" width="24" height="18" rx="4" fill="white" opacity="0.9"/>
          <circle cx="11" cy="15" r="2" fill="#1b2b6b"/>
          <circle cx="16" cy="15" r="2" fill="#1b2b6b"/>
          <circle cx="21" cy="15" r="2" fill="#1b2b6b"/>
          <path d="M12 24 L16 28 L20 24" fill="white" opacity="0.9"/>
          <text x="9" y="10" fill="#1b2b6b" fontSize="6" fontWeight="700">IA</text>
        </svg>
      ),
    },
    {
      id: 'formation',
      titre: 'Me Former',
      description: 'Cours courts pour améliorer vos compétences',
      couleur: '#F5A623',
      icone: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <polygon points="16,4 30,12 16,20 2,12" fill="white" opacity="0.9"/>
          <path d="M6 16 L6 24 Q16 28 26 24 L26 16" fill="white" opacity="0.7"/>
          <circle cx="16" cy="12" r="4" fill="#F5A623"/>
        </svg>
      ),
    },
    {
      id: 'profil',
      titre: 'Améliorer mon profil',
      description: 'Obtenir des badges et certifications',
      couleur: '#F5A623',
      icone: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="10" r="6" fill="white" opacity="0.9"/>
          <path d="M4 26 Q4 18 16 18 Q28 18 28 26" fill="white" opacity="0.7"/>
          <circle cx="23" cy="8" r="4" fill="white" opacity="0.9"/>
          <path d="M21 8 L22.5 9.5 L25 7" stroke="#F5A623" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      ),
    },
  ];

  return (
    <div className="menu-container">

      {/* Header */}
      <div className="menu-header">
        <div className="menu-header-left">
          <div className="menu-logo-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <ellipse cx="12" cy="12" rx="10" ry="10" fill="#1B2B6B" />
              <path d="M6 8 Q8 6 10 9 Q12 12 14 9 Q16 6 18 8" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              <path d="M6 13 Q9 10 12 13 Q15 16 18 13" stroke="#F5A623" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            </svg>
          </div>
          <span className="menu-app-name">YoonuWork</span>
        </div>
        <div className="menu-header-icons">
          <span className="menu-notif-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M6 10 C6 6.7 8.7 4 12 4 C15.3 4 18 6.7 18 10 L18 14 L20 18 L4 18 L6 14 Z" fill="white"/>
              <path d="M10 18 Q10 20 12 20 Q14 20 14 18" fill="white"/>
              <circle cx="18" cy="6" r="3" fill="#F5A623"/>
            </svg>
          </span>
          <span className="menu-burger-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="6" width="18" height="2.5" rx="1.5" fill="white"/>
              <rect x="3" y="11" width="18" height="2.5" rx="1.5" fill="white"/>
              <rect x="3" y="16" width="18" height="2.5" rx="1.5" fill="white"/>
            </svg>
          </span>
        </div>
      </div>

      {/* Titre */}
      <div className="menu-titre-wrapper">
        <h2 className="menu-titre">Que souhaitez-vous faire ?</h2>
      </div>

      {/* Cartes */}
      <div className="menu-cartes">
        {options.map((option) => (
          <div
            key={option.id}
            className="menu-carte"
            style={{ backgroundColor: option.couleur }}
            onClick={() => {
  if (option.id === 'travail') navigate('/missions');
  else if (option.id === 'ia') navigate('/ia');
  else if (option.id === 'formation') navigate('/formation');
  else if (option.id === 'profil') navigate('/profil');
}}
          >
            <div className="menu-carte-icone">{option.icone}</div>
            <div className="menu-carte-texte">
              <p className="menu-carte-titre">{option.titre}</p>
              <p className="menu-carte-description">{option.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Barre navigation */}
      <div className="menu-navbar">
        <button className="menu-nav-btn active" onClick={() => navigate('/menu')}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M3 12 L12 4 L21 12 L21 20 L15 20 L15 14 L9 14 L9 20 L3 20 Z" fill="currentColor"/>
          </svg>
        </button>
        <button className="menu-nav-btn" onClick={() => navigate('/missions')}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="5" width="18" height="2.5" rx="1" fill="currentColor"/>
            <rect x="3" y="11" width="18" height="2.5" rx="1" fill="currentColor"/>
            <rect x="3" y="17" width="18" height="2.5" rx="1" fill="currentColor"/>
          </svg>
        </button>
        <button className="menu-nav-btn" onClick={() => navigate('/profil')}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="4" fill="currentColor"/>
            <path d="M4 20 Q4 14 12 14 Q20 14 20 20" fill="currentColor"/>
          </svg>
        </button>
      </div>

    </div>
  );
};

export default Menu;