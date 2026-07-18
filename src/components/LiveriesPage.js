import React from 'react';
import { useParams } from 'react-router-dom';
import Liveries from './Liveries';
import { getLeagueById } from '../utils/dataLoader';

const LiveriesPage = () => {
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

  return <Liveries leagueId={league.id} leagueNomUnique={league.nom_unique} />;
};

export default LiveriesPage;