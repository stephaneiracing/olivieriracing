/**
 * PilotSelector.js
 * Component for selecting existing pilot or creating new pilot profile
 */

import React, { useState, useEffect } from 'react';
import iracingCatalog from '../../data/iracing-catalog.json';

const PilotSelector = ({ onPilotSelected, onNewPilot }) => {
  const [availablePilots, setAvailablePilots] = useState([]);
  const [selectedPilot, setSelectedPilot] = useState('');
  const [showNewPilotForm, setShowNewPilotForm] = useState(false);
  const [newPilotData, setNewPilotData] = useState({
    cust_id: '',
    display_name: ''
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAvailablePilots();
  }, []);

  /**
   * Load available pilots from the pilots-content directory
   */
  const loadAvailablePilots = async () => {
    try {
      // Try to dynamically import all pilot files
      const context = require.context('../../data/pilots-content', false, /\.json$/);
      const pilots = context.keys().map(key => {
        const pilot = context(key);
        return {
          cust_id: pilot.pilot_info?.cust_id || 'unknown',
          display_name: pilot.pilot_info?.display_name || 'Unknown Pilot',
          filename: key
        };
      });

      setAvailablePilots(pilots);
      setLoading(false);
    } catch (error) {
      // No pilots found, that's ok
      setAvailablePilots([]);
      setLoading(false);
    }
  };

  /**
   * Handle pilot selection from dropdown
   */
  const handleSelectPilot = async (e) => {
    const custId = e.target.value;
    setSelectedPilot(custId);

    if (custId === 'new') {
      setShowNewPilotForm(true);
      return;
    }

    if (!custId) {
      return;
    }

    // Load the selected pilot's data
    try {
      const pilotData = await import(`../../data/pilots-content/${custId}.json`);
      onPilotSelected(pilotData.default || pilotData);
    } catch (error) {
      console.error('Error loading pilot data:', error);
    }
  };

  /**
   * Handle new pilot form submission
   */
  const handleCreateNewPilot = (e) => {
    e.preventDefault();

    if (!newPilotData.cust_id || !newPilotData.display_name) {
      alert('Please fill in all fields');
      return;
    }

    // Initialize all cars with owned: false
    const allCars = iracingCatalog.cars.map(car => ({
      car_id: car.car_id,
      owned: false,
      rating: 0,
      favorite: false,
      notes: ''
    }));

    // Initialize all tracks with owned: false
    const allTracks = iracingCatalog.tracks.map(track => ({
      track_id: track.track_id,
      owned: false,
      rating: 0,
      favorite: false,
      notes: ''
    }));

    // Create new pilot structure with complete catalog
    const newPilot = {
      pilot_info: {
        cust_id: parseInt(newPilotData.cust_id),
        display_name: newPilotData.display_name
      },
      owned_content: {
        cars: allCars,
        tracks: allTracks
      },
      exported_at: new Date().toISOString()
    };

    onNewPilot(newPilot);
    setShowNewPilotForm(false);
    setSelectedPilot('');
  };

  /**
   * Cancel new pilot creation
   */
  const handleCancelNewPilot = () => {
    setShowNewPilotForm(false);
    setSelectedPilot('');
    setNewPilotData({ cust_id: '', display_name: '' });
  };

  if (loading) {
    return (
      <div className="pilot-selector-loading">
        <div className="spinner"></div>
        <span className="text-neutral-400">Loading pilots...</span>
      </div>
    );
  }

  return (
    <div className="pilot-selector bg-neutral-800 border border-neutral-700 rounded-xl p-6">
      {!showNewPilotForm ? (
        <div className="pilot-select-container">
          <label className="block text-neutral-200 font-semibold mb-3">
            Select Your Pilot Profile
          </label>

          <select
            value={selectedPilot}
            onChange={handleSelectPilot}
            className="w-full bg-neutral-900 border border-neutral-600 rounded-lg px-4 py-3 text-neutral-100 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
          >
            <option value="">-- Select a pilot --</option>
            {availablePilots.map(pilot => (
              <option key={pilot.cust_id} value={pilot.cust_id}>
                {pilot.display_name} (ID: {pilot.cust_id})
              </option>
            ))}
            <option value="new" className="font-semibold">
              + Create New Pilot Profile
            </option>
          </select>

          {availablePilots.length === 0 && (
            <p className="mt-3 text-sm text-neutral-400">
              No pilot profiles found. Create your first profile to get started!
            </p>
          )}
        </div>
      ) : (
        <div className="new-pilot-form">
          <h3 className="text-xl font-semibold text-neutral-100 mb-4">
            Create New Pilot Profile
          </h3>

          <form onSubmit={handleCreateNewPilot} className="space-y-4">
            <div>
              <label className="block text-neutral-300 text-sm font-medium mb-2">
                iRacing Customer ID *
              </label>
              <input
                type="number"
                value={newPilotData.cust_id}
                onChange={(e) => setNewPilotData({ ...newPilotData, cust_id: e.target.value })}
                placeholder="e.g., 328176"
                className="w-full bg-neutral-900 border border-neutral-600 rounded-lg px-4 py-3 text-neutral-100 placeholder-neutral-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                required
              />
              <p className="mt-1 text-xs text-neutral-500">
                Your unique iRacing customer ID (found in your iRacing profile)
              </p>
            </div>

            <div>
              <label className="block text-neutral-300 text-sm font-medium mb-2">
                Display Name *
              </label>
              <input
                type="text"
                value={newPilotData.display_name}
                onChange={(e) => setNewPilotData({ ...newPilotData, display_name: e.target.value })}
                placeholder="e.g., John Doe"
                className="w-full bg-neutral-900 border border-neutral-600 rounded-lg px-4 py-3 text-neutral-100 placeholder-neutral-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                required
              />
              <p className="mt-1 text-xs text-neutral-500">
                Your name as you want it to appear
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                Create Profile
              </button>
              <button
                type="button"
                onClick={handleCancelNewPilot}
                className="flex-1 bg-neutral-700 hover:bg-neutral-600 text-neutral-200 font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>

          <div className="mt-6 p-4 bg-blue-900/20 border border-blue-700/30 rounded-lg">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <div className="text-sm text-blue-200">
                <p className="font-medium mb-1">How to find your Customer ID:</p>
                <ol className="list-decimal list-inside space-y-1 text-blue-300">
                  <li>Log in to iRacing.com</li>
                  <li>Go to your profile</li>
                  <li>Your Customer ID is displayed at the top</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PilotSelector;
