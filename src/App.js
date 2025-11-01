import React, { useState, useEffect } from 'react';
import DuoSetup from './components/duoSetup';
import Options from './components/Options';
import Home from './components/Home';
import SingleMode from './components/SingleMode';
import BattleMode from './components/BattleMode';
import './App.css';

function App() {
  const [page, setPage] = useState('home');
  const [mode, setMode] = useState('');
  const [challengeData, setChallengeData] = useState(null);

  useEffect(() => {
    if (page === 'home') {
      const timer = setTimeout(() => {
        setPage('options');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [page]);

  const handleSelect = (selection) => {
    setMode(selection);
    if (selection === 'duo') setPage('duo');
    if (selection === 'single') setPage('single');
    if (selection === 'battle') setPage('battle');
  };

  // 🧩 Cette fonction sera transmise à DuoSetup
  const handleChallengeCreated = (data) => {
    console.log('Challenge créé :', data);
    setChallengeData(data);
    // plus tard, on redirigera ici vers la page du défi
  };
{page === 'battle' && <BattleMode />}

  return (
    <div className="App">
      {page === 'home' && <Home />}
      {page === 'options' && <Options onSelect={handleSelect} />}
      {page === 'duo' && (
        <DuoSetup onChallengeCreated={handleChallengeCreated} />
      )}
      {page === 'single' && <SingleMode />}
      {page === 'battle' && <BattleMode />}
    </div>
  );
}

export default App;