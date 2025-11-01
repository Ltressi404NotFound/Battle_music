import React, { useState, useRef } from "react";
import "./SingleMode.css";

function SingleMode() {
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState("");
  const [recorder, setRecorder] = useState(null);
  const audioRef = useRef(null);
  const chunks = useRef([]);

  // Beat romantique (tu pourras remplacer par un autre lien plus tard)
  const beatUrl =
    "https://cdn.pixabay.com/download/audio/2023/03/05/audio_183b233c4b.mp3?filename=romantic-beat-140bpm-140571.mp3";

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
      alert("🎙 Erreur : impossible d'accéder au micro !");
      console.error(err);
    }
  };

  const stopRecording = () => {
    recorder.stop();
    setIsRecording(false);
    audioRef.current.pause();
  };

  return (
    <div className="single-container">
      <h1>🎤 Just In Single 🎶</h1>
      <p>Montre ton talent sur un son romantique 💕</p>

      <audio ref={audioRef} src={beatUrl} preload="auto" />

      {!isRecording ? (
        <button className="record-btn" onClick={startRecording}>
          🎙 Commencer à chanter
        </button>
      ) : (
        <button className="stop-btn" onClick={stopRecording}>
          ⏹ Stopper l’enregistrement
        </button>
      )}

      {audioURL && (
        <div className="result-section">
          <h3>✨ Ton enregistrement est prêt !</h3>
          <audio controls src={audioURL}></audio>
          <a href={audioURL} download="ma_chanson.mp3" className="download-btn">
            📥 Télécharger ton son
          </a>
        </div>
      )}
    </div>
  );
}

export default SingleMode;