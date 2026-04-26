import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './me-former.scss';

type Filtre = 'Touts' | 'Débutant' | 'Moins de 2h' | 'Populaire';

const formations = [
  {
    id: 1,
    titre: 'Français Professionnel',
    description: 'Améliorez votre communication',
    duree: '3h',
    couleur: '#F5A623',
    etoiles: 3,
    route: '/formation/detail',
  },
  {
    id: 2,
    titre: 'WhatsApp Business',
    description: 'Gérer sa clientèle efficacement',
    duree: '1h30',
    couleur: '#4CAF50',
    etoiles: 4,
    route: null,
  },
  {
    id: 3,
    titre: 'Initiation à la mécanique',
    description: 'les bases pour les débutant',
    duree: '3h',
    couleur: '#1b2b6b',
    etoiles: 3,
    route: null,
  },
  {
    id: 4,
    titre: 'Bases de la couture',
    description: 'Créez vos premiers ouvrages',
    duree: '3h',
    couleur: '#9B59B6',
    etoiles: 4,
    route: null,
  },
];

const filtres: Filtre[] = ['Touts', 'Débutant', 'Moins de 2h', 'Populaire'];

const Etoiles = ({ note, total = 5 }: { note: number; total?: number }) => (
  <div className="etoiles">
    {Array.from({ length: total }).map((_, i) => (
      <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill={i < note ? '#378ADD' : 'none'} stroke="#378ADD" strokeWidth="1.5">
        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
      </svg>
    ))}
  </div>
);

const MeFormer = () => {
  const navigate = useNavigate();
  const [filtreActif, setFiltreActif] = useState<Filtre>('Touts');
  const [notif, setNotif] = useState(true);

  return (
    <div className="former-container">

      {/* Header */}
      <div className="former-header">
        <div className="former-logo-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <ellipse cx="12" cy="12" rx="10" ry="10" fill="#1B2B6B" />
            <path d="M6 8 Q8 6 10 9 Q12 12 14 9 Q16 6 18 8" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M6 13 Q9 10 12 13 Q15 16 18 13" stroke="#F5A623" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </svg>
        </div>
        <span className="former-app-name">YoonuWork</span>
        <div className="former-header-icons">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="4" fill="white"/>
            <path d="M4 20 Q4 14 12 14 Q20 14 20 20" fill="white"/>
          </svg>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="6" width="18" height="2.5" rx="1.5" fill="#F5A623"/>
            <rect x="3" y="11" width="18" height="2.5" rx="1.5" fill="#F5A623"/>
            <rect x="3" y="16" width="18" height="2.5" rx="1.5" fill="#F5A623"/>
          </svg>
        </div>
      </div>

      {/* Corps */}
      <div className="former-body">

        {/* Fil d'ariane */}
        <p className="former-breadcrumb">Accueil &gt; Me former rapidement</p>
        <h2 className="former-titre">Formations recommandées pour vous</h2>

        {/* Filtres */}
        <div className="former-filtres">
          <span className="former-filtres-label">Filtres:</span>
          {filtres.map(f => (
            <button
              key={f}
              className={`former-filtre ${filtreActif === f ? 'active' : ''}`}
              onClick={() => setFiltreActif(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Cartes formations */}
        <div className="former-liste">
          {formations.map(formation => (
            <div key={formation.id} className="former-carte">
              <div className="former-carte-top" style={{ backgroundColor: formation.couleur }}>
                <p className="former-carte-titre">{formation.titre}</p>
                <p className="former-carte-desc">{formation.description}</p>
              </div>
              <div className="former-carte-bottom">
                <div className="former-carte-meta">
                  <span className="former-meta-tag">{formation.duree}</span>
                  <span className="former-meta-tag">Badge</span>
                  <Etoiles note={formation.etoiles} />
                </div>
                <div className="former-carte-actions">
  <button
    className="former-btn-commencer"
    onClick={() => formation.route ? navigate(formation.route) : null}
    style={{ opacity: formation.route ? 1 : 0.5, cursor: formation.route ? 'pointer' : 'not-allowed' }}
  >
    Commencer
  </button>
  <button
    className="former-btn-details"
    onClick={() => formation.route ? navigate(formation.route) : null}
    style={{ opacity: formation.route ? 1 : 0.5, cursor: formation.route ? 'pointer' : 'not-allowed' }}
  >
    Détails
  </button>
</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Notification */}
      {notif && (
        <div className="former-notif">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M6 10 C6 6.7 8.7 4 12 4 C15.3 4 18 6.7 18 10 L18 14 L20 18 L4 18 L6 14 Z" fill="#F5A623"/>
            <circle cx="18" cy="5" r="3" fill="#F5A623"/>
          </svg>
          <div className="former-notif-texte">
            <p className="former-notif-titre">Nouvelle formation disponible: "Excel pour débutants"</p>
            <p className="former-notif-sous">Cette formation correspond à votre profil</p>
          </div>
          <button className="former-notif-btn" onClick={() => navigate('/formation/excel')}>
            Voir le cours
          </button>
        </div>
      )}

    </div>
  );
};

export default MeFormer;