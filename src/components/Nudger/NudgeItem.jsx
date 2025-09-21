// src/components/Nudger/NudgeItem.jsx
import React from 'react';

function NudgeItem({ nudge }) {
  return (
    <div className={`card shadow-md p-4 ${nudge.completed ? 'bg-green-100' : 'bg-base-100'}`}>
      <div className="flex justify-between items-center">
        <div>
          <h2 className="font-semibold text-lg">{nudge.message}</h2>
          <p className="text-sm text-gray-500">{nudge.time}</p>
        </div>
        <input type="checkbox" className="checkbox checkbox-primary" checked={nudge.completed} readOnly />
      </div>
    </div>
  );
}

export default NudgeItem;

