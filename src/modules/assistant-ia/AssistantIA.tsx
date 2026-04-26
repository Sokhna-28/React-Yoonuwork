import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './assistant-ia.scss';

const AssistantIA = () => {
  const navigate = useNavigate();
  const [langue, setLangue] = useState<'francais' | 'wolof'>('francais');

  return (
    <div className="ia-container">

      {/* Header */}
      <div className="ia-header">
        <div className="ia-logo-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <ellipse cx="12" cy="12" rx="10" ry="10" fill="#1B2B6B" />
            <path d="M6 8 Q8 6 10 9 Q12 12 14 9 Q16 6 18 8" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M6 13 Q9 10 12 13 Q15 16 18 13" stroke="#F5A623" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </svg>
        </div>
        <span className="ia-app-name">YoonuWork</span>
      </div>

      {/* Corps */}
      <div className="ia-body">

        {/* Bloc Assistant */}
        <div className="ia-assistant-bloc">
          <div className="ia-assistant-top">
            <div className="ia-badge-ai">AI</div>
            <div className="ia-assistant-info">
              <span className="ia-assistant-nom">Assitant AI</span>
              <span className="ia-assistant-sous">SunuBot</span>
            </div>
          </div>
          <p className="ia-question">Comment puis-je vous aider ?</p>
          <ul className="ia-liste">
            <li>Simuler un entretien avec l'IA</li>
            <li>Identifier tes compétences</li>
            <li>Trouver une mission proche de toi</li>
            <li>Simuler un entretien ?</li>
          </ul>
          <p className="ia-sous-texte">Trouvez du travail, validez vos compétences et développez votre carrière</p>
        </div>

        {/* Cartes services */}
        <div className="ia-services">
          <div className="ia-service-carte">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect x="3" y="5" width="22" height="18" rx="3" fill="#F5A623" opacity="0.2"/>
              <rect x="3" y="5" width="22" height="18" rx="3" stroke="#F5A623" strokeWidth="1.5"/>
              <path d="M8 10 L20 10 M8 14 L16 14" stroke="#F5A623" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <div>
              <p className="ia-service-titre">Analyse du CV</p>
              <p className="ia-service-desc">L'IA extraira les vraies compétences des CV ou profils</p>
            </div>
          </div>
          <div className="ia-service-carte">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="10" stroke="#1b2b6b" strokeWidth="1.5" fill="#1b2b6b" opacity="0.1"/>
              <path d="M14 9 L14 14 L17 17" stroke="#1b2b6b" strokeWidth="1.5" strokeLinecap="round"/>
              <circle cx="14" cy="8" r="2" fill="#1b2b6b"/>
            </svg>
            <div>
              <p className="ia-service-titre">Scéance de Coaching</p>
              <p className="ia-service-desc">une vraie conversation audio entre l'utilisateur et le chatbot, sans texte à lire</p>
            </div>
          </div>
        </div>

        {/* Mascotte */}
        <div className="ia-mascotte">
          <div className="ia-mascotte-cercle">
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
              <circle cx="30" cy="30" r="28" fill="#1b2b6b"/>
              <circle cx="22" cy="26" r="5" fill="white"/>
              <circle cx="38" cy="26" r="5" fill="white"/>
              <circle cx="22" cy="26" r="2.5" fill="#00BFFF"/>
              <circle cx="38" cy="26" r="2.5" fill="#00BFFF"/>
              <path d="M20 38 Q30 44 40 38" stroke="#F5A623" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
              <rect x="14" y="10" width="32" height="4" rx="2" fill="#F5A623"/>
            </svg>
          </div>
        </div>

        {/* Langue */}
        <div className="ia-langue">
          <p className="ia-langue-label">Selectionner votre langue</p>
          <div className="ia-langue-options">
            <span
              className={`ia-langue-option ${langue === 'francais' ? 'active' : ''}`}
              onClick={() => setLangue('francais')}
            >Français</span>
            <span
              className={`ia-langue-option ${langue === 'wolof' ? 'active' : ''}`}
              onClick={() => setLangue('wolof')}
            >Wolof</span>
          </div>
        </div>

        {/* Bienvenue */}
        <p className="ia-bienvenue">Bonjour et bienvenue sur YoonuWork 👋<br />Je suis ton coach IA.</p>

        {/* Bouton */}
        <button className="ia-btn" onClick={() => navigate('/chat-ia')}>
          Commencer la discussion
        </button>

      </div>
    </div>
  );
};

export default AssistantIA;