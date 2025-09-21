// src/components/Nudger/NudgeForm.jsx
import React, { useState } from 'react';

function NudgeForm({ onAdd }) {
  const [message, setMessage] = useState('');
  const [time, setTime] = useState('08:00');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    onAdd({ message, time, completed: false });

    setMessage('');
    setTime('08:00');
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4 shadow-md space-y-4 bg-base-100">
      <h2 className="text-xl font-bold">Add New Nudge</h2>

      <div className="form-control">
        <label className="label">
          <span className="label-text">Message</span>
        </label>
        <input
          type="text"
          placeholder="Enter nudge message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="input input-bordered w-full"
        />
      </div>

      <div className="form-control">
        <label className="label">
          <span className="label-text">Time</span>
        </label>
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="input input-bordered w-full"
        />
      </div>

      <button type="submit" className="btn btn-primary w-full">
        Add Nudge
      </button>
    </form>
  );
}

export default NudgeForm;

