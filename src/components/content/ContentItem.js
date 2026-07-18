/**
 * ContentItem.js
 * Individual content card component for cars and tracks
 * Displays ownership status, rating, and metadata
 */

import React, { useState } from 'react';
import StarRating from './StarRating';
import { formatPrice } from '../../utils/contentUtils';

const ContentItem = ({
  item,
  type,
  onToggleOwned,
  onRatingChange,
  onToggleFavorite,
  onNotesChange
}) => {
  // Show notes automatically if they exist
  const [showNotes, setShowNotes] = useState(!!item.notes);
  const [notesValue, setNotesValue] = useState(item.notes || '');

  // Get appropriate keys based on type
  const idKey = type === 'cars' ? 'car_id' : 'track_id';
  const nameKey = type === 'cars' ? 'car_name' : 'track_name';
  const id = item[idKey];
  const name = item[nameKey];

  /**
   * Handle checkbox change
   */
  const handleCheckboxChange = () => {
    onToggleOwned(id, type);
  };

  /**
   * Handle star rating change
   */
  const handleStarClick = (rating) => {
    onRatingChange(id, rating, type);
  };

  /**
   * Handle favorite toggle
   */
  const handleFavoriteClick = () => {
    onToggleFavorite(id, type);
  };

  /**
   * Handle notes blur (save)
   */
  const handleNotesBlur = () => {
    if (notesValue !== item.notes) {
      onNotesChange(id, notesValue, type);
    }
  };

  return (
    <article
      className={`content-item ${item.owned ? 'owned' : ''} ${item.favorite ? 'favorite' : ''}`}
      aria-labelledby={`content-${id}`}
    >
      {/* Image or Icon */}
      <div className="content-image-wrapper">
        {item.logo_url ? (
          <img
            src={item.logo_url}
            alt={name}
            className="content-image"
            loading="lazy"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextElementSibling.style.display = 'flex';
            }}
          />
        ) : null}
        <div
          className="content-icon-placeholder"
          style={{ display: item.logo_url ? 'none' : 'flex' }}
        >
          {type === 'cars' ? (
            <svg width="48" height="48" fill="currentColor" viewBox="0 0 24 24" style={{ color: '#64748b' }}>
              <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
            </svg>
          ) : (
            <svg width="48" height="48" fill="currentColor" viewBox="0 0 24 24" style={{ color: '#64748b' }}>
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
          )}
        </div>

        {/* Badges overlay */}
        <div className="badges-overlay">
          {item.free_with_subscription && (
            <span className="badge badge-free">FREE</span>
          )}
          {item.owned && (
            <span className="badge badge-owned">✓ Owned</span>
          )}
        </div>

        {/* Favorite star (only if favorited) */}
        {item.favorite && (
          <div className="favorite-star-overlay" aria-label="Favorite">
            ⭐
          </div>
        )}
      </div>

      {/* Content info */}
      <div className="content-info">
        <h3
          id={`content-${id}`}
          className="content-item-name"
          title={name}
        >
          {name}
        </h3>

        <div className="content-meta">
          <span className="category">{item.category}</span>
          <span className="price">
            {formatPrice(item.price_usd, item.free_with_subscription)}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="content-actions">
        {/* Ownership checkbox */}
        <label className={`ownership-toggle ${item.free_with_subscription ? 'disabled' : ''}`}>
          <input
            type="checkbox"
            checked={item.owned}
            onChange={handleCheckboxChange}
            disabled={item.free_with_subscription}
            className="ownership-checkbox"
            aria-label={`Mark ${name} as owned`}
            title={item.free_with_subscription ? 'Free content is automatically owned' : ''}
          />
          <span className="text-sm">
            {item.free_with_subscription ? 'Free (Owned)' : item.owned ? 'Owned' : 'Not owned'}
          </span>
        </label>

        {/* Star rating */}
        {item.owned && (
          <div className="rating-section">
            <label className="text-xs text-neutral-400 mb-2 block">
              Rating
            </label>
            <StarRating
              rating={item.rating}
              onRatingChange={handleStarClick}
              itemName={name}
            />
          </div>
        )}

        {/* Favorite toggle */}
        {item.owned && (
          <button
            className="favorite-toggle"
            onClick={handleFavoriteClick}
            aria-pressed={item.favorite}
            title={item.favorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <span>{item.favorite ? '⭐' : '☆'}</span>
            <span className="text-xs">
              {item.favorite ? 'Favorited' : 'Add favorite'}
            </span>
          </button>
        )}

        {/* Notes toggle */}
        {item.owned && (
          <button
            className="notes-toggle text-xs text-neutral-400 hover:text-neutral-200 underline mt-2"
            onClick={() => setShowNotes(!showNotes)}
            aria-expanded={showNotes}
          >
            {showNotes ? 'Hide notes' : 'Add notes'}
          </button>
        )}
      </div>

      {/* Notes textarea (if shown) */}
      {showNotes && item.owned && (
        <div className="notes-section mt-3 p-3 bg-neutral-800 border border-neutral-600 rounded-lg">
          <textarea
            className="notes-textarea w-full p-2 bg-neutral-900 border border-neutral-700 rounded text-sm text-neutral-100 resize-none"
            rows={3}
            placeholder="Add personal notes..."
            value={notesValue}
            onChange={(e) => setNotesValue(e.target.value)}
            onBlur={handleNotesBlur}
            aria-label={`Notes for ${name}`}
          />
        </div>
      )}
    </article>
  );
};

export default ContentItem;
