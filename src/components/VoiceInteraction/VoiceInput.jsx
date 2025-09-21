// src/components/VoiceInteraction/VoiceInput.jsx
import React, { useState } from 'react';

function VoiceInput({ onCommand }) {
  const [listening, setListening] = useState(false);

  const handleStart = () => {
    setListening(true);
    // Placeholder for starting voice recognition
    console.log('Voice recognition started...');
  };

  const handleStop = () => {
    setListening(false);
    // Placeholder for stopping voice recognition
    console.log('Voice recognition stopped...');
    // Example: send dummy command
    onCommand && onCommand('Example task added via voice');
  };

  return (
    <div className="card p-4 shadow-md bg-base-100 space-y-4">
      <h2 className="text-xl font-bold">Voice Input</h2>
      <p>{listening ? 'Listening...' : 'Click start to give a voice command'}</p>
      <div className="space-x-2">
        <button className="btn btn-primary" onClick={handleStart} disabled={listening}>
          Start
        </button>
        <button className="btn btn-secondary" onClick={handleStop} disabled={!listening}>
          Stop
        </button>
      </div>
    </div>
  );
}

export default VoiceInput;

