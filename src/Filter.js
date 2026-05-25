import React from 'react';

const Filter = ({ onFilterChange, onRatingChange, filterTitle, filterRating }) => {
  const containerStyle = {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    padding: '1rem',
    backgroundColor: '#f5f5f5',
    borderRadius: '8px',
    margin: '1rem'
  };

  return (
    <div style={containerStyle}>
      <div>
        <label>Search by Title: </label>
        <input
          type="text"
          value={filterTitle}
          onChange={(e) => onFilterChange(e.target.value)}
          placeholder="Type movie title..."
          style={{ padding: '0.5rem', width: '250px' }}
        />
      </div>
      <div>
        <label>Minimum Rating: ⭐ </label>
        <input
          type="number"
          min="0"
          max="10"
          step="0.5"
          value={filterRating}
          onChange={(e) => onRatingChange(parseFloat(e.target.value))}
          style={{ padding: '0.5rem', width: '80px' }}
        />
      </div>
    </div>
  );
};

export default Filter;