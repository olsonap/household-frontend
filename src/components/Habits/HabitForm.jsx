// src/components/Habits/HabitForm.jsx
import React, { useState } from 'react';

function HabitForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [frequency, setFrequency] = useState('Daily');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd({ title, frequency, completed: false });
    setTitle('');
    setFrequency('Daily');
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4 shadow-md space-y-4 bg-base-100">
      <h2 className="text-xl font-bold">Add New Habit</h2>

      <div className="form-control">
        <label className="label">
          <span className="label-text">Habit</span>
        </label>
        <input
          type="text"
          placeholder="Enter habit"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="input input-bordered w-full"
        />
      </div>

      <div className="form-control">
        <label className="label">
          <span className="label-text">Frequency</span>
        </label>
        <select
          value={frequency}
          onChange={(e) => setFrequency(e.target.value)}
          className="select select-bordered w-full"
        >
          <option value="Daily">Daily</option>
          <option value="Weekly">Weekly</option>
        </select>
      </div>

      <button type="submit" className="btn btn-primary w-full">
        Add Habit
      </button>
    </form>
  );
}

export default HabitForm;

