import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './missions.scss';

type Onglet = 'mission' | 'offre';

const missionData = [
  {
    id: 1,
    titre: 'Menuisier',
    distance: '2km de chez vous',
    duree: '2 jours',
    remuneration: '15000fr',
  },
  {
    id: 2,
    titre: 'Serveuse - Mariage',
    distance: '3km de chez vous',
    duree: '1 jour',
    remuneration: '20000fr',
  },
  {
    id: 3,
    titre: 'Menuisier',
    distance: '5km de chez vous',
    duree: '3 jours',
    remuneration: '15000fr',
  },
];

const offreData = [
  {
    id: 1,
    titre: 'Patisserie',
    distance: '1km de chez vous',
    duree: '6 mois',
    remuneration: '80000fr',
  },
  {
    id: 2,
    titre: 'Comptable',
    distance: '2km de chez vous',
    duree: '12 mois',
    remuneration: '150000fr',
  },
  {
    id: 3,
    titre: 'Commis de chambre',
    distance: '4km de chez vous',
    duree: '3 mois',
    remuneration: '60000fr',
  },
];

const Missions = () => {
  const navigate = useNavigate();
  const [onglet, setOnglet] = useState<Onglet>('mission');
  const [recherche, setRecherche] = useState('');

  const donnees = onglet === 'mission' ? missionData : offreData;

  const filtrees = donnees.filter(item =>
    item.titre.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div className="missions-container">

      {/* Header */}
      <div className="missions-header">
        <div className="missions-header-left">
          <div className="missions-logo-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <ellipse cx="12" cy="12" rx="10" ry="10" fill="#1B2B6B" />
              <path d="M6 8 Q8 6 10 9 Q12 12 14 9 Q16 6 18 8" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              <path d="M6 13 Q9 10 12 13 Q15 16 18 13" stroke="#F5A623" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            </svg>
          </div>
          <span className="missions-app-name">YoonuWork</span>
        </div>
        <div className="missions-header-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="6" width="18" height="2.5" rx="1.5" fill="white"/>
            <rect x="3" y="11" width="18" height="2.5" rx="1.5" fill="white"/>
            <rect x="3" y="16" width="18" height="2.5" rx="1.5" fill="white"/>
          </svg>
        </div>
      </div>

      {/* Onglets */}
      <div className="missions-onglets">
        <button
          className={`missions-onglet ${onglet === 'mission' ? 'active' : ''}`}
          onClick={() => setOnglet('mission')}
        >
          Mission
        </button>
        <button
          className={`missions-onglet ${onglet === 'offre' ? 'active' : ''}`}
          onClick={() => setOnglet('offre')}
        >
          Offre
        </button>
      </div>

      {/* Recherche */}
      <div className="missions-recherche">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="7" stroke="#aaa" strokeWidth="2"/>
          <path d="M16.5 16.5 L21 21" stroke="#aaa" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <input
          type="text"
          placeholder="Recherche..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>

      {/* Liste */}
      <div className="missions-liste">
        {filtrees.map((item) => (
          <div key={item.id} className="missions-carte">
            <div className="missions-carte-header">
              <p className="missions-carte-titre">{item.titre}</p>
              <span className="missions-carte-distance">{item.distance}</span>
            </div>
            <div className="missions-carte-infos">
              <span className="missions-carte-info">
                <strong>Durée :</strong> {item.duree}
              </span>
              <span className="missions-carte-info">
                <strong>Rémunération :</strong> {item.remuneration}
              </span>
            </div>
            <button className="missions-carte-btn" onClick={() => navigate('/opportunite')}>Postuler</button>
          </div>
        ))}
      </div>

      {/* Navbar */}
      <div className="missions-navbar">
        <button className="missions-nav-btn" onClick={() => navigate('/menu')}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M3 12 L12 4 L21 12 L21 20 L15 20 L15 14 L9 14 L9 20 L3 20 Z" fill="currentColor"/>
          </svg>
        </button>
        <button className="missions-nav-btn active" onClick={() => navigate('/missions')}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="5" width="18" height="2.5" rx="1" fill="currentColor"/>
            <rect x="3" y="11" width="18" height="2.5" rx="1" fill="currentColor"/>
            <rect x="3" y="17" width="18" height="2.5" rx="1" fill="currentColor"/>
          </svg>
        </button>
        <button className="missions-nav-btn" onClick={() => navigate('/profil')}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="4" fill="currentColor"/>
            <path d="M4 20 Q4 14 12 14 Q20 14 20 20" fill="currentColor"/>
          </svg>
        </button>
      </div>

    </div>
  );
};

export default Missions;