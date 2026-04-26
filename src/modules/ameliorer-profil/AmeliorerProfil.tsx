import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ameliorer-profil.scss';

const AmeliorerProfil = () => {
  const navigate = useNavigate();

  return (
    <div className="profil-container">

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
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="6" width="18" height="2.5" rx="1.5" fill="#F5A623"/>
          <rect x="3" y="11" width="18" height="2.5" rx="1.5" fill="#F5A623"/>
          <rect x="3" y="16" width="18" height="2.5" rx="1.5" fill="#F5A623"/>
        </svg>
      </div>

      {/* Corps */}
      <div className="profil-body">

        {/* Titre */}
        <h2 className="profil-titre">Améliorer mon profil</h2>
        <p className="profil-breadcrumb">Accueil &gt; Améliorer mon profil</p>

        {/* Diagnostic */}
        <div className="profil-diagnostic">
          <p className="profil-diag-titre">Diagnostic de votre profil</p>
          <p className="profil-diag-indice">indice d'attractivité : <strong>65%</strong></p>
          <div className="profil-barre">
            <div className="profil-barre-remplie" style={{ width: '65%' }} />
          </div>
          <div className="profil-points">
            <div className="profil-points-col">
              <p className="profil-points-label">Vos points forts:</p>
              <p className="profil-point fort">✔ Formation complète en vente</p>
              <p className="profil-point fort">✔ Experience client vérifiées</p>
            </div>
            <div className="profil-points-col">
              <p className="profil-points-label">Points à améliorer:</p>
              <p className="profil-point faible">⊘ Pas beaucoup de compétences</p>
              <p className="profil-point faible">⊘ Pas d'expérience en gestion</p>
            </div>
          </div>
        </div>

        {/* Améliorez attractivité */}
        <h3 className="profil-section-titre">Ameliorez votre attractivité de 15%</h3>

        {/* Action 1 */}
        <div className="profil-action">
          <div className="profil-action-num">1</div>
          <div className="profil-action-contenu">
            <p className="profil-action-titre">Certification WhatsApp Business</p>
            <p className="profil-action-desc">Cette certification peut augmenter votre attractivité de 15%</p>
            <p className="profil-action-meta">Durée :2h | Badge professionnel inclus</p>
            <button className="profil-btn-action" onClick={() => navigate('/formation/whatsapp')}>
              Commencer
            </button>
          </div>
        </div>

        {/* Action 2 */}
        <div className="profil-action">
          <div className="profil-action-num">2</div>
          <div className="profil-action-contenu">
            <p className="profil-action-titre">Ajouter une photo professionnelle</p>
            <p className="profil-action-desc">Les profils avec photo sont contactées 2,5X plus souvant</p>
            <p className="profil-action-meta">Durée :5min | Conseils inclus</p>
            <button className="profil-btn-action">Ajouter</button>
          </div>
        </div>

        {/* Entraînez-vous */}
        <h3 className="profil-section-titre">Entraînez-vous</h3>

        {/* Simulateur */}
        <div className="profil-card-jaune">
          <div className="profil-card-jaune-header">
            <span className="profil-card-jaune-titre">Simulateur d'entretien</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M3 6 L21 12 L3 18 L7 12 Z" fill="white"/>
            </svg>
          </div>
          <div className="profil-card-jaune-body">
            <div className="profil-card-jaune-mascotte">
              <svg width="48" height="48" viewBox="0 0 60 60" fill="none">
                <circle cx="30" cy="30" r="28" fill="#1b2b6b"/>
                <circle cx="22" cy="26" r="5" fill="white"/>
                <circle cx="38" cy="26" r="5" fill="white"/>
                <circle cx="22" cy="26" r="2.5" fill="#00BFFF"/>
                <circle cx="38" cy="26" r="2.5" fill="#00BFFF"/>
                <path d="M20 38 Q30 44 40 38" stroke="#F5A623" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="profil-card-jaune-texte">
              <p className="profil-card-jaune-desc">S'entrainer avec notre IA aux questions d'entretien</p>
              <p className="profil-card-jaune-meta">Durées : 15min | Feedback personnalisé</p>
              <button className="profil-btn-dark" onClick={() => navigate('/chat-ia')}>Commencer</button>
            </div>
          </div>
        </div>

        {/* Coaching express */}
        <div className="profil-card-jaune">
          <div className="profil-card-jaune-header">
            <span className="profil-card-jaune-titre">Coaching express</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <rect x="2" y="4" width="20" height="16" rx="3" stroke="white" strokeWidth="2" fill="none"/>
              <path d="M10 9 L16 12 L10 15 Z" fill="white"/>
            </svg>
          </div>
          <div className="profil-card-coaching-body">
            <p className="profil-card-jaune-desc">Conseil vidéo pour améliorer votre image professionnelle</p>
            <p className="profil-card-jaune-meta">Durées : 10min | Conseil personnalisé</p>
            <button className="profil-btn-dark" onClick={() => navigate('/formation/video')}>Voir vidéos</button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AmeliorerProfil;