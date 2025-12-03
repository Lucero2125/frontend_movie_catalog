import React, { useState, useEffect } from 'react';
import { getMovies, rateMovie } from '../services/api';
import MovieCard from './MovieCard';
import RatingModal from './RatingModal';
import '../styles/MovieList.css';
import '../styles/RatingModal.css';

const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('peliculaAnio,desc');
  const [search, setSearch] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    fetchMovies();
  }, [page, sort, search]);

  const fetchMovies = async () => {
    try {
      const response = await getMovies({
        page,
        sort,
        nombre: search,
      });
      setMovies(response.data.data.content);
    } catch (error) {
      console.error('Error fetching movies:', error);
    }
  };

  const handleRateClick = (movie) => {
    setSelectedMovie(movie);
  };

  const handleModalClose = () => {
    setSelectedMovie(null);
  };

  const handleRatingSubmit = async (peliculaId, rating) => {
    try {
      await rateMovie(peliculaId, rating);
      fetchMovies(); // Refresh movies to show updated rating
      handleModalClose();
    } catch (error) {
      console.error('Error rating movie:', error);
    }
  };

  return (
    <div className="movie-list-container">
      <div className="filters">
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="peliculaAnio,desc">Year (Newest)</option>
          <option value="peliculaAnio,asc">Year (Oldest)</option>
          <option value="peliculaNombre,asc">Name (A-Z)</option>
          <option value="peliculaNombre,desc">Name (Z-A)</option>
          <option value="peliculaRatingPromedio,desc">Rating (Highest)</option>
          <option value="peliculaRatingPromedio,asc">Rating (Lowest)</option>
        </select>
      </div>
      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.peliculaId} movie={movie} onRateClick={handleRateClick} />
        ))}
      </div>
      <div className="pagination">
        <button onClick={() => setPage(page - 1)} disabled={page === 0}>
          Previous
        </button>
        <span>Page {page + 1}</span>
        <button onClick={() => setPage(page + 1)}>Next</button>
      </div>
      {selectedMovie && (
        <RatingModal
          movie={selectedMovie}
          onClose={handleModalClose}
          onSubmit={handleRatingSubmit}
        />
      )}
    </div>
  );
};

export default MovieList;
