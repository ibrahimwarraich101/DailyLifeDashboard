import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import TaskManager from './components/TaskManager';
import HabitTracker from './components/HabitTracker';
import RoutineCards from './components/RoutineCards';

function App() {
  return (
    <div>
      <Navbar />
      <div className="app-container">
        <div className="dashboard-grid">
          <TaskManager />
          <HabitTracker />
          <RoutineCards />
        </div>
      </div>
    </div>
  );
}

export default App;
