/**
 * PilotContentContext.js
 * Context API for managing pilot content ownership data
 * Provides global state for content management system
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import iracingCatalogData from '../data/iracing-catalog.json';

const PilotContentContext = createContext();

/**
 * Custom hook to access PilotContentContext
 * @throws {Error} if used outside of PilotContentProvider
 */
export const usePilotContent = () => {
  const context = useContext(PilotContentContext);
  if (!context) {
    throw new Error('usePilotContent must be used within PilotContentProvider');
  }
  return context;
};

/**
 * PilotContentProvider Component
 * Wraps the application to provide content management state
 */
export const PilotContentProvider = ({ children }) => {
  // State for pilot's content data
  const [pilotContent, setPilotContent] = useState(null);

  // State for iRacing catalog (cars + tracks)
  const [iracingCatalog, setIracingCatalog] = useState(null);

  // State for all pilots content (used for statistics page)
  const [allPilotsContent, setAllPilotsContent] = useState([]);

  // Loading states
  const [loading, setLoading] = useState(true);
  const [catalogLoading, setCatalogLoading] = useState(true);

  /**
   * Load iRacing catalog from imported JSON file on mount
   */
  useEffect(() => {
    try {
      setCatalogLoading(true);
      setIracingCatalog(iracingCatalogData);
      console.log('iRacing catalog loaded:', iracingCatalogData.cars?.length, 'cars,', iracingCatalogData.tracks?.length, 'tracks');
    } catch (error) {
      console.error('Failed to load iRacing catalog:', error);
      // Set empty catalog to prevent errors
      setIracingCatalog({ cars: [], tracks: [], version: 'error' });
    } finally {
      setCatalogLoading(false);
    }
  }, []);

  /**
   * Load pilot content from localStorage on mount
   */
  useEffect(() => {
    try {
      setLoading(true);
      const storedContent = localStorage.getItem('pilot_content');

      if (storedContent) {
        const parsedContent = JSON.parse(storedContent);
        setPilotContent(parsedContent);
        console.log('Pilot content loaded from localStorage:', parsedContent.pilot_info?.display_name || 'Unknown');
      } else {
        console.log('No pilot content found in localStorage');
      }
    } catch (error) {
      console.error('Failed to load pilot content from localStorage:', error);
      setPilotContent(null);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Save pilot content to state and localStorage
   * Debounced automatically by React batching
   */
  const savePilotContent = useCallback((content) => {
    try {
      // Update state
      setPilotContent(content);

      // Save to localStorage
      if (content) {
        localStorage.setItem('pilot_content', JSON.stringify(content));
        console.log('Pilot content saved:', content.pilot_info?.display_name || 'Unknown');
      } else {
        localStorage.removeItem('pilot_content');
        console.log('Pilot content cleared');
      }
    } catch (error) {
      console.error('Failed to save pilot content:', error);

      // Check if localStorage is full
      if (error.name === 'QuotaExceededError') {
        alert('Storage quota exceeded. Please export your data and clear old content.');
      }
    }
  }, []);

  /**
   * Clear pilot content from state and localStorage
   */
  const clearPilotContent = useCallback(() => {
    setPilotContent(null);
    localStorage.removeItem('pilot_content');
    console.log('Pilot content cleared');
  }, []);

  /**
   * Load all pilots content for statistics page
   * This function dynamically imports all pilot JSON files
   */
  const loadAllPilotsContent = useCallback(async () => {
    try {
      // Note: This requires a manifest of pilot IDs or dynamic import strategy
      // For now, return empty array. Admin will need to implement based on their setup

      // Option 1: If using webpack with require.context
      // const context = require.context('../../data/pilots-content', false, /\.json$/);
      // return context.keys().map(key => context(key));

      // Option 2: If you have a manifest file
      // const manifest = await fetch('/data/pilots-content/manifest.json').then(r => r.json());
      // const pilots = await Promise.all(
      //   manifest.pilot_ids.map(id =>
      //     fetch(`/data/pilots-content/${id}.json`).then(r => r.json())
      //   )
      // );

      console.log('Loading all pilots content...');
      setAllPilotsContent([]);
      return [];
    } catch (error) {
      console.error('Failed to load all pilots content:', error);
      return [];
    }
  }, []);

  /**
   * Update owned status for a specific content item
   */
  const toggleContentOwned = useCallback((contentId, type) => {
    if (!pilotContent) return;

    const idKey = type === 'cars' ? 'car_id' : 'track_id';

    const updatedContent = {
      ...pilotContent,
      owned_content: {
        cars: [...(pilotContent.owned_content?.cars || [])],
        tracks: [...(pilotContent.owned_content?.tracks || [])]
      }
    };

    const contentArray = updatedContent.owned_content[type];
    const existingIndex = contentArray.findIndex(
      item => item[idKey] === contentId
    );

    if (existingIndex >= 0) {
      // Toggle existing item - create new object to ensure immutability
      contentArray[existingIndex] = {
        ...contentArray[existingIndex],
        owned: !contentArray[existingIndex].owned
      };
    } else {
      // Add new item
      contentArray.push({
        [idKey]: contentId,
        owned: true,
        rating: 0,
        favorite: false,
        notes: ''
      });
    }

    updatedContent.exported_at = new Date().toISOString();
    savePilotContent(updatedContent);
  }, [pilotContent, savePilotContent]);

  /**
   * Update rating for a specific content item
   */
  const updateContentRating = useCallback((contentId, rating, type) => {
    if (!pilotContent || !pilotContent.owned_content) return;

    const idKey = type === 'cars' ? 'car_id' : 'track_id';

    const updatedContent = {
      ...pilotContent,
      owned_content: {
        cars: [...(pilotContent.owned_content?.cars || [])],
        tracks: [...(pilotContent.owned_content?.tracks || [])]
      }
    };

    const contentArray = updatedContent.owned_content[type];
    const itemIndex = contentArray.findIndex(
      item => item[idKey] === contentId
    );

    if (itemIndex >= 0) {
      contentArray[itemIndex] = {
        ...contentArray[itemIndex],
        rating: rating
      };
      updatedContent.exported_at = new Date().toISOString();
      savePilotContent(updatedContent);
    }
  }, [pilotContent, savePilotContent]);

  /**
   * Toggle favorite status for a specific content item
   */
  const toggleContentFavorite = useCallback((contentId, type) => {
    if (!pilotContent || !pilotContent.owned_content) return;

    const idKey = type === 'cars' ? 'car_id' : 'track_id';

    const updatedContent = {
      ...pilotContent,
      owned_content: {
        cars: [...(pilotContent.owned_content?.cars || [])],
        tracks: [...(pilotContent.owned_content?.tracks || [])]
      }
    };

    const contentArray = updatedContent.owned_content[type];
    const itemIndex = contentArray.findIndex(
      item => item[idKey] === contentId
    );

    if (itemIndex >= 0) {
      contentArray[itemIndex] = {
        ...contentArray[itemIndex],
        favorite: !contentArray[itemIndex].favorite
      };
      updatedContent.exported_at = new Date().toISOString();
      savePilotContent(updatedContent);
    }
  }, [pilotContent, savePilotContent]);

  /**
   * Update notes for a specific content item
   */
  const updateContentNotes = useCallback((contentId, notes, type) => {
    if (!pilotContent || !pilotContent.owned_content) return;

    const idKey = type === 'cars' ? 'car_id' : 'track_id';

    const updatedContent = {
      ...pilotContent,
      owned_content: {
        cars: [...(pilotContent.owned_content?.cars || [])],
        tracks: [...(pilotContent.owned_content?.tracks || [])]
      }
    };

    const contentArray = updatedContent.owned_content[type];
    const itemIndex = contentArray.findIndex(
      item => item[idKey] === contentId
    );

    if (itemIndex >= 0) {
      contentArray[itemIndex] = {
        ...contentArray[itemIndex],
        notes: notes
      };
      updatedContent.exported_at = new Date().toISOString();
      savePilotContent(updatedContent);
    }
  }, [pilotContent, savePilotContent]);

  // Context value
  const value = {
    // State
    pilotContent,
    iracingCatalog,
    allPilotsContent,
    loading: loading || catalogLoading,
    catalogLoading,

    // Actions
    savePilotContent,
    clearPilotContent,
    loadAllPilotsContent,
    toggleContentOwned,
    updateContentRating,
    toggleContentFavorite,
    updateContentNotes
  };

  return (
    <PilotContentContext.Provider value={value}>
      {children}
    </PilotContentContext.Provider>
  );
};

export default PilotContentContext;
