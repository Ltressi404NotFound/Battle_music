import React from 'react';
import './Home.css';
import img1 from './image/bgKaoke.jpg';
import img2 from './image/karaoke2.jpg';
import img3 from './image/karaoke3.jpg'; 

function Home() {
  return (
    <div className="home-container">
      <h1>🎤 Bienvenue sur Music Battle !</h1>
      <p>Le karaoké ultime pour défier tes amis !</p>

      <div className="karaoke-images">
        <img src={img1} alt="Microphone" />
        <img src={img2} alt="Enceinte" />
        <img src={img3}  alt="Chanteur" />
      </div>
      <div className="notes-container">
         <span className="note">🎵</span>
         <span className="note">🎶</span>
         <span className="note">🎵</span>
         <span className="note">🎶</span>
         <span className="note">🎵</span>
       </div>

      <button className="start-btn">🎶 Commencer le Battle !</button>
    </div>
  );
}

export default Home;