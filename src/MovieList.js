import React from 'react';
import MovieCard from './MovieCard';

const MovieList = ({ movies }) => {
  const listStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    padding: '1rem'
  };

  return (
    <div style={listStyle}>
      {movies.map((movie, index) => (
        <MovieCard key={index} {...movie} />
      ))}
    </div>
  );
};

export default MovieList;