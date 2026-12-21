# PF2e Session — Portail Joueurs (100 % Hors-Ligne & Sans Spoil)

Site prêt à envoyer à tes joueurs avant et pendant une séance **Pathfinder 2e Remaster** :
- **100 % sans spoil** : aucun scénario, PNJ secret, boss ou guide MJ dans ce dépôt (tout le contenu MJ reste dans `pf2e_compendium`).
- **100 % autonome & hors-ligne** : compatible GitHub Pages, mobile/tablette (*Ajouter à l'écran d'accueil*) et ouverture locale `file://`.
- **Configurable par session** via un seul fichier : `data/sessions.js`.

## Ce que trouvent tes joueurs

1. **Briefing de session sans spoil** : pitch, date/lieu, niveau, consignes, règles de table et bouton *Copier l'invitation*.
2. **Fiches de personnages de la session** : accès direct aux équipes & fiches pré-tirées, avec bouton `☆ / ★` pour épingler sa propre fiche en haut de la page.
3. **Boîte à outils de table** (sauvegardée localement sur l'appareil du joueur) :
   - Suivi Points d'Héroïsme, PV et états actifs ;
   - Lanceur de dés rapide (`d20 + mod` avec vérificateur ±10, dés de dégâts `×2 Crit`, jets nus DD 5/11/15) ;
   - Carnet de notes & butin de session exportable.
4. **Aide-Mémoire Rapide PF2e Remaster** (*Player Core*, vérifié Archives of Nethys) : 3 Actions & combat, degrés ±10 & empilement des bonus, 13 états/conditions filtrables, Mourant/Blessé/Soins/Héroïsme.
5. **Trousse Joueur complète hors-ligne** (`outils/`) : Guide des Dés, Fiche Type Annotée, Guide des Statistiques, Guide Strikers, Constructeur de Personnage (Niv. 1–20), Dictionnaire Ascendances, Dictionnaire Historiques, 25 Classes & 561 Traits.

## Préparer une nouvelle session

1. Ouvre `data/sessions.js`.
2. Modifie la session existante (date, lieu, pitch, règles de table) ou ajoute un nouvel objet dans `sessions` avec `active: true` (et mets les autres à `active: false`).
3. Si tu as de nouvelles fiches pré-tirées pour cette session, place-les dans `sessions/<slug>/` et référence-les dans `parties`.
4. Commit & push vers GitHub : la page GitHub Pages se met à jour automatiquement.

## Resynchroniser les guides & fiches depuis `pf2e_compendium`

Depuis le dossier voisin `pf2e_compendium/` :

```bash
python3 tools/sync_sessions_repo.py
```

Ce script met à jour `outils/` et `sessions/noble_disparu/` sans toucher à ton `data/sessions.js` ni à `index.html`, puis vérifie qu'il y a **0 lien cassé**, **0 dépendance externe** et **0 fichier/lien MJ**.
