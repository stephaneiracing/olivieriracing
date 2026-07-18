import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * Custom hook for touch/swipe gestures optimized for mobile carousel navigation.
 * Provides smooth touch interactions with configurable thresholds and callbacks.
 * 
 * @param {Object} callbacks - Swipe event callbacks
 * @param {Function} callbacks.onSwipeLeft - Called on left swipe
 * @param {Function} callbacks.onSwipeRight - Called on right swipe
 * @param {Function} callbacks.onSwipeUp - Called on up swipe (optional)
 * @param {Function} callbacks.onSwipeDown - Called on down swipe (optional)
 * @param {Object} options - Configuration options
 * @param {number} options.minSwipeDistance - Minimum distance for swipe (default: 50)
 * @param {number} options.maxSwipeTime - Maximum time for swipe in ms (default: 300)
 * @param {number} options.preventDefaultTouchMove - Prevent default touch behavior (default: true)
 * @param {boolean} options.trackMouse - Also track mouse events for desktop (default: false)
 * 
 * @returns {Object} Touch handlers and swipe state
 */
export const useSwipe = (callbacks = {}, options = {}) => {
  const {
    onSwipeLeft,
    onSwipeRight,
    onSwipeUp,
    onSwipeDown
  } = callbacks;

  const {
    minSwipeDistance = 50,
    maxSwipeTime = 300,
    preventDefaultTouchMove = true,
    trackMouse = false
  } = options;

  const [isSwiping, setIsSwiping] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState(null);
  const [swipeDistance, setSwipeDistance] = useState(0);
  
  const touchRef = useRef(null);
  const startPoint = useRef({ x: 0, y: 0, time: 0 });
  const currentPoint = useRef({ x: 0, y: 0 });

  // Reset swipe state
  const resetSwipe = useCallback(() => {
    setIsSwiping(false);
    setSwipeDirection(null);
    setSwipeDistance(0);
    startPoint.current = { x: 0, y: 0, time: 0 };
    currentPoint.current = { x: 0, y: 0 };
  }, []);

  // Calculate swipe direction and distance
  const calculateSwipe = useCallback((startX, startY, endX, endY) => {
    const deltaX = endX - startX;
    const deltaY = endY - startY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    
    // Determine primary direction
    const absX = Math.abs(deltaX);
    const absY = Math.abs(deltaY);
    
    let direction = null;
    if (absX > absY) {
      // Horizontal swipe
      direction = deltaX > 0 ? 'right' : 'left';
    } else {
      // Vertical swipe
      direction = deltaY > 0 ? 'down' : 'up';
    }
    
    return { direction, distance, deltaX, deltaY };
  }, []);

  // Handle swipe completion
  const handleSwipeEnd = useCallback((endX, endY) => {
    const startTime = startPoint.current.time;
    const endTime = Date.now();
    const swipeTime = endTime - startTime;
    
    // Check if swipe meets time requirements
    if (swipeTime > maxSwipeTime) {
      resetSwipe();
      return;
    }
    
    const { direction, distance, deltaX, deltaY } = calculateSwipe(
      startPoint.current.x,
      startPoint.current.y,
      endX,
      endY
    );
    
    // Check if swipe meets distance requirements
    if (distance < minSwipeDistance) {
      resetSwipe();
      return;
    }
    
    // Execute appropriate callback
    const swipeData = {
      direction,
      distance,
      deltaX,
      deltaY,
      duration: swipeTime,
      startPoint: { ...startPoint.current },
      endPoint: { x: endX, y: endY }
    };
    
    switch (direction) {
      case 'left':
        onSwipeLeft?.(swipeData);
        break;
      case 'right':
        onSwipeRight?.(swipeData);
        break;
      case 'up':
        onSwipeUp?.(swipeData);
        break;
      case 'down':
        onSwipeDown?.(swipeData);
        break;
      default:
        break;
    }
    
    setSwipeDirection(direction);
    setSwipeDistance(distance);
    
    // Reset after a brief delay to allow for visual feedback
    setTimeout(resetSwipe, 100);
  }, [
    maxSwipeTime,
    minSwipeDistance,
    calculateSwipe,
    onSwipeLeft,
    onSwipeRight,
    onSwipeUp,
    onSwipeDown,
    resetSwipe
  ]);

  // Touch event handlers
  const handleTouchStart = useCallback((event) => {
    const touch = event.touches[0];
    const now = Date.now();
    
    startPoint.current = {
      x: touch.clientX,
      y: touch.clientY,
      time: now
    };
    
    currentPoint.current = {
      x: touch.clientX,
      y: touch.clientY
    };
    
    setIsSwiping(true);
  }, []);

  const handleTouchMove = useCallback((event) => {
    if (!isSwiping) return;
    
    const touch = event.touches[0];
    currentPoint.current = {
      x: touch.clientX,
      y: touch.clientY
    };
    
    // Calculate current swipe distance for real-time feedback
    const { distance } = calculateSwipe(
      startPoint.current.x,
      startPoint.current.y,
      touch.clientX,
      touch.clientY
    );
    
    setSwipeDistance(distance);
    
    // Prevent default behavior if requested
    if (preventDefaultTouchMove) {
      event.preventDefault();
    }
  }, [isSwiping, calculateSwipe, preventDefaultTouchMove]);

  const handleTouchEnd = useCallback((event) => {
    if (!isSwiping) return;
    
    const touch = event.changedTouches[0];
    handleSwipeEnd(touch.clientX, touch.clientY);
  }, [isSwiping, handleSwipeEnd]);

  // Mouse event handlers (for desktop testing)
  const [isMouseDown, setIsMouseDown] = useState(false);

  const handleMouseDown = useCallback((event) => {
    if (!trackMouse) return;
    
    const now = Date.now();
    setIsMouseDown(true);
    
    startPoint.current = {
      x: event.clientX,
      y: event.clientY,
      time: now
    };
    
    currentPoint.current = {
      x: event.clientX,
      y: event.clientY
    };
    
    setIsSwiping(true);
    
    // Prevent text selection during drag
    event.preventDefault();
  }, [trackMouse]);

  const handleMouseMove = useCallback((event) => {
    if (!trackMouse || !isMouseDown || !isSwiping) return;
    
    currentPoint.current = {
      x: event.clientX,
      y: event.clientY
    };
    
    const { distance } = calculateSwipe(
      startPoint.current.x,
      startPoint.current.y,
      event.clientX,
      event.clientY
    );
    
    setSwipeDistance(distance);
  }, [trackMouse, isMouseDown, isSwiping, calculateSwipe]);

  const handleMouseUp = useCallback((event) => {
    if (!trackMouse || !isMouseDown) return;
    
    setIsMouseDown(false);
    if (isSwiping) {
      handleSwipeEnd(event.clientX, event.clientY);
    }
  }, [trackMouse, isMouseDown, isSwiping, handleSwipeEnd]);

  // Global mouse event listeners for tracking outside element
  useEffect(() => {
    if (trackMouse && isMouseDown) {
      const handleGlobalMouseMove = (event) => handleMouseMove(event);
      const handleGlobalMouseUp = (event) => handleMouseUp(event);
      
      document.addEventListener('mousemove', handleGlobalMouseMove);
      document.addEventListener('mouseup', handleGlobalMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleGlobalMouseMove);
        document.removeEventListener('mouseup', handleGlobalMouseUp);
      };
    }
  }, [trackMouse, isMouseDown, handleMouseMove, handleMouseUp]);

  // Touch event handlers object
  const touchHandlers = {
    onTouchStart: handleTouchStart,
    onTouchMove: handleTouchMove,
    onTouchEnd: handleTouchEnd,
    ...(trackMouse && {
      onMouseDown: handleMouseDown,
      onMouseMove: handleMouseMove,
      onMouseUp: handleMouseUp
    })
  };

  // Bind to element ref
  const bindSwipe = useCallback((element) => {
    if (!element) return;
    
    touchRef.current = element;
    
    // Add passive event listeners for better performance
    element.addEventListener('touchstart', handleTouchStart, { passive: false });
    element.addEventListener('touchmove', handleTouchMove, { passive: !preventDefaultTouchMove });
    element.addEventListener('touchend', handleTouchEnd, { passive: true });
    
    if (trackMouse) {
      element.addEventListener('mousedown', handleMouseDown, { passive: false });
    }
    
    return () => {
      element.removeEventListener('touchstart', handleTouchStart);
      element.removeEventListener('touchmove', handleTouchMove);
      element.removeEventListener('touchend', handleTouchEnd);
      
      if (trackMouse) {
        element.removeEventListener('mousedown', handleMouseDown);
      }
    };
  }, [
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
    handleMouseDown,
    trackMouse,
    preventDefaultTouchMove
  ]);

  return {
    // State
    isSwiping,
    swipeDirection,
    swipeDistance,
    
    // Handlers (for direct assignment)
    touchHandlers,
    
    // Ref binding (alternative to touchHandlers)
    bindSwipe,
    
    // Utilities
    resetSwipe,
    
    // Current position (for custom drag feedback)
    getCurrentDelta: () => {
      if (!isSwiping) return { x: 0, y: 0 };
      return {
        x: currentPoint.current.x - startPoint.current.x,
        y: currentPoint.current.y - startPoint.current.y
      };
    },
    
    // Configuration
    minSwipeDistance,
    maxSwipeTime,
    
    // Element ref
    touchRef
  };
};