import React, { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { getAllLeagues } from '../utils/dataLoader';
import brazilianCupImage from '../assets/braziliancup.jpg';
import superCarsImage from '../assets/supercars.jpg';
import tractionCupImage from '../assets/tractioncup.jpg';

// Image mapping for leagues
const leagueImages = {
  'braziliancup.jpg': brazilianCupImage,
  'supercars.jpg': superCarsImage,
  'tractioncup.jpg': tractionCupImage
};

// Load leagues from new data structure
const mockLeaguesData = getAllLeagues().map(league => ({
  id: league.id,
  title: league.titre,
  description: league.description,
  image: leagueImages[league.image] || tractionCupImage,
  status: league.statut,
  participants: league.participants,
  season: league.season,
  startDate: league.date_debut,
  nomUnique: league.nom_unique
}));

// Sort leagues by startDate (chronological order)
const mockLeagues = [...mockLeaguesData].sort((a, b) => {
  return new Date(a.startDate) - new Date(b.startDate);
});

const LeagueCard = ({ league, className = "" }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400';
      case 'upcoming':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400';
      case 'completed':
        return 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400';
      default:
        return 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400';
    }
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  return (
    <div className={`league-card ${(league.status === 'active' || league.status === 'completed') ? 'cursor-pointer hover:scale-[1.02]' : 'cursor-not-allowed opacity-75'} ${className}`}>
      <div className="relative">
        {!imageLoaded && (
          <div className="league-card-image bg-neutral-700 animate-pulse flex items-center justify-center">
            <div className="text-neutral-400">Loading...</div>
          </div>
        )}
        
        {imageError ? (
          <div className="league-card-image bg-neutral-800 flex items-center justify-center">
            <div className="text-center text-neutral-400">
              <div className="text-2xl mb-2">🏎️</div>
              <div className="text-sm">Image unavailable</div>
            </div>
          </div>
        ) : (
          <img 
            src={league.image} 
            alt={league.title}
            className={`league-card-image transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={handleImageLoad}
            onError={handleImageError}
            loading="lazy"
          />
        )}
      </div>
      
      <div className="league-card-content">
        <div className="flex items-center gap-2 mb-2">
          <h3 className="league-title text-lg md:text-xl">{league.title}</h3>
          <span className={`status-badge ${getStatusColor(league.status)} text-xs`}>
            {league.status.charAt(0).toUpperCase() + league.status.slice(1)}
          </span>
        </div>
        <p className="league-description">{league.description}</p>
        
        <div className="league-meta">
          <span>{league.participants} participants</span>
          <span>Season {league.season}</span>
        </div>
      </div>
    </div>
  );
};

const LeagueCarousel = () => {
  // Find the first active league index
  const getFirstActiveLeagueIndex = () => {
    const activeIndex = mockLeagues.findIndex(league => league.status === 'active');
    return activeIndex !== -1 ? activeIndex : 0;
  };

  const [currentIndex, setCurrentIndex] = useState(getFirstActiveLeagueIndex());
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Removed auto-advance carousel functionality

  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev + 1) % mockLeagues.length);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev - 1 + mockLeagues.length) % mockLeagues.length);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const goToSlide = (index) => {
    if (isTransitioning || index === currentIndex) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const getVisibleItems = () => {
    const items = [];
    const totalItems = mockLeagues.length;

    // Previous item
    const prevIndex = (currentIndex - 1 + totalItems) % totalItems;
    items.push({
      ...mockLeagues[prevIndex],
      position: 'prev',
      className: 'carousel-item side'
    });

    // Current item (center)
    items.push({
      ...mockLeagues[currentIndex],
      position: 'current',
      className: 'carousel-item center'
    });

    // Next item
    const nextIndex = (currentIndex + 1) % totalItems;
    items.push({
      ...mockLeagues[nextIndex],
      position: 'next',
      className: 'carousel-item side'
    });

    return items;
  };

  const handleLeagueClick = (league) => {
    // Allow navigation for active and completed leagues
    if (league.status === 'active' || league.status === 'completed') {
      window.location.href = `/league/${league.id}`;
    }
  };

  return (
    <div className="carousel-container">
      {/* Main carousel */}
      <div className="relative flex justify-center items-center h-80 md:h-96">
        {getVisibleItems().map((item, index) => (
          <div
            key={`${item.id}-${item.position}`}
            className={`${item.className} transition-all duration-500 ease-out`}
            onClick={() => handleLeagueClick(item)}
          >
            <LeagueCard league={item} />
          </div>
        ))}

        {/* Navigation buttons */}
        <button
          onClick={prevSlide}
          disabled={isTransitioning}
          className="carousel-nav prev"
          aria-label="Previous league"
        >
          <ChevronLeftIcon className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
        </button>

        <button
          onClick={nextSlide}
          disabled={isTransitioning}
          className="carousel-nav next"
          aria-label="Next league"
        >
          <ChevronRightIcon className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
        </button>
      </div>

      {/* Indicators */}
      <div className="carousel-indicators">
        {mockLeagues.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`carousel-indicator ${
              index === currentIndex ? 'active' : ''
            }`}
            aria-label={`Go to league ${index + 1}`}
          />
        ))}
      </div>

      {/* Title section */}
      <div className="text-center mt-8 md:mt-12">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-neutral-900 dark:text-neutral-100 mb-4">
          iRacing Leagues
        </h1>
        <p className="text-sm md:text-base lg:text-lg text-neutral-600 dark:text-neutral-300 max-w-2xl mx-auto px-4">
          Discover and join competitive racing leagues from around the world. 
          Experience authentic motorsport with professional drivers and realistic simulation.
        </p>
      </div>
    </div>
  );
};

export default LeagueCarousel;