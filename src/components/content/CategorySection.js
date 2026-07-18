/**
 * CategorySection.js
 * Collapsible category section with content grid
 * Groups content items by category
 */

import React, { useState } from 'react';
import ContentItem from './ContentItem';
import { getCategoryIcon, getCategoryDisplayName } from '../../utils/contentUtils';

const CategorySection = ({
  category,
  items,
  type,
  onToggleOwned,
  onRatingChange,
  onToggleFavorite,
  onNotesChange
}) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="category-section">
      {/* Category header (collapsible) */}
      <button
        className="category-header"
        onClick={() => setCollapsed(!collapsed)}
        aria-expanded={!collapsed}
        aria-controls={`category-${category}`}
      >
        <div className="flex items-center gap-3">
          <span className="category-icon" aria-hidden="true">
            {getCategoryIcon(category)}
          </span>
          <h2 className="text-lg font-semibold text-neutral-100">
            {getCategoryDisplayName(category)}
          </h2>
          <span className="item-count">
            ({items.length})
          </span>
        </div>

        {/* Chevron icon */}
        <svg
          className={`chevron ${collapsed ? '' : 'rotate-180'}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          width="20"
          height="20"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Content grid */}
      {!collapsed && (
        <div
          id={`category-${category}`}
          className="content-grid"
        >
          {items.map(item => (
            <ContentItem
              key={item.car_id || item.track_id}
              item={item}
              type={type}
              onToggleOwned={onToggleOwned}
              onRatingChange={onRatingChange}
              onToggleFavorite={onToggleFavorite}
              onNotesChange={onNotesChange}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CategorySection;
