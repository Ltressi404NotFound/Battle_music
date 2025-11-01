import React, { useState } from 'react';
import './duosetup.css';

function DuoSetup({ onChallengeCreated }) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [inviteLink, setInviteLink] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Génération d’un ID unique pour le challenge
    const challengeId = Math.random().toString(36).substring(2, 9);
    const link = `${window.location.origin}/duo/${challengeId}`;
    setInviteLink(link);

    onChallengeCreated({ name, age, challengeId });
  };

  return (
    <div className="duo-setup">
      <h1>🎵 Mon Bae et Moi 🎵</h1>
      <p className="subtitle">Crée ton défi romantique et invite ton/ta bae 😍</p>

      {!inviteLink ? (
        <form onSubmit={handleSubmit} className="duo-form">
          <input
            type="text"
            placeholder="Ton prénom"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Ton âge"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
          />
          <button type="submit" className="start-btn">Créer le challenge 💞</button>
        </form>
      ) : (
        <div className="invite-section">
          <h2>🔥 Défi créé ! 🔥</h2>
          <p>Partage ce lien à ton/ta bae :</p>
          <div className="invite-link">{inviteLink}</div>
          <button
            className="copy-btn"
            onClick={() => navigator.clipboard.writeText(inviteLink)}
          >
            Copier le lien 📋
          </button>
        </div>
      )}
    </div>
  );
}

export default DuoSetup;