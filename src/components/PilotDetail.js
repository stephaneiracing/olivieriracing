import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getLeagueById, getPilotsByLeague, getPilotDetailsByLeague, getRaceResultsByLeagueAndRace, getGeneralClassification, getRacesByLeague } from '../utils/dataLoader';
import LiveryImage from './LiveryImage';

const PilotDetail = () => {
  const { leagueId, pilotId } = useParams();
  const navigate = useNavigate();
  
  // Initialize hooks first (before any early returns)
  const [imageExists, setImageExists] = React.useState({});
  const [modalImage, setModalImage] = React.useState(null);
  
  const league = getLeagueById(parseInt(leagueId));
  const pilots = league ? getPilotsByLeague(league.nom_unique) : [];
  const pilotDetails = league ? getPilotDetailsByLeague(league.nom_unique) : [];
  const generalClassification = league ? getGeneralClassification(league.nom_unique) : [];
  
  const pilot = pilots.find(p => p.cust_id === parseInt(pilotId));
  const details = pilotDetails.find(d => d.cust_id === parseInt(pilotId));
  const pilotStats = generalClassification.find(p => p.cust_id === parseInt(pilotId));

  // Helper function to get image with fallback - tries multiple formats
  const getImageSrc = (imageName, callback, fallbackImage = null) => {
    if (!imageName) {
      callback(fallbackImage);
      return;
    }
    
    const formats = ['jpg', 'png', 'jpeg'];
    let currentFormatIndex = 0;
    
    const tryNextFormat = () => {
      if (currentFormatIndex >= formats.length) {
        callback(fallbackImage);
        return;
      }
      
      const format = formats[currentFormatIndex];
      const imageSrc = `/images/tractioncup/pilotes/${imageName}.${format}`;
      
      const img = new Image();
      img.onload = () => callback(imageSrc);
      img.onerror = () => {
        currentFormatIndex++;
        tryNextFormat();
      };
      img.src = imageSrc;
    };
    
    tryNextFormat();
  };

  // Check if images exist by trying to load them
  React.useEffect(() => {
    if (details) {
      // Check profile image with peggy.png as fallback
      getImageSrc(details.photo, (src) => {
        setImageExists(prev => ({...prev, [details.photo]: src || '/images/tractioncup/pilotes/peggy.png'}));
      }, '/images/tractioncup/pilotes/peggy.png');

      // Check setup image (no fallback for setup images)
      getImageSrc(details.setup, (src) => {
        setImageExists(prev => ({...prev, [details.setup]: src ? src : false}));
      });
    } else {
      // No details found, use peggy.png as fallback for profile
      setImageExists({profile_fallback: '/images/tractioncup/pilotes/peggy.png'});
    }
  }, [details]);

  // Close modal on Escape key (must be before early return)
  React.useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setModalImage(null);
      }
    };

    if (modalImage) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [modalImage]);

  if (!league || !pilot) {
    return (
      <div className="flex items-center justify-center min-h-96 text-neutral-100">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Pilote introuvable</h2>
          <p>Le pilote demandé n'existe pas.</p>
        </div>
      </div>
    );
  }

  const getCountryFlag = (countryCode) => {
    const flags = {
      'FR': '🇫🇷',
      'CH': '🇨🇭',
      'BE': '🇧🇪',
      'CA': '🇨🇦',
      'US': '🇺🇸'
    };
    return flags[countryCode] || '🏁';
  };

  const getLicenseColor = (license) => {
    const colors = {
      'A': 'bg-blue-600 text-blue-100',
      'B': 'bg-green-600 text-green-100',
      'C': 'bg-yellow-600 text-yellow-900',
      'D': 'bg-orange-600 text-orange-100',
      'Rookie': 'bg-gray-600 text-gray-100'
    };
    return colors[license] || 'bg-neutral-600 text-neutral-300';
  };

  const extractLicenseClass = (niveau) => {
    if (niveau && niveau.includes('Class ')) {
      return niveau.split('Class ')[1];
    }
    return niveau;
  };

  const profileImageSrc = details && imageExists[details.photo] ? imageExists[details.photo] : imageExists.profile_fallback;
  const setupImageSrc = details && imageExists[details.setup] ? imageExists[details.setup] : null;

  // Calculate pilot statistics
  const calculatePilotStatistics = () => {
    if (!league || !pilot) return { races: 0, podiums: 0, points: 0, position: '-' };

    // If we have pre-calculated statistics, use them
    if (details?.stats_saison) {
      return {
        races: details.stats_saison.courses_participees,
        podiums: details.stats_saison.podiums,
        points: details.stats_saison.points_totaux,
        position: details.stats_saison.position_championnat || '-'
      };
    }

    // Fallback: calculate statistics manually
    let raceCount = 0;
    let podiums = 0;
    let points = pilotStats ? pilotStats.points : 0;
    let position = pilotStats ? pilotStats.position : '-';

    // Check all 11 races
    for (let i = 1; i <= 11; i++) {
      const raceResults = getRaceResultsByLeagueAndRace(league.nom_unique, `manche${i}`);
      if (raceResults && raceResults.race) {
        const pilotResult = raceResults.race.find(r => r.cust_id === parseInt(pilotId));
        if (pilotResult) {
          raceCount++;
          const racePosition = parseInt(pilotResult.position);
          if (racePosition <= 3) {
            podiums++;
          }
        }
      }
    }

    return { races: raceCount, podiums, points, position };
  };
  
  const statistics = calculatePilotStatistics();

  // Get all race results for this pilot
  const getPilotRaceResults = () => {
    const results = [];
    const totalRaces = 11; // Total number of races in the season
    const races = league ? getRacesByLeague(league.nom_unique) : [];

    for (let i = 1; i <= totalRaces; i++) {
      const raceResults = getRaceResultsByLeagueAndRace(league.nom_unique, `manche${i}`);

      if (raceResults && raceResults.race) {
        const pilotResult = raceResults.race.find(r => r.cust_id === parseInt(pilotId));

        if (pilotResult) {
          // Get race info
          const raceId = `manche${i}`;
          const raceInfo = races.find(r => r.id === raceId);

          results.push({
            raceNumber: i,
            circuit: raceInfo?.circuit || `Manche ${i}`,
            position: parseInt(pilotResult.position),
            points: parseInt(pilotResult.pts) || 0,
            incidents: parseInt(pilotResult.inc) || 0,
            date: raceInfo?.date || ''
          });
        }
      }
    }

    return results;
  };

  const raceResults = getPilotRaceResults();

  // Modal handlers
  const openModal = (imageSrc, imageTitle) => {
    setModalImage({ src: imageSrc, title: imageTitle });
  };

  const closeModal = () => {
    setModalImage(null);
  };

  return (
    <div className="pilot-detail-container p-4 md:p-6 max-w-4xl mx-auto">
      {/* Header with back button */}
      <div className="flex items-center mb-6">
        <button
          onClick={() => navigate(`/league/${leagueId}/pilots`)}
          className="mr-4 p-2 rounded-lg bg-neutral-700 hover:bg-neutral-600 text-neutral-200 transition-colors"
        >
          ← Retour
        </button>
        <h1 className="text-2xl md:text-3xl font-bold text-neutral-100">
          Profil pilote
        </h1>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Left Column - Photos */}
        <div className="space-y-6">
          {/* Profile Photo */}
          <div className="bg-neutral-800 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-neutral-100 mb-4">Photo du pilote</h3>
            <div className="aspect-square bg-neutral-700 rounded-lg flex items-center justify-center p-2">
              {profileImageSrc ? (
                <img 
                  src={profileImageSrc} 
                  alt={pilot.nom}
                  className="max-w-full max-h-full object-contain rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => openModal(profileImageSrc, `Photo de ${pilot.nom}`)}
                />
              ) : (
                <div className="text-center text-neutral-400">
                  <div className="text-4xl mb-2">👤</div>
                  <p className="text-sm">Photo non disponible</p>
                  <p className="text-xs mt-1">{details?.photo}.jpg</p>
                </div>
              )}
            </div>
          </div>

          {/* Livery Photo */}
          <div className="bg-neutral-800 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-neutral-100 mb-4">Livrée du pilote</h3>
            <div className="aspect-video">
              <LiveryImage 
                custId={pilot.cust_id}
                piloteName={pilot.nom}
                className="w-full h-full"
                onImageClick={(imageSrc) => openModal(imageSrc, `Livrée de ${pilot.nom}`)}
              />
            </div>
          </div>

          {/* Setup Photo */}
          <div className="bg-neutral-800 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-neutral-100 mb-4">Setup du pilote</h3>
            <div className="aspect-video bg-neutral-700 rounded-lg flex items-center justify-center p-2">
              {setupImageSrc ? (
                <img 
                  src={setupImageSrc} 
                  alt={`Setup de ${pilot.nom}`}
                  className="max-w-full max-h-full object-contain rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => openModal(setupImageSrc, `Setup de ${pilot.nom}`)}
                />
              ) : (
                <div className="text-center text-neutral-400">
                  <div className="text-4xl mb-2">🏎️</div>
                  <p className="text-sm">Setup non disponible</p>
                  <p className="text-xs mt-1">{details?.setup}.jpg</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column - Information */}
        <div className="space-y-6">
          {/* Basic Info */}
          <div className="bg-neutral-800 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-neutral-100 mb-4 flex items-center">
              {pilot.nom}
              <span className="ml-3 text-2xl">{getCountryFlag(pilot.pays_code)}</span>
            </h2>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-neutral-300">Pays :</span>
                <span className="text-neutral-100 font-medium">{pilot.pays}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-neutral-300">Âge :</span>
                <span className="text-neutral-100 font-medium">{details?.age || 'Non renseigné'}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-neutral-300">Région :</span>
                <span className="text-neutral-100 font-medium">{details?.region || 'Non renseignée'}</span>
              </div>

              {details?.team && (
                <div className="flex justify-between items-center">
                  <span className="text-neutral-300">Équipe :</span>
                  <span className="text-neutral-100 font-medium">{details.team}</span>
                </div>
              )}

              <div className="flex justify-between items-center">
                <span className="text-neutral-300">Licence :</span>
                <span className={`px-3 py-1 rounded-full text-sm font-bold ${getLicenseColor(extractLicenseClass(pilot.licence_sports_car.niveau))}`}>
                  {extractLicenseClass(pilot.licence_sports_car.niveau)}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-neutral-300">iRating :</span>
                <span className="text-neutral-100 font-mono font-bold text-lg">
                  {pilot.licence_sports_car.irating.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-neutral-300">Safety Rating :</span>
                <span className="text-neutral-100 font-mono font-bold">
                  {pilot.licence_sports_car.safety_rating.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Objectives */}
          <div className="bg-neutral-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-neutral-100 mb-4">Objectif de saison</h3>
            <div className="bg-neutral-700 rounded-lg p-4">
              <p className="text-neutral-200 italic">
                "{details?.objectif || 'Aucun objectif défini'}"
              </p>
            </div>
          </div>

          {/* Statistics Preview */}
          <div className="bg-neutral-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-neutral-100 mb-4">Statistiques saison</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-neutral-100">{statistics.races}</div>
                <div className="text-xs text-neutral-400">Courses</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-neutral-100">{statistics.podiums}</div>
                <div className="text-xs text-neutral-400">Podiums</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-neutral-100">{statistics.points}</div>
                <div className="text-xs text-neutral-400">Points</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-neutral-100">{statistics.position}</div>
                <div className="text-xs text-neutral-400">Position</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Race Results Section */}
      {raceResults.length > 0 && (() => {
        // Calculate best 8 results
        // Sort by points descending, then by incidents ascending (for tie-breaking)
        const best8Results = [...raceResults].sort((a, b) => {
          if (b.points !== a.points) {
            return b.points - a.points;
          }
          // If points are equal, prefer the race with fewer incidents
          return a.incidents - b.incidents;
        }).slice(0, 8);
        const best8Points = best8Results.reduce((sum, r) => sum + r.points, 0);
        const best8Incidents = best8Results.reduce((sum, r) => sum + r.incidents, 0);

        // Create a Set of race numbers that are in the best 8
        const best8RaceNumbers = new Set(best8Results.map(r => r.raceNumber));

        return (
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-neutral-100 mb-4">
            Résultats par manche
          </h2>
          <div className="bg-neutral-800 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-neutral-700">
                  <tr>
                    <th className="px-4 py-3 text-left text-neutral-100 font-semibold">Manche</th>
                    <th className="px-4 py-3 text-left text-neutral-100 font-semibold">Circuit</th>
                    <th className="px-4 py-3 text-center text-neutral-100 font-semibold">Position</th>
                    <th className="px-4 py-3 text-center text-neutral-100 font-semibold">Points</th>
                    <th className="px-4 py-3 text-center text-neutral-100 font-semibold">Incidents</th>
                  </tr>
                </thead>
                <tbody>
                  {raceResults.map((result, index) => {
                    const isCounted = best8RaceNumbers.has(result.raceNumber);
                    return (
                    <tr
                      key={result.raceNumber}
                      className={`${
                        isCounted
                          ? 'bg-blue-900/30 border-l-4 border-blue-500'
                          : index % 2 === 0 ? 'bg-neutral-800' : 'bg-neutral-750'
                      } hover:bg-neutral-700 transition-colors`}
                    >
                      <td className="px-4 py-3 text-neutral-200 font-medium flex items-center gap-2">
                        Manche {result.raceNumber}
                        {isCounted && (
                          <span className="text-xs bg-blue-600 text-blue-100 px-2 py-0.5 rounded-full font-semibold">
                            ✓ Comptabilisé
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-neutral-200">
                        {result.circuit}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`font-bold ${
                          result.position === 1 ? 'text-yellow-400' :
                          result.position === 2 ? 'text-gray-300' :
                          result.position === 3 ? 'text-orange-400' :
                          result.position <= 10 ? 'text-green-400' :
                          'text-neutral-300'
                        }`}>
                          {result.position}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center text-neutral-200 font-semibold">
                        {result.points}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`font-semibold ${
                          result.incidents === 0 ? 'text-green-400' :
                          result.incidents <= 2 ? 'text-yellow-400' :
                          'text-red-400'
                        }`}>
                          {result.incidents}
                        </span>
                      </td>
                    </tr>
                  );
                  })}
                </tbody>
                <tfoot className="bg-neutral-700">
                  <tr>
                    <td colSpan="2" className="px-4 py-3 text-neutral-100 font-bold">
                      Total
                    </td>
                    <td className="px-4 py-3 text-center text-neutral-100 font-bold">
                      {raceResults.length} courses
                    </td>
                    <td className="px-4 py-3 text-center text-neutral-100 font-bold">
                      {raceResults.reduce((sum, r) => sum + r.points, 0)} pts
                    </td>
                    <td className="px-4 py-3 text-center text-neutral-100 font-bold">
                      {raceResults.reduce((sum, r) => sum + r.incidents, 0)} inc
                    </td>
                  </tr>
                  <tr className="bg-blue-900">
                    <td colSpan="2" className="px-4 py-3 text-blue-100 font-bold">
                      Comptabilisé
                    </td>
                    <td className="px-4 py-3 text-center text-blue-100 font-bold">
                      {Math.min(8, raceResults.length)} meilleurs
                    </td>
                    <td className="px-4 py-3 text-center text-blue-100 font-bold">
                      {best8Points} pts
                    </td>
                    <td className="px-4 py-3 text-center text-blue-100 font-bold">
                      {best8Incidents} inc
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
        );
      })()}

      {/* Image Modal */}
      {modalImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-95 p-2"
          onClick={closeModal}
        >
          <div className="relative w-full h-full max-w-[95vw] max-h-[95vh] flex flex-col">
            {/* Close button */}
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 text-white hover:text-red-400 text-3xl font-bold bg-black bg-opacity-70 rounded-full w-12 h-12 flex items-center justify-center transition-colors z-10 hover:bg-opacity-90"
              aria-label="Fermer l'image"
            >
              ×
            </button>
            
            {/* Modal image container */}
            <div className="flex-1 flex items-center justify-center min-h-0 p-8 pt-16 pb-16">
              <img
                src={modalImage.src}
                alt={modalImage.title}
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
            
            {/* Image title */}
            <div className="absolute bottom-2 left-2 right-2 text-center">
              <p className="text-white text-lg font-medium bg-black bg-opacity-70 rounded-lg px-4 py-2 inline-block">
                {modalImage.title}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PilotDetail;