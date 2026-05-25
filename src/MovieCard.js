import React from 'react';

const MovieCard = ({ title, description, posterURL, rating }) => {
  const cardStyle = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '1rem',
    width: '220px',
    margin: '1rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
  };

  const imgStyle = {
    width: '100%',
    height: '300px',
    objectFit: 'cover',
    borderRadius: '4px'
  };

  return (
    <div style={cardStyle}>
      <img src={posterURL} alt={title} style={imgStyle} />
      <h3>{title}</h3>
      <p><strong>Rating:</strong> ⭐ {rating}/10</p>
      <p style={{ fontSize: '0.9rem', color: '#555' }}>{description}</p>
    </div>
  );
};

export default MovieCard;