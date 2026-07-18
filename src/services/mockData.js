// Mock data service for iRacing League application
// Provides realistic racing data for development and testing

// League data with chronological ordering (past → present → future)
export const mockLeagues = [
  // Past Leagues
  {
    id: 'league-2023-gt3',
    name: 'GT3 Championship 2023',
    season: '2023 Season 1',
    status: 'completed',
    startDate: '2023-03-15',
    endDate: '2023-06-30',
    poster: '/api/placeholder/400/600',
    participants: 45,
    races: 12,
    champion: 'Lewis Hamilton',
    description: 'The ultimate GT3 racing experience featuring the worlds most prestigious tracks.',
    car: 'BMW M4 GT3',
    trackCount: 8,
    totalPoints: 300,
    strength: 3245
  },
  {
    id: 'league-2023-f1',
    name: 'Formula 1 World Championship',
    season: '2023 Season 2',
    status: 'completed',
    startDate: '2023-07-01',
    endDate: '2023-12-15',
    poster: '/api/placeholder/400/600',
    participants: 24,
    races: 22,
    champion: 'Max Verstappen',
    description: 'Experience the pinnacle of motorsport with authentic F1 cars and circuits.',
    car: 'Formula 1',
    trackCount: 15,
    totalPoints: 450,
    strength: 4890
  },
  
  // Current/Active Leagues
  {
    id: 'league-2024-endurance',
    name: 'Endurance Masters 2024',
    season: '2024 Season 1',
    status: 'active',
    startDate: '2024-01-15',
    endDate: '2024-08-20',
    poster: '/api/placeholder/400/600',
    participants: 68,
    races: 8,
    champion: null,
    description: 'Test your endurance in grueling 6-hour races across iconic circuits.',
    car: 'LMP2',
    trackCount: 6,
    totalPoints: 200,
    strength: 3678,
    currentRound: 5,
    nextRace: {
      track: 'Silverstone',
      date: '2024-07-28',
      time: '14:00 GMT'
    }
  },
  {
    id: 'league-2024-touring',
    name: 'Touring Car Championship',
    season: '2024 Season 2',
    status: 'active',
    startDate: '2024-06-01',
    endDate: '2024-12-20',
    poster: '/api/placeholder/400/600',
    participants: 52,
    races: 16,
    champion: null,
    description: 'Close wheel-to-wheel racing in powerful touring cars.',
    car: 'TCR',
    trackCount: 12,
    totalPoints: 400,
    strength: 2945,
    currentRound: 8,
    nextRace: {
      track: 'Brands Hatch',
      date: '2024-08-25',
      time: '19:00 GMT'
    }
  },
  
  // Future Leagues
  {
    id: 'league-2024-indycar',
    name: 'IndyCar Series 2024',
    season: '2024 Season 3',
    status: 'upcoming',
    startDate: '2024-09-15',
    endDate: '2025-02-28',
    poster: '/api/placeholder/400/600',
    participants: 33,
    races: 17,
    champion: null,
    description: 'Experience the speed and precision of American open-wheel racing.',
    car: 'IndyCar',
    trackCount: 14,
    totalPoints: 350,
    strength: 0,
    registrationOpen: true,
    registrationDeadline: '2024-09-01'
  },
  {
    id: 'league-2025-gt4',
    name: 'GT4 European Championship',
    season: '2025 Season 1',
    status: 'upcoming',
    startDate: '2025-03-01',
    endDate: '2025-08-15',
    poster: '/api/placeholder/400/600',
    participants: 0,
    races: 14,
    champion: null,
    description: 'The gateway to GT racing with balanced competition and exciting battles.',
    car: 'BMW M4 GT4',
    trackCount: 10,
    totalPoints: 280,
    strength: 0,
    registrationOpen: false,
    registrationOpensDate: '2024-12-01'
  }
];

// Driver profiles with realistic iRacing data
export const mockDrivers = [
  {
    id: 'driver-1',
    name: 'Lewis Hamilton',
    country: 'United Kingdom',
    avatar: '/api/placeholder/80/80',
    iRating: 4247,
    safetyRating: 'A',
    safetyRatingNumeric: 4.85,
    wins: 23,
    podiums: 67,
    poles: 18,
    fastestLaps: 31,
    championships: 2,
    totalRaces: 156,
    avgFinish: 3.2,
    incidentsPerRace: 0.8,
    specializations: ['Formula 1', 'GT3'],
    achievements: [
      'GT3 Championship 2023 Winner',
      'Most Wins in Single Season (12)',
      'Pole Position Master (18 poles)'
    ]
  },
  {
    id: 'driver-2',
    name: 'Max Verstappen',
    country: 'Netherlands',
    avatar: '/api/placeholder/80/80',
    iRating: 4521,
    safetyRating: 'A',
    safetyRatingNumeric: 4.92,
    wins: 19,
    podiums: 52,
    poles: 15,
    fastestLaps: 28,
    championships: 1,
    totalRaces: 134,
    avgFinish: 2.8,
    incidentsPerRace: 0.6,
    specializations: ['Formula 1', 'LMP2'],
    achievements: [
      'F1 World Championship 2023',
      'Fastest Driver Award',
      'Cleanest Driver (0.6 incidents/race)'
    ]
  },
  {
    id: 'driver-3',
    name: 'Emma Rodriguez',
    country: 'Spain',
    avatar: '/api/placeholder/80/80',
    iRating: 3876,
    safetyRating: 'B',
    safetyRatingNumeric: 3.67,
    wins: 8,
    podiums: 29,
    poles: 6,
    fastestLaps: 12,
    championships: 0,
    totalRaces: 89,
    avgFinish: 5.1,
    incidentsPerRace: 1.2,
    specializations: ['TCR', 'GT4'],
    achievements: [
      'Rookie of the Year 2023',
      'Most Improved Driver',
      'Rising Star Award'
    ]
  }
];

// Recent race results
export const mockRaceResults = [
  {
    id: 'race-1',
    leagueId: 'league-2024-endurance',
    trackName: 'Le Mans',
    trackConfig: '24 Heures du Mans',
    raceDate: '2024-08-15',
    raceType: 'Endurance',
    duration: '6 hours',
    weather: 'Clear',
    strengthOfField: 3678,
    participants: 68,
    results: [
      { position: 1, driverId: 'driver-2', name: 'Max Verstappen', car: 'Porsche 963', time: '6:12:45.123', gap: '-', fastestLap: true, incidents: 0 },
      { position: 2, driverId: 'driver-1', name: 'Lewis Hamilton', car: 'Cadillac V-Series.R', time: '6:12:52.456', gap: '+7.333', fastestLap: false, incidents: 1 },
      { position: 3, driverId: 'driver-3', name: 'Emma Rodriguez', car: 'BMW M Hybrid V8', time: '6:13:15.789', gap: '+30.666', fastestLap: false, incidents: 0 }
    ]
  },
  {
    id: 'race-2',
    leagueId: 'league-2024-touring',
    trackName: 'Monza',
    trackConfig: 'Grand Prix',
    raceDate: '2024-08-18',
    raceType: 'Sprint',
    duration: '45 minutes',
    weather: 'Partly Cloudy',
    strengthOfField: 2945,
    participants: 52,
    results: [
      { position: 1, driverId: 'driver-3', name: 'Emma Rodriguez', car: 'Hyundai Elantra N TC', time: '45:23.567', gap: '-', fastestLap: true, incidents: 2 },
      { position: 2, driverId: 'driver-1', name: 'Lewis Hamilton', car: 'Honda Civic Type R FL5 TCR', time: '45:24.123', gap: '+0.556', fastestLap: false, incidents: 0 },
      { position: 3, driverId: 'driver-2', name: 'Max Verstappen', car: 'Audi RS 3 LMS', time: '45:25.890', gap: '+2.323', fastestLap: false, incidents: 1 }
    ]
  }
];

// Quick stats for homepage
export const mockStats = {
  activeLeagues: mockLeagues.filter(league => league.status === 'active').length,
  totalDrivers: 1247,
  onlineNow: 89,
  racesThisWeek: 24,
  totalRaces: 3456,
  avgParticipation: 42,
  topIRating: Math.max(...mockDrivers.map(d => d.iRating)),
  activeSeries: ['GT3', 'Formula 1', 'LMP2', 'TCR', 'GT4', 'IndyCar']
};

// Featured upcoming races
export const mockUpcomingRaces = [
  {
    id: 'upcoming-1',
    leagueId: 'league-2024-endurance',
    trackName: 'Spa-Francorchamps',
    trackConfig: '24 Heures de Spa',
    date: '2024-08-28',
    time: '14:00 GMT',
    duration: '6 hours',
    expectedParticipants: 72,
    registrationOpen: true,
    registrationDeadline: '2024-08-26 23:59',
    weather: 'Variable',
    trackLength: '7.004 km',
    description: 'The legendary Spa-Francorchamps hosts our next endurance challenge.'
  },
  {
    id: 'upcoming-2',
    leagueId: 'league-2024-touring',
    trackName: 'Brands Hatch',
    trackConfig: 'Grand Prix',
    date: '2024-08-25',
    time: '19:00 GMT',
    duration: '50 minutes',
    expectedParticipants: 48,
    registrationOpen: true,
    registrationDeadline: '2024-08-24 23:59',
    weather: 'Clear',
    trackLength: '3.908 km',
    description: 'Fast and flowing Brands Hatch provides the perfect touring car battleground.'
  }
];

// Championship standings (current season leaders)
export const mockStandings = [
  {
    leagueId: 'league-2024-endurance',
    standings: [
      { position: 1, driverId: 'driver-2', name: 'Max Verstappen', points: 145, wins: 3, podiums: 4, races: 4 },
      { position: 2, driverId: 'driver-1', name: 'Lewis Hamilton', points: 132, wins: 1, podiums: 4, races: 4 },
      { position: 3, driverId: 'driver-3', name: 'Emma Rodriguez', points: 89, wins: 0, podiums: 2, races: 4 }
    ]
  },
  {
    leagueId: 'league-2024-touring',
    standings: [
      { position: 1, driverId: 'driver-3', name: 'Emma Rodriguez', points: 198, wins: 4, podiums: 6, races: 8 },
      { position: 2, driverId: 'driver-1', name: 'Lewis Hamilton', points: 186, wins: 3, podiums: 7, races: 8 },
      { position: 3, driverId: 'driver-2', name: 'Max Verstappen', points: 174, wins: 1, podiums: 5, races: 8 }
    ]
  }
];

// API simulation functions
export const getLeagues = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockLeagues), 100);
  });
};

export const getDriverById = (driverId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const driver = mockDrivers.find(d => d.id === driverId);
      resolve(driver);
    }, 50);
  });
};

export const getFeaturedDriver = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Return driver with most recent achievement
      const featured = mockDrivers[0]; // Lewis Hamilton for demo
      resolve(featured);
    }, 50);
  });
};

export const getRecentRaces = (limit = 3) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const recent = mockRaceResults
        .sort((a, b) => new Date(b.raceDate) - new Date(a.raceDate))
        .slice(0, limit);
      resolve(recent);
    }, 100);
  });
};

export const getUpcomingRaces = (limit = 2) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const upcoming = mockUpcomingRaces
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(0, limit);
      resolve(upcoming);
    }, 100);
  });
};

export const getQuickStats = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockStats), 50);
  });
};

export const getLeagueStandings = (leagueId, limit = 3) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const standings = mockStandings.find(s => s.leagueId === leagueId);
      if (standings) {
        resolve(standings.standings.slice(0, limit));
      } else {
        resolve([]);
      }
    }, 100);
  });
};

// Utility functions for data formatting
export const formatLapTime = (timeString) => {
  // Convert time string to formatted lap time
  if (!timeString) return '--:--.---';
  
  const [hours, minutes, seconds] = timeString.split(':');
  if (hours && parseInt(hours) > 0) {
    return timeString; // Keep full format for endurance races
  } else {
    return `${minutes}:${seconds}`; // Short format for sprints
  }
};

export const formatGap = (gap) => {
  if (!gap || gap === '-') return '-';
  return gap.startsWith('+') ? gap : `+${gap}`;
};

export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

export const formatDateTime = (dateString, timeString) => {
  const date = new Date(`${dateString}T${timeString}`);
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short'
  });
};

export const getIRatingColor = (iRating) => {
  if (iRating >= 6000) return 'var(--color-accent-purple)';
  if (iRating >= 4000) return 'var(--color-accent-gold)';
  if (iRating >= 2000) return 'var(--color-accent-electric)';
  return 'var(--text-secondary)';
};

export const getSafetyRatingClass = (rating) => {
  return `safety-rating--${rating.toLowerCase()}`;
};