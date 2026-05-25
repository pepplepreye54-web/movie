import React, { useState } from 'react';
import MovieList from './MovieList';
import Filter from './Filter';

const App = () => {
  // All movies stored in state
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "A thief who steals corporate secrets through dream-sharing technology.",
      posterURL: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
      rating: 8.8
    },
    {
      title: "Interstellar",
      description: "A team of explorers travel through a wormhole in space to ensure humanity's survival.",
      posterURL: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
      rating: 8.6
    },
    {
      title: "The Dark Knight",
      description: "Batman faces the Joker, a criminal mastermind who creates chaos in Gotham City.",
      posterURL: "https://image.tmdb.org/t/p/w500/1hRoyzDtpgMU7Dz4JF22RANzQO7.jpg",
      rating: 9.0
    }
  ]);

  // Filter states
  const [filterTitle, setFilterTitle] = useState("");
  const [filterRating, setFilterRating] = useState(0);

  // New movie form state
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0
  });

  // Add new movie function
  const addMovie = () => {
    if (newMovie.title && newMovie.posterURL) {
      setMovies([...movies, newMovie]);
      // Reset form
      setNewMovie({ title: "", description: "", posterURL: "", rating: 0 });
    }
  };

  // Filtered movies logic
  const filteredMovies = movies.filter(movie => {
    const matchesTitle = movie.title.toLowerCase().includes(filterTitle.toLowerCase());
    const matchesRating = movie.rating >= filterRating;
    return matchesTitle && matchesRating;
  });

  const formStyle = {
    display: 'flex',
    gap: '0.5rem',
    justifyContent: 'center',
    flexWrap: 'wrap',
    padding: '1rem',
    backgroundColor: '#eef2f5',
    margin: '1rem',
    borderRadius: '8px'
  };

  const inputStyle = {
    padding: '0.5rem',
    width: '180px'
  };

  const buttonStyle = {
    padding: '0.5rem 1.2rem',
    backgroundColor: '#2c3e50',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  };

  return (
    <div>
      <h1 style={{ textAlign: 'center', marginTop: '1rem' }}>🎬 My Movie Collection</h1>

      {/* Add New Movie Form */}
      <div style={formStyle}>
        <input
          placeholder="Title"
          value={newMovie.title}
          onChange={(e) => setNewMovie({...newMovie, title: e.target.value})}
          style={inputStyle}
        />
        <input
          placeholder="Description"
          value={newMovie.description}
          onChange={(e) => setNewMovie({...newMovie, description: e.target.value})}
          style={inputStyle}
        />
        <input
          placeholder="Poster URL"
          value={newMovie.posterURL}
          onChange={(e) => setNewMovie({...newMovie, posterURL: e.target.value})}
          style={inputStyle}
        />
        <input
          type="number"
          min="0"
          max="10"
          step="0.5"
          placeholder="Rating"
          value={newMovie.rating || ""}
          onChange={(e) => setNewMovie({...newMovie, rating: parseFloat(e.target.value)})}
          style={inputStyle}
        />
        <button onClick={addMovie} style={buttonStyle}>Add Movie</button>
      </div>

      {/* Filter Component */}
      <Filter
        onFilterChange={setFilterTitle}
        onRatingChange={setFilterRating}
        filterTitle={filterTitle}
        filterRating={filterRating}
      />

      {/* Movie List */}
      <MovieList movies={filteredMovies} />
    </div>
  );
};

export default App;
