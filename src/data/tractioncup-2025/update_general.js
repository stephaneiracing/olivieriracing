const fs = require('fs');

// Lire les fichiers nécessaires
const pilotesData = JSON.parse(fs.readFileSync('pilotes.json', 'utf8'));
const raceResults = JSON.parse(fs.readFileSync('manche1_results.json', 'utf8'));
const currentGeneral = JSON.parse(fs.readFileSync('general.json', 'utf8'));

console.log('Mise à jour du classement général avec les résultats de la manche1...');

// Créer un mapping des points par cust_id depuis les résultats de course
const pointsByCustomerId = {};
if (raceResults.race && raceResults.race.length > 0) {
  raceResults.race.forEach(result => {
    pointsByCustomerId[result.cust_id] = parseInt(result.pts) || 0;
  });
  console.log('Points attribués:', Object.keys(pointsByCustomerId).length, 'pilotes ont marqué des points');
} else {
  console.log('Aucun résultat de course trouvé');
}

// Mettre à jour le classement général
const updatedGeneral = currentGeneral.map(entry => {
  const points = pointsByCustomerId[entry.cust_id] || 0;
  return {
    ...entry,
    points: points
  };
});

// Trier le nouveau classement par points décroissants, puis par iRating décroissant en cas d'égalité
updatedGeneral.sort((a, b) => {
  if (b.points !== a.points) {
    return b.points - a.points; // Trier par points décroissants
  }
  // En cas d'égalité de points, trier par iRating
  const pilotA = pilotesData.find(p => p.cust_id === a.cust_id);
  const pilotB = pilotesData.find(p => p.cust_id === b.cust_id);
  const iratingA = pilotA ? pilotA.licence_sports_car.irating : 0;
  const iratingB = pilotB ? pilotB.licence_sports_car.irating : 0;
  return iratingB - iratingA;
});

// Recalculer les positions
updatedGeneral.forEach((entry, index) => {
  entry.position = index + 1;
});

// Sauvegarder le nouveau classement
fs.writeFileSync('general.json', JSON.stringify(updatedGeneral, null, 2));

console.log('Classement général mis à jour !');
console.log('Top 10 après la manche1:');
updatedGeneral.slice(0, 10).forEach((entry, index) => {
  console.log(`${index + 1}. ${entry.pilote} - ${entry.points} pts`);
});

console.log(`\nTotal: ${updatedGeneral.length} pilotes classés`);