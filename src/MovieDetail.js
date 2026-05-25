import React from 'react';
import { useParams, Link } from 'react-router-dom';

const MovieDetail = ({ movies }) => {
  const { id } = useParams(); // Get ID from URL
  const movie = movies.find(m => m.id === parseInt(id));

  if (!movie) return <div style={{textAlign:'center', padding:'2rem'}}>Movie not found</div>;

  const pageStyle = { maxWidth: '800px', margin: '2rem auto', padding: '2rem' };
  const trailerStyle = { width: '100%', height: '400px', margin: '1.5rem 0', border: 'none' };
  const backBtn = { padding: '0.7rem 1.5rem', backgroundColor: '#27ae60', color: 'white', border: 'none', borderRadius: '4px', textDecoration: 'inline-block', marginBottom: '2rem' };

  return (
    <div style={pageStyle}>
      <Link to="/" style={backBtn}>← Back to Home Page</Link> {/* Navigate back */}

      <h1>{movie.title}</h1>
      <p><strong>Rating:</strong> ⭐ {movie.rating}/10</p>
      <p style={{ fontSize: '1.1rem', lineHeight: '1.6', margin: '1rem 0' }}>{movie.description}</p>

      {/* Embedded Trailer */}
      <iframe src={movie.trailer} title={`${movie.title} Trailer`} style={trailerStyle} allowFullScreen></iframe>
    </div>
  );
};

export default MovieDetail;

//      