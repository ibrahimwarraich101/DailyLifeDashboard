import React, { useState } from 'react';

function HabitTracker() {
  const [habits, setHabits] = useState([
    { id: 1, name: 'Drink Water (2L)', completed: false },
    { id: 2, name: 'Exercise (30 mins)', completed: false },
    { id: 3, name: 'Read a book', completed: true },
  ]);

  const toggleHabit = (id) => {
    const updatedHabits = habits.map(habit => {
      if (habit.id === id) {
        return { ...habit, completed: !habit.completed };
      }
      return habit;
    });
    setHabits(updatedHabits);
  };

  return (
    <div className="section" id="habits">
      <h2>Habit Tracker</h2>
      <div className="habit-list">
        {habits.map(habit => (
          <div key={habit.id} className={`habit-item ${habit.completed ? 'completed' : ''}`}>
            <span>{habit.name}</span>
            <button onClick={() => toggleHabit(habit.id)}>
              {habit.completed ? 'Undo' : 'Mark Completed'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HabitTracker;
