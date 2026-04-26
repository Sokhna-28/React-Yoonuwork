import React from 'react';
import { useNavigate } from 'react-router-dom';
import './formation-detail.scss';

const etapes = [
  {
    titre: 'ÉTAPE 1 : Apprendre l\'alphabet et les sons',
    but: 'Reconnaître les lettres et les sons associés.',
    contenu: [
      'Alphabet : A, B, C, D... jusqu\'à Z',
      'Activité : Répéter les lettres et leur prononciation',
      'Exercice : Associer lettre et image (A = avion, B = ballon...)',
    ],
  },
  {
    titre: 'ÉTAPE 2 : Les syllabes simples',
    but: 'Former des sons avec des lettres (méthode syllabique).',
    contenu: [
      'Exemples : ba, be, bi, bo, bu',
      'ma, me, mi, mo, mu',
      'Activité : Lire et écrire les syllabes',
      'Exercice : Lire des mots simples : maman, bébé, moto',
    ],
  },
  {
    titre: 'ÉTAPE 3 : Les mots simples et liaisons',
    but: 'Lire des phrases courtes et faire des liaisons orales.',
    contenu: [
      'Exemples de phrases simples : Il est ici. / Elle a une amie.',
      'Liaisons : "Ils ont" → [il-z-on]',
      '"Vous avez" → [vou-z-a-vez]',
      'Exercice : Écouter et répéter les phrases avec liaison.',
    ],
  },
  {
    titre: 'ÉTAPE 4 : Lecture et écriture de base',
    but: 'Comprendre et construire de petites phrases.',
    contenu: [
      'Exemples : Je suis fatigué. / Tu as un livre.',
      'Activité : Copier, lire à haute voix, et relier les mots logiquement',
      'Exercice : Former ses propres phrases simples',
    ],
  },
];

const FormationCours = () => {
  const navigate = useNavigate();

  return (
    <div className="fcours-container">

      {/* Header */}
      <div className="fdetail-header">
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
      <div className="fcours-body">

        {/* Objectif général */}
        <div className="fcours-objectif">
          <h2 className="fcours-objectif-titre">Objectif général :</h2>
          <p className="fcours-objectif-texte">
            Apprendre à lire, écrire et parler le français de base, en comprenant la structure des mots et la liaison à l'oral.
          </p>
        </div>

        {/* Étapes */}
        {etapes.map((etape, index) => (
          <div key={index} className="fcours-etape">
            <h3 className="fcours-etape-titre">{etape.titre}</h3>
            <p className="fcours-etape-but"><strong>But :</strong> {etape.but}</p>
            <ul className="fcours-etape-liste">
              {etape.contenu.map((ligne, i) => (
                <li key={i}>{ligne}</li>
              ))}
            </ul>
          </div>
        ))}

      </div>
    </div>
  );
};

export default FormationCours;