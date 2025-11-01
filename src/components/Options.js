import React from 'react';
import './Options.css';

function Options({ onSelect }) {
  return (
    <div className="options-container">
      <h1>Choisis ton mode 🎶</h1>

      <div className="buttons-container">
        <button className="option-btn" onClick={() => onSelect('duo')}>
          👩‍❤‍👨 Mon Bae et Moi
        </button>
        <button className="option-btn" onClick={() => onSelect('single')}>
          🎤 Just In Single
        </button>
        <button className="option-btn" onClick={() => onSelect('battle')}>
          ⚡ Battle
        </button>
      </div>
    </div>
  );
}

export default Options;