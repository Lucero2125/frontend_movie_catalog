import React, { useState } from 'react';

const RatingModal = ({ movie, onClose, onSubmit }) => {
    const [rating, setRating] = useState(1);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(movie.peliculaId, rating);
    };

    return (
        <div className="rating-modal">
            <div className="rating-modal-content">
                <h2>Rate {movie.peliculaNombre}</h2>
                <form onSubmit={handleSubmit}>
                    <select value={rating} onChange={(e) => setRating(e.target.value)}>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                    </select>
                    <button type="submit">Submit</button>
                </form>
                <button onClick={onClose}>Close</button>
            </div>
        </div>
    );
};

export default RatingModal;
