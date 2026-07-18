import React from 'react';
import { formatDateTime, formatDate } from '../services/mockData';

/**
 * Featured Races Component
 * 
 * Displays upcoming featured races with registration status,
 * track information, and quick registration actions.
 */
const FeaturedRaces = ({ 
  upcomingRaces = [], 
  onRegisterRace,
  onViewRaceDetails,
  className = '' 
}) => {
  // Get countdown to race
  const getCountdown = (raceDate, raceTime) => {
    const raceDateTime = new Date(`${raceDate}T${raceTime}`);
    const now = new Date();
    const diff = raceDateTime.getTime() - now.getTime();
    
    if (diff <= 0) return 'Race Started';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  // Get registration status styling
  const getRegistrationStatus = (race) => {
    if (!race.registrationOpen) {
      return { text: 'Registration Closed', class: 'race-card__status--closed' };
    }
    
    const deadline = new Date(race.registrationDeadline);
    const now = new Date();
    const hoursToDeadline = (deadline.getTime() - now.getTime()) / (1000 * 60 * 60);
    
    if (hoursToDeadline <= 24) {
      return { text: 'Closing Soon', class: 'race-card__status--urgent' };
    }
    
    return { text: 'Registration Open', class: 'race-card__status--open' };
  };

  if (upcomingRaces.length === 0) {
    return (
      <section className={`featured-races ${className}`}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Races</h2>
            <p className="section-subtitle">No upcoming races scheduled</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`featured-races ${className}`}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Featured Races</h2>
          <p className="section-subtitle">Upcoming premium racing events</p>
        </div>

        <div className="featured-races__grid">
          {upcomingRaces.map((race, index) => {
            const registrationStatus = getRegistrationStatus(race);
            const countdown = getCountdown(race.date, race.time);
            
            return (
              <div 
                key={race.id}
                className="race-card"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Header with track and date */}
                <div className="race-card__header">
                  <div className="race-card__track">
                    <h3 className="race-card__track-name">{race.trackName}</h3>
                    <p className="race-card__track-config">{race.trackConfig}</p>
                  </div>
                  
                  <div className="race-card__date">
                    <time className="race-card__datetime">
                      {formatDateTime(race.date, race.time)}
                    </time>
                    <span className="race-card__countdown">
                      {countdown}
                    </span>
                  </div>
                </div>

                {/* Track visual representation */}
                <div className="race-card__track-visual">
                  <div className="track-layout">
                    <svg viewBox="0 0 120 60" className="track-svg">
                      {/* Generic track layout visualization */}
                      <path 
                        d="M10 30 Q30 10 60 30 T110 30" 
                        fill="none" 
                        stroke="var(--color-primary-500)" 
                        strokeWidth="2"
                        strokeDasharray="3,2"
                      />
                      <circle cx="10" cy="30" r="3" fill="var(--color-accent-neon)" />
                      <text x="10" y="45" fontSize="8" fill="var(--text-muted)" textAnchor="middle">
                        START
                      </text>
                    </svg>
                  </div>
                  
                  <div className="race-card__track-info">
                    <span className="track-info">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                      {race.trackLength}
                    </span>
                    
                    <span className="track-info">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                      {race.weather}
                    </span>
                  </div>
                </div>

                {/* Race details */}
                <div className="race-card__details">
                  <div className="race-card__meta">
                    <div className="race-meta">
                      <span className="race-meta__label">Duration</span>
                      <span className="race-meta__value">{race.duration}</span>
                    </div>
                    
                    <div className="race-meta">
                      <span className="race-meta__label">Expected</span>
                      <span className="race-meta__value">{race.expectedParticipants} drivers</span>
                    </div>
                  </div>

                  <p className="race-card__description">{race.description}</p>
                </div>

                {/* Registration status and actions */}
                <div className="race-card__footer">
                  <div className="race-card__status-container">
                    <span className={`race-card__status ${registrationStatus.class}`}>
                      {registrationStatus.text}
                    </span>
                    
                    {race.registrationOpen && race.registrationDeadline && (
                      <time className="race-card__deadline">
                        Deadline: {formatDate(race.registrationDeadline)}
                      </time>
                    )}
                  </div>

                  <div className="race-card__actions">
                    <button
                      className="btn btn--secondary btn--sm"
                      onClick={() => onViewRaceDetails?.(race)}
                    >
                      Details
                    </button>
                    
                    {race.registrationOpen && (
                      <button
                        className="btn btn--primary btn--sm"
                        onClick={() => onRegisterRace?.(race)}
                      >
                        Register
                      </button>
                    )}
                  </div>
                </div>

                {/* League indicator */}
                <div className="race-card__league">
                  <span className="race-card__league-name">
                    {race.leagueId?.replace('league-', '').replace(/-/g, ' ').toUpperCase()}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* View all races link */}
        <div className="featured-races__footer">
          <button className="btn btn--ghost">
            View All Upcoming Races
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedRaces;