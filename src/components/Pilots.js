import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getLeagueById, getPilotsByLeague, getPilotDetailsByLeague, transformPilotData } from '../utils/dataLoader';

const Pilots = ({ leagueId }) => {
  const navigate = useNavigate();
  const league = getLeagueById(leagueId);
  const rawPilots = league ? getPilotsByLeague(league.nom_unique) : [];
  const pilotDetails = league ? getPilotDetailsByLeague(league.nom_unique) : [];
  const pilots = rawPilots
    .map(transformPilotData)
    .sort((a, b) => b.irating - a.irating); // Sort by iRating descending

  const handlePilotClick = (pilotId) => {
    navigate(`/league/${leagueId}/pilot/${pilotId}`);
  };

  // Get the last update date from the first pilot (they all have the same date)
  const lastUpdateDate = rawPilots.length > 0 ? rawPilots[0].derniere_mise_a_jour : null;
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');
    return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
  };


  const getLicenseColor = (license) => {
    switch (license) {
      case 'A':
        return 'bg-blue-600 text-blue-100 border-blue-500';
      case 'B':
        return 'bg-green-600 text-green-100 border-green-500';
      case 'C':
        return 'bg-yellow-600 text-yellow-900 border-yellow-500';
      case 'D':
        return 'bg-red-600 text-red-100 border-red-500';
      case 'R':
        return 'bg-gray-800 text-gray-100 border-gray-600';
      default:
        return 'bg-neutral-600 text-neutral-300 border-neutral-500';
    }
  };

  const getRatingColor = (rating) => {
    if (rating >= 4000) return 'text-purple-400';
    if (rating >= 3000) return 'text-blue-400';
    if (rating >= 2000) return 'text-green-400';
    return 'text-yellow-400';
  };


  // Component for pilot profile image with fallback
  const PilotProfileImage = ({ pilot }) => {
    const [actualImageSrc, setActualImageSrc] = React.useState(null);
    
    const details = pilotDetails.find(d => d.cust_id === pilot.id);
    
    React.useEffect(() => {
      if (details) {
        // Try multiple formats: JPG first, then PNG
        const formats = ['jpg', 'png', 'jpeg'];
        let currentFormatIndex = 0;
        
        const tryNextFormat = () => {
          if (currentFormatIndex >= formats.length) {
            // Use peggy.png as fallback if no profile image is found
            setActualImageSrc('/images/tractioncup/pilotes/peggy.png');
            return;
          }
          
          const format = formats[currentFormatIndex];
          const imageSrc = `/images/tractioncup/pilotes/${details.photo}.${format}`;
          
          const img = new Image();
          img.onload = () => {
            setActualImageSrc(imageSrc);
          };
          img.onerror = () => {
            currentFormatIndex++;
            tryNextFormat();
          };
          img.src = imageSrc;
        };
        
        tryNextFormat();
      } else {
        // No details found, use peggy.png as fallback
        setActualImageSrc('/images/tractioncup/pilotes/peggy.png');
      }
    }, [details]);

    return (
      <div className="relative w-12 h-12 md:w-16 md:h-16">
        {/* Écusson avec bordure dorée */}
        <div className="w-full h-full rounded-full overflow-hidden shadow-lg ring-2 ring-yellow-400 ring-offset-2 ring-offset-neutral-800">
          <img 
            src={actualImageSrc || '/images/tractioncup/pilotes/peggy.png'}
            alt={pilot.name}
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
            style={{
              objectPosition: details?.photo_position || 'center 25%' // Position personnalisée ou centrage par défaut
            }}
          />
        </div>
        {/* Petit indicateur de statut actif */}
        <div className="absolute -bottom-1 -right-1 w-3 h-3 md:w-4 md:h-4 bg-green-400 border-2 border-neutral-800 rounded-full shadow-sm"></div>
      </div>
    );
  };


  return (
    <div className="pilots-container p-4 md:p-6">
      <h2 className="text-xl md:text-2xl font-bold text-neutral-100 mb-4 md:mb-6">
        Pilotes de la ligue {lastUpdateDate && (
          <span className="text-sm font-normal text-neutral-400">
            (Rating à jour au {formatDate(lastUpdateDate)})
          </span>
        )}
      </h2>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
        {pilots.map((pilot) => (
          <div 
            key={pilot.id} 
            onClick={() => handlePilotClick(pilot.id)}
            className="pilot-card bg-neutral-800 rounded-xl p-3 md:p-4 shadow-lg border border-neutral-700 hover:shadow-xl hover:border-neutral-600 transition-all duration-300 hover:transform hover:scale-[1.02] cursor-pointer"
          >
            <div className="pilot-avatar-container flex justify-center mb-3">
              <PilotProfileImage pilot={pilot} />
            </div>
            
            <div className="pilot-info text-center">
              <h3 className="text-xs md:text-sm font-semibold text-neutral-100 mb-2 truncate" title={pilot.name}>
                {pilot.name}
              </h3>
              
              <div className="pilot-license mb-2 flex items-center justify-center gap-1">
                <span className={`px-2 py-1 rounded border text-xs font-bold ${getLicenseColor(pilot.license)}`}>
                  {pilot.license}
                </span>
                <span className="text-sm">{pilot.nationalityFlag}</span>
              </div>
              
              <div className="pilot-ratings space-y-1">
                <div className="pilot-irating">
                  <span className="text-xs text-neutral-400">IR: </span>
                  <span className={`text-xs font-semibold ${getRatingColor(pilot.irating)}`}>
                    {pilot.irating?.toLocaleString()}
                  </span>
                </div>
                
                <div className="pilot-safety">
                  <span className="text-xs text-neutral-400">SR: </span>
                  <span className="text-xs font-semibold text-neutral-200">
                    {pilot.safetyrating}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pilots;