import React from 'react';

function Card({ title, description, status }) {
  return (
    <div className="card">
      <h3 className="card-title">{title}</h3>
      <p className="card-desc">{description}</p>
      <div className={`card-status status-${status}`}>
        Status: {status}
      </div>
    </div>
  );
}

export default Card;
