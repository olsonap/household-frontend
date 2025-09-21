// src/components/Habits/HabitItem.jsx
import React from 'react';

function HabitItem({ habit }) {
  return (
    <div className={`card shadow-md p-4 ${habit.completed ? 'bg-green-100' : 'bg-base-100'}`}>
      <div className="flex justify-between items-center">
        <div>
          <h2 className="font-semibold text-lg">{habit.title}</h2>
          <p className="text-sm text-gray-500">{habit.frequency}</p>
        </div>
        <input type="checkbox" className="checkbox checkbox-primary" checked={habit.completed} readOnly />
      </div>
    </div>
  );
}

export default HabitItem;

