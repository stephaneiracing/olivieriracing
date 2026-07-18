import React, { useState } from 'react';
import { formatDate, formatLapTime, formatGap, getSafetyRatingClass } from '../services/mockData';

/**
 * Recent Results Component
 * 
 * Displays recent race results with expandable details,
 * podium highlights, and performance statistics.
 */
const RecentResults = ({ 
  recentRaces = [], 
  onViewFullResults,
  onViewDriverProfile,
  className = '' 
}) => {
  const [expandedRace, setExpandedRace] = useState(null);

  // Toggle race details expansion
  const toggleRaceDetails = (raceId) => {
    setExpandedRace(expandedRace === raceId ? null : raceId);
  };

  // Get podium position styling
  const getPodiumClass = (position) => {
    if (position === 1) return 'result-position--first';
    if (position === 2) return 'result-position--second';
    if (position === 3) return 'result-position--third';
    return '';
  };

  // Get position change indicator
  const getPositionIndicator = (position) => {
    // This would typically compare to qualifying position
    // For demo purposes, we'll show some random indicators
    const changes = ['up', 'down', 'same'];
    const change = changes[position % 3];
    
    return {
      up: { icon: '↑', class: 'position-change--up', text: '+2' },
      down: { icon: '↓', class: 'position-change--down', text: '-1' },
      same: { icon: '→', class: 'position-change--same', text: '0' }
    }[change];
  };

  if (recentRaces.length === 0) {
    return (
      <section className={`recent-results ${className}`}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Recent Results</h2>
            <p className="section-subtitle">No recent race results available</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`recent-results ${className}`}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Recent Results</h2>
          <p className="section-subtitle">Latest race outcomes and performances</p>
        </div>

        <div className="recent-results__list">
          {recentRaces.map((race, raceIndex) => {
            const isExpanded = expandedRace === race.id;
            const podiumResults = race.results.slice(0, 3);
            
            return (
              <div 
                key={race.id}
                className="result-card"
                style={{ animationDelay: `${raceIndex * 150}ms` }}
              >
                {/* Race header */}
                <div className="result-card__header">
                  <div className="result-card__race-info">
                    <h3 className="result-card__track">{race.trackName}</h3>
                    <p className="result-card__config">{race.trackConfig}</p>
                    <div className="result-card__meta">
                      <time className="result-card__date">
                        {formatDate(race.raceDate)}
                      </time>
                      <span className="result-card__type">{race.raceType}</span>
                      <span className="result-card__duration">{race.duration}</span>
                    </div>
                  </div>

                  <div className="result-card__stats">
                    <div className="result-stat">
                      <span className="result-stat__value">{race.participants}</span>
                      <span className="result-stat__label">Drivers</span>
                    </div>
                    <div className="result-stat">
                      <span className="result-stat__value">{race.strengthOfField}</span>
                      <span className="result-stat__label">SOF</span>
                    </div>
                    <div className="result-stat">
                      <span className="result-stat__value">{race.weather}</span>
                      <span className="result-stat__label">Weather</span>
                    </div>
                  </div>

                  <button
                    className={`result-card__toggle ${isExpanded ? 'result-card__toggle--expanded' : ''}`}
                    onClick={() => toggleRaceDetails(race.id)}
                    aria-label={isExpanded ? 'Collapse results' : 'Expand results'}
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                      <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
                    </svg>
                  </button>
                </div>

                {/* Podium results (always visible) */}
                <div className="result-card__podium">
                  <div className="podium-results">
                    {podiumResults.map((result, index) => {
                      const positionChange = getPositionIndicator(result.position);
                      
                      return (
                        <div 
                          key={`${race.id}-${result.position}`}
                          className={`podium-result ${getPodiumClass(result.position)}`}
                        >
                          <div className="podium-result__position">
                            <span className="podium-position-number">{result.position}</span>
                            {result.position <= 3 && (
                              <div className="podium-trophy">
                                <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                                </svg>
                              </div>
                            )}
                          </div>

                          <div 
                            className="podium-result__driver"
                            onClick={() => onViewDriverProfile?.(result.driverId)}
                          >
                            <span className="driver-name">{result.name}</span>
                            <span className="driver-car">{result.car}</span>
                          </div>

                          <div className="podium-result__performance">
                            <div className="result-time">
                              <span className="result-time__value">
                                {formatLapTime(result.time)}
                              </span>
                              <span className="result-time__gap">
                                {formatGap(result.gap)}
                              </span>
                            </div>

                            <div className="result-indicators">
                              {result.fastestLap && (
                                <span className="result-indicator result-indicator--fastest">
                                  <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
                                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                                  </svg>
                                  FL
                                </span>
                              )}
                              
                              <span className="result-indicator result-indicator--incidents">
                                {result.incidents}x
                              </span>

                              <span className={`position-change ${positionChange.class}`}>
                                {positionChange.icon}{positionChange.text}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Expanded full results */}
                {isExpanded && (
                  <div className="result-card__full-results">
                    <div className="full-results-header">
                      <h4>Complete Results</h4>
                      <span className="results-count">{race.results.length} drivers</span>
                    </div>

                    <div className="full-results-table">
                      <div className="results-table-header">
                        <span>POS</span>
                        <span>DRIVER</span>
                        <span>CAR</span>
                        <span>TIME</span>
                        <span>GAP</span>
                        <span>INC</span>
                      </div>

                      <div className="results-table-body">
                        {race.results.map((result) => (
                          <div 
                            key={`${race.id}-full-${result.position}`}
                            className={`results-table-row ${getPodiumClass(result.position)}`}
                            onClick={() => onViewDriverProfile?.(result.driverId)}
                          >
                            <span className="result-cell result-cell--position">
                              {result.position}
                              {result.fastestLap && (
                                <svg viewBox="0 0 24 24" fill="var(--color-fastest-lap)" width="12" height="12">
                                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                                </svg>
                              )}
                            </span>
                            
                            <span className="result-cell result-cell--driver">
                              {result.name}
                            </span>
                            
                            <span className="result-cell result-cell--car">
                              {result.car}
                            </span>
                            
                            <span className="result-cell result-cell--time font-mono">
                              {formatLapTime(result.time)}
                            </span>
                            
                            <span className="result-cell result-cell--gap font-mono">
                              {formatGap(result.gap)}
                            </span>
                            
                            <span className={`result-cell result-cell--incidents ${result.incidents > 0 ? 'has-incidents' : ''}`}>
                              {result.incidents}x
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="full-results-footer">
                      <button
                        className="btn btn--secondary btn--sm"
                        onClick={() => onViewFullResults?.(race)}
                      >
                        View Detailed Analysis
                        <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                          <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                )}

                {/* Quick race highlights */}
                <div className="result-card__highlights">
                  <div className="race-highlights">
                    <div className="highlight">
                      <span className="highlight__label">Winner</span>
                      <span className="highlight__value">{race.results[0]?.name}</span>
                    </div>
                    
                    <div className="highlight">
                      <span className="highlight__label">Fastest Lap</span>
                      <span className="highlight__value">
                        {race.results.find(r => r.fastestLap)?.name || 'N/A'}
                      </span>
                    </div>
                    
                    <div className="highlight">
                      <span className="highlight__label">Clean Drivers</span>
                      <span className="highlight__value">
                        {race.results.filter(r => r.incidents === 0).length}/{race.results.length}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View all results link */}
        <div className="recent-results__footer">
          <button className="btn btn--ghost">
            View Race History
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default RecentResults;