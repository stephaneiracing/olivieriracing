# Test du Nouveau Système de Classement Général

## Comment utiliser le nouveau script

1. **Naviguer vers le dossier de données :**
   ```bash
   cd src/data/tractioncup-2025
   ```

2. **Lancer le nouveau calcul de classement :**
   ```bash
   node update_general_advanced.js
   ```

3. **Le script va :**
   - Analyser tous les fichiers de résultats disponibles (manche1_results.json, manche2_results.json, etc.)
   - Calculer les points totaux pour chaque pilote
   - Appliquer la logique de départage en cas d'égalité
   - Sauvegarder le nouveau classement dans general.json
   - Afficher un rapport détaillé

## Logique de Départage

En cas d'égalité de points, les pilotes sont départagés dans cet ordre :

1. **Positions en course** : Comparaison position par position (meilleure d'abord)
   - Le pilote avec la meilleure position gagne
   - Si égalité sur la meilleure position, on compare la 2ème meilleure, puis la 3ème, etc.

2. **Position moyenne** : Si toujours égalité, celui qui a la meilleure position moyenne

3. **iRating** : En dernier recours, l'iRating le plus élevé

## Exemple de Départage

Supposons deux pilotes avec 25 points chacun :

**Pilote A :** Positions [2, 5, 8] → Meilleures : 2-5-8
**Pilote B :** Positions [3, 4, 6] → Meilleures : 3-4-6

→ **Pilote A gagne** car sa meilleure position (2) est meilleure que celle du Pilote B (3)

## Affichage sur le Site

Le composant React affiche maintenant :
- Le nombre de courses disputées par pilote
- Les 3 meilleures positions de chaque pilote
- Une indication visuelle (*) pour les égalités de points
- La position moyenne pour les pilotes à égalité

## Vérification

Pour vérifier que le système fonctionne :

1. Comparer l'ancien et le nouveau classement
2. Vérifier que les pilotes à égalité de points sont correctement départagés
3. S'assurer que l'affichage sur le site reflète la logique de départage