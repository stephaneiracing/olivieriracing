import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { getLeagueById, getRaceResultsByLeagueAndRace, getRacePenalties, getRaceTutorials, getRacesByLeague, getRaceRewards, getPilotsByLeague } from '../utils/dataLoader';
import { getTrophyIcon } from './TrophyIcons';
import PilotProfileImage from './PilotProfileImage';
import RaceCountdown from './RaceCountdown';

const RaceResults = () => {
  const { leagueId, raceId } = useParams();
  const [activeTab, setActiveTab] = useState('briefing');
  
  const league = getLeagueById(leagueId);
  const raceResults = league ? getRaceResultsByLeagueAndRace(league.nom_unique, raceId) : null;
  const racePenalties = league ? getRacePenalties(league.nom_unique, raceId) : [];
  const raceTutorials = league ? getRaceTutorials(league.nom_unique, raceId) : [];
  const races = league ? getRacesByLeague(league.nom_unique) : [];
  const currentRace = races.find(race => race.id === raceId);
  const raceRewards = league ? getRaceRewards(league.nom_unique, raceId) : null;
  const allPilots = league ? getPilotsByLeague(league.nom_unique) : [];

  if (!league) {
    return (
      <div className="p-4 md:p-6">
        <div className="text-center text-neutral-400">
          Ligue non trouvée
        </div>
      </div>
    );
  }

  const renderTropheesTab = () => {
    // Get podium pilots (top 3 from race results)
    const podiumPilots = raceResults?.race?.slice(0, 3) || [];
    
    // Get reward pilots with their car information
    const getPilotById = (custId) => {
      return allPilots.find(pilot => pilot.cust_id === custId);
    };
    
    const getPilotCar = (custId) => {
      return raceResults?.race?.find(result => result.cust_id === custId)?.car || null;
    };
    
    const piloteDuJour = raceRewards?.pilote_du_jour ? {
      ...getPilotById(raceRewards.pilote_du_jour.cust_id || raceRewards.pilote_du_jour),
      motif: raceRewards.pilote_du_jour.motif || null,
      car: getPilotCar(raceRewards.pilote_du_jour.cust_id || raceRewards.pilote_du_jour)
    } : null;
    const pilotePrometteur = raceRewards?.pilote_prometteur ? {
      ...getPilotById(raceRewards.pilote_prometteur.cust_id || raceRewards.pilote_prometteur),
      motif: raceRewards.pilote_prometteur.motif || null,
      car: getPilotCar(raceRewards.pilote_prometteur.cust_id || raceRewards.pilote_prometteur)
    } : null;

    const PodiumCard = ({ pilot, position }) => {
      if (!pilot) return <div className="w-32 h-40"></div>;
      
      return (
        <div className="flex flex-col items-center">
          <div className="bg-neutral-800 rounded-lg p-4 md:p-6 border border-neutral-700 mb-3 shadow-lg min-w-24 md:min-w-32">
            <PilotProfileImage 
              custId={pilot.cust_id} 
              piloteName={pilot.pilote} 
              size="w-12 h-12 md:w-20 md:h-20" 
              className="mx-auto mb-2 md:mb-3"
            />
            <div className="text-center">
              <div className="text-neutral-100 font-semibold text-xs md:text-base leading-tight">{pilot.pilote}</div>
              {pilot.car && (
                <div className="text-neutral-400 text-xs italic mb-1 hidden md:block">
                  {pilot.car}
                </div>
              )}
              <div className="text-neutral-400 text-xs md:text-sm">{pilot.pts || 0} pts</div>
            </div>
          </div>
        </div>
      );
    };

    const RewardCard = ({ pilot, title }) => {
      if (!pilot) return null;
      
      return (
        <div className="bg-neutral-800 rounded-lg p-4 border border-neutral-700 shadow-lg">
          <div className="text-center mb-3">
            <div className="text-neutral-300 font-semibold text-sm mb-3">{title}</div>
            <PilotProfileImage 
              custId={pilot.cust_id} 
              piloteName={pilot.nom} 
              size="w-16 h-16" 
              className="mx-auto mb-2"
            />
            <div className="text-neutral-100 font-semibold text-sm mb-1">{pilot.nom}</div>
            {pilot.car && (
              <div className="text-neutral-400 text-xs italic mb-2">
                {pilot.car}
              </div>
            )}
            {pilot.motif && (
              <div className="text-neutral-400 text-xs italic bg-neutral-700 rounded p-2 mt-2">
                "{pilot.motif}"
              </div>
            )}
          </div>
        </div>
      );
    };

    if (!raceResults?.race?.length && !piloteDuJour && !pilotePrometteur) {
      return (
        <div className="text-center text-neutral-400 py-8">
          Aucun trophée à afficher pour cette manche
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center space-y-8 py-6">
        {/* Podium Section */}
        {raceResults?.race?.length > 0 && (
          <div className="w-full">
            {/* Desktop Podium with SVG background */}
            <div className="hidden md:block relative mb-8">
              <img 
                src="/images/podium.svg" 
                alt="Podium" 
                className="w-full max-w-4xl h-96 mx-auto"
              />
              
              {/* Pilot cards positioned above podium steps */}
              <div className="absolute inset-0 flex items-start justify-center">
                <div className="flex space-x-12 mt-12 w-full max-w-4xl justify-center">
                  {/* Position 2 (left) */}
                  <div className="flex flex-col items-center" style={{ marginTop: '50px' }}>
                    <PodiumCard pilot={podiumPilots[1]} position={2} />
                  </div>
                  
                  {/* Position 1 (center - highest) */}
                  <div className="flex flex-col items-center" style={{ marginTop: '0px' }}>
                    <PodiumCard pilot={podiumPilots[0]} position={1} />
                  </div>
                  
                  {/* Position 3 (right) */}
                  <div className="flex flex-col items-center" style={{ marginTop: '80px' }}>
                    <PodiumCard pilot={podiumPilots[2]} position={3} />
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Podium - Simple stacked layout */}
            <div className="block md:hidden mb-8">
              <div className="space-y-4">
                {/* Position 1 */}
                {podiumPilots[0] && (
                  <div className="flex items-center justify-center">
                    <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-yellow-900 px-3 py-1 rounded-full text-sm font-bold mr-4">
                      🥇 1er
                    </div>
                    <PodiumCard pilot={podiumPilots[0]} position={1} />
                  </div>
                )}
                
                {/* Position 2 */}
                {podiumPilots[1] && (
                  <div className="flex items-center justify-center">
                    <div className="bg-gradient-to-r from-gray-300 to-gray-500 text-gray-800 px-3 py-1 rounded-full text-sm font-bold mr-4">
                      🥈 2ème
                    </div>
                    <PodiumCard pilot={podiumPilots[1]} position={2} />
                  </div>
                )}
                
                {/* Position 3 */}
                {podiumPilots[2] && (
                  <div className="flex items-center justify-center">
                    <div className="bg-gradient-to-r from-yellow-600 to-yellow-800 text-yellow-100 px-3 py-1 rounded-full text-sm font-bold mr-4">
                      🥉 3ème
                    </div>
                    <PodiumCard pilot={podiumPilots[2]} position={3} />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Rewards Section */}
        {(piloteDuJour || pilotePrometteur) && (
          <div className="w-full max-w-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <RewardCard pilot={piloteDuJour} title="Pilote du Jour" />
              <RewardCard pilot={pilotePrometteur} title="Pilote Prometteur" />
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderQualifTab = () => (
    <div className="overflow-x-auto">
      <table className="w-full md:w-[70%] bg-neutral-800 rounded-lg md:mx-auto min-w-[400px]">
        <colgroup>
          <col className="w-12 md:w-16" />
          <col className="w-auto" />
          <col className="w-20 md:w-28" />
          <col className="w-16 md:w-24" />
        </colgroup>
        <thead>
          <tr className="bg-neutral-700">
            <th className="px-3 py-3 text-center text-neutral-100 font-semibold">Pos</th>
            <th className="px-4 py-3 text-left text-neutral-100 font-semibold">Pilote</th>
            <th className="px-3 py-3 text-center text-neutral-100 font-semibold">Chrono</th>
            <th className="px-3 py-3 text-center text-neutral-100 font-semibold">Écart</th>
          </tr>
        </thead>
        <tbody>
          {raceResults.qualif?.map((result, index) => (
            <tr key={result.cust_id} className={index % 2 === 0 ? 'bg-neutral-800' : 'bg-neutral-700'}>
              <td className="px-3 py-3 text-neutral-100 font-bold text-center">
                <div className="flex justify-center items-center">
                  {getTrophyIcon(result.position)}
                </div>
              </td>
              <td className="px-4 py-3">
                <div className="text-neutral-200">{result.pilote}</div>
                {result.car && (
                  <div className="text-xs text-neutral-400 mt-1">{result.car}</div>
                )}
              </td>
              <td className="px-3 py-3 text-neutral-300 font-mono text-center">{result.best}</td>
              <td className="px-3 py-3 text-neutral-300 font-mono text-center">{result.interval}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderRaceTab = () => {
    // Find the fastest lap time for highlighting
    const getFastestLapTime = () => {
      if (!raceResults.race) return null;
      
      // Filter out invalid times (0, "0", empty strings) and find the fastest
      const validTimes = raceResults.race
        .filter(result => result.best && result.best !== "0" && result.best !== "0.000")
        .map(result => result.best);
      
      if (validTimes.length === 0) return null;
      
      // Find the fastest time (smallest numeric value)
      return validTimes.reduce((fastest, current) => {
        // Convert MM:SS.mmm format to seconds for comparison
        const timeToSeconds = (time) => {
          if (!time || time === "0") return Infinity;
          const parts = time.split(':');
          if (parts.length === 2) {
            const minutes = parseFloat(parts[0]);
            const seconds = parseFloat(parts[1]);
            return minutes * 60 + seconds;
          } else {
            return parseFloat(time);
          }
        };
        
        const fastestSeconds = timeToSeconds(fastest);
        const currentSeconds = timeToSeconds(current);
        
        return currentSeconds < fastestSeconds ? current : fastest;
      });
    };
    
    const fastestLapTime = getFastestLapTime();
    
    return (
      <div className="overflow-x-auto">
        <table className="w-full md:w-[70%] bg-neutral-800 rounded-lg table-fixed min-w-[600px] md:min-w-[800px] md:mx-auto">
          <colgroup>
            <col className="w-12" />
            <col className="w-auto min-w-[140px]" />
            <col className="w-24" />
            <col className="w-24" />
            <col className="w-24" />
            <col className="w-12" />
            <col className="w-12" />
          </colgroup>
          <thead>
            <tr className="bg-neutral-700">
              <th className="px-2 py-3 text-center text-neutral-100 font-semibold text-xs">Pos</th>
              <th className="px-3 py-3 text-left text-neutral-100 font-semibold text-xs">Pilote</th>
              <th className="px-2 py-3 text-center text-neutral-100 font-semibold text-xs">Écart</th>
              <th className="px-2 py-3 text-center text-neutral-100 font-semibold text-xs">Moy.</th>
              <th className="px-2 py-3 text-center text-neutral-100 font-semibold text-xs">Best</th>
              <th className="px-2 py-3 text-center text-neutral-100 font-semibold text-xs">Inc</th>
              <th className="px-2 py-3 text-center text-neutral-100 font-semibold text-xs">Pts</th>
            </tr>
          </thead>
          <tbody>
            {raceResults.race?.map((result, index) => {
              const isFastestLap = fastestLapTime && result.best === fastestLapTime;
              const isDisqualified = result.interval === "DSQ";
              return (
                <tr key={result.cust_id} className={index % 2 === 0 ? 'bg-neutral-800' : 'bg-neutral-700'}>
                  <td className="px-2 py-3 text-neutral-100 font-bold text-center text-sm">
                    <div className="flex justify-center items-center">
                      {getTrophyIcon(result.position)}
                    </div>
                  </td>
                  <td className="px-3 py-3" title={result.pilote}>
                    <div className="text-neutral-200 text-sm">{result.pilote}</div>
                    {result.car && (
                      <div className="text-xs text-neutral-400 mt-1">{result.car}</div>
                    )}
                  </td>
                  <td className={`px-2 py-3 font-mono text-center text-xs ${
                    isDisqualified 
                      ? 'text-red-500 font-bold' 
                      : 'text-neutral-300'
                  }`}>
                    {result.interval}
                  </td>
                  <td className="px-2 py-3 text-neutral-300 font-mono text-center text-xs">{result.average}</td>
                  <td className={`px-2 py-3 font-mono text-center text-xs ${
                    isFastestLap 
                      ? 'text-pink-300 bg-pink-900 bg-opacity-30 font-bold' 
                      : 'text-neutral-300'
                  }`}>
                    {result.best}
                  </td>
                  <td className="px-2 py-3 text-neutral-300 text-center text-sm">{result.inc}</td>
                  <td className="px-2 py-3 text-neutral-300 font-semibold text-center text-sm">{result.pts || '0'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  };

  const renderPenaltiesTab = () => (
    <div className="penalties-container p-4">
      {racePenalties.length > 0 ? (
        <div className="space-y-3">
          {racePenalties.map((penalty, index) => (
            <div 
              key={index} 
              className="penalty-item bg-neutral-700 rounded-lg p-4 border-l-4 border-orange-500"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="text-neutral-200 text-sm leading-relaxed flex-1">
                  {penalty.message}
                </p>
                {penalty.illustration && (
                  <a
                    href={penalty.illustration}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600 hover:bg-blue-500 text-blue-100 rounded-lg text-sm font-medium transition-colors duration-200 whitespace-nowrap"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                    Voir la vidéo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center text-neutral-400 py-8">
          Aucune pénalité pour cette manche
        </div>
      )}
    </div>
  );

  // Fonction pour convertir les URLs YouTube en format iframe compatible
  const getEmbedUrl = (url) => {
    if (!url) return null;
    
    // Si l'URL est déjà au format embed, la retourner avec les paramètres
    if (url.includes('youtube.com/embed/')) {
      return `${url}?enablejsapi=1&origin=${window.location.origin}`;
    }
    
    // Extraire l'ID vidéo depuis différents formats d'URL YouTube
    let videoId = null;
    
    // Format: https://www.youtube.com/watch?v=VIDEO_ID
    const watchMatch = url.match(/[?&]v=([^&]+)/);
    if (watchMatch) {
      videoId = watchMatch[1];
    }
    
    // Format: https://youtu.be/VIDEO_ID
    const shortMatch = url.match(/youtu\.be\/([^?]+)/);
    if (shortMatch) {
      videoId = shortMatch[1];
    }
    
    // Format: https://youtube.com/clip/CLIP_ID
    const clipMatch = url.match(/youtube\.com\/clip\/([^?]+)/);
    if (clipMatch) {
      // Pour les clips, on utilise un format spécial
      return `https://www.youtube.com/embed/${clipMatch[1]}?enablejsapi=1&origin=${window.location.origin}&start=0&end=60&autoplay=0`;
    }
    
    if (videoId) {
      return `https://www.youtube.com/embed/${videoId}?enablejsapi=1&origin=${window.location.origin}`;
    }
    
    // Si aucun format reconnu, retourner l'URL originale avec les paramètres
    return `${url}?enablejsapi=1&origin=${window.location.origin}`;
  };

  const renderBriefingTab = () => (
    <div className="briefing-container p-4">
      {raceTutorials.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {raceTutorials.map((tutorial, index) => (
            <div key={index} className="tutorial-card bg-neutral-800 rounded-lg p-4 border border-neutral-700 shadow-lg">
              {tutorial.libelle && (
                <h3 className="text-neutral-100 font-semibold text-lg mb-4">{tutorial.libelle}</h3>
              )}
              {tutorial.video && (
                <div className="video-wrapper">
                  <iframe
                    src={getEmbedUrl(tutorial.video)}
                    title={tutorial.libelle || `Briefing vidéo ${index + 1}`}
                    className="w-full h-48 rounded-lg border border-neutral-600"
                    allowFullScreen
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    onError={() => {
                      console.error('Erreur de chargement de la vidéo:', tutorial.video);
                    }}
                  />
                  <div className="mt-2">
                    <a
                      href={tutorial.video}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3 py-1 bg-red-600 hover:bg-red-500 text-red-100 rounded-lg text-xs font-medium transition-colors duration-200"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                      Ouvrir sur YouTube
                    </a>
                  </div>
                </div>
              )}
              {!tutorial.video && tutorial.libelle && (
                <div className="flex items-center justify-center h-48 bg-neutral-700 rounded-lg border border-neutral-600">
                  <div className="text-center text-neutral-400">
                    <svg className="w-12 h-12 mx-auto mb-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                    <p className="text-sm">Vidéo en cours de préparation</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center text-neutral-400 py-8">
          <div className="mb-4">
            <svg className="w-16 h-16 mx-auto text-neutral-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
          <p className="text-lg">Aucune vidéo de briefing disponible</p>
          <p className="text-sm mt-2">Les vidéos de Lucas seront publiées ici</p>
        </div>
      )}
    </div>
  );

  // Determine if penalties are empty (no penalties yet)
  const isPenaltiesEmpty = !racePenalties || racePenalties.length === 0;
  
  return (
    <div className="race-results-container p-2 md:p-6">
      <h1 className="text-2xl md:text-3xl font-bold text-neutral-100 mb-6">
        Résultats - {currentRace?.circuit || raceId}
        {isPenaltiesEmpty && (
          <span className="text-orange-400 text-lg font-normal block md:inline md:ml-2">
            - sous réserve des pénalités
          </span>
        )}
      </h1>

      {/* Show countdown only if race has no results yet */}
      {(!raceResults?.race?.length && !raceResults?.qualif?.length && currentRace) && (
        <RaceCountdown 
          raceDate={currentRace.date}
          raceTime={currentRace.time}
          circuitName={currentRace.circuit}
        />
      )}

      {/* Tab Navigation */}
      <div className="flex border-b border-neutral-700 mb-6 overflow-x-auto">
        <button
          onClick={() => setActiveTab('briefing')}
          className={`px-6 py-3 font-semibold transition-colors duration-200 whitespace-nowrap ${
            activeTab === 'briefing'
              ? 'text-blue-400 border-b-2 border-blue-400'
              : 'text-neutral-400 hover:text-neutral-200'
          }`}
        >
          Briefing Lucas
        </button>
        <button
          onClick={() => setActiveTab('trophees')}
          className={`px-6 py-3 font-semibold transition-colors duration-200 whitespace-nowrap ${
            activeTab === 'trophees'
              ? 'text-blue-400 border-b-2 border-blue-400'
              : 'text-neutral-400 hover:text-neutral-200'
          }`}
        >
          Trophées
        </button>
        <button
          onClick={() => setActiveTab('qualif')}
          className={`px-6 py-3 font-semibold transition-colors duration-200 whitespace-nowrap ${
            activeTab === 'qualif'
              ? 'text-blue-400 border-b-2 border-blue-400'
              : 'text-neutral-400 hover:text-neutral-200'
          }`}
        >
          Qualif
        </button>
        <button
          onClick={() => setActiveTab('race')}
          className={`px-6 py-3 font-semibold transition-colors duration-200 whitespace-nowrap ${
            activeTab === 'race'
              ? 'text-blue-400 border-b-2 border-blue-400'
              : 'text-neutral-400 hover:text-neutral-200'
          }`}
        >
          Race
        </button>
        <button
          onClick={() => setActiveTab('penalties')}
          className={`px-6 py-3 font-semibold transition-colors duration-200 whitespace-nowrap ${
            activeTab === 'penalties'
              ? 'text-blue-400 border-b-2 border-blue-400'
              : 'text-neutral-400 hover:text-neutral-200'
          }`}
        >
          Penalties
        </button>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === 'briefing' && renderBriefingTab()}
        {activeTab === 'trophees' && renderTropheesTab()}
        {activeTab === 'qualif' && raceResults && renderQualifTab()}
        {activeTab === 'race' && raceResults && renderRaceTab()}
        {activeTab === 'penalties' && renderPenaltiesTab()}
        {(activeTab === 'qualif' || activeTab === 'race') && !raceResults && (
          <div className="text-center text-neutral-400 py-8">
            Résultats non disponibles pour cette manche
          </div>
        )}
      </div>
    </div>
  );
};

export default RaceResults;