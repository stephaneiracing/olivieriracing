import React from 'react';

/**
 * Hero Section Component
 * 
 * Displays welcome message with racing-themed typography,
 * quick stats, and call-to-action buttons using the existing design system.
 */
const HeroSection = ({ 
  quickStats, 
  onJoinLeague, 
  onViewResults, 
  onViewStandings,
  className = '' 
}) => {
  // Animated counter component for statistics
  const AnimatedStat = ({ value, label, icon, delay = 0 }) => (
    <div 
      className="hero-stat" 
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="hero-stat__icon">
        {icon}
      </div>
      <div className="hero-stat__content">
        <span className="hero-stat__value" data-value={value}>
          {typeof value === 'number' ? value.toLocaleString() : value}
        </span>
        <span className="hero-stat__label">{label}</span>
      </div>
    </div>
  );

  return (
    <section className={`hero-section ${className}`}>
      {/* Background elements */}
      <div className="hero-section__background">
        <div className="hero-section__grid" />
        <div className="hero-section__glow" />
      </div>

      <div className="container">
        <div className="hero-section__content">
          {/* Main heading */}
          <div className="hero-section__header">
            <h1 className="hero-section__title">
              <span className="hero-section__title-line">
                Welcome to 
                <span className="hero-section__title-accent"> iRacing</span>
              </span>
              <span className="hero-section__title-line hero-section__title-line--large">
                Ligue
              </span>
            </h1>
            
            <p className="hero-section__subtitle">
              Experience the ultimate virtual racing competition. 
              Join elite drivers from around the world in authentic motorsport action.
            </p>
            
            <div className="hero-section__tagline">
              <span className="hero-section__tagline-text">
                Precision • Performance • Passion
              </span>
            </div>
          </div>

          {/* Quick Statistics */}
          {quickStats && (
            <div className="hero-section__stats">
              <h2 className="hero-section__stats-title">Live Statistics</h2>
              
              <div className="hero-stats-grid">
                <AnimatedStat
                  value={quickStats.activeLeagues}
                  label="Active Leagues"
                  delay={0}
                  icon={
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  }
                />
                
                <AnimatedStat
                  value={quickStats.totalDrivers}
                  label="Total Drivers"
                  delay={100}
                  icon={
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A2.98 2.98 0 0 0 17.14 7H16c-.8 0-1.54.5-1.85 1.26l-1.47 3.58L12.5 10l-1.18 2.84L8.5 11l-1.85 4.37A2 2 0 0 0 8.5 18H10v6h4v-6h6z"/>
                    </svg>
                  }
                />
                
                <AnimatedStat
                  value={quickStats.onlineNow}
                  label="Drivers Online"
                  delay={200}
                  icon={
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
                    </svg>
                  }
                />
                
                <AnimatedStat
                  value={quickStats.racesThisWeek}
                  label="Races This Week"
                  delay={300}
                  icon={
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.22.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
                    </svg>
                  }
                />
              </div>
            </div>
          )}

          {/* Call-to-Action Buttons */}
          <div className="hero-section__actions">
            <div className="hero-actions-grid">
              <button 
                className="btn btn--primary btn--lg hero-action"
                onClick={onJoinLeague}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                </svg>
                Join a League
              </button>
              
              <button 
                className="btn btn--secondary btn--lg hero-action"
                onClick={onViewResults}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                  <path d="M9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4zm2.5 2.25l1.25-1.25-2.75-2.75-2.25 2.25-3-3L9 16.5 11.25 14l2.25 2.25 5-5z"/>
                </svg>
                View Results
              </button>
              
              <button 
                className="btn btn--accent btn--lg hero-action"
                onClick={onViewStandings}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                  <path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H9.5v-7h-8v7H0v1h24v-1h-5z"/>
                </svg>
                Championships
              </button>
            </div>
          </div>

          {/* Racing Series Showcase */}
          {quickStats?.activeSeries && (
            <div className="hero-section__series">
              <h3 className="hero-section__series-title">Racing Series</h3>
              <div className="hero-series-list">
                {quickStats.activeSeries.map((series, index) => (
                  <span 
                    key={series}
                    className="hero-series-tag"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {series}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Performance metrics */}
          <div className="hero-section__metrics">
            <div className="hero-metrics">
              {quickStats && (
                <>
                  <div className="hero-metric">
                    <span className="hero-metric__value">
                      {quickStats.topIRating?.toLocaleString() || 'N/A'}
                    </span>
                    <span className="hero-metric__label">Highest iRating</span>
                  </div>
                  
                  <div className="hero-metric">
                    <span className="hero-metric__value">
                      {quickStats.avgParticipation || 'N/A'}
                    </span>
                    <span className="hero-metric__label">Avg. Participation</span>
                  </div>
                  
                  <div className="hero-metric">
                    <span className="hero-metric__value">
                      {quickStats.totalRaces?.toLocaleString() || 'N/A'}
                    </span>
                    <span className="hero-metric__label">Total Races</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="hero-section__decorations">
        <div className="hero-decoration hero-decoration--checkered">
          <div className="checkered-pattern" />
        </div>
        
        <div className="hero-decoration hero-decoration--circuit">
          <svg viewBox="0 0 200 100" className="circuit-path">
            <path 
              d="M10 50 Q50 10 100 50 T190 50" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
              strokeDasharray="4,4"
            />
          </svg>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-section__scroll-indicator">
        <div className="scroll-indicator">
          <span>Scroll to explore</span>
          <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
            <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;