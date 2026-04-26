import React from 'react';
import { useNavigate } from 'react-router-dom';
import './formation-detail.scss';

const niveaux = [
  {
    titre: 'Niveau debutant',
    modules: [
      'Alphabétisation',
      'Liaisons des mots',
      'Dictée',
      'Vocabulaire de base',
      'Formules courantes',
      'Grammaire de base',
    ],
  },
  {
    titre: 'Niveau intermediare',
    modules: [
      'Compréhension orale et écrite',
      'Expression orale',
      'Expression écrite',
      'Grammaire intermédiaire',
      'Vocabulaire élargi',
      'Activités',
    ],
  },
  {
    titre: 'Niveau avancé',
    modules: [
      'Compréhension Fine',
      'Expression orale Fluide',
      'Expression écrite avancée',
      'Grammaire avancée',
      'Vocabulaire spécifique',
      'Activités',
    ],
  },
];

const FormationDetail = () => {
  const navigate = useNavigate();

  return (
    <div className="fdetail-container">

      {/* Header */}
      <div className="fdetail-header">
        <button
          onClick={() => navigate('/formation')}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'white', fontSize: '20px', marginRight: '8px' }}
        >
          ←
        </button>
        <div className="fdetail-logo-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <ellipse cx="12" cy="12" rx="10" ry="10" fill="#1B2B6B" />
            <path d="M6 8 Q8 6 10 9 Q12 12 14 9 Q16 6 18 8" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M6 13 Q9 10 12 13 Q15 16 18 13" stroke="#F5A623" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </svg>
        </div>
        <span className="fdetail-app-name">YoonuWork</span>
      </div>

      {/* Corps */}
      <div className="fdetail-body">

        {/* Bouton Commencer */}
        <button className="fdetail-btn-commencer" onClick={() => navigate('/formation/cours')}>
          COMMENCE
        </button>

        {/* Niveaux cliquables */}
        {niveaux.map((niveau, index) => (
          <div key={index} className="fdetail-niveau">
            <div
              className="fdetail-niveau-titre clickable"
              onClick={() => navigate('/formation/cours')}
            >
              {niveau.titre} →
            </div>
            <div className="fdetail-niveau-modules">
              {niveau.modules.map((module, i) => (
                <p
                  key={i}
                  className="fdetail-module clickable"
                  onClick={() => navigate('/formation/cours')}
                >
                  {module}
                </p>
              ))}
            </div>
          </div>
        ))}

        {/* Note bas de page */}
        <p className="fdetail-note">
          Accès aux vidéos/ tutoriels pratiques : avec des exercices guidés
        </p>

      </div>
    </div>
  );
};

export default FormationDetail;