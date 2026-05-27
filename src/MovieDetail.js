   import { useParams, Link } from "react-router-dom";

export default function MovieDetail({ movies }) {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) return <p>Movie not found.</p>;

  return (
    <div className="movie-detail">
      <Link to="/" className="back-btn">← Back to List</Link>
      <div className="detail-content">
        <img src={movie.posterURL} alt={movie.title} />
        <div className="info">
          <h2>{movie.title}</h2>
          <p className="rating">⭐ {movie.rating}/10</p>
          <p className="description">{movie.description}</p>
          {movie.trailer && <iframe src={movie.trailer} title={`${movie.title} Trailer`} frameBorder="0" allowFullScreen></iframe>}
        </div>
      </div>
    </div>
  );
}