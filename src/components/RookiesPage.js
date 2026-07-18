import React from 'react';
import { useParams } from 'react-router-dom';
import { getLeagueById, getGeneralClassification, getPilotsByLeague } from '../utils/dataLoader';

const RookiesPage = () => {
  const { leagueId } = useParams();
  const league = getLeagueById(parseInt(leagueId));
  const general = league ? getGeneralClassification(league.nom_unique) : [];
  const pilots = league ? getPilotsByLeague(league.nom_unique) : [];

  const getPilotIRating = (custId) => {
    const pilot = pilots.find(p => p.cust_id === custId);
    return pilot ? pilot.licence_sports_car?.irating : null;
  };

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

  // Filtrer les pilotes avec un iRating < 2000 et recalculer les positions
  const rookiesRanking = general
    .filter(driver => {
      const irating = getPilotIRating(driver.cust_id);
      return irating && irating < 2000;
    })
    .map((driver, index) => ({ ...driver, rookiePosition: index + 1 }));

  return (
    <div className="rookies-container p-2 md:p-6">
      <h2 className="text-xl md:text-2xl font-bold text-neutral-100 mb-4 md:mb-6">
        Le classement des pilotes avec -2000 d'irating
      </h2>
      
      <div className="overflow-x-auto">
        <table className="w-full md:w-[80%] bg-neutral-800 rounded-lg table-fixed md:mx-auto min-w-[350px]">
          <colgroup>
            <col className="w-16" />
            <col className="w-auto" />
            <col className="w-20" />
            <col className="w-16" />
          </colgroup>
          <thead>
            <tr className="bg-neutral-700">
              <th className="px-3 py-3 text-center text-neutral-100 font-semibold">Pos</th>
              <th className="px-4 py-3 text-left text-neutral-100 font-semibold">Pilote</th>
              <th className="px-3 py-3 text-center text-neutral-100 font-semibold">Points</th>
              <th className="px-3 py-3 text-center text-neutral-100 font-semibold">Inc</th>
            </tr>
          </thead>
          <tbody>
            {rookiesRanking.map((driver, index) => (
              <tr key={driver.cust_id} className={index % 2 === 0 ? 'bg-neutral-800' : 'bg-neutral-700'}>
                <td className="px-3 py-3 text-neutral-100 font-bold text-center">{driver.rookiePosition}</td>
                <td className="px-4 py-3 text-neutral-200">
                  {driver.pilote}
                  {getPilotIRating(driver.cust_id) && (
                    <span className="text-yellow-400 ml-2 font-semibold text-sm">{getPilotIRating(driver.cust_id)}</span>
                  )}
                </td>
                <td className="px-3 py-3 text-neutral-300 font-semibold text-center">{driver.points}</td>
                <td className="px-3 py-3 text-neutral-300 text-center">{driver.incidents || 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {rookiesRanking.length === 0 && (
        <div className="text-center text-neutral-400 py-8">
          <p>Aucun rookie (iRating &lt; 2000) trouvé dans cette ligue.</p>
        </div>
      )}
    </div>
  );
};

export default RookiesPage;