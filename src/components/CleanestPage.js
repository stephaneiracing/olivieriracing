import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { getLeagueById, getGeneralClassification, getRaceResultsByLeagueAndRace, getPilotsByLeague } from '../utils/dataLoader';

const CleanestPage = () => {
  const { leagueId } = useParams();
  const [activeTab, setActiveTab] = useState('classement');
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

  // Calculer le nombre de courses disputées pour chaque pilote
  const calculateRaceCount = (custId) => {
    let raceCount = 0;
    
    // Vérifier les manches 1 à 11
    for (let i = 1; i <= 11; i++) {
      const raceResults = getRaceResultsByLeagueAndRace(league.nom_unique, `manche${i}`);
      if (raceResults && raceResults.race) {
        const pilotResult = raceResults.race.find(result => result.cust_id === custId);
        if (pilotResult) {
          raceCount++;
        }
      }
    }
    
    return raceCount;
  };

  // Calculer le nombre de clean sheets (courses avec 0 incident) pour chaque pilote
  const calculateCleanSheets = (custId) => {
    let cleanSheets = 0;
    
    // Vérifier les manches 1 à 11
    for (let i = 1; i <= 11; i++) {
      const raceResults = getRaceResultsByLeagueAndRace(league.nom_unique, `manche${i}`);
      if (raceResults && raceResults.race) {
        const pilotResult = raceResults.race.find(result => result.cust_id === custId);
        if (pilotResult && parseInt(pilotResult.inc) === 0) {
          cleanSheets++;
        }
      }
    }
    
    return cleanSheets;
  };

  const cleanestRanking = [...general]
    .filter(driver => driver.incidents !== undefined)
    .map(driver => {
      const raceCount = calculateRaceCount(driver.cust_id);
      const averageIncidents = raceCount > 0 ? (driver.incidents / raceCount) : 0;
      return {
        ...driver,
        raceCount,
        averageIncidents
      };
    })
    .filter(driver => driver.raceCount >= 8)
    .sort((a, b) => a.averageIncidents - b.averageIncidents)
    .map((driver, index) => ({ ...driver, cleanestPosition: index + 1 }));

  const cleanSheetRanking = [...general]
    .filter(driver => driver.incidents !== undefined)
    .map(driver => {
      const cleanSheets = calculateCleanSheets(driver.cust_id);
      const raceCount = calculateRaceCount(driver.cust_id);
      return {
        ...driver,
        cleanSheets,
        raceCount
      };
    })
    .filter(driver => driver.cleanSheets > 0 && driver.raceCount >= 8)
    .sort((a, b) => b.cleanSheets - a.cleanSheets)
    .map((driver, index) => ({ ...driver, cleanSheetPosition: index + 1 }));

  const renderClassementTab = () => (
    <div className="overflow-x-auto">
      <table className="w-full md:w-[90%] bg-neutral-800 rounded-lg table-fixed md:mx-auto min-w-[500px]">
        <colgroup>
          <col className="w-16" />
          <col className="w-auto" />
          <col className="w-20" />
          <col className="w-20" />
          <col className="w-24" />
        </colgroup>
        <thead>
          <tr className="bg-neutral-700">
            <th className="px-3 py-3 text-center text-neutral-100 font-semibold">Pos</th>
            <th className="px-4 py-3 text-left text-neutral-100 font-semibold">Pilote</th>
            <th className="px-3 py-3 text-center text-neutral-100 font-semibold">Moyenne par race</th>
            <th className="px-3 py-3 text-center text-neutral-100 font-semibold">Nb races</th>
            <th className="px-3 py-3 text-center text-neutral-100 font-semibold">Total Inc.</th>
          </tr>
        </thead>
        <tbody>
          {cleanestRanking.map((driver, index) => (
            <tr key={driver.cust_id} className={index % 2 === 0 ? 'bg-neutral-800' : 'bg-neutral-700'}>
              <td className="px-3 py-3 text-neutral-100 font-bold text-center">{driver.cleanestPosition}</td>
              <td className="px-4 py-3 text-neutral-200">
                {driver.pilote}
                {getPilotIRating(driver.cust_id) && (
                  <span className="text-yellow-400 ml-2 font-semibold text-sm">{getPilotIRating(driver.cust_id)}</span>
                )}
              </td>
              <td className="px-3 py-3 text-neutral-300 font-semibold text-center">{driver.averageIncidents.toFixed(2)}</td>
              <td className="px-3 py-3 text-neutral-300 font-semibold text-center">{driver.raceCount}</td>
              <td className="px-3 py-3 text-neutral-300 font-semibold text-center">{driver.incidents || 0}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderCleanSheetTab = () => (
    <div className="overflow-x-auto">
      <table className="w-full md:w-[80%] bg-neutral-800 rounded-lg table-fixed md:mx-auto min-w-[400px]">
        <colgroup>
          <col className="w-16" />
          <col className="w-auto" />
          <col className="w-20" />
          <col className="w-20" />
        </colgroup>
        <thead>
          <tr className="bg-neutral-700">
            <th className="px-3 py-3 text-center text-neutral-100 font-semibold">Pos</th>
            <th className="px-4 py-3 text-left text-neutral-100 font-semibold">Pilote</th>
            <th className="px-3 py-3 text-center text-neutral-100 font-semibold">Clean sheets</th>
            <th className="px-3 py-3 text-center text-neutral-100 font-semibold">Nb races</th>
          </tr>
        </thead>
        <tbody>
          {cleanSheetRanking.map((driver, index) => (
            <tr key={driver.cust_id} className={index % 2 === 0 ? 'bg-neutral-800' : 'bg-neutral-700'}>
              <td className="px-3 py-3 text-neutral-100 font-bold text-center">{driver.cleanSheetPosition}</td>
              <td className="px-4 py-3 text-neutral-200">
                {driver.pilote}
                {getPilotIRating(driver.cust_id) && (
                  <span className="text-yellow-400 ml-2 font-semibold text-sm">{getPilotIRating(driver.cust_id)}</span>
                )}
              </td>
              <td className="px-3 py-3 text-neutral-300 font-semibold text-center">{driver.cleanSheets}</td>
              <td className="px-3 py-3 text-neutral-300 font-semibold text-center">{driver.raceCount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="cleanest-container p-2 md:p-6">
      <h2 className="text-xl md:text-2xl font-bold text-neutral-100 mb-4 md:mb-6">
        Hall of Clean
      </h2>
      
      {/* Onglets */}
      <div className="mb-6">
        <div className="border-b border-neutral-600">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('classement')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'classement'
                  ? 'border-blue-500 text-blue-500'
                  : 'border-transparent text-neutral-400 hover:text-neutral-300 hover:border-neutral-300'
              }`}
            >
              Classement
            </button>
            <button
              onClick={() => setActiveTab('cleansheet')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'cleansheet'
                  ? 'border-blue-500 text-blue-500'
                  : 'border-transparent text-neutral-400 hover:text-neutral-300 hover:border-neutral-300'
              }`}
            >
              Les clean sheet
            </button>
          </nav>
        </div>
      </div>

      {/* Contenu des onglets */}
      {activeTab === 'classement' && renderClassementTab()}
      {activeTab === 'cleansheet' && renderCleanSheetTab()}
    </div>
  );
};

export default CleanestPage;