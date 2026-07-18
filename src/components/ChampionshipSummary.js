import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  getLeagueById,
  getGeneralClassification,
  getPilotDetailsByLeague,
  getRaceResultsByLeagueAndRace
} from '../utils/dataLoader';

const ChampionshipSummary = () => {
  const { leagueId } = useParams();
  const navigate = useNavigate();
  const league = getLeagueById(parseInt(leagueId));
  const general = league ? getGeneralClassification(league.nom_unique) : [];
  const pilotsDetails = league ? getPilotDetailsByLeague(league.nom_unique) : [];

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

  // Calculer les statistiques
  const totalRaces = 11;
  const totalPilots = general.length;

  // Top 3
  const podium = general.slice(0, 3).map(p => {
    const details = pilotsDetails.find(d => d.cust_id === p.cust_id);
    return { ...p, stats: details?.stats_saison };
  });

  // Champion
  const champion = podium[0];

  // Pilotes ayant fait toutes les courses
  const perfectAttendance = pilotsDetails.filter(p =>
    p.stats_saison?.courses_participees === totalRaces
  ).length;

  // Pilotes les plus propres (min 8 courses)
  const cleanestPilots = general
    .filter(p => {
      const details = pilotsDetails.find(d => d.cust_id === p.cust_id);
      return details?.stats_saison?.courses_participees >= 8;
    })
    .sort((a, b) => a.incidents - b.incidents)
    .slice(0, 3)
    .map(p => {
      const details = pilotsDetails.find(d => d.cust_id === p.cust_id);
      return {
        ...p,
        courses: details?.stats_saison?.courses_participees || 0
      };
    });

  const cleanestPilot = cleanestPilots[0];

  // Plus de podiums
  const mostPodiums = pilotsDetails
    .filter(p => p.stats_saison?.podiums > 0)
    .sort((a, b) => b.stats_saison.podiums - a.stats_saison.podiums)
    .slice(0, 3)
    .map(p => {
      const g = general.find(g => g.cust_id === p.cust_id);
      return { ...g, podiums: p.stats_saison.podiums };
    });

  // Vérifier si Lucas Hermann a gagné toutes les courses
  const checkAllWins = () => {
    for (let i = 1; i <= totalRaces; i++) {
      const results = getRaceResultsByLeagueAndRace(league.nom_unique, `manche${i}`);
      if (results?.race) {
        const winner = results.race.find(r => r.position === '1' || r.position === 1);
        if (winner && winner.cust_id !== champion.cust_id) {
          return false;
        }
      }
    }
    return true;
  };

  const perfectSeason = checkAllWins();

  // Calculer les tours et km du champion
  const calculateChampionStats = () => {
    const circuitLengths = {
      'Virginia': 5.263,
      'Spa-Francorchamps': 7.004,
      'Suzuka': 5.807,
      'Watkins Glen': 5.472,
      'Phillip Island': 4.445,
      'Snetterton': 4.778,
      'Road Atlanta': 4.088,
      'Circuit Gilles Villeneuve': 4.361,
      'Red Bull Ring': 4.318,
      'Brands Hatch': 3.908,
      'Mugello': 5.245
    };

    let totalLaps = 0;
    let totalKm = 0;

    for (let i = 1; i <= totalRaces; i++) {
      const results = getRaceResultsByLeagueAndRace(league.nom_unique, `manche${i}`);

      if (results?.race) {
        const championResult = results.race.find(r => r.cust_id === champion.cust_id);

        if (championResult && championResult.best) {
          // Convertir le meilleur temps en secondes
          const [minutes, seconds] = championResult.best.split(':');
          const bestLapTime = parseFloat(minutes) * 60 + parseFloat(seconds);

          // Estimer le nombre de tours (durée de course / meilleur temps)
          const raceDuration = 45 * 60; // 45 minutes en secondes
          const laps = Math.floor(raceDuration / bestLapTime);

          totalLaps += laps;
        }
      }
    }

    // Longueur moyenne des circuits
    const avgCircuitLength = 5.0;
    totalKm = totalLaps * avgCircuitLength;

    return { totalLaps, totalKm: Math.round(totalKm) };
  };

  const championStats = calculateChampionStats();

  return (
    <div className="championship-summary p-4 md:p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-neutral-100 mb-2">
          🏆 Bilan de la Ligue
        </h1>
        <p className="text-neutral-400 text-lg">
          {league.nom} - Saison {new Date(league.date_debut).getFullYear()}
        </p>
      </div>

      {/* Domination totale */}
      {perfectSeason && (
        <div className="bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-lg p-6 mb-6 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">
                🌟 SAISON PARFAITE !
              </h2>
              <p className="text-yellow-100 text-lg">
                <span className="font-bold">{champion.pilote}</span> remporte les {totalRaces} manches du championnat !
              </p>
              <p className="text-yellow-200 text-sm mt-2">
                Une domination totale sans précédent dans l'histoire de la ligue
              </p>
            </div>
            <div className="text-6xl">👑</div>
          </div>
        </div>
      )}

      {/* Podium final */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        {podium.map((pilot, index) => {
          const positions = ['🥇', '🥈', '🥉'];
          const colors = [
            'from-yellow-600 to-yellow-500',
            'from-gray-400 to-gray-500',
            'from-orange-600 to-orange-500'
          ];

          return (
            <div
              key={pilot.cust_id}
              className={`bg-gradient-to-br ${colors[index]} rounded-lg p-6 text-white shadow-lg transform ${index === 0 ? 'scale-105' : ''}`}
            >
              <div className="text-4xl mb-2">{positions[index]}</div>
              <h3 className="text-xl font-bold mb-3">{pilot.pilote}</h3>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Points :</span>
                  <span className="font-bold">{pilot.points}</span>
                </div>
                <div className="flex justify-between">
                  <span>Courses :</span>
                  <span className="font-bold">{pilot.stats?.courses_participees || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span>Podiums :</span>
                  <span className="font-bold">{pilot.stats?.podiums || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span>Incidents :</span>
                  <span className="font-bold">{pilot.incidents}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Faits marquants */}
      <div className="bg-neutral-800 rounded-lg p-6 mb-6">
        <h2 className="text-2xl font-bold text-neutral-100 mb-4">
          📋 Faits marquants
        </h2>
        <div className="space-y-4 text-neutral-200">
          <div className="flex items-start">
            <span className="text-2xl mr-3">🏁</span>
            <div>
              <p className="font-semibold">Performance historique</p>
              <p className="text-neutral-400 text-sm">
                <span className="font-bold text-neutral-200">{champion.pilote}</span> réalise un carton plein avec {totalRaces} victoires en {totalRaces} courses,
                décrochant le titre avec {champion.points} points.
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <span className="text-2xl mr-3">⚔️</span>
            <div>
              <p className="font-semibold">Combat pour le podium</p>
              <p className="text-neutral-400 text-sm">
                <span className="font-bold text-neutral-200">{podium[1]?.pilote}</span> ({podium[1]?.points} pts) et <span className="font-bold text-neutral-200">{podium[2]?.pilote}</span> ({podium[2]?.points} pts)
                se livrent une bataille acharnée pour la deuxième place.
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <span className="text-2xl mr-3">🧼</span>
            <div>
              <p className="font-semibold">Pilote le plus propre</p>
              <p className="text-neutral-400 text-sm">
                <span className="font-bold text-neutral-200">{cleanestPilot?.pilote}</span> termine la saison avec seulement {cleanestPilot?.incidents} incidents,
                soit une moyenne de {(cleanestPilot?.incidents / cleanestPilot?.courses).toFixed(2)} par course.
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <span className="text-2xl mr-3">🎖️</span>
            <div>
              <p className="font-semibold">Médaille de bronze du Hall of Clean</p>
              <p className="text-neutral-400 text-sm">
                <span className="font-bold text-neutral-200">{cleanestPilots[2]?.pilote}</span> complète le podium des pilotes les plus propres avec {cleanestPilots[2]?.incidents} incidents
                en {cleanestPilots[2]?.courses} courses, soit {(cleanestPilots[2]?.incidents / cleanestPilots[2]?.courses).toFixed(2)} par course.
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <span className="text-2xl mr-3">💪</span>
            <div>
              <p className="font-semibold">Régularité exemplaire</p>
              <p className="text-neutral-400 text-sm">
                {perfectAttendance} pilotes ont participé à l'intégralité des {totalRaces} manches,
                démontrant un engagement remarquable.
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <span className="text-2xl mr-3">🎯</span>
            <div>
              <p className="font-semibold">Participation record</p>
              <p className="text-neutral-400 text-sm">
                {totalPilots} pilotes inscrits ont pris part à ce championnat,
                faisant de cette saison l'une des plus compétitives de la ligue.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Statistiques de la saison */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Records individuels */}
        <div className="bg-neutral-800 rounded-lg p-6">
          <h3 className="text-xl font-bold text-neutral-100 mb-4">
            🏅 Records individuels
          </h3>
          <div className="space-y-3">
            <div>
              <p className="text-neutral-400 text-sm">Plus de podiums</p>
              <div className="mt-1 space-y-1">
                {mostPodiums.slice(0, 3).map((p, i) => (
                  <p key={p.cust_id} className="text-neutral-200">
                    {i + 1}. {p.pilote} - <span className="font-bold text-yellow-400">{p.podiums}</span> podiums
                  </p>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-neutral-700">
              <p className="text-neutral-400 text-sm">Meilleure moyenne de position</p>
              <p className="text-neutral-200 mt-1">
                {champion.pilote} - <span className="font-bold text-green-400">
                  {champion.stats?.moyenne_position?.toFixed(1) || 'N/A'}
                </span>
              </p>
            </div>

            <div className="pt-3 border-t border-neutral-700">
              <p className="text-neutral-400 text-sm">Champion incidents</p>
              <p className="text-neutral-200 mt-1">
                {cleanestPilot?.pilote} - <span className="font-bold text-blue-400">
                  {cleanestPilot?.incidents} incidents
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Chiffres clés */}
        <div className="bg-neutral-800 rounded-lg p-6">
          <h3 className="text-xl font-bold text-neutral-100 mb-4">
            📊 Chiffres clés
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-neutral-700 rounded-lg">
              <div className="text-3xl font-bold text-blue-400">{totalRaces}</div>
              <div className="text-neutral-400 text-sm mt-1">Manches</div>
            </div>
            <div className="text-center p-4 bg-neutral-700 rounded-lg">
              <div className="text-3xl font-bold text-green-400">{totalPilots}</div>
              <div className="text-neutral-400 text-sm mt-1">Pilotes</div>
            </div>
            <div className="text-center p-4 bg-neutral-700 rounded-lg">
              <div className="text-3xl font-bold text-yellow-400">{championStats.totalLaps}</div>
              <div className="text-neutral-400 text-sm mt-1">Tours du champion</div>
            </div>
            <div className="text-center p-4 bg-neutral-700 rounded-lg">
              <div className="text-3xl font-bold text-purple-400">{championStats.totalKm}</div>
              <div className="text-neutral-400 text-sm mt-1">Km parcourus</div>
            </div>
          </div>
        </div>
      </div>

      {/* Boutons de navigation */}
      <div className="flex flex-wrap gap-4 justify-center">
        <button
          onClick={() => navigate(`/league/${leagueId}/general`)}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
        >
          Voir le classement final
        </button>
        <button
          onClick={() => navigate(`/league/${leagueId}/pilots`)}
          className="px-6 py-3 bg-neutral-700 hover:bg-neutral-600 text-white rounded-lg font-semibold transition-colors"
        >
          Voir tous les pilotes
        </button>
        <button
          onClick={() => navigate(`/league/${leagueId}/cleanest`)}
          className="px-6 py-3 bg-neutral-700 hover:bg-neutral-600 text-white rounded-lg font-semibold transition-colors"
        >
          Hall of Clean
        </button>
      </div>
    </div>
  );
};

export default ChampionshipSummary;
