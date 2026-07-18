import React from 'react';
import { getLeagueById, getPilotsByLeague, getPilotDetailsByLeague, transformPilotData } from '../utils/dataLoader';

const Liveries = ({ leagueId, leagueNomUnique }) => {
  const [modalImage, setModalImage] = React.useState(null);
  const [availableLiveries, setAvailableLiveries] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  
  const league = getLeagueById(leagueId);
  const rawPilots = league ? getPilotsByLeague(league.nom_unique) : [];
  const pilotDetails = league ? getPilotDetailsByLeague(league.nom_unique) : [];
  const pilots = rawPilots.map(transformPilotData);

  // Function to check if an image exists
  const checkImageExists = (imagePath) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = imagePath;
    });
  };

  // Common function to detect liveries
  const detectLiveriesForPilots = async (pilotsToCheck) => {
    const extensions = ['png', 'jpg', 'jpeg'];
    console.log('Checking liveries for pilots:', pilotsToCheck.map(p => `${p.id}:${p.name}`).slice(0, 5));
    
    // Use Promise.all to check multiple images simultaneously for better performance
    const imageChecks = pilotsToCheck.map(async (pilot) => {
      for (const ext of extensions) {
        const imagePath = `/images/tractioncup/pilotes/${pilot.id}_livree.${ext}`;
        const exists = await checkImageExists(imagePath);
        
        if (exists) {
          console.log(`Found livery: ${imagePath} for pilot ${pilot.name}`);
          return {
            pilotId: pilot.id,
            pilotName: pilot.name,
            imagePath: imagePath,
            nationalityFlag: pilot.nationalityFlag
          };
        }
      }
      return null;
    });
    
    const results = await Promise.all(imageChecks);
    const validLiveries = results.filter(Boolean);
    console.log('Total valid liveries found:', validLiveries.length);
    
    // Sort by pilot name
    return validLiveries.sort((a, b) => a.pilotName.localeCompare(b.pilotName));
  };

  // Auto-detect liveries on component mount
  React.useEffect(() => {
    const loadLiveries = async () => {
      console.log('Loading liveries for pilots:', pilots.length);
      if (pilots.length === 0) {
        console.log('No pilots found, skipping livery detection');
        return;
      }
      
      setLoading(true);
      try {
        console.log('Starting livery detection for', pilots.length, 'pilots');
        const sortedLiveries = await detectLiveriesForPilots(pilots);
        console.log('Found', sortedLiveries.length, 'liveries');
        setAvailableLiveries(sortedLiveries);
      } catch (error) {
        console.error('Error detecting liveries:', error);
        setAvailableLiveries([]);
      } finally {
        setLoading(false);
      }
    };

    loadLiveries();
  }, [league?.id, pilots.length]); // Also depend on pilots length to detect when pilots are loaded

  // Function to manually refresh liveries (useful when new images are added)
  const refreshLiveries = async () => {
    if (pilots.length === 0) return;
    
    setLoading(true);
    try {
      const sortedLiveries = await detectLiveriesForPilots(pilots);
      setAvailableLiveries(sortedLiveries);
    } catch (error) {
      console.error('Error refreshing liveries:', error);
    } finally {
      setLoading(false);
    }
  };

  // Modal handlers
  const openModal = (imageSrc, imageTitle) => {
    setModalImage({ src: imageSrc, title: imageTitle });
  };

  const closeModal = () => {
    setModalImage(null);
  };

  // Close modal on Escape key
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

  // Component for livery image
  const LiveryImage = ({ livery, onImageClick }) => {
    const [imageLoaded, setImageLoaded] = React.useState(false);
    
    const handleImageLoad = () => {
      setImageLoaded(true);
    };

    return (
      <div className="livery-card bg-neutral-800 rounded-xl p-3 md:p-4 shadow-lg border border-neutral-700 hover:shadow-xl hover:border-neutral-600 transition-all duration-300 hover:transform hover:scale-[1.02]">
        <div className="livery-image-container flex justify-center mb-3">
          <div className="relative w-full aspect-square max-w-48">
            <div className="w-full h-full rounded-lg overflow-hidden shadow-lg ring-2 ring-yellow-400 ring-offset-2 ring-offset-neutral-800">
              <img 
                src={livery.imagePath}
                alt={`Livrée de ${livery.pilotName}`}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300 cursor-pointer"
                onLoad={handleImageLoad}
                onClick={() => onImageClick(livery.imagePath, `Livrée de ${livery.pilotName}`)}
                style={{ display: imageLoaded ? 'block' : 'none' }}
              />
              {!imageLoaded && (
                <div className="w-full h-full bg-neutral-700 flex items-center justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-400"></div>
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className="livery-info text-center">
          <h3 className="text-sm md:text-base font-semibold text-neutral-100 mb-2 flex items-center justify-center gap-2">
            <span>{livery.nationalityFlag}</span>
            <span>{livery.pilotName}</span>
          </h3>
        </div>
      </div>
    );
  };

  return (
    <div className="liveries-container p-4 md:p-6">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-neutral-100">
          Les livrées de la ligue
        </h2>
        <button
          onClick={refreshLiveries}
          disabled={loading}
          className="flex items-center gap-2 px-3 py-2 bg-neutral-700 hover:bg-neutral-600 disabled:bg-neutral-800 text-neutral-200 rounded-lg text-sm font-medium transition-colors duration-200"
        >
          <svg 
            className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          {loading ? 'Recherche...' : 'Actualiser'}
        </button>
      </div>
      
      {loading ? (
        <div className="text-center text-neutral-400 py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400 mx-auto mb-4"></div>
          <p className="text-lg">Recherche des livrées disponibles...</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
            {availableLiveries.map((livery, index) => (
              <LiveryImage key={`${livery.pilotId}-${index}`} livery={livery} onImageClick={openModal} />
            ))}
          </div>
          
          {availableLiveries.length === 0 && (
            <div className="text-center text-neutral-400 py-12">
              <p className="text-lg">Aucune livrée disponible pour cette ligue.</p>
            </div>
          )}
        </>
      )}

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

export default Liveries;