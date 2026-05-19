# Agents Hub

Interface 3D (espace premium) pour visualiser **tous tes projets** et **tes agents
Claude**, avec un score 0-100 % d'achèvement et d'optimisation par projet.
Ce n'est pas un jeu : c'est un centre de contrôle.

- **Planètes** = projets. Taille ∝ avancement, couleur = statut, anneau lumineux = score.
  Les projets non terminés pulsent. Clic = fiche détaillée (barres, jugement, todo).
- **Satellites** = agents en orbite autour du cœur. Vert pulsé = en train de
  travailler, avec un faisceau vers le projet en cours.
- **Tiroir droit** = liste des agents + flux d'activité + légende.
- **Filtres / recherche** en haut. Glisser = orbite, molette = zoom, Échap = vue globale.

## Lancer

Le rendu 3D utilise des **modules ES** → le double-clic sur `index.html`
(`file://`) **ne fonctionne pas**. Lance un petit serveur local :

```bash
cd agents
python -m http.server 8080
```

Puis ouvre <http://localhost:8080>.

> Première ouverture : connexion requise (Three.js chargé depuis un CDN).

## Mise à jour

Tout passe par `data/manifest.json` — voir **[PROTOCOL.md](PROTOCOL.md)**.
Dans n'importe quelle session Claude, dis simplement :
« suis le protocole Agents Hub » et les scores + statuts d'agents seront tenus
à jour dans ce fichier.

## Structure

| Fichier | Rôle |
|---|---|
| `index.html` | Page + overlay HUD |
| `style.css` | Thème verre / espace premium |
| `main.js` | Scène 3D Three.js + polling du manifeste |
| `data/manifest.json` | **Source de vérité** (projets, agents, activité) |
| `PROTOCOL.md` | Contrat de mise à jour cross-session |
