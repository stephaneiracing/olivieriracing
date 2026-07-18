import React from 'react';
import { useParams } from 'react-router-dom';
import { getLeagueById } from '../utils/dataLoader';

const PenaltiesPage = () => {
  const { leagueId } = useParams();
  const league = getLeagueById(parseInt(leagueId));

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

  return (
    <div className="penalties-container p-2 md:p-6">
      <h2 className="text-xl md:text-2xl font-bold text-neutral-100 mb-4 md:mb-6">
        Les pénalités
      </h2>
      
      <div className="flex justify-center">
        <img 
          src="/images/tractioncup/les-penalites.png" 
          alt="Les pénalités"
          className="max-w-full h-auto rounded-lg shadow-lg"
        />
      </div>
    </div>
  );
};

export default PenaltiesPage;