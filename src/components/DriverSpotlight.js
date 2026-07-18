import React, { useState } from 'react';
import { getIRatingColor, getSafetyRatingClass } from '../services/mockData';

/**
 * Driver Spotlight Component
 * 
 * Highlights a featured driver with their achievements, statistics,
 * and performance metrics in an engaging racing-themed layout.
 */
const DriverSpotlight = ({ 
  driver, 
  onViewProfile,
  onViewDriverHistory,
  className = '' 
}) => {
  const [activeTab, setActiveTab] = useState('achievements');

  if (!driver) {
    return (
      <section className={`driver-spotlight ${className}`}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Driver Spotlight</h2>
            <p className="section-subtitle">No featured driver available</p>
          </div>
        </div>
      </section>
    );
  }

  // Calculate performance percentages for visual bars
  const getPerformancePercentage = (value, max) => {
    return Math.min((value / max) * 100, 100);
  };

  // Get win rate as percentage
  const getWinRate = () => {
    return driver.totalRaces > 0 ? ((driver.wins / driver.totalRaces) * 100).toFixed(1) : '0.0';
  };

  // Get podium rate as percentage
  const getPodiumRate = () => {
    return driver.totalRaces > 0 ? ((driver.podiums / driver.totalRaces) * 100).toFixed(1) : '0.0';
  };

  return (
    <section className={`driver-spotlight ${className}`}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Driver Spotlight</h2>
          <p className="section-subtitle">Featuring our community champions</p>
        </div>

        <div className="driver-spotlight__content">
          {/* Main driver card */}
          <div className="spotlight-card">
            {/* Background elements */}
            <div className="spotlight-card__background">
              <div className="spotlight-bg-pattern" />
              <div className="spotlight-bg-glow" />
            </div>

            {/* Driver profile section */}
            <div className="spotlight-card__profile">
              <div className="spotlight-profile">
                <div className="spotlight-profile__avatar">
                  <img 
                    src={driver.avatar} 
                    alt={`${driver.name} avatar`}
                    className="driver-avatar"
                  />
                  <div className="avatar-border" />
                </div>

                <div className="spotlight-profile__info">
                  <h3 className="driver-name">{driver.name}</h3>
                  <p className="driver-country">
                    <span className="country-flag">🏁</span>
                    {driver.country}
                  </p>
                  
                  {/* Core racing metrics */}
                  <div className="driver-ratings">
                    <div className="rating-item">
                      <span 
                        className="irating-display"
                        style={{ color: getIRatingColor(driver.iRating) }}
                      >
                        {driver.iRating.toLocaleString()}
                      </span>
                      <span className="rating-label">iRating</span>
                    </div>

                    <div className="rating-item">
                      <span 
                        className={`safety-rating ${getSafetyRatingClass(driver.safetyRating)}`}
                      >
                        {driver.safetyRating}
                      </span>
                      <span className="rating-label">Safety</span>
                      <span className="safety-numeric">
                        {driver.safetyRatingNumeric.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Specializations */}
                <div className="spotlight-profile__specializations">
                  <h4>Specializations</h4>
                  <div className="specialization-tags">
                    {driver.specializations.map((spec, index) => (
                      <span key={spec} className="specialization-tag">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Tabbed content section */}
            <div className="spotlight-card__tabs">
              <div className="spotlight-tabs">
                <button
                  className={`spotlight-tab ${activeTab === 'achievements' ? 'spotlight-tab--active' : ''}`}
                  onClick={() => setActiveTab('achievements')}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                  Achievements
                </button>

                <button
                  className={`spotlight-tab ${activeTab === 'statistics' ? 'spotlight-tab--active' : ''}`}
                  onClick={() => setActiveTab('statistics')}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                    <path d="M9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4zm2.5 2.25l1.25-1.25-2.75-2.75-2.25 2.25-3-3L9 16.5 11.25 14l2.25 2.25 5-5z"/>
                  </svg>
                  Statistics
                </button>

                <button
                  className={`spotlight-tab ${activeTab === 'performance' ? 'spotlight-tab--active' : ''}`}
                  onClick={() => setActiveTab('performance')}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                    <path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z"/>
                  </svg>
                  Performance
                </button>
              </div>

              {/* Tab content */}
              <div className="spotlight-tab-content">
                {activeTab === 'achievements' && (
                  <div className="achievements-panel">
                    <h4 className="panel-title">Recent Achievements</h4>
                    <div className="achievements-list">
                      {driver.achievements.map((achievement, index) => (
                        <div 
                          key={index}
                          className="achievement-item"
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <div className="achievement-icon">
                            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                            </svg>
                          </div>
                          <span className="achievement-text">{achievement}</span>
                        </div>
                      ))}
                    </div>

                    <div className="championship-highlight">
                      <h5>Championship Titles</h5>
                      <div className="championship-count">
                        <span className="championship-number">{driver.championships}</span>
                        <span className="championship-label">Championships Won</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'statistics' && (
                  <div className="statistics-panel">
                    <h4 className="panel-title">Career Statistics</h4>
                    
                    <div className="stats-grid">
                      <div className="stat-card">
                        <div className="stat-card__value">{driver.wins}</div>
                        <div className="stat-card__label">Wins</div>
                        <div className="stat-card__percentage">
                          {getWinRate()}% win rate
                        </div>
                      </div>

                      <div className="stat-card">
                        <div className="stat-card__value">{driver.podiums}</div>
                        <div className="stat-card__label">Podiums</div>
                        <div className="stat-card__percentage">
                          {getPodiumRate()}% podium rate
                        </div>
                      </div>

                      <div className="stat-card">
                        <div className="stat-card__value">{driver.poles}</div>
                        <div className="stat-card__label">Pole Positions</div>
                      </div>

                      <div className="stat-card">
                        <div className="stat-card__value">{driver.fastestLaps}</div>
                        <div className="stat-card__label">Fastest Laps</div>
                      </div>

                      <div className="stat-card">
                        <div className="stat-card__value">{driver.totalRaces}</div>
                        <div className="stat-card__label">Total Races</div>
                      </div>

                      <div className="stat-card">
                        <div className="stat-card__value">{driver.avgFinish.toFixed(1)}</div>
                        <div className="stat-card__label">Avg. Finish</div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'performance' && (
                  <div className="performance-panel">
                    <h4 className="panel-title">Performance Metrics</h4>
                    
                    <div className="performance-bars">
                      <div className="performance-metric">
                        <div className="metric-header">
                          <span className="metric-label">Win Rate</span>
                          <span className="metric-value">{getWinRate()}%</span>
                        </div>
                        <div className="metric-bar">
                          <div 
                            className="metric-fill metric-fill--wins"
                            style={{ width: `${getPerformancePercentage(driver.wins, driver.totalRaces)}%` }}
                          />
                        </div>
                      </div>

                      <div className="performance-metric">
                        <div className="metric-header">
                          <span className="metric-label">Podium Rate</span>
                          <span className="metric-value">{getPodiumRate()}%</span>
                        </div>
                        <div className="metric-bar">
                          <div 
                            className="metric-fill metric-fill--podiums"
                            style={{ width: `${getPerformancePercentage(driver.podiums, driver.totalRaces)}%` }}
                          />
                        </div>
                      </div>

                      <div className="performance-metric">
                        <div className="metric-header">
                          <span className="metric-label">Safety Rating</span>
                          <span className="metric-value">{driver.safetyRatingNumeric.toFixed(2)}</span>
                        </div>
                        <div className="metric-bar">
                          <div 
                            className="metric-fill metric-fill--safety"
                            style={{ width: `${(driver.safetyRatingNumeric / 5) * 100}%` }}
                          />
                        </div>
                      </div>

                      <div className="performance-metric">
                        <div className="metric-header">
                          <span className="metric-label">Incidents/Race</span>
                          <span className="metric-value">{driver.incidentsPerRace.toFixed(1)}</span>
                        </div>
                        <div className="metric-bar">
                          <div 
                            className="metric-fill metric-fill--incidents"
                            style={{ width: `${Math.max(0, 100 - (driver.incidentsPerRace * 25))}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="performance-summary">
                      <h5>Performance Summary</h5>
                      <p>
                        {driver.name} demonstrates exceptional skill with a {getWinRate()}% win rate 
                        and {getPodiumRate()}% podium rate. Their safety rating of {driver.safetyRatingNumeric.toFixed(2)} 
                        reflects clean, professional racing.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Action buttons */}
            <div className="spotlight-card__actions">
              <button
                className="btn btn--primary"
                onClick={() => onViewProfile?.(driver)}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
                View Full Profile
              </button>

              <button
                className="btn btn--secondary"
                onClick={() => onViewDriverHistory?.(driver)}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                  <path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/>
                </svg>
                Race History
              </button>
            </div>
          </div>

          {/* Additional driver highlights */}
          <div className="spotlight-highlights">
            <div className="highlight-card">
              <h4>Recent Form</h4>
              <div className="form-indicator">
                <div className="form-dots">
                  {/* Simulated recent race results */}
                  {['W', 'P2', 'P1', 'P3', 'P1'].map((result, index) => (
                    <span 
                      key={index}
                      className={`form-dot ${
                        result === 'W' || result === 'P1' ? 'form-dot--win' :
                        result === 'P2' || result === 'P3' ? 'form-dot--podium' :
                        'form-dot--points'
                      }`}
                      title={`Race ${index + 1}: ${result}`}
                    >
                      {result}
                    </span>
                  ))}
                </div>
                <p className="form-description">5 recent races</p>
              </div>
            </div>

            <div className="highlight-card">
              <h4>Next Challenge</h4>
              <div className="next-race-info">
                <p className="next-race-track">Spa-Francorchamps</p>
                <p className="next-race-series">Endurance Masters</p>
                <time className="next-race-date">August 28, 2024</time>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DriverSpotlight;