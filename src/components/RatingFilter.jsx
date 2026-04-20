import React from 'react';
import '../styles/RatingFilter.css';

const RatingFilter = ({ selectedRating, onRatingChange }) => {
  const ratings = [
    { value: 0, label: 'All Ratings' },
    { value: 4, label: '⭐⭐⭐⭐+' },
    { value: 3, label: '⭐⭐⭐+' },
    { value: 2, label: '⭐⭐+' },
    { value: 1, label: '⭐+' },
  ];

  return (
    <div className="rating-filter">
      <h4>Rating</h4>
      <div className="rating-options">
        {ratings.map((rating) => (
          <label key={rating.value} className="rating-option">
            <input
              type="radio"
              name="rating"
              value={rating.value}
              checked={selectedRating === rating.value}
              onChange={(e) => onRatingChange(Number(e.target.value))}
            />
            <span>{rating.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default RatingFilter;
