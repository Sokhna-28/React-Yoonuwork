import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './inscription.scss';

const Inscription = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: '',
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    motDePasse: '',
    confirmerMotDePasse: '',
    ville: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const isFormValid = () => {
    return (
      form.username.trim() !== '' &&
      form.nom.trim() !== '' &&
      form.prenom.trim() !== '' &&
      form.email.trim() !== '' &&
      form.telephone.trim() !== '' &&
      form.motDePasse.trim() !== '' &&
      form.confirmerMotDePasse.trim() !== '' &&
      form.ville.trim() !== ''
    );
  };

  const handleSuivant = () => {
  if (isFormValid()) {
    navigate('/competences');
  }
};
  

  return (
    <div className="inscription-container">

      {/* Header */}
      <div className="inscription-header">
        <div className="inscription-logo-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <ellipse cx="12" cy="12" rx="10" ry="10" fill="#1B2B6B" />
            <path d="M6 8 Q8 6 10 9 Q12 12 14 9 Q16 6 18 8" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M6 13 Q9 10 12 13 Q15 16 18 13" stroke="#F5A623" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </svg>
        </div>
        <span className="inscription-app-name">YoonuWork</span>
      </div>

      {/* Formulaire */}
      <div className="inscription-form">
        <h2 className="inscription-titre">INSCRIVEZ-VOUS</h2>

        {/* Username */}
        <div className="inscription-field">
          <label>Username</label>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Username"
          />
        </div>

        {/* Nom + Prenom */}
        <div className="inscription-row">
          <div className="inscription-field">
            <label>Nom</label>
            <input
              type="text"
              name="nom"
              value={form.nom}
              onChange={handleChange}
              placeholder="Nom"
            />
          </div>
          <div className="inscription-field">
            <label>Prenom</label>
            <input
              type="text"
              name="prenom"
              value={form.prenom}
              onChange={handleChange}
              placeholder="Prenom"
            />
          </div>
        </div>

        {/* Email */}
        <div className="inscription-field">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
          />
        </div>

        {/* Telephone */}
        <div className="inscription-field">
          <label>Numero Telephone</label>
          <input
            type="tel"
            name="telephone"
            value={form.telephone}
            onChange={handleChange}
            placeholder="Numero Telephone"
          />
        </div>

        {/* Mot de passe + Confirmer */}
        <div className="inscription-row">
          <div className="inscription-field">
            <label>Creer Mot de Passe</label>
            <input
              type="password"
              name="motDePasse"
              value={form.motDePasse}
              onChange={handleChange}
              placeholder="••••••"
            />
          </div>
          <div className="inscription-field">
            <label>Valider Mot de Passe</label>
            <input
              type="password"
              name="confirmerMotDePasse"
              value={form.confirmerMotDePasse}
              onChange={handleChange}
              placeholder="••••••"
            />
          </div>
        </div>

        {/* Ville */}
        <div className="inscription-field">
          <label>Ville</label>
          <input
            type="text"
            name="ville"
            value={form.ville}
            onChange={handleChange}
            placeholder="Ville"
          />
        </div>

        {/* Bouton */}
        <button
          className={`inscription-btn ${isFormValid() ? 'active' : 'disabled'}`}
          disabled={!isFormValid()}
          onClick={handleSuivant}
        >
          Suivant
        </button>
      </div>

    </div>
  );
};

export default Inscription;