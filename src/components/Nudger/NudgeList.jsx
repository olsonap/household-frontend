// src/components/Nudger/NudgeList.jsx
import React, { useState } from 'react';
import NudgeItem from './NudgeItem.jsx';
import NudgeForm from './NudgeForm.jsx';

function NudgeList() {
  // Placeholder nudges
  const initialNudges = [
    { id: 1, message: 'Give kids a compliment', time: '09:00 AM', completed: false },
    { id: 2, message: 'Send a sweet text to spouse', time: '12:00 PM', completed: false },
    { id: 3, message: 'Drink water together', time: '03:00 PM', completed: true },
  ];

  const [nudges, setNudges] = useState(initialNudges);

  // Add new nudge
  const addNudge = (nudge) => {
    const newNudge = { ...nudge, id: Date.now() };
    setNudges((prev) => [newNudge, ...prev]);
  };

  return (
    <div className="space-y-6">
      {/* Nudge Form */}
      <NudgeForm onAdd={addNudge} />

      {/* Nudge List */}
      <div>
        <h1 className="text-2xl font-bold mb-4">Nudges</h1>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {nudges.map((nudge) => (
            <NudgeItem key={nudge.id} nudge={nudge} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default NudgeList;

