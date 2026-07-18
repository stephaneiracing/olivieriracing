/**
 * StarRating.js
 * Interactive 5-star rating component
 * Supports hover states and click to rate
 */

import React, { useState } from 'react';

const StarRating = ({ rating, onRatingChange, itemName, disabled = false }) => {
  const [hoverRating, setHoverRating] = useState(null);

  const stars = [1, 2, 3, 4, 5];

  /**
   * Handle star click - toggle rating
   */
  const handleStarClick = (starValue) => {
    if (disabled) return;

    // Toggle: clicking same rating clears it
    const newRating = rating === starValue ? null : starValue;
    onRatingChange(newRating);

    // Optional: Haptic feedback
    if ('vibrate' in navigator) {
      navigator.vibrate(10);
    }
  };

  /**
   * Get rating label for accessibility
   */
  const getRatingLabel = (value) => {
    const labels = {
      1: 'Poor',
      2: 'Fair',
      3: 'Good',
      4: 'Great',
      5: 'Excellent'
    };
    return labels[value] || '';
  };

  return (
    <div
      className="star-rating"
      role="radiogroup"
      aria-label={`Rate ${itemName || 'this content'}`}
      onMouseLeave={() => !disabled && setHoverRating(null)}
    >
      {stars.map(starValue => {
        const isActive = starValue <= (hoverRating || rating || 0);

        return (
          <button
            key={starValue}
            type="button"
            role="radio"
            aria-checked={rating === starValue}
            aria-label={`${starValue} star${starValue > 1 ? 's' : ''} - ${getRatingLabel(starValue)}`}
            className={`star ${isActive ? 'active' : ''}`}
            onClick={() => handleStarClick(starValue)}
            onMouseEnter={() => !disabled && setHoverRating(starValue)}
            disabled={disabled}
            title={getRatingLabel(starValue)}
          >
            ★
          </button>
        );
      })}
    </div>
  );
};

export default StarRating;
