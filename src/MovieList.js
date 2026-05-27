import { useState } from "react";
import MovieCard from "./MovieCard";

export default function MovieList({ movies, addMovie }) {
  const [showForm, setShowForm] = useState(false);
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newMovie.title && newMovie.posterURL) {
      addMovie(newMovie);
      setNewMovie({ title: "", description: "", posterURL: "", rating: 0 });
      setShowForm(false);
    }
  };

  return (
    <div className="movie-list">
      <button className="add-btn" onClick={() => setShowForm(!showForm)}>
        {showForm ? "✕ Close Form" : "+ Add New Movie"}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} className="add-form">
          <input
            type="text"
            placeholder="Title"
            value={newMovie.title}
            onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Poster URL (image link)"
            value={newMovie.posterURL}
            onChange={(e) => setNewMovie({ ...newMovie, posterURL: e.target.value })}
            required
          />
          <textarea
            placeholder="Description"
            value={newMovie.description}
            onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })}
          />
          <input
            type="number"
            min="0"
            max="10"
            step="0.1"
            placeholder="Rating (0-10)"
            onChange={(e) => setNewMovie({ ...newMovie, rating: parseFloat(e.target.value) })}
          />
          <button type="submit">Save Movie</button>
        </form>
      )}

      <div className="movies-grid">
        {movies.length === 0 ? (
          <p>No movies found.</p>
        ) : (
          movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)
        )}
      </div>
    </div>
  );
}