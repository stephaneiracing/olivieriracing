const fs = require('fs');

// Lire les fichiers nécessaires
const pilotesData = JSON.parse(fs.readFileSync('pilotes.json', 'utf8'));
const currentGeneral = JSON.parse(fs.readFileSync('general.json', 'utf8'));

console.log('Mise à jour du classement général avec départage par positions...');

// Lister toutes les manches avec résultats disponibles
const availableRaces = [];
for (let i = 1; i <= 11; i++) {
  try {
    const raceResults = JSON.parse(fs.readFileSync(`manche${i}_results.json`, 'utf8'));
    if (raceResults.race && raceResults.race.length > 0) {
      availableRaces.push({
        mancheNumber: i,
        results: raceResults.race
      });
      console.log(`Manche ${i}: ${raceResults.race.length} résultats trouvés`);
    }
  } catch (error) {
    // Fichier non trouvé ou vide, ignorer
  }
}

console.log(`Total: ${availableRaces.length} manches avec résultats`);
console.log('Règle: Seuls les 8 meilleurs résultats de chaque pilote sont comptabilisés');

// Calculer les points totaux et collecter les positions pour chaque pilote
const pilotStats = {};

// Initialiser les stats pour tous les pilotes
currentGeneral.forEach(entry => {
  pilotStats[entry.cust_id] = {
    cust_id: entry.cust_id,
    pilote: entry.pilote,
    totalPoints: 0,
    totalIncidents: 0, // Somme des incidents des 8 meilleures manches
    raceResults: [], // Tous les résultats de course
    selectedRaces: [], // Les 8 meilleurs résultats sélectionnés
    racePositions: [], // Positions des 8 meilleures courses (pour départage)
    bestPositions: [], // Positions triées par meilleure performance
    averagePosition: 999, // Position moyenne (999 = pas de participation)
    racesPlayed: 0, // Nombre total de courses disputées
    racesCountedForPoints: 0 // Nombre de courses comptées (max 8)
  };
});

// Collecter les données de toutes les courses
availableRaces.forEach(race => {
  race.results.forEach(result => {
    const custId = result.cust_id;
    const points = parseInt(result.pts) || 0;
    const position = parseInt(result.position) || 999;
    const incidents = parseInt(result.inc) || 0;
    
    if (pilotStats[custId]) {
      // Stocker tous les résultats de course
      pilotStats[custId].raceResults.push({
        mancheNumber: race.mancheNumber,
        points: points,
        position: position,
        incidents: incidents
      });
      pilotStats[custId].racesPlayed++;
    }
  });
});

// Sélectionner les 8 meilleurs résultats pour chaque pilote
Object.values(pilotStats).forEach(pilot => {
  if (pilot.raceResults.length > 0) {
    // Trier par points décroissants (puis par position si égalité)
    pilot.raceResults.sort((a, b) => {
      if (b.points !== a.points) {
        return b.points - a.points;
      }
      return a.position - b.position;
    });
    
    // Prendre les 8 meilleurs résultats
    pilot.selectedRaces = pilot.raceResults.slice(0, 8);
    pilot.racesCountedForPoints = pilot.selectedRaces.length;
    
    // Calculer les totaux basés sur les 8 meilleurs
    pilot.totalPoints = pilot.selectedRaces.reduce((sum, race) => sum + race.points, 0);
    pilot.totalIncidents = pilot.selectedRaces.reduce((sum, race) => sum + race.incidents, 0);
    pilot.racePositions = pilot.selectedRaces.map(race => race.position);
  }
});

// Calculer les statistiques de départage pour chaque pilote
Object.values(pilotStats).forEach(pilot => {
  if (pilot.racePositions.length > 0) {
    // Trier les positions par performance (meilleures d'abord)
    pilot.bestPositions = [...pilot.racePositions].sort((a, b) => a - b);
    
    // Calculer la position moyenne de toutes les courses
    const validPositions = pilot.racePositions.filter(pos => pos < 999);
    pilot.averagePosition = validPositions.length > 0 
      ? validPositions.reduce((sum, pos) => sum + pos, 0) / validPositions.length 
      : 999;
      
    // Calculer la moyenne des meilleures positions (critère principal de départage)
    // On prend les meilleures positions jusqu'à un maximum raisonnable
    const bestPositionsForAverage = pilot.bestPositions.filter(pos => pos < 999);
    pilot.averageBestPosition = bestPositionsForAverage.length > 0
      ? bestPositionsForAverage.reduce((sum, pos) => sum + pos, 0) / bestPositionsForAverage.length
      : 999;
  } else {
    pilot.averageBestPosition = 999;
  }
});

// Fonction de comparaison pour le départage
const compareDrivers = (a, b) => {
  const statsA = pilotStats[a.cust_id];
  const statsB = pilotStats[b.cust_id];
  
  // 1. D'abord comparer les points totaux
  if (statsB.totalPoints !== statsA.totalPoints) {
    return statsB.totalPoints - statsA.totalPoints;
  }
  
  // 2. En cas d'égalité de points, utiliser la position moyenne (toutes les courses disputées)
  if (statsA.averagePosition !== statsB.averagePosition) {
    return statsA.averagePosition - statsB.averagePosition;
  }
  
  // 3. Si toujours égalité, comparer la moyenne des meilleures positions
  if (statsA.averageBestPosition !== statsB.averageBestPosition) {
    return statsA.averageBestPosition - statsB.averageBestPosition;
  }
  
  // 4. Si toujours égalité, comparer position par position (meilleures d'abord)
  const maxPositions = Math.max(statsA.bestPositions.length, statsB.bestPositions.length);
  
  for (let i = 0; i < maxPositions; i++) {
    const posA = statsA.bestPositions[i] || 999;
    const posB = statsB.bestPositions[i] || 999;
    
    if (posA !== posB) {
      return posA - posB; // Meilleure position gagne
    }
  }
  
  // 5. Dernier recours : iRating
  const pilotA = pilotesData.find(p => p.cust_id === a.cust_id);
  const pilotB = pilotesData.find(p => p.cust_id === b.cust_id);
  const iratingA = pilotA ? pilotA.licence_sports_car.irating : 0;
  const iratingB = pilotB ? pilotB.licence_sports_car.irating : 0;
  return iratingB - iratingA;
};

// Mettre à jour et trier le classement
const updatedGeneral = currentGeneral.map(entry => ({
  ...entry,
  points: pilotStats[entry.cust_id].totalPoints,
  incidents: pilotStats[entry.cust_id].totalIncidents
}));

// Trier avec la nouvelle logique de départage
updatedGeneral.sort(compareDrivers);

// Recalculer les positions
updatedGeneral.forEach((entry, index) => {
  entry.position = index + 1;
});

// Sauvegarder le nouveau classement
fs.writeFileSync('general.json', JSON.stringify(updatedGeneral, null, 2));

console.log('\n=== CLASSEMENT GÉNÉRAL MIS À JOUR ===');
console.log('Basé sur les 8 meilleurs résultats de chaque pilote');
console.log('Avec départage par meilleures positions en course\n');

// Afficher le top 15 avec détails du départage
updatedGeneral.slice(0, 15).forEach((entry, index) => {
  const stats = pilotStats[entry.cust_id];
  const racesPlayed = stats.racesPlayed;
  const racesCounted = stats.racesCountedForPoints;
  const avgPos = stats.racePositions.length > 0 ? stats.averagePosition.toFixed(1) : 'N/A';
  const bestPositions = stats.bestPositions.slice(0, 3).join('-') || 'N/A';
  
  const racesInfo = racesPlayed > 8 ? `${racesCounted}/${racesPlayed} courses` : `${racesPlayed} courses`;
  
  console.log(`${(index + 1).toString().padStart(2)}. ${entry.pilote.padEnd(25)} ${entry.points.toString().padStart(3)} pts | ${entry.incidents.toString().padStart(2)} inc | ${racesInfo.padEnd(13)} | Pos moy: ${avgPos} | Top-3: ${bestPositions}`);
});

// Afficher les cas d'égalité de points
console.log('\n=== ANALYSE DES ÉGALITÉS ===');
const pointGroups = {};
updatedGeneral.forEach(entry => {
  if (!pointGroups[entry.points]) {
    pointGroups[entry.points] = [];
  }
  pointGroups[entry.points].push(entry);
});

Object.entries(pointGroups)
  .filter(([points, drivers]) => drivers.length > 1)
  .sort((a, b) => parseInt(b[0]) - parseInt(a[0]))
  .forEach(([points, drivers]) => {
    console.log(`\n${drivers.length} pilotes à ${points} points:`);
    drivers.forEach(driver => {
      const stats = pilotStats[driver.cust_id];
      const bestPos = stats.bestPositions.slice(0, 5).join('-') || 'N/A';
      console.log(`  ${driver.position.toString().padStart(2)}. ${driver.pilote.padEnd(25)} | Meilleures pos: ${bestPos}`);
    });
  });

console.log(`\nTotal: ${updatedGeneral.length} pilotes classés`);
console.log('Classement sauvegardé dans general.json');