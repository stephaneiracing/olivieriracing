/**
 * ContentCatalog.js
 * Main catalog display component
 * Handles filtering, grouping, and rendering of content items
 */

import React, { useMemo } from 'react';
import CategorySection from './CategorySection';
import { filterContent, groupByCategory } from '../../utils/contentUtils';

const ContentCatalog = ({
  type,
  catalog,
  ownedContent,
  filters,
  onToggleOwned,
  onRatingChange,
  onToggleFavorite,
  onNotesChange
}) => {
  /**
   * Extract catalog items based on type and filter out retired items
   */
  const catalogItems = useMemo(() => {
    if (!catalog) return [];
    const items = type === 'cars' ? catalog.cars : catalog.tracks;
    // Filter out retired items
    return items.filter(item => !item.retired);
  }, [catalog, type]);

  /**
   * Merge catalog with owned data
   */
  const mergedItems = useMemo(() => {
    const idKey = type === 'cars' ? 'car_id' : 'track_id';

    return catalogItems.map(catalogItem => {
      const ownedItem = ownedContent.find(
        owned => owned[idKey] === catalogItem[idKey]
      );

      // Free content is automatically owned
      const isOwned = catalogItem.free_with_subscription || (ownedItem?.owned ?? false);

      return {
        ...catalogItem,
        owned: isOwned,
        rating: ownedItem?.rating ?? 0,
        favorite: ownedItem?.favorite ?? false,
        notes: ownedItem?.notes ?? ''
      };
    });
  }, [catalogItems, ownedContent, type]);

  /**
   * Apply filters
   */
  const filteredItems = useMemo(() => {
    return filterContent(mergedItems, filters);
  }, [mergedItems, filters]);

  /**
   * Group by category
   */
  const groupedItems = useMemo(() => {
    return groupByCategory(filteredItems);
  }, [filteredItems]);

  /**
   * Empty state
   */
  if (filteredItems.length === 0) {
    return (
      <div className="empty-state" role="status">
        <div className="empty-icon">📦</div>
        <h3 className="text-xl font-semibold text-neutral-300 mb-2">
          No content found
        </h3>
        <p className="text-neutral-400">
          {filters.search
            ? `No results for "${filters.search}"`
            : 'Try adjusting your filters'}
        </p>
      </div>
    );
  }

  return (
    <div className="content-catalog">
      {/* Result count */}
      <div className="result-count">
        <p className="text-sm text-neutral-400">
          Showing {filteredItems.length} {type}
        </p>
      </div>

      {/* Grouped by category */}
      <div className="category-sections">
        {Object.entries(groupedItems).map(([category, items]) => (
          <CategorySection
            key={category}
            category={category}
            items={items}
            type={type}
            onToggleOwned={onToggleOwned}
            onRatingChange={onRatingChange}
            onToggleFavorite={onToggleFavorite}
            onNotesChange={onNotesChange}
          />
        ))}
      </div>
    </div>
  );
};

export default ContentCatalog;
