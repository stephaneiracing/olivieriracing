/**
 * ContentFiltersPanel.js
 * Filters and search panel for content catalog
 * Includes search input, category filter, and toggle filters
 */

import React from 'react';
import { getUniqueCategories, getCategoryDisplayName } from '../../utils/contentUtils';

const ContentFiltersPanel = ({ filters, onFiltersChange, activeTab, catalogItems }) => {
  /**
   * Handle search input change
   */
  const handleSearchChange = (e) => {
    onFiltersChange({ ...filters, search: e.target.value });
  };

  /**
   * Handle category filter change
   */
  const handleCategoryChange = (e) => {
    onFiltersChange({ ...filters, category: e.target.value });
  };

  /**
   * Toggle owned filter
   */
  const handleToggleOwned = () => {
    onFiltersChange({ ...filters, ownedOnly: !filters.ownedOnly });
  };

  /**
   * Toggle favorites filter
   */
  const handleToggleFavorites = () => {
    onFiltersChange({ ...filters, favoritesOnly: !filters.favoritesOnly });
  };

  /**
   * Clear all filters
   */
  const clearFilters = () => {
    onFiltersChange({
      search: '',
      category: 'all',
      ownedOnly: false,
      favoritesOnly: false
    });
  };

  /**
   * Count active filters
   */
  const activeFilterCount = [
    filters.search !== '',
    filters.category !== 'all',
    filters.ownedOnly,
    filters.favoritesOnly
  ].filter(Boolean).length;

  /**
   * Get unique categories from catalog
   */
  const categories = catalogItems ? getUniqueCategories(catalogItems) : [];

  return (
    <div
      className="filters-panel"
      role="region"
      aria-label="Content filters"
    >
      {/* Search input */}
      <div className="search-wrapper">
        <input
          type="text"
          className="search-input"
          placeholder={`Search ${activeTab}...`}
          value={filters.search}
          onChange={handleSearchChange}
          aria-label={`Search ${activeTab} by name`}
        />
      </div>

      {/* Category filter */}
      <select
        className="filter-select"
        value={filters.category}
        onChange={handleCategoryChange}
        aria-label="Filter by category"
      >
        <option value="all">All Categories</option>
        {categories.map(category => (
          <option key={category} value={category}>
            {getCategoryDisplayName(category)}
          </option>
        ))}
      </select>

      {/* Owned toggle */}
      <label
        className={`filter-toggle ${filters.ownedOnly ? 'active' : ''}`}
      >
        <input
          type="checkbox"
          checked={filters.ownedOnly}
          onChange={handleToggleOwned}
          aria-label="Show only owned content"
        />
        <span>Owned Only</span>
      </label>

      {/* Favorites toggle */}
      <label
        className={`filter-toggle ${filters.favoritesOnly ? 'active' : ''}`}
      >
        <input
          type="checkbox"
          checked={filters.favoritesOnly}
          onChange={handleToggleFavorites}
          aria-label="Show only favorite content"
        />
        <span>⭐ Favorites</span>
      </label>

      {/* Clear filters button */}
      {activeFilterCount > 0 && (
        <button
          className="btn btn-secondary text-sm"
          onClick={clearFilters}
          aria-label={`Clear ${activeFilterCount} active filters`}
        >
          Clear Filters ({activeFilterCount})
        </button>
      )}
    </div>
  );
};

export default ContentFiltersPanel;
