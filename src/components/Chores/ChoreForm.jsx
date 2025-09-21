// src/components/Chores/ChoreForm.jsx
import React, { useState } from 'react';

function ChoreForm({ onAdd }) {
  const [message, setMessage] = useState('');
  const [adding, setAdding] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    onAdd({ message, completed: false });

    setMessage('');
  };

  return !adding ? (
    <button
      type="button"
      className="btn btn-primary"
      onClick={() => setAdding(true)}
    >
      Add New Chore
    </button>
  ) : (
    <form onSubmit={handleSubmit} className="card p-4 shadow-md space-y-4 bg-base-100">
      <h2 className="text-xl font-bold">Add New Chore</h2>

      <div className="form-control">
        <label className="label">
          <span className="label-text">Chore</span>
        </label>
        <input
          type="text"
          placeholder="Enter chore title"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="input input-bordered w-full"
        />
      </div>
      <div className="flex flex-row gap-2">
        <button
          type="submit"
          className="btn btn-primary"
        >
          Add
        </button>
        <button
          type="button"
          className="btn btn-outline btn-secondary"
          onClick={() => setAdding(false)}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default ChoreForm;

