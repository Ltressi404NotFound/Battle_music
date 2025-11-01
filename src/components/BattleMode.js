import React, { useState, useRef } from "react";
import "./BattleMode.css";

function BattleMode() {
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState("");
  const [recorder, setRecorder] = useState(null);
  const [userName, setUserName] = useState("");
  const [age, setAge] = useState("");
  const [isReady, setIsReady] = useState(false);
  const audioRef = useRef(null);
  const chunks = useRef([]);

  // Beat romantique aléatoire (tu peux en ajouter autant que tu veux)
  const beats = [
    "https://cdn.pixabay.com/download/audio/2023/03/05/audio_183b233c4b.mp3?filename=romantic-beat-140bpm-140571.mp3",
    "https://cdn.pixabay.com/download/audio/2022/10/12/audio_621c8d8e49.mp3?filename=soul-hip-hop-121592.mp3",
    "https://cdn.pixabay.com/download/audio/2023/02/17/audio_2e963b5f70.mp3?filename=slow-romance-137bpm-138510.mp3",
  ];
  const randomBeat = beats[Math.floor(Math.random() * beats.length)];

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const newRecorder = new MediaRecorder(stream);
      setRecorder(newRecorder);
      chunks.current = [];

      newRecorder.ondataavailable = (e) => {
        chunks.current.push(e.data);
      };

      newRecorder.onstop = () => {
        const blob = new Blob(chunks.current, { type: "audio/mp3" });
        const url = URL.createObjectURL(blob);
        setAudioURL(url);
      };

      newRecorder.start();
      setIsRecording(true);
      audioRef.current.play();
    } catch (err) {
      alert("🎙 Erreur : accès au micro refusé !");
      console.error(err);
    }
  };

  const stopRecording = () => {
    recorder.stop();
    setIsRecording(false);
    audioRef.current.pause();
  };

  const handleForm = (e) => {
    e.preventDefault();
    setIsReady(true);
  };

  return (
    <div className="battle-container">
      {!isReady ? (
        <form className="battle-form" onSubmit={handleForm}>
          <h1>⚡ Battle Mode ⚡</h1>
          <p>Entre ton nom et ton âge pour commencer la battle 🔥</p>
          <input
            type="text"
            placeholder="Ton prénom"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Ton âge"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
          />
          <button type="submit" className="start-btn">
            Rejoindre la Battle 🎤
          </button>
        </form>
      ) : (
        <div className="battle-zone">
          <h2>🎶 Beat romantique en fond 🎶</h2>
          <audio ref={audioRef} src={randomBeat} preload="auto" />

          {!isRecording ? (
            <button className="record-btn" onClick={startRecording}>
              🎙 Commencer à chanter
            </button>
          ) : (
            <button className="stop-btn" onClick={stopRecording}>
              ⏹ Stopper
            </button>
          )}

          {audioURL && (
            <div className="result-section">
              <h3>✨ Ton enregistrement est prêt !</h3>
              <audio controls src={audioURL}></audio>
              <a
                href={audioURL}
                download={`battle_${userName || "participant"}`.mp3}
                className="download-btn"
              >
                📥 Télécharger ton son
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default BattleMode;