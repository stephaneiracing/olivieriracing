/**
 * PilotContentStats.js
 * Statistics dashboard component
 * Displays owned content metrics and progress
 */

import React, { useMemo } from 'react';

const PilotContentStats = ({ pilotContent, iracingCatalog }) => {
  /**
   * Calculate statistics
   */
  const stats = useMemo(() => {
    if (!pilotContent || !iracingCatalog) {
      return {
        totalCars: 0,
        ownedCars: 0,
        totalTracks: 0,
        ownedTracks: 0,
        ratedCars: 0,
        ratedTracks: 0,
        favoriteCars: 0,
        favoriteTracks: 0
      };
    }

    const ownedContentCars = pilotContent.owned_content?.cars || [];
    const ownedContentTracks = pilotContent.owned_content?.tracks || [];

    // Count all free cars from catalog
    const freeCarsCount = iracingCatalog.cars?.filter(car => car.free_with_subscription).length || 0;

    // Count all free tracks from catalog
    const freeTracksCount = iracingCatalog.tracks?.filter(track => track.free_with_subscription).length || 0;

    // Count owned cars (user marked as owned, excluding free ones)
    const userOwnedCarsCount = ownedContentCars.filter(c => {
      const catalogItem = iracingCatalog.cars?.find(car => car.car_id === c.car_id);
      // Only count if user marked as owned AND it's not free (to avoid double counting)
      return c.owned && !catalogItem?.free_with_subscription;
    }).length;

    // Count owned tracks (user marked as owned, excluding free ones)
    const userOwnedTracksCount = ownedContentTracks.filter(t => {
      const catalogItem = iracingCatalog.tracks?.find(track => track.track_id === t.track_id);
      // Only count if user marked as owned AND it's not free (to avoid double counting)
      return t.owned && !catalogItem?.free_with_subscription;
    }).length;

    // Total owned = free content + user-owned paid content
    const ownedCarsCount = freeCarsCount + userOwnedCarsCount;
    const ownedTracksCount = freeTracksCount + userOwnedTracksCount;

    const ownedCars = ownedContentCars.filter(c => c.owned);
    const ownedTracks = ownedContentTracks.filter(t => t.owned);

    return {
      totalCars: iracingCatalog.cars?.length || 0,
      ownedCars: ownedCarsCount,
      totalTracks: iracingCatalog.tracks?.length || 0,
      ownedTracks: ownedTracksCount,
      ratedCars: ownedCars.filter(c => c.rating !== null && c.rating !== undefined && c.rating > 0).length,
      ratedTracks: ownedTracks.filter(t => t.rating !== null && t.rating !== undefined && t.rating > 0).length,
      favoriteCars: ownedCars.filter(c => c.favorite).length,
      favoriteTracks: ownedTracks.filter(t => t.favorite).length
    };
  }, [pilotContent, iracingCatalog]);

  /**
   * Calculate percentages
   */
  const carsPercentage = stats.totalCars > 0
    ? (stats.ownedCars / stats.totalCars) * 100
    : 0;

  const tracksPercentage = stats.totalTracks > 0
    ? (stats.ownedTracks / stats.totalTracks) * 100
    : 0;

  return (
    <div className="pilot-content-stats">
      <div className="stats-grid">
        {/* Cars Owned */}
        <div className="stat-card">
          <div className="stat-value">
            {stats.ownedCars}
            <span className="stat-separator">/</span>
            {stats.totalCars}
          </div>
          <div className="stat-label">Cars Owned</div>
          <div className="stat-progress">
            <div
              className="stat-progress-bar"
              style={{ width: `${carsPercentage}%` }}
              role="progressbar"
              aria-valuenow={carsPercentage}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${carsPercentage.toFixed(1)}% of cars owned`}
            />
          </div>
          <div className="stat-percentage">
            {carsPercentage.toFixed(1)}% coverage
          </div>
        </div>

        {/* Tracks Owned */}
        <div className="stat-card">
          <div className="stat-value">
            {stats.ownedTracks}
            <span className="stat-separator">/</span>
            {stats.totalTracks}
          </div>
          <div className="stat-label">Tracks Owned</div>
          <div className="stat-progress">
            <div
              className="stat-progress-bar"
              style={{ width: `${tracksPercentage}%` }}
              role="progressbar"
              aria-valuenow={tracksPercentage}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${tracksPercentage.toFixed(1)}% of tracks owned`}
            />
          </div>
          <div className="stat-percentage">
            {tracksPercentage.toFixed(1)}% coverage
          </div>
        </div>

        {/* Items Rated */}
        <div className="stat-card">
          <div className="stat-value">
            {stats.ratedCars + stats.ratedTracks}
          </div>
          <div className="stat-label">Items Rated</div>
          <div className="stat-detail">
            {stats.ratedCars} cars, {stats.ratedTracks} tracks
          </div>
        </div>

        {/* Favorites */}
        <div className="stat-card">
          <div className="stat-value">
            {stats.favoriteCars + stats.favoriteTracks}
          </div>
          <div className="stat-label">Favorites ⭐</div>
          <div className="stat-detail">
            {stats.favoriteCars} cars, {stats.favoriteTracks} tracks
          </div>
        </div>
      </div>
    </div>
  );
};

export default PilotContentStats;
