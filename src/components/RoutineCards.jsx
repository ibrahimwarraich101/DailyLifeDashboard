import React from 'react';
import Card from './Card';

function RoutineCards() {
  const routines = [
    { id: 1, title: 'Morning Jog', description: 'Run for 2 miles in the park', status: 'Completed' },
    { id: 2, title: 'Read Emails', description: 'Check and reply to work emails', status: 'Pending' },
    { id: 3, title: 'Grocery Shopping', description: 'Buy vegetables and fruits', status: 'Pending' },
    { id: 4, title: 'Evening Study', description: 'Review web programming concepts', status: 'Pending' }
  ];

  return (
    <div className="section" id="routines">
      <h2>Daily Routine</h2>
      <div className="cards-container">
        {routines.map(routine => (
          <Card 
            key={routine.id}
            title={routine.title}
            description={routine.description}
            status={routine.status}
          />
        ))}
      </div>
    </div>
  );
}

export default RoutineCards;
