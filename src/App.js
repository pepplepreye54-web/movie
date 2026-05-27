import { useState } from "react";
import "./App.css";
import MovieList from "./MovieList";
import Filter from "./Filter";
import MovieDetail from "./MovieDetail";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Inception",
      description: "A thief who steals corporate secrets through dream-sharing technology.",
      posterURL: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
      rating: 8.8,
    },
    {
      id: 2,
      title: "Interstellar",
      description: "A team of explorers travel through a wormhole in space to ensure humanity's survival.",
      posterURL: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
      rating: 8.6,
    },
    {
      id: 3,
      title: "The Dark Knight",
      description: "Batman faces his greatest psychological and physical threat yet: the Joker.",
      posterURL: "https://image.tmdb.org/t/p/w500/1hRoyzDtpgMU7Dz4JF22RANzQO7.jpg",
      rating: 9.0,
    },
  ]);

  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  // Add new movie
  const addMovie = (newMovie) => {
    setMovies([...movies, { ...newMovie, id: Date.now() }]);
  };

  // Filter movies
  const filteredMovies = movies.filter((movie) => {
    return (
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      movie.rating >= ratingFilter
    );
  });

  return (
    <Router>
      <div className="App">
        <h1>🎬 My Movie App</h1>

        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                <Filter
                  setTitleFilter={setTitleFilter}
                  setRatingFilter={setRatingFilter}
                  ratingFilter={ratingFilter}
                />
                <MovieList movies={filteredMovies} addMovie={addMovie} />
              </>
            }
          />

          {/* Movie Detail Page */}
          <Route path="/movie/:id" element={<MovieDetail movies={movies} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
