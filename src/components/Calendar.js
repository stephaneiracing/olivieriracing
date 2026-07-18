import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getLeagueById, getRacesByLeague } from '../utils/dataLoader';
import * as tractionCupImages from '../assets/tractioncup';

const Calendar = ({ leagueId }) => {
  const navigate = useNavigate();
  const league = getLeagueById(leagueId);
  const races = league ? getRacesByLeague(league.nom_unique) : [];

  const handleRaceClick = (race) => {
    navigate(`/league/${leagueId}/race/${race.id}`);
  };

  const getImageSrc = (race) => {
    // For Traction Cup (league ID 3), use local images
    if (leagueId === 3 && tractionCupImages[race.image]) {
      return tractionCupImages[race.image];
    }
    // For other leagues, use the URL from JSON
    return race.image;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'ended':
        return 'bg-neutral-600 text-neutral-300';
      case 'upcoming':
        return 'bg-blue-600 text-blue-100';
      default:
        return 'bg-neutral-700 text-neutral-300';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'ended':
        return 'Terminé';
      case 'upcoming':
        return 'À venir';
      default:
        return status;
    }
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="calendar-container p-2 md:p-6">
      <h2 className="text-xl md:text-2xl font-bold text-neutral-100 mb-4 md:mb-6">Calendrier des courses</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
        {races.map((race) => (
          <div 
            key={race.id} 
            className="race-card bg-neutral-800 rounded-xl overflow-hidden shadow-lg border border-neutral-700 hover:shadow-xl hover:border-neutral-600 transition-all duration-300 cursor-pointer"
            onClick={() => handleRaceClick(race)}
          >
            <div className="race-image-container relative">
              <img 
                src={getImageSrc(race)} 
                alt={race.circuit}
                className="w-full h-32 md:h-40 object-cover"
              />
              <div className="absolute top-2 right-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(race.status)}`}>
                  {getStatusText(race.status)}
                </span>
              </div>
            </div>
            
            <div className="race-info p-3 md:p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-base md:text-lg font-semibold text-neutral-100">
                  {race.circuit}
                </h3>
                {race.raceNumber && (
                  <span className="px-2 py-1 bg-blue-600 text-blue-100 rounded text-xs font-bold">
                    #{race.raceNumber}
                  </span>
                )}
              </div>
              
              <div className="race-details space-y-1 md:space-y-2 text-xs md:text-sm">
                <div className="flex items-center text-neutral-300">
                  <svg className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2 text-neutral-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {race.location}
                </div>
                
                <div className="flex items-center text-neutral-300">
                  <svg className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2 text-neutral-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {formatDate(race.date)}
                </div>
                
                <div className="flex items-center text-neutral-300">
                  <svg className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2 text-neutral-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {race.time}
                </div>
                
                <div className="flex items-center text-neutral-300">
                  <svg className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2 text-neutral-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  {race.duration} min
                </div>
              </div>
              
              {/* Winner display for ended races */}
              {race.status === 'ended' && race.winner && (
                <div className="mt-3 pt-3 border-t border-neutral-600">
                  <div className="flex items-center text-yellow-400">
                    <svg className="w-4 h-4 mr-2 text-yellow-500 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2L15.09 8.26L22 9L17 13.14L18.18 21L12 17.77L5.82 21L7 13.14L2 9L8.91 8.26L12 2Z" />
                    </svg>
                    <span className="text-xs md:text-sm font-semibold">
                      Vainqueur : {race.winner}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendar;