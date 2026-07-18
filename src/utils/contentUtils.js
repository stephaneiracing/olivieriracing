/**
 * contentUtils.js
 * Utility functions for content filtering, grouping, and manipulation
 */

/**
 * Filter content items based on active filters
 * @param {Array} items - Array of content items (cars or tracks)
 * @param {Object} filters - Active filter configuration
 * @param {string} filters.search - Search term
 * @param {string} filters.category - Selected category ('all' or specific category)
 * @param {boolean} filters.ownedOnly - Show only owned content
 * @param {boolean} filters.favoritesOnly - Show only favorited content
 * @returns {Array} Filtered items array
 */
export const filterContent = (items, filters) => {
  if (!items || !Array.isArray(items)) return [];

  return items.filter(item => {
    // Search filter (by name)
    if (filters.search && filters.search.trim() !== '') {
      const searchLower = filters.search.toLowerCase();
      const itemName = (item.car_name || item.track_name || '').toLowerCase();

      if (!itemName.includes(searchLower)) {
        return false;
      }
    }

    // Category filter
    if (filters.category && filters.category !== 'all') {
      if (item.category !== filters.category) {
        return false;
      }
    }

    // Owned filter
    if (filters.ownedOnly && !item.owned) {
      return false;
    }

    // Favorites filter
    if (filters.favoritesOnly && !item.favorite) {
      return false;
    }

    return true;
  });
};

/**
 * Group items by category
 * @param {Array} items - Array of content items
 * @returns {Object} Object with categories as keys and arrays of items as values
 */
export const groupByCategory = (items) => {
  if (!items || !Array.isArray(items)) return {};

  return items.reduce((groups, item) => {
    const category = item.category || 'Other';

    if (!groups[category]) {
      groups[category] = [];
    }

    groups[category].push(item);
    return groups;
  }, {});
};

/**
 * Get category display name from category key
 * @param {string} category - Category key
 * @returns {string} Formatted category display name
 */
export const getCategoryDisplayName = (category) => {
  const categoryMap = {
    'formula_car': 'Formula Car',
    'sports_car': 'Sports Car',
    'GT': 'GT',
    'prototype': 'Prototype',
    'oval': 'Oval',
    'dirt_oval': 'Dirt Oval',
    'dirt_road': 'Dirt Road',
    'road': 'Road',
    'rallycross': 'Rallycross'
  };

  return categoryMap[category] || category;
};

/**
 * Get category icon emoji
 * @param {string} category - Category key
 * @returns {string} Emoji icon for category
 */
export const getCategoryIcon = (category) => {
  const iconMap = {
    'formula_car': '🏎️',
    'sports_car': '🏁',
    'GT': '🏆',
    'prototype': '🚀',
    'oval': '⭕',
    'dirt_oval': '🌪️',
    'dirt_road': '🏜️',
    'road': '🛣️',
    'rallycross': '💨',
    'other': '📦'
  };

  return iconMap[category] || iconMap.other;
};

/**
 * Sort items by various criteria
 * @param {Array} items - Array of items to sort
 * @param {string} sortBy - Sort criterion ('name', 'category', 'price', 'owned')
 * @param {string} direction - Sort direction ('asc' or 'desc')
 * @returns {Array} Sorted items array
 */
export const sortContent = (items, sortBy = 'name', direction = 'asc') => {
  if (!items || !Array.isArray(items)) return [];

  const sorted = [...items].sort((a, b) => {
    let aValue, bValue;

    switch (sortBy) {
      case 'name':
        aValue = (a.car_name || a.track_name || '').toLowerCase();
        bValue = (b.car_name || b.track_name || '').toLowerCase();
        break;

      case 'category':
        aValue = (a.category || '').toLowerCase();
        bValue = (b.category || '').toLowerCase();
        break;

      case 'price':
        aValue = a.price_usd || 0;
        bValue = b.price_usd || 0;
        break;

      case 'owned':
        aValue = a.owned ? 1 : 0;
        bValue = b.owned ? 1 : 0;
        break;

      case 'rating':
        aValue = a.rating || 0;
        bValue = b.rating || 0;
        break;

      case 'favorite':
        aValue = a.favorite ? 1 : 0;
        bValue = b.favorite ? 1 : 0;
        break;

      default:
        aValue = a.car_name || a.track_name || '';
        bValue = b.car_name || b.track_name || '';
    }

    if (aValue < bValue) return direction === 'asc' ? -1 : 1;
    if (aValue > bValue) return direction === 'asc' ? 1 : -1;
    return 0;
  });

  return sorted;
};

/**
 * Get all unique categories from items
 * @param {Array} items - Array of content items
 * @returns {Array} Array of unique category names
 */
export const getUniqueCategories = (items) => {
  if (!items || !Array.isArray(items)) return [];

  const categories = items
    .map(item => item.category)
    .filter(Boolean); // Remove null/undefined

  return [...new Set(categories)].sort();
};

/**
 * Calculate statistics for a set of content items
 * @param {Array} items - Array of content items
 * @returns {Object} Statistics object
 */
export const calculateContentStatistics = (items) => {
  if (!items || !Array.isArray(items)) {
    return {
      total: 0,
      owned: 0,
      rated: 0,
      favorites: 0,
      avgRating: 0,
      ownershipPercentage: 0
    };
  }

  const owned = items.filter(item => item.owned);
  const rated = owned.filter(item => item.rating !== null && item.rating !== undefined);
  const favorites = owned.filter(item => item.favorite);

  const avgRating = rated.length > 0
    ? rated.reduce((sum, item) => sum + item.rating, 0) / rated.length
    : 0;

  const ownershipPercentage = items.length > 0
    ? (owned.length / items.length) * 100
    : 0;

  return {
    total: items.length,
    owned: owned.length,
    rated: rated.length,
    favorites: favorites.length,
    avgRating: parseFloat(avgRating.toFixed(2)),
    ownershipPercentage: parseFloat(ownershipPercentage.toFixed(1))
  };
};

/**
 * Validate pilot content JSON schema
 * @param {Object} data - JSON data to validate
 * @returns {Object} Validation result { valid: boolean, errors: string[] }
 */
export const validatePilotContentSchema = (data) => {
  const errors = [];

  // Required fields
  const requiredFields = ['cust_id', 'pilot_name', 'owned_cars', 'owned_tracks'];

  requiredFields.forEach(field => {
    if (!(field in data)) {
      errors.push(`Missing required field: ${field}`);
    }
  });

  // Type validations
  if (data.cust_id && typeof data.cust_id !== 'number') {
    errors.push('cust_id must be a number');
  }

  if (data.pilot_name && typeof data.pilot_name !== 'string') {
    errors.push('pilot_name must be a string');
  }

  if (data.owned_cars && !Array.isArray(data.owned_cars)) {
    errors.push('owned_cars must be an array');
  }

  if (data.owned_tracks && !Array.isArray(data.owned_tracks)) {
    errors.push('owned_tracks must be an array');
  }

  return {
    valid: errors.length === 0,
    errors
  };
};

/**
 * Debounce function for search inputs
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, delay = 300) => {
  let timeoutId;

  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

/**
 * Format price for display
 * @param {number} price - Price in USD
 * @param {boolean} free - Is the content free
 * @returns {string} Formatted price string
 */
export const formatPrice = (price, free = false) => {
  if (free) return 'FREE';
  if (!price || price === 0) return 'N/A';
  return `$${price.toFixed(2)}`;
};

/**
 * Get rating label from rating value
 * @param {number} rating - Rating value (1-5)
 * @returns {string} Rating label
 */
export const getRatingLabel = (rating) => {
  const labels = {
    5: 'Excellent',
    4: 'Great',
    3: 'Good',
    2: 'Fair',
    1: 'Poor'
  };

  return labels[rating] || 'Not rated';
};
