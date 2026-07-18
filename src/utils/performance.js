// Performance utilities for mobile optimization

// Debounce function for expensive operations
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Check if device is mobile
export const isMobile = () => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

// Check if device has limited resources
export const isLowEndDevice = () => {
  // Check for indicators of low-end devices
  const ram = navigator.deviceMemory || 4; // Default to 4GB if not available
  const cores = navigator.hardwareConcurrency || 4; // Default to 4 cores
  const connection = navigator.connection;
  
  return (
    ram <= 2 || // Less than 2GB RAM
    cores <= 2 || // 2 or fewer CPU cores
    (connection && (connection.saveData || connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g'))
  );
};

// Optimize images for mobile
export const getOptimizedImageUrl = (url, isMobile = false) => {
  if (typeof url !== 'string') return url;
  
  // If it's an Unsplash URL, add mobile optimizations
  if (url.includes('unsplash.com')) {
    const params = isMobile ? '?w=400&h=300&fit=crop&auto=format,compress&q=75' : '?w=600&h=400&fit=crop&auto=format&q=85';
    return url.includes('?') ? `${url}&${params.substring(1)}` : `${url}${params}`;
  }
  
  return url;
};

// Preload critical resources
export const preloadCriticalResources = () => {
  // Preload fonts
  const fonts = [
    'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap',
    'https://fonts.googleapis.com/css2?family=Cal+Sans:wght@400;500;600;700&display=swap'
  ];
  
  fonts.forEach(font => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = font;
    link.as = 'style';
    link.onload = function() {
      this.onload = null;
      this.rel = 'stylesheet';
    };
    document.head.appendChild(link);
  });
};

// Error logging for mobile debugging
export const logMobileError = (error, context = '') => {
  console.error(`[Mobile Error] ${context}:`, error);
  
  // In production, you might want to send this to an error tracking service
  if (process.env.NODE_ENV === 'production') {
    // Example: Send to error tracking service
    // errorTracker.captureException(error, { context, userAgent: navigator.userAgent });
  }
};

// Initialize performance monitoring
export const initPerformanceMonitoring = () => {
  if (typeof window === 'undefined') return;
  
  // Log device capabilities
  console.log('[Performance] Device Info:', {
    isMobile: isMobile(),
    isLowEnd: isLowEndDevice(),
    memory: navigator.deviceMemory || 'unknown',
    cores: navigator.hardwareConcurrency || 'unknown',
    connection: navigator.connection?.effectiveType || 'unknown'
  });
  
  // Monitor long tasks
  if ('PerformanceObserver' in window) {
    try {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.duration > 50) {
            console.warn('[Performance] Long task detected:', entry.duration + 'ms');
          }
        }
      });
      observer.observe({ entryTypes: ['longtask'] });
    } catch (e) {
      // PerformanceObserver might not be supported
      console.log('[Performance] PerformanceObserver not supported');
    }
  }
};