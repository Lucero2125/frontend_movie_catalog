import React from 'react';
import '../styles/MovieCard.css';

const MovieCard = ({ movie, onRateClick }) => {
  return (
    <div className="movie-card">
      <img src={movie.peliculaImagen} alt={movie.peliculaNombre} />
      <div className="movie-card-content">
        <h3>{movie.peliculaNombre}</h3>
        <p>{movie.categoriaNombre}</p>
        <p>{movie.peliculaAnio}</p>
        <p className="movie-description">{movie.peliculaDescripcion}</p>
        <div className="rating">
          <span>Rating: {movie.peliculaRatingPromedio.toFixed(1)}</span>
        </div>
        <button className="rate-button" onClick={() => onRateClick(movie)}>
          Rate
        </button>
      </div>
    </div>
  );
};

export default MovieCard;
