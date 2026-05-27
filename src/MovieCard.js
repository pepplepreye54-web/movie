import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img src={movie.posterURL} alt={movie.title} />
      <h3>{movie.title}</h3>
      <p className="rating">⭐ {movie.rating}/10</p>
      <p className="desc">{movie.description.substring(0, 60)}...</p>
      <Link to={`/movie/${movie.id}`} className="detail-btn">
        View Details
      </Link>
    </div>
  );
}