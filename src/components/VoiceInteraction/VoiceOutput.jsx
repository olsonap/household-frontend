// src/components/VoiceInteraction/VoiceOutput.jsx
import React from 'react';

function VoiceOutput({ message }) {
  const handleSpeak = () => {
    if (!message) return;
    const utterance = new SpeechSynthesisUtterance(message);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="card p-4 shadow-md bg-base-100 space-y-4">
      <h2 className="text-xl font-bold">Voice Output</h2>
      <p>{message || 'No message to speak'}</p>
      <button className="btn btn-primary" onClick={handleSpeak} disabled={!message}>
        Speak
      </button>
    </div>
  );
}

export default VoiceOutput;

