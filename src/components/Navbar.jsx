import React from 'react';

function Navbar() {
  return (
    <nav className="navbar">
      <h1>Daily Life Dashboard</h1>
      <div className="navbar-links">
        <a href="#tasks">Tasks</a>
        <a href="#habits">Habits</a>
        <a href="#routines">Routines</a>
      </div>
    </nav>
  );
}

export default Navbar;
