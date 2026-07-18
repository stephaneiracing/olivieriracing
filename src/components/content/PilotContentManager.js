/**
 * PilotContentManager.js
 * Main page component for pilot content management
 * Entry point for content ownership tracking
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePilotContent } from '../../contexts/PilotContentContext';
import PilotSelector from './PilotSelector';
import ContentExporter from './ContentExporter';
import PilotContentStats from './PilotContentStats';
import ContentCatalog from './ContentCatalog';
import ContentFiltersPanel from './ContentFiltersPanel';
import './ContentManager.css';

const PilotContentManager = () => {
  // State management
  const [activeTab, setActiveTab] = useState('cars'); // 'cars' | 'tracks'
  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    ownedOnly: false,
    favoritesOnly: false
  });

  // Context
  const {
    pilotContent,
    savePilotContent,
    iracingCatalog,
    loading,
    toggleContentOwned,
    updateContentRating,
    toggleContentFavorite,
    updateContentNotes
  } = usePilotContent();

  /**
   * Handle pilot selection from dropdown
   */
  const handlePilotSelected = (pilotData) => {
    savePilotContent(pilotData);
    console.log('Pilot loaded:', pilotData.pilot_info?.display_name);
  };

  /**
   * Handle new pilot creation
   */
  const handleNewPilot = (newPilotData) => {
    savePilotContent(newPilotData);
    console.log('New pilot created:', newPilotData.pilot_info?.display_name);
  };

  /**
   * Handle switching pilot
   */
  const handleSwitchPilot = () => {
    // Clear current pilot to show selector again
    savePilotContent(null);
  };

  /**
   * Get current catalog items
   */
  const currentCatalogItems = iracingCatalog
    ? (activeTab === 'cars' ? iracingCatalog.cars : iracingCatalog.tracks)
    : [];

  /**
   * Get current owned content
   */
  const currentOwnedContent = pilotContent
    ? (activeTab === 'cars' ? pilotContent.owned_content?.cars || [] : pilotContent.owned_content?.tracks || [])
    : [];

  // Loading state
  if (loading) {
    return (
      <div className="pilot-content-manager bg-neutral-900 min-h-screen">
        <div className="loading-container flex items-center justify-center min-h-screen">
          <div className="spinner"></div>
          <p className="ml-4 text-neutral-400">Loading content manager...</p>
        </div>
      </div>
    );
  }

  // Show pilot selector if no pilot is selected
  if (!pilotContent) {
    return (
      <div className="pilot-content-manager bg-neutral-900 min-h-screen">
        <div className="container max-w-4xl mx-auto px-4 py-16">
          {/* Back to home button */}
          <div className="mb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 rounded-lg transition-colors border border-neutral-700"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Home
            </Link>
          </div>

          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-neutral-100 mb-4">
              My iRacing Content
            </h1>
            <p className="text-lg text-neutral-300 mb-2">
              Track your owned cars and tracks
            </p>
            <p className="text-sm text-neutral-400">
              Select your profile or create a new one to get started
            </p>
          </div>

          {/* Pilot Selector */}
          <div className="max-w-2xl mx-auto">
            <PilotSelector
              onPilotSelected={handlePilotSelected}
              onNewPilot={handleNewPilot}
            />

            {/* Info Section */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-6">
                <div className="text-3xl mb-3">🏎️</div>
                <h3 className="text-lg font-semibold text-neutral-100 mb-2">
                  181 Cars Available
                </h3>
                <p className="text-sm text-neutral-400">
                  Track which cars you own and rate your favorites
                </p>
              </div>

              <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-6">
                <div className="text-3xl mb-3">🏁</div>
                <h3 className="text-lg font-semibold text-neutral-100 mb-2">
                  155 Tracks Available
                </h3>
                <p className="text-sm text-neutral-400">
                  Keep track of your track collection and preferences
                </p>
              </div>
            </div>

            {/* Workflow Info */}
            <div className="mt-8 bg-blue-900/20 border border-blue-700/30 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-200 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                How It Works
              </h3>
              <ol className="space-y-3 text-sm text-blue-200">
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-xs">1</span>
                  <span>Select your pilot profile or create a new one</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-xs">2</span>
                  <span>Check off the cars and tracks you own</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-xs">3</span>
                  <span>Rate your favorites and add notes (optional)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-xs">4</span>
                  <span>Export your data and send it to your league administrator</span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main content view (pilot is selected)
  return (
    <div className="pilot-content-manager bg-neutral-900 min-h-screen">
      {/* Header */}
      <div className="content-header bg-neutral-800 border-b border-neutral-700 sticky top-0 z-10">
        <div className="container max-w-7xl mx-auto px-4 py-6">
          {/* Back to home button */}
          <div className="mb-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 text-sm bg-neutral-700 hover:bg-neutral-600 text-neutral-200 rounded-lg transition-colors border border-neutral-600"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Home
            </Link>
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Pilot Info */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                {pilotContent.pilot_info?.display_name?.charAt(0) || '?'}
              </div>
              <div>
                <h1 className="text-2xl font-display font-bold text-neutral-100">
                  {pilotContent.pilot_info?.display_name || 'Unknown Pilot'}
                </h1>
                <p className="text-sm text-neutral-400">
                  ID: {pilotContent.pilot_info?.cust_id || 'N/A'}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 flex-wrap">
              <button
                onClick={handleSwitchPilot}
                className="btn btn-secondary text-sm px-4 py-2"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
                Switch Pilot
              </button>
              <ContentExporter
                pilotContent={pilotContent}
                buttonClass="btn btn-primary"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container max-w-7xl mx-auto px-4 py-8">
        {/* Statistics Overview */}
        <PilotContentStats
          pilotContent={pilotContent}
          iracingCatalog={iracingCatalog}
        />

        {/* Tabs: Cars / Tracks */}
        <div className="content-tabs mb-6">
          <div className="tabs-container bg-neutral-800 border border-neutral-700 rounded-lg p-2 inline-flex gap-2">
            <button
              className={`tab-button px-6 py-3 rounded-md transition-all font-semibold ${
                activeTab === 'cars'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/50 scale-105'
                  : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-700'
              }`}
              onClick={() => setActiveTab('cars')}
            >
              <span className="mr-2">🏎️</span>
              Cars
              <span className={`ml-2 px-2 py-0.5 text-xs rounded-full ${
                activeTab === 'cars' ? 'bg-blue-700' : 'bg-neutral-900/50'
              }`}>
                {pilotContent.owned_content?.cars?.filter(c => c.owned).length || 0}
              </span>
            </button>

            <button
              className={`tab-button px-6 py-3 rounded-md transition-all font-semibold ${
                activeTab === 'tracks'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/50 scale-105'
                  : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-700'
              }`}
              onClick={() => setActiveTab('tracks')}
            >
              <span className="mr-2">🏁</span>
              Tracks
              <span className={`ml-2 px-2 py-0.5 text-xs rounded-full ${
                activeTab === 'tracks' ? 'bg-blue-700' : 'bg-neutral-900/50'
              }`}>
                {pilotContent.owned_content?.tracks?.filter(t => t.owned).length || 0}
              </span>
            </button>
          </div>
        </div>

        {/* Filters Panel */}
        <ContentFiltersPanel
          filters={filters}
          onFiltersChange={setFilters}
          activeTab={activeTab}
          catalogItems={currentCatalogItems}
        />

        {/* Content Catalog */}
        <ContentCatalog
          type={activeTab}
          catalog={iracingCatalog}
          ownedContent={currentOwnedContent}
          filters={filters}
          onToggleOwned={toggleContentOwned}
          onRatingChange={updateContentRating}
          onToggleFavorite={toggleContentFavorite}
          onNotesChange={updateContentNotes}
        />
      </div>
    </div>
  );
};

export default PilotContentManager;
