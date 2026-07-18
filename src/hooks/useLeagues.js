import { useState, useEffect, useCallback } from 'react';
import { 
  getLeagues, 
  getFeaturedDriver, 
  getRecentRaces, 
  getUpcomingRaces, 
  getQuickStats,
  getLeagueStandings 
} from '../services/mockData';

/**
 * Custom hook for managing league data and homepage content.
 * Provides centralized data fetching, caching, and state management
 * for leagues, races, drivers, and statistics.
 * 
 * @param {Object} options - Configuration options
 * @param {boolean} options.autoRefresh - Enable auto-refresh (default: false)
 * @param {number} options.refreshInterval - Refresh interval in ms (default: 60000)
 * @param {boolean} options.enableCache - Enable response caching (default: true)
 * @param {number} options.cacheTimeout - Cache timeout in ms (default: 300000)
 * 
 * @returns {Object} League data, loading states, and utility functions
 */
export const useLeagues = (options = {}) => {
  const {
    autoRefresh = false,
    refreshInterval = 60000, // 1 minute
    enableCache = true,
    cacheTimeout = 300000    // 5 minutes
  } = options;

  // Loading states
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);

  // Data states
  const [leagues, setLeagues] = useState([]);
  const [featuredDriver, setFeaturedDriver] = useState(null);
  const [recentRaces, setRecentRaces] = useState([]);
  const [upcomingRaces, setUpcomingRaces] = useState([]);
  const [quickStats, setQuickStats] = useState(null);
  const [standings, setStandings] = useState({});

  // Cache management
  const [cache, setCache] = useState(new Map());

  // Get cached data or fetch new data
  const getCachedData = useCallback(async (key, fetchFunction, ...args) => {
    if (!enableCache) {
      return await fetchFunction(...args);
    }

    const cached = cache.get(key);
    const now = Date.now();
    
    if (cached && (now - cached.timestamp < cacheTimeout)) {
      return cached.data;
    }

    const data = await fetchFunction(...args);
    setCache(prev => new Map(prev).set(key, {
      data,
      timestamp: now
    }));

    return data;
  }, [cache, enableCache, cacheTimeout]);

  // Clear cache
  const clearCache = useCallback(() => {
    setCache(new Map());
  }, []);

  // Fetch all homepage data
  const fetchData = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      setError(null);

      // Fetch data in parallel for better performance
      const [
        leaguesData,
        featuredDriverData,
        recentRacesData,
        upcomingRacesData,
        statsData
      ] = await Promise.all([
        getCachedData('leagues', getLeagues),
        getCachedData('featuredDriver', getFeaturedDriver),
        getCachedData('recentRaces', getRecentRaces, 3),
        getCachedData('upcomingRaces', getUpcomingRaces, 2),
        getCachedData('quickStats', getQuickStats)
      ]);

      // Fetch standings for active leagues
      const activeLeagues = leaguesData.filter(league => league.status === 'active');
      const standingsPromises = activeLeagues.map(league =>
        getCachedData(`standings-${league.id}`, getLeagueStandings, league.id, 3)
          .then(data => ({ leagueId: league.id, data }))
      );

      const standingsResults = await Promise.all(standingsPromises);
      const standingsMap = standingsResults.reduce((acc, { leagueId, data }) => {
        acc[leagueId] = data;
        return acc;
      }, {});

      // Update state
      setLeagues(leaguesData);
      setFeaturedDriver(featuredDriverData);
      setRecentRaces(recentRacesData);
      setUpcomingRaces(upcomingRacesData);
      setQuickStats(statsData);
      setStandings(standingsMap);
      setLastUpdate(new Date());

    } catch (err) {
      console.error('Error fetching homepage data:', err);
      setError(err.message || 'Failed to load data');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [getCachedData]);

  // Refresh data manually
  const refreshData = useCallback(() => {
    fetchData(true);
  }, [fetchData]);

  // Get leagues by status
  const getLeaguesByStatus = useCallback((status) => {
    return leagues.filter(league => league.status === status);
  }, [leagues]);

  // Get league by ID
  const getLeagueById = useCallback((leagueId) => {
    return leagues.find(league => league.id === leagueId);
  }, [leagues]);

  // Get sorted leagues (chronological: past → present → future)
  const getSortedLeagues = useCallback(() => {
    const statusOrder = { completed: 1, active: 2, upcoming: 3 };
    
    return [...leagues].sort((a, b) => {
      // First sort by status
      const statusDiff = statusOrder[a.status] - statusOrder[b.status];
      if (statusDiff !== 0) return statusDiff;
      
      // Then by start date within same status
      return new Date(a.startDate) - new Date(b.startDate);
    });
  }, [leagues]);

  // Get league statistics
  const getLeagueStats = useCallback((leagueId) => {
    const league = getLeagueById(leagueId);
    const leagueStandings = standings[leagueId] || [];
    
    if (!league) return null;

    return {
      ...league,
      standings: leagueStandings,
      isActive: league.status === 'active',
      isUpcoming: league.status === 'upcoming',
      isCompleted: league.status === 'completed',
      daysUntilStart: league.status === 'upcoming' 
        ? Math.ceil((new Date(league.startDate) - new Date()) / (1000 * 60 * 60 * 24))
        : null,
      progressPercentage: league.status === 'active' && league.currentRound
        ? Math.round((league.currentRound / league.races) * 100)
        : null
    };
  }, [getLeagueById, standings]);

  // Initial data fetch
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Auto-refresh setup
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      fetchData(true);
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [autoRefresh, refreshInterval, fetchData]);

  // Data validation helpers
  const isDataStale = useCallback(() => {
    if (!lastUpdate) return true;
    return Date.now() - lastUpdate.getTime() > cacheTimeout;
  }, [lastUpdate, cacheTimeout]);

  const hasValidData = useCallback(() => {
    return leagues.length > 0 && quickStats !== null;
  }, [leagues, quickStats]);

  // Search and filter functions
  const searchLeagues = useCallback((query) => {
    if (!query) return leagues;
    
    const normalizedQuery = query.toLowerCase();
    return leagues.filter(league => 
      league.name.toLowerCase().includes(normalizedQuery) ||
      league.car.toLowerCase().includes(normalizedQuery) ||
      league.season.toLowerCase().includes(normalizedQuery)
    );
  }, [leagues]);

  const filterLeaguesByCategory = useCallback((category) => {
    if (!category) return leagues;
    
    return leagues.filter(league => {
      const carCategory = league.car.toLowerCase();
      const categoryLower = category.toLowerCase();
      
      // Map categories to car types
      const categoryMap = {
        'formula': ['formula', 'f1', 'indycar'],
        'gt': ['gt3', 'gt4', 'gte'],
        'prototype': ['lmp1', 'lmp2', 'dpi'],
        'touring': ['tcr', 'touring'],
        'stock': ['nascar', 'stock']
      };
      
      return categoryMap[categoryLower]?.some(type => carCategory.includes(type)) || false;
    });
  }, [leagues]);

  return {
    // Data
    leagues,
    featuredDriver,
    recentRaces,
    upcomingRaces,
    quickStats,
    standings,
    
    // Loading states
    isLoading,
    isRefreshing,
    error,
    lastUpdate,
    
    // Utility functions
    refreshData,
    clearCache,
    
    // League queries
    getLeaguesByStatus,
    getLeagueById,
    getSortedLeagues,
    getLeagueStats,
    
    // Search and filter
    searchLeagues,
    filterLeaguesByCategory,
    
    // Data validation
    isDataStale,
    hasValidData,
    
    // Computed values
    activeLeagues: getLeaguesByStatus('active'),
    upcomingLeagues: getLeaguesByStatus('upcoming'),
    completedLeagues: getLeaguesByStatus('completed'),
    sortedLeagues: getSortedLeagues(),
    
    // Statistics
    totalLeagues: leagues.length,
    totalActiveDrivers: quickStats?.totalDrivers || 0,
    driversOnline: quickStats?.onlineNow || 0,
    racesThisWeek: quickStats?.racesThisWeek || 0,
    
    // Error handling
    retry: () => fetchData(),
    hasError: !!error,
    
    // Cache management
    cacheSize: cache.size,
    cacheKeys: Array.from(cache.keys())
  };
};