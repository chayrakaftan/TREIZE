# TREIZE - Notes du projet

## Architecture
| Fichier | Role |
|---------|------|
| `index.html` | Interface complete (menu, boutique, skins, lobby, jeu, fin) |
| `style.css` | Style dark theme gaming |
| `game.js` | Logique complete (cartes, AI, solo, multi WS, shop, skins, XP) |
| `server.py` | Serveur WebSocket Python (lobby multi, sessions, jeu temps reel) |

## Fonctionnalites

### Mode SOLO
- Contre 3 bots IA
- Mise en **pieces** (🪙)
- Gain XP : 1er=50xp, 2e=30xp, 3e=15xp, 4e=5xp
- Level up → gain de diamants
- Rake 5% sur chaque pot

### Mode MULTI
- Creer session (nom + mot de passe facultatif)
- Rejoindre session (liste publique + champ mdp pour privees)
- 2 a 4 joueurs
- Mise en **diamants** (💎)
- Serveur WebSocket Python (server.py, port 8765)
- Rake 5% sur chaque pot

### Systeme economique
- **Pieces** (🪙) : monnaie de base, achetable en boutique, utilisee en Solo
- **Diamants** (💎) : gagnes en montant de niveau, utilisee en Multi + achat skins
- **Boutique** : 5 packs de pieces (0.99€ a 39.99€)
- **Skins** : tables (6) et avatars (6), achetables en diamants
- **Rake** : 5% preleve sur chaque pot (pieces en solo, diamants en multi)

### XP & Niveaux
- XP requis par niveau : 100 + (niveau-1)*50
- Recompense level up : 5 + niveau*2 diamants

### Regles du jeu (Big 2 / Poker 13 cartes)
- 52 cartes, 13 par joueur
- Ordre : 3 < 4 < ... < A < 2 | ♠ < ♣ < ♦ < ♥
- Combinaisons : Simple, Paire, Brelan, Suite (3+), Full, Carre (bombe), Quinte Flush (bombe)
- 3♠ commence, jouer plus fort ou passer
- Premier a vider sa main gagne

## Lancement
- Solo : ouvrir `index.html` dans un navigateur
- Multi : lancer `python server.py` puis ouvrir `index.html`
- Dev : serveur HTTP Python sur port 3013

## Tech
- Frontend : HTML/CSS/JS pur (pas de framework)
- Backend multi : Python + websockets (pip install websockets)
- Persistence : localStorage
