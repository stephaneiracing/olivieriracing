import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * Custom hook for carousel functionality with auto-scroll, manual navigation,
 * and pause-on-hover behavior optimized for racing league displays.
 * 
 * @param {Array} items - Array of items to display in carousel
 * @param {Object} options - Configuration options
 * @param {number} options.autoScrollInterval - Auto-scroll interval in ms (default: 5000)
 * @param {boolean} options.autoScroll - Enable auto-scroll (default: true)
 * @param {boolean} options.loop - Enable looping (default: true)
 * @param {boolean} options.pauseOnHover - Pause auto-scroll on hover (default: true)
 * @param {number} options.itemsPerView - Items visible at once (default: 1)
 * @param {number} options.itemsToScroll - Items to scroll per action (default: 1)
 * 
 * @returns {Object} Carousel state and controls
 */
export const useCarousel = (items = [], options = {}) => {
  const {
    autoScrollInterval = 5000,
    autoScroll = true,
    loop = true,
    pauseOnHover = true,
    itemsPerView = 1,
    itemsToScroll = 1,
    initialIndex = 0
  } = options;

  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isPlaying, setIsPlaying] = useState(autoScroll);
  const [isHovered, setIsHovered] = useState(false);
  const [direction, setDirection] = useState('next'); // 'next' or 'prev'
  
  const intervalRef = useRef(null);
  const containerRef = useRef(null);

  // Calculate total slides considering items per view
  const totalSlides = Math.max(0, items.length - itemsPerView + 1);
  const maxIndex = loop ? items.length - 1 : totalSlides - 1;

  // Clear existing interval
  const clearAutoScroll = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Start auto-scroll interval
  const startAutoScroll = useCallback(() => {
    if (!autoScroll || items.length <= itemsPerView) return;
    
    clearAutoScroll();
    intervalRef.current = setInterval(() => {
      setCurrentIndex(prevIndex => {
        if (loop) {
          return (prevIndex + itemsToScroll) % items.length;
        } else {
          return prevIndex + itemsToScroll >= totalSlides ? 0 : prevIndex + itemsToScroll;
        }
      });
      setDirection('next');
    }, autoScrollInterval);
  }, [autoScroll, items.length, itemsPerView, totalSlides, loop, itemsToScroll, autoScrollInterval, clearAutoScroll]);

  // Navigation functions
  const goToSlide = useCallback((index) => {
    const newIndex = Math.max(0, Math.min(index, maxIndex));
    setDirection(newIndex > currentIndex ? 'next' : 'prev');
    setCurrentIndex(newIndex);
  }, [currentIndex, maxIndex]);

  const goNext = useCallback(() => {
    if (items.length <= itemsPerView) return;
    
    setDirection('next');
    setCurrentIndex(prevIndex => {
      if (loop) {
        return (prevIndex + itemsToScroll) % items.length;
      } else {
        return prevIndex + itemsToScroll >= totalSlides ? prevIndex : prevIndex + itemsToScroll;
      }
    });
  }, [items.length, itemsPerView, loop, itemsToScroll, totalSlides]);

  const goPrev = useCallback(() => {
    if (items.length <= itemsPerView) return;
    
    setDirection('prev');
    setCurrentIndex(prevIndex => {
      if (loop) {
        return prevIndex - itemsToScroll < 0 ? items.length - itemsToScroll : prevIndex - itemsToScroll;
      } else {
        return Math.max(0, prevIndex - itemsToScroll);
      }
    });
  }, [items.length, itemsPerView, loop, itemsToScroll]);

  // Playback controls
  const play = useCallback(() => {
    setIsPlaying(true);
  }, []);

  const pause = useCallback(() => {
    setIsPlaying(false);
    clearAutoScroll();
  }, [clearAutoScroll]);

  const toggle = useCallback(() => {
    isPlaying ? pause() : play();
  }, [isPlaying, pause, play]);

  // Hover handlers
  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
    if (pauseOnHover) {
      pause();
    }
  }, [pauseOnHover, pause]);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    if (pauseOnHover && autoScroll) {
      play();
    }
  }, [pauseOnHover, autoScroll, play]);

  // Keyboard navigation
  const handleKeyDown = useCallback((event) => {
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        goPrev();
        break;
      case 'ArrowRight':
        event.preventDefault();
        goNext();
        break;
      case ' ':
        event.preventDefault();
        toggle();
        break;
      case 'Home':
        event.preventDefault();
        goToSlide(0);
        break;
      case 'End':
        event.preventDefault();
        goToSlide(maxIndex);
        break;
      default:
        break;
    }
  }, [goPrev, goNext, toggle, goToSlide, maxIndex]);

  // Setup auto-scroll based on playing state
  useEffect(() => {
    if (isPlaying && !isHovered) {
      startAutoScroll();
    } else {
      clearAutoScroll();
    }

    return () => clearAutoScroll();
  }, [isPlaying, isHovered, startAutoScroll, clearAutoScroll]);

  // Cleanup on unmount
  useEffect(() => {
    return () => clearAutoScroll();
  }, [clearAutoScroll]);

  // Reset index if items change
  useEffect(() => {
    if (currentIndex >= totalSlides && totalSlides > 0) {
      setCurrentIndex(Math.max(0, totalSlides - 1));
    }
  }, [items.length, currentIndex, totalSlides]);

  // Calculate visible items
  const getVisibleItems = useCallback(() => {
    if (items.length === 0) return [];
    
    const visible = [];
    for (let i = 0; i < itemsPerView; i++) {
      const index = (currentIndex + i) % items.length;
      visible.push({
        ...items[index],
        index: index,
        isActive: i === 0,
        slideIndex: i
      });
    }
    return visible;
  }, [items, currentIndex, itemsPerView]);

  // Progress calculation
  const progress = items.length > 0 ? ((currentIndex + 1) / items.length) * 100 : 0;

  // Navigation state
  const canGoPrev = loop || currentIndex > 0;
  const canGoNext = loop || currentIndex < totalSlides - 1;

  return {
    // State
    currentIndex,
    isPlaying,
    isHovered,
    direction,
    progress,
    
    // Calculated values
    totalSlides,
    maxIndex,
    canGoPrev,
    canGoNext,
    visibleItems: getVisibleItems(),
    
    // Navigation
    goToSlide,
    goNext,
    goPrev,
    
    // Playback controls
    play,
    pause,
    toggle,
    
    // Event handlers
    handleMouseEnter,
    handleMouseLeave,
    handleKeyDown,
    
    // Refs
    containerRef,
    
    // Configuration
    itemsPerView,
    itemsToScroll,
    
    // Utilities
    getSlideTransform: (index) => {
      const offset = (index - currentIndex) * (100 / itemsPerView);
      return `translateX(${offset}%)`;
    },
    
    // For pagination indicators
    getTotalDots: () => Math.ceil(items.length / itemsToScroll),
    getCurrentDot: () => Math.floor(currentIndex / itemsToScroll),
    
    // Accessibility
    getSlideProps: (index) => ({
      'aria-hidden': index < currentIndex || index >= currentIndex + itemsPerView,
      'aria-current': index === currentIndex ? 'true' : undefined,
      tabIndex: index === currentIndex ? 0 : -1
    }),
    
    getContainerProps: () => ({
      ref: containerRef,
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
      onKeyDown: handleKeyDown,
      role: 'region',
      'aria-label': 'League carousel',
      'aria-live': isPlaying ? 'off' : 'polite',
      tabIndex: 0
    })
  };
};