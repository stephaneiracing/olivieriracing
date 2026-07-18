import React from 'react';
import { useParams } from 'react-router-dom';
import { getLeagueById, getDebriefsByLeague } from '../utils/dataLoader';

const Debriefs = () => {
  const { leagueId } = useParams();
  const league = getLeagueById(parseInt(leagueId));
  const debriefs = league ? getDebriefsByLeague(league.nom_unique) : [];

  if (!league) {
    return (
      <div className="flex items-center justify-center min-h-96 text-neutral-100">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Ligue introuvable</h2>
          <p>La ligue demandée n'existe pas.</p>
        </div>
      </div>
    );
  }

  const extractVideoId = (url) => {
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/);
    return match ? match[1] : null;
  };

  const getThumbnailUrl = (videoId) => {
    return videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : null;
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="debriefs-container p-2 md:p-6">
      <h2 className="text-xl md:text-2xl font-bold text-neutral-100 mb-4 md:mb-6">
        Les debrief
      </h2>
      
      {debriefs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {debriefs.map((debrief) => {
            const videoId = extractVideoId(debrief.youtube_url);
            const thumbnailUrl = debrief.thumbnail || getThumbnailUrl(videoId);
            return (
              <div 
                key={debrief.id} 
                className="debrief-card bg-neutral-800 rounded-xl overflow-hidden shadow-lg border border-neutral-700 hover:shadow-xl hover:border-neutral-600 transition-all duration-300"
              >
                <div className="video-thumbnail relative">
                  {videoId ? (
                    <div className="relative aspect-video">
                      <img 
                        src={thumbnailUrl}
                        alt={debrief.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
                        }}
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-200">
                        <a
                          href={debrief.youtube_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-red-600 hover:bg-red-700 text-white rounded-full p-3 transition-colors duration-200 shadow-lg"
                        >
                          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z"/>
                          </svg>
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div className="aspect-video bg-neutral-700 flex items-center justify-center">
                      <span className="text-neutral-400">Vidéo non disponible</span>
                    </div>
                  )}
                </div>
                
                <div className="debrief-info p-4">
                  <h3 className="text-lg font-semibold text-neutral-100 mb-2 line-clamp-2">
                    {debrief.title}
                  </h3>
                  
                  <p className="text-neutral-300 text-sm mb-3 line-clamp-3">
                    {debrief.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-neutral-400">
                    <span>{formatDate(debrief.date)}</span>
                    <span>⏱️ {debrief.duration}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center text-neutral-400 py-8">
          <div className="mb-4">
            <svg className="w-16 h-16 mx-auto text-neutral-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </div>
          <p>Aucun debrief disponible pour cette ligue</p>
        </div>
      )}
    </div>
  );
};

export default Debriefs;