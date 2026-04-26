import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './competences.scss';

const listeCompetences = [
  'Marketing digital', 'IA', 'Numérique', 'Métier',
  'Gestion de projet', 'IInformatique', 'Soft skills',
  'Couture', 'Vente', 'BTP', 'Multimédia', 'Bureautique',
  'Entreprenariale', 'Communication orale', 'Academique',
  'Marketing digital', 'Autre',
];

const Competences = () => {
  const navigate = useNavigate();
  const [selectionnes, setSelectionnes] = useState<string[]>([]);

  const toggleCompetence = (comp: string) => {
    setSelectionnes(prev =>
      prev.includes(comp)
        ? prev.filter(c => c !== comp)
        : [...prev, comp]
    );
  };

  const handleEnregistrer = () => {
    navigate('/onboarding');
  };

  return (
    <div className="comp-container">

      {/* Header */}
      <div className="comp-header">
        <div className="comp-logo-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <ellipse cx="12" cy="12" rx="10" ry="10" fill="#1B2B6B" />
            <path d="M6 8 Q8 6 10 9 Q12 12 14 9 Q16 6 18 8" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M6 13 Q9 10 12 13 Q15 16 18 13" stroke="#F5A623" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </svg>
        </div>
        <span className="comp-app-name">YoonuWork</span>
      </div>

      {/* Corps */}
      <div className="comp-body">
        <h2 className="comp-titre">COMPETENCES</h2>

        {/* Badges */}
        <div className="comp-badges">
          {listeCompetences.map((comp, index) => (
            <button
              key={index}
              className={`comp-badge ${selectionnes.includes(comp) ? 'active' : ''}`}
              onClick={() => toggleCompetence(comp)}
            >
              {comp}
            </button>
          ))}
        </div>

        {/* Bouton */}
        <button className="comp-btn" onClick={handleEnregistrer}>
          Enregistrer mes compétences
        </button>
      </div>

    </div>
  );
};

export default Competences;