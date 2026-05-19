# Protocole Agents Hub

`data/manifest.json` est la **source de vérité unique**. Toute session Claude
(Claude Code, dispatch, Claude normal) qui travaille sur un projet suit ce contrat.
C'est ce qui rend le suivi visible quelle que soit la session.

## Au début d'une tâche
1. Lire `data/manifest.json`.
2. Passer l'agent concerné à `"status": "working"`, remplir `currentTask`,
   `currentProject`, `sessionType` (`code` | `dispatch` | `claude`),
   `lastActiveAt` (ISO 8601 UTC).
3. Ajouter une entrée `activity` : `{ ts, agent, project, action: "started", note }`.
4. Mettre à jour `updatedAt` / `updatedBy` à la racine.

## Pendant
- Si le périmètre change, mettre à jour `currentTask`.

## À la fin
1. Repasser l'agent en `"status": "idle"` (vider `currentTask` / `currentProject`).
2. Réévaluer le projet **honnêtement** :
   - `completion` 0-100 : fonctionnalités livrées vs cible.
   - `optimization` 0-100 : tests, robustesse, perf, sécurité, propreté.
   - `score` 0-100 : jugement global d'« achevé ET optimisé ».
   - `rationale` : ce qui manque concrètement pour atteindre 100 %.
   - `todo` : liste actionnable.
   - `status` : `idea` | `in_progress` | `paused` | `done`.
3. Ajouter une entrée `activity` `action: "finished"`.
4. Garder le JSON **valide**. Si le dossier est un dépôt git, commiter le manifeste.

## Règle de score
**100 % = fonctionnellement complet ET optimisé** (tests présents, robuste,
performant, sûr), sans aucun TODO bloquant. En dessous, le `rationale` doit dire
exactement ce qui reste.

## Effet « temps réel »
L'interface relit `manifest.json` toutes les 3 s. Si tu édites le fichier pendant
que la page est ouverte sur la même copie locale, l'agent passe en vert et les
scores bougent en direct — sans rechargement.
