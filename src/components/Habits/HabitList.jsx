// src/components/Habits/HabitList.jsx
import React, { useState } from 'react';
import HabitItem from './HabitItem.jsx';
import HabitForm from './HabitForm.jsx';

function HabitList() {
  // Placeholder habits
  const initialHabits = [
    { id: 1, title: 'No sweets today', frequency: 'Daily', completed: false },
    { id: 2, title: 'Make the bed', frequency: 'Daily', completed: true },
    { id: 3, title: 'Taco Tuesday', frequency: 'Weekly', completed: false },
  ];

  const [habits, setHabits] = useState(initialHabits);

  const addHabit = (habit) => {
    const newHabit = { ...habit, id: Date.now() };
    setHabits((prev) => [newHabit, ...prev]);
  };

  return (
    <div className="space-y-6">
      {/* Habit Form */}
      <HabitForm onAdd={addHabit} />

      {/* Habit List */}
      <div>
        <h1 className="text-2xl font-bold mb-4">Habits</h1>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {habits.map((habit) => (
            <HabitItem key={habit.id} habit={habit} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default HabitList;

