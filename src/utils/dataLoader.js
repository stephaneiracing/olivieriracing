// Utility functions to load data from the new architecture
import leaguesIndex from '../data/leagues.json';

// Import all league metadata
import brazilianLeague from '../data/brazilianstockcarcup-2024/ligue.json';
import gt3League from '../data/supercarscup-2024/ligue.json';
import enduranceLeague from '../data/tractioncup-2025/ligue.json';

// Import pilots data
import brazilianPilots from '../data/brazilianstockcarcup-2024/pilotes.json';
import gt3Pilots from '../data/supercarscup-2024/pilotes.json';
import endurancePilots from '../data/tractioncup-2025/pilotes.json';

// Import pilots details data
import endurancePilotsDetails from '../data/tractioncup-2025/pilotes_details.json';

// Import rewards data
import tractionManche1Recompenses from '../data/tractioncup-2025/manche1_recompenses.json';
import tractionManche2Recompenses from '../data/tractioncup-2025/manche2_recompenses.json';
import tractionManche3Recompenses from '../data/tractioncup-2025/manche3_recompenses.json';
import tractionManche4Recompenses from '../data/tractioncup-2025/manche4_recompenses.json';
import tractionManche5Recompenses from '../data/tractioncup-2025/manche5_recompenses.json';
import tractionManche6Recompenses from '../data/tractioncup-2025/manche6_recompenses.json';
import tractionManche7Recompenses from '../data/tractioncup-2025/manche7_recompenses.json';
import tractionManche8Recompenses from '../data/tractioncup-2025/manche8_recompenses.json';
import tractionManche9Recompenses from '../data/tractioncup-2025/manche9_recompenses.json';
import tractionManche10Recompenses from '../data/tractioncup-2025/manche10_recompenses.json';

// Import all race data for all leagues
import brazilianManche1 from '../data/brazilianstockcarcup-2024/manche1.json';
import brazilianManche2 from '../data/brazilianstockcarcup-2024/manche2.json';
import brazilianManche3 from '../data/brazilianstockcarcup-2024/manche3.json';
import brazilianManche4 from '../data/brazilianstockcarcup-2024/manche4.json';

import supercarsManche1 from '../data/supercarscup-2024/manche1.json';
import supercarsManche2 from '../data/supercarscup-2024/manche2.json';
import supercarsManche3 from '../data/supercarscup-2024/manche3.json';
import supercarsManche4 from '../data/supercarscup-2024/manche4.json';

import tractionManche1 from '../data/tractioncup-2025/manche1.json';
import tractionManche2 from '../data/tractioncup-2025/manche2.json';
import tractionManche3 from '../data/tractioncup-2025/manche3.json';
import tractionManche4 from '../data/tractioncup-2025/manche4.json';
import tractionManche5 from '../data/tractioncup-2025/manche5.json';
import tractionManche6 from '../data/tractioncup-2025/manche6.json';
import tractionManche7 from '../data/tractioncup-2025/manche7.json';
import tractionManche8 from '../data/tractioncup-2025/manche8.json';
import tractionManche9 from '../data/tractioncup-2025/manche9.json';
import tractionManche10 from '../data/tractioncup-2025/manche10.json';
import tractionManche11 from '../data/tractioncup-2025/manche11.json';

// Import race results (only when they exist)
import tractionManche1Results from '../data/tractioncup-2025/manche1_results.json';
import tractionManche2Results from '../data/tractioncup-2025/manche2_results.json';
import tractionManche3Results from '../data/tractioncup-2025/manche3_results.json';
import tractionManche4Results from '../data/tractioncup-2025/manche4_results.json';
import tractionManche5Results from '../data/tractioncup-2025/manche5_results.json';
import tractionManche6Results from '../data/tractioncup-2025/manche6_results.json';
import tractionManche7Results from '../data/tractioncup-2025/manche7_results.json';
import tractionManche8Results from '../data/tractioncup-2025/manche8_results.json';
import tractionManche9Results from '../data/tractioncup-2025/manche9_results.json';
import tractionManche10Results from '../data/tractioncup-2025/manche10_results.json';
import tractionManche11Results from '../data/tractioncup-2025/manche11_results.json';

// Import race penalties (only when they exist)
import tractionManche1Penalties from '../data/tractioncup-2025/manche1_penalties.json';
import tractionManche2Penalties from '../data/tractioncup-2025/manche2_penalties.json';
import tractionManche3Penalties from '../data/tractioncup-2025/manche3_penalties.json';
import tractionManche4Penalties from '../data/tractioncup-2025/manche4_penalties.json';
import tractionManche5Penalties from '../data/tractioncup-2025/manche5_penalties.json';
import tractionManche9Penalties from '../data/tractioncup-2025/manche9_penalties.json';

// Import race tutorials (Briefing Lucas)
import tractionManche1Tutos from '../data/tractioncup-2025/manche1_tutos.json';
import tractionManche2Tutos from '../data/tractioncup-2025/manche2_tutos.json';
import tractionManche3Tutos from '../data/tractioncup-2025/manche3_tutos.json';
import tractionManche4Tutos from '../data/tractioncup-2025/manche4_tutos.json';
import tractionManche5Tutos from '../data/tractioncup-2025/manche5_tutos.json';
import tractionManche6Tutos from '../data/tractioncup-2025/manche6_tutos.json';
import tractionManche7Tutos from '../data/tractioncup-2025/manche7_tutos.json';
import tractionManche8Tutos from '../data/tractioncup-2025/manche8_tutos.json';
import tractionManche9Tutos from '../data/tractioncup-2025/manche9_tutos.json';
import tractionManche10Tutos from '../data/tractioncup-2025/manche10_tutos.json';

// Import general classification and penalties
import tractionGeneral from '../data/tractioncup-2025/general.json';
import tractionPenalties from '../data/tractioncup-2025/penalties.json';

// Import debriefs
import tractionDebriefs from '../data/tractioncup-2025/debriefs.json';

// League metadata mapping
const leagueMetadata = {
  'brazilianstockcarcup-2024': { ...brazilianLeague, id: 1 },
  'supercarscup-2024': { ...gt3League, id: 2 },
  'tractioncup-2025': { ...enduranceLeague, id: 3 }
};

// Pilots data mapping
const pilotsData = {
  'brazilianstockcarcup-2024': brazilianPilots,
  'supercarscup-2024': gt3Pilots,
  'tractioncup-2025': endurancePilots
};

// Pilots details data mapping
const pilotsDetailsData = {
  'tractioncup-2025': endurancePilotsDetails
};

// Races data mapping
const racesData = {
  'brazilianstockcarcup-2024': [brazilianManche1, brazilianManche2, brazilianManche3, brazilianManche4],
  'supercarscup-2024': [supercarsManche1, supercarsManche2, supercarsManche3, supercarsManche4],
  'tractioncup-2025': [tractionManche1, tractionManche2, tractionManche3, tractionManche4, tractionManche5, tractionManche6, tractionManche7, tractionManche8, tractionManche9, tractionManche10, tractionManche11]
};

// Get all leagues for homepage carousel
export const getAllLeagues = () => {
  return leaguesIndex
    .sort((a, b) => a.ordre_affichage - b.ordre_affichage)
    .map(league => leagueMetadata[league.nom_unique])
    .filter(Boolean);
};

// Get league by ID
export const getLeagueById = (id) => {
  const leagues = getAllLeagues();
  return leagues.find(league => league.id === parseInt(id));
};

// Get league by unique name
export const getLeagueByName = (nomUnique) => {
  return leagueMetadata[nomUnique];
};

// Get pilots for a league
export const getPilotsByLeague = (nomUnique) => {
  return pilotsData[nomUnique] || [];
};

// Get pilot details for a league
export const getPilotDetailsByLeague = (nomUnique) => {
  return pilotsDetailsData[nomUnique] || [];
};

// Get races for a league
export const getRacesByLeague = (nomUnique) => {
  return racesData[nomUnique] || [];
};

// Transform pilot data to match existing component structure
export const transformPilotData = (pilot) => {
  const countryFlags = {
    'NL': '🇳🇱',
    'GB': '🇬🇧', 
    'MC': '🇲🇨',
    'ES': '🇪🇸',
    'US': '🇺🇸',
    'BR': '🇧🇷',
    'AU': '🇦🇺',
    'NZ': '🇳🇿',
    'FR': '🇫🇷',
    'CH': '🇨🇭',
    'BE': '🇧🇪',
    'CA': '🇨🇦'
  };

  // Extract license letter from "Class A" format
  const extractLicenseClass = (niveau) => {
    if (niveau && niveau.includes('Class ')) {
      return niveau.split('Class ')[1];
    }
    return niveau;
  };

  return {
    id: pilot.cust_id,
    name: pilot.nom,
    nationality: pilot.pays,
    nationalityFlag: countryFlags[pilot.pays_code] || '🏁',
    license: extractLicenseClass(pilot.licence_sports_car.niveau),
    irating: pilot.licence_sports_car.irating,
    safetyrating: pilot.licence_sports_car.safety_rating,
    avatar: pilot.avatar
  };
};

// Race results data mapping
const raceResultsData = {
  'tractioncup-2025': {
    'manche1': tractionManche1Results,
    'manche2': tractionManche2Results,
    'manche3': tractionManche3Results,
    'manche4': tractionManche4Results,
    'manche5': tractionManche5Results,
    'manche6': tractionManche6Results,
    'manche7': tractionManche7Results,
    'manche8': tractionManche8Results,
    'manche9': tractionManche9Results,
    'manche10': tractionManche10Results,
    'manche11': tractionManche11Results
  }
};

// Race penalties data mapping
const racePenaltiesData = {
  'tractioncup-2025': {
    'manche1': tractionManche1Penalties,
    'manche2': tractionManche2Penalties,
    'manche3': tractionManche3Penalties,
    'manche4': tractionManche4Penalties,
    'manche5': tractionManche5Penalties,
    'manche9': tractionManche9Penalties
  }
};

// General classification data mapping
const generalData = {
  'tractioncup-2025': tractionGeneral
};

// Penalties data mapping
const penaltiesData = {
  'tractioncup-2025': tractionPenalties
};

// Debriefs data mapping
const debriefsData = {
  'tractioncup-2025': tractionDebriefs
};

// Race tutorials data mapping (Briefing Lucas)
const raceTutorialsData = {
  'tractioncup-2025': {
    'manche1': tractionManche1Tutos,
    'manche2': tractionManche2Tutos,
    'manche3': tractionManche3Tutos,
    'manche4': tractionManche4Tutos,
    'manche5': tractionManche5Tutos,
    'manche6': tractionManche6Tutos,
    'manche7': tractionManche7Tutos,
    'manche8': tractionManche8Tutos,
    'manche9': tractionManche9Tutos,
    'manche10': tractionManche10Tutos
  }
};

// Get race results for a specific race in a league
export const getRaceResultsByLeagueAndRace = (nomUnique, raceId) => {
  try {
    // Check if the specific race results exist for this league and race
    const leagueResults = raceResultsData[nomUnique];
    if (!leagueResults || !leagueResults[raceId]) {
      return null; // Return null if no results file exists for this race
    }
    
    const results = leagueResults[raceId];
    
    // Check if results are empty (no race data or empty arrays)
    if (!results || (!results.qualif?.length && !results.race?.length)) {
      return null; // Return null if race is not finished yet
    }
    
    return results;
  } catch (error) {
    console.error(`Failed to load results for ${nomUnique}/${raceId}:`, error);
    return null;
  }
};

// Get general classification for a league
export const getGeneralClassification = (nomUnique) => {
  return generalData[nomUnique] || [];
};

// Get penalties for a league
export const getPenaltiesByLeague = (nomUnique) => {
  return penaltiesData[nomUnique] || [];
};

// Get race penalties for a specific race in a league
export const getRacePenalties = (nomUnique, raceId) => {
  try {
    return racePenaltiesData[nomUnique]?.[raceId] || [];
  } catch (error) {
    console.error(`Failed to load race penalties for ${nomUnique}/${raceId}:`, error);
    return [];
  }
};

// Get race tutorials for a specific race in a league (Briefing Lucas)
export const getRaceTutorials = (nomUnique, raceId) => {
  try {
    return raceTutorialsData[nomUnique]?.[raceId] || [];
  } catch (error) {
    console.error(`Failed to load race tutorials for ${nomUnique}/${raceId}:`, error);
    return [];
  }
};

// Get debriefs for a league
export const getDebriefsByLeague = (nomUnique) => {
  return debriefsData[nomUnique] || [];
};

// Rewards data mapping
const rewardsData = {
  'tractioncup-2025': {
    'manche1': tractionManche1Recompenses,
    'manche2': tractionManche2Recompenses,
    'manche3': tractionManche3Recompenses,
    'manche4': tractionManche4Recompenses,
    'manche5': tractionManche5Recompenses,
    'manche6': tractionManche6Recompenses,
    'manche7': tractionManche7Recompenses,
    'manche8': tractionManche8Recompenses,
    'manche9': tractionManche9Recompenses,
    'manche10': tractionManche10Recompenses
  }
};

// Get rewards for a specific race in a league
export const getRaceRewards = (nomUnique, raceId) => {
  try {
    return rewardsData[nomUnique]?.[raceId] || null;
  } catch (error) {
    console.error(`Failed to load race rewards for ${nomUnique}/${raceId}:`, error);
    return null;
  }
};

const dataLoader = {
  getAllLeagues,
  getLeagueById,
  getLeagueByName,
  getPilotsByLeague,
  getPilotDetailsByLeague,
  getRacesByLeague,
  getRaceResultsByLeagueAndRace,
  getGeneralClassification,
  getPenaltiesByLeague,
  getRacePenalties,
  getRaceTutorials,
  getDebriefsByLeague,
  getRaceRewards,
  transformPilotData
};

export default dataLoader;