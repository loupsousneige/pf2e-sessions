/**
 * Configuration des sessions Joueurs (100 % sans spoil)
 * -----------------------------------------------------
 * Modifie ce fichier avant chaque partie pour mettre à jour :
 *  - la session active (`active: true`)
 *  - la date, l'horaire, le lieu / lien vocal
 *  - le pitch sans spoil, les consignes et les règles de table
 *  - les équipes / fiches de personnages à afficher
 *
 * Astuce : tu peux garder plusieurs sessions dans `sessions` et basculer
 * facilement avec le sélecteur en haut de la page.
 */
window.PF2E_SESSIONS_CONFIG = {
  tableTitleFr: "Table Pathfinder 2e Remaster",
  tableTitleEn: "Pathfinder 2e Remaster Table",
  gmName: "Le Maître du Jeu",
  sessions: [
    {
      id: "delicieux_festin",
      active: true,
      badgeFr: "One-Shot • Horreur Rurale & Enquête",
      badgeEn: "One-Shot • Rural Horror & Investigation",
      titleFr: "Un Délicieux Festin",
      titleEn: "A Delicious Feast",
      subtitleFr: "Des villageois disparaissent dans les trois hameaux de la vallée — 100 % sans spoil",
      subtitleEn: "Villagers are vanishing across the valley's three hamlets — 100% spoiler-free",
      scheduleFr: "Prochaine session : à confirmer",
      scheduleEn: "Next session: TBD",
      locationFr: "Table / En ligne",
      locationEn: "Tabletop / Online",
      levelFr: "Niveau 1",
      levelEn: "Level 1",
      playersFr: "4–5 joueurs",
      playersEn: "4–5 players",
      durationFr: "3–4 heures",
      durationEn: "3–4 hours",
      ancestryRuleFr: "6 Jeunes Villageois Humains",
      ancestryRuleEn: "6 Young Human Villagers",
      pitchFr: "Depuis deux semaines, des villageois disparaissent dans les trois hameaux de la vallée. Dans leurs maisons dévastées, on ne retrouve que des meubles broyés et des morceaux de corps déchiquetés. Las d'attendre dans la terreur derrière des portes barricadées, vous — un groupe de jeunes villageois — décidez de prendre vos armes et votre courage pour traquer la créature qui hante vos terres avant qu'elle ne frappe à nouveau.",
      pitchEn: "Over the past two weeks, villagers have been vanishing across the three hamlets of the valley. In their homes, nothing remains except splintered furniture and gruesome, torn-apart remains. Tired of waiting in terror behind bolted doors, you—a band of young villagers—grab your tools, blades, and courage to track down whatever stalks your homes before the next night falls.",
      checklistFr: [
        "Choisis l'un des 6 Jeunes Villageois Niveau 1 ci-dessous (clique ☆ pour épingler ta fiche en haut de la page).",
        "Inscris le nom de ton personnage sur ta fiche (ou clique 🎲 pour un nom aléatoire) — tout se sauvegarde automatiquement.",
        "Prépare un set de dés ou utilise le lanceur rapide intégré à cette page.",
        "Débutant PF2e ? Parcours 2 minutes la Fiche Type Annotée et le Guide des Dés avant de partir !"
      ],
      checklistEn: [
        "Pick 1 of the 6 Level-1 Young Villagers below (click ☆ to pin your sheet to the top of the page).",
        "Write your character's name on your sheet (or click 🎲 for a random name)—everything auto-saves.",
        "Bring a dice set or use the quick dice roller built into this page.",
        "New to PF2e? Skim the Annotated Template Sheet and Dice Guide for 2 minutes before setting out!"
      ],
      tableRulesFr: [
        "Règles officielles Pathfinder 2e Remaster (Player Core / Player Core 2) — Niveau 1.",
        "Points d'Héroïsme : 1 point au départ (max 3). 1 point = relancer un d20 ; tous tes points = stabiliser à 0 PV sans augmenter Blessé.",
        "Solidarité villageoise : au Niveau 1 chaque +1 compte — Flankez, Aidez vos amis, utilisez vos sorts et soignez-vous entre les scènes !"
      ],
      tableRulesEn: [
        "Official Pathfinder 2e Remaster rules (Player Core / Player Core 2) — Level 1.",
        "Hero Points: 1 at start (max 3). Spend 1 to reroll a d20; spend all remaining to stabilize at 0 HP without increasing Wounded.",
        "Village teamwork: at Level 1 every +1 counts—Flank, Aid each other, use your spells, and heal up between scenes!"
      ],
      partyPortalHref: "./sessions/delicieux_festin/equipes_joueurs.html",
      partyPortalLabelFr: "🧙 Ouvrir le Portail des 6 Jeunes Villageois (Niv. 1)",
      partyPortalLabelEn: "🧙 Open the 6 Young Villagers Portal (Lv 1)",
      parties: [
        {
          id: "jeunes-val-fougere",
          titleFr: "Les Jeunes de Val-Fougère (6 au choix)",
          titleEn: "Youths of Val-Fougère (Pick 4–5 of 6)",
          diffFr: "Niveau 1 • Humains",
          diffEn: "Level 1 • Humans",
          descFr: "6 villageois complémentaires prêts à jouer (chacun avec son équipement de départ ≤ 15 po, ses dons et ses sorts vérifiés Remaster).",
          descEn: "6 complementary ready-to-play villagers (each with verified Remaster Level-1 starting gear ≤ 15 gp, feats, and spells).",
          members: [
            { labelFr: "Apprenti Forgeron (Guerrier)", labelEn: "Blacksmith's Apprentice (Fighter)", roleFr: "Tank / Précision +9", roleEn: "Tank / +9 Accuracy", href: "./sessions/delicieux_festin/personnages/01-forgeron.html" },
            { labelFr: "Bûcheron (Barbare)", labelEn: "Woodcutter (Barbarian)", roleFr: "Cogneur / 23+4 PV", roleEn: "Heavy Striker / 23+4 HP", href: "./sessions/delicieux_festin/personnages/02-bucheron.html" },
            { labelFr: "Chasseur du hameau (Rôdeur)", labelEn: "Hamlet Hunter (Ranger)", roleFr: "Pisteur / Tir précis", roleEn: "Tracker / Precision Bow", href: "./sessions/delicieux_festin/personnages/03-chasseur.html" },
            { labelFr: "Dégourdi du village (Roublard)", labelEn: "Clever Youth (Rogue)", roleFr: "11 Compétences / Sournoise", roleEn: "11 Skills / Sneak Attack", href: "./sessions/delicieux_festin/personnages/04-degourdi.html" },
            { labelFr: "Aide-Guérisseur (Prêtre)", labelEn: "Village Healer (Cleric)", roleFr: "4× Guérison / Bouclier", roleEn: "4× Heal / Shield", href: "./sessions/delicieux_festin/personnages/05-guerisseur.html" },
            { labelFr: "Conteur de taverne (Barde)", labelEn: "Tavern Storyteller (Bard)", roleFr: "Buffs +1/+1 / Social", roleEn: "+1/+1 Buffs / Social", href: "./sessions/delicieux_festin/personnages/06-conteur.html" }
          ]
        }
      ]
    },
    {
      id: "noble_disparu",
      active: false,
      badgeFr: "One-Shot • Enquête & Action",
      badgeEn: "One-Shot • Investigation & Action",
      titleFr: "Le Second Prince Disparu",
      titleEn: "The Missing Second Prince",
      subtitleFr: "Mission discrète aux confins ruraux du royaume — 100 % sans spoil",
      subtitleEn: "A discreet mission into the rural borderlands — 100% spoiler-free",
      scheduleFr: "Prochaine session : à confirmer",
      scheduleEn: "Next session: TBD",
      locationFr: "Table / En ligne",
      locationEn: "Tabletop / Online",
      levelFr: "Niveau 3",
      levelEn: "Level 3",
      playersFr: "4–5 joueurs",
      playersEn: "4–5 players",
      durationFr: "3–5 heures",
      durationEn: "3–5 hours",
      ancestryRuleFr: "Équipes 100 % Humaines",
      ancestryRuleEn: "100% Human Parties",
      pitchFr: "Depuis trois jours, le Second Prince Cassien a disparu de ses appartements royaux sans laisser de rançon ni de trace de lutte. Pour éviter une panique politique à la Cour, le capitaine Lucian Vance mandate discrètement un groupe d'aventuriers humains fiables afin de suivre la piste du prince jusqu'aux confins ruraux du royaume — et de le ramener vivant avant que la rumeur n'éclate.",
      pitchEn: "For three days, Second Prince Cassien has vanished from his royal quarters with no ransom note and no sign of forced entry. To prevent political panic at court, Captain Lucian Vance discreetly hires a reliable human adventuring squad to follow the prince's trail into the rural borderlands—and bring him home alive before rumors ignite.",
      checklistFr: [
        "Choisis une fiche dans l'une des 5 équipes pré-tirées (ou prépare un Humain Niveau 3 avec le Constructeur).",
        "Inscris le nom de ton personnage directement sur ta fiche (ou clique sur 🎲 pour un nom aléatoire) — il se sauvegarde automatiquement.",
        "Prépare un set de dés (d20 + d4 à d12) ou utilise le lanceur rapide intégré à cette page.",
        "Si c'est ta première partie de PF2e, parcours 2 minutes la Fiche Type Annotée et le Guide des Dés."
      ],
      checklistEn: [
        "Pick a character sheet from one of the 5 pre-made parties (or build a Level 3 Human with the Character Builder).",
        "Enter your character's name directly on your sheet (or click 🎲 for a random name)—it saves automatically.",
        "Bring a set of dice (d20 + d4–d12) or use the built-in quick dice roller on this page.",
        "If this is your first PF2e game, skim the Annotated Template Sheet and the Dice Guide for 2 minutes."
      ],
      tableRulesFr: [
        "Règles officielles Pathfinder 2e Remaster (Player Core / Player Core 2).",
        "Points d'Héroïsme : 1 point par joueur en début de séance (max 3). Dépenser 1 point pour relancer un d20, ou tous tes points pour stabiliser à 0 PV sans augmenter Blessé.",
        "Travail d'équipe : en PF2e, un +1 ou -1 change aussi bien les chances de toucher que les coups critiques (±10) — pensez à Flanker, Démoraliser, Aider et soigner entre les combats !"
      ],
      tableRulesEn: [
        "Official Pathfinder 2e Remaster rules (Player Core / Player Core 2).",
        "Hero Points: 1 point per player at session start (max 3). Spend 1 to reroll a d20, or spend all remaining points to stabilize at 0 HP without increasing Wounded.",
        "Teamwork matters: in PF2e, every +1 or -1 shifts both hit and crit odds (±10)—Flank, Demoralize, Aid, and heal up between fights!"
      ],
      partyPortalHref: "./sessions/noble_disparu/equipes_joueurs.html",
      partyPortalLabelFr: "🧙 Ouvrir le Portail des 5 Équipes (23 fiches)",
      partyPortalLabelEn: "🧙 Open the 5 Parties Portal (23 sheets)",
      parties: [
        {
          id: "equipe-01-classique",
          titleFr: "Équipe 1 — Classique",
          titleEn: "Party 1 — Classic",
          diffFr: "Facile • Idéal débutants",
          diffEn: "Easy • Beginner-friendly",
          descFr: "Ligne de front solide, soins divins fiables et soutien polyvalent.",
          descEn: "Solid frontline, reliable divine healing, and versatile support.",
          members: [
            { labelFr: "Guerrier", labelEn: "Fighter", roleFr: "Tank / Précision", roleEn: "Tank / Precision", href: "./sessions/noble_disparu/equipes/equipe-01-classique/01-guerrier.html" },
            { labelFr: "Barbare", labelEn: "Barbarian", roleFr: "Dégâts mêlée", roleEn: "Melee Striker", href: "./sessions/noble_disparu/equipes/equipe-01-classique/02-barbare.html" },
            { labelFr: "Prêtre", labelEn: "Cleric", roleFr: "Soins / Divin", roleEn: "Healer / Divine", href: "./sessions/noble_disparu/equipes/equipe-01-classique/03-pretre.html" },
            { labelFr: "Rôdeur", labelEn: "Ranger", roleFr: "Distance / Pistage", roleEn: "Ranged / Scout", href: "./sessions/noble_disparu/equipes/equipe-01-classique/04-rodeur.html" },
            { labelFr: "Barde (5e)", labelEn: "Bard (5th)", roleFr: "Buffs / Occulte", roleEn: "Buffs / Occult", optional: true, href: "./sessions/noble_disparu/equipes/equipe-01-classique/05-barde.html" }
          ]
        },
        {
          id: "equipe-02-frontiere",
          titleFr: "Équipe 2 — Frontière",
          titleEn: "Party 2 — Frontier",
          diffFr: "Facile–Moyen • Éclaireurs",
          diffEn: "Easy–Medium • Scouts",
          descFr: "Groupe mobile mêlant pistage, discrétion, soins et magie innée.",
          descEn: "Mobile squad mixing tracking, stealth, healing, and innate magic.",
          members: [
            { labelFr: "Barbare", labelEn: "Barbarian", roleFr: "Choc mêlée", roleEn: "Melee Bruiser", href: "./sessions/noble_disparu/equipes/equipe-02-frontiere/01-barbare.html" },
            { labelFr: "Rôdeur", labelEn: "Ranger", roleFr: "Pisteur / Tir", roleEn: "Tracker / Ranged", href: "./sessions/noble_disparu/equipes/equipe-02-frontiere/02-rodeur.html" },
            { labelFr: "Roublard", labelEn: "Rogue", roleFr: "Compétences / Sournoise", roleEn: "Skills / Sneak", href: "./sessions/noble_disparu/equipes/equipe-02-frontiere/03-roublard.html" },
            { labelFr: "Prêtre", labelEn: "Cleric", roleFr: "Soins / Soutien", roleEn: "Healing / Support", href: "./sessions/noble_disparu/equipes/equipe-02-frontiere/04-pretre.html" },
            { labelFr: "Ensorceleur (5e)", labelEn: "Sorcerer (5th)", roleFr: "Magie spontanée", roleEn: "Spontaneous Magic", optional: true, href: "./sessions/noble_disparu/equipes/equipe-02-frontiere/05-ensorceleur.html" }
          ]
        },
        {
          id: "equipe-03-chasseurs",
          titleFr: "Équipe 3 — Chasseurs",
          titleEn: "Party 3 — Hunters",
          diffFr: "Moyen • 4 joueurs",
          diffEn: "Medium • 4 players",
          descFr: "Tactique de terrain, magie primale et contrôle des rencontres.",
          descEn: "Field tactics, primal magic, and encounter control.",
          members: [
            { labelFr: "Rôdeur", labelEn: "Ranger", roleFr: "Chasseur / Tir", roleEn: "Hunter / Ranged", href: "./sessions/noble_disparu/equipes/equipe-03-chasseurs/01-rodeur.html" },
            { labelFr: "Guerrier", labelEn: "Fighter", roleFr: "Ligne de front", roleEn: "Frontline", href: "./sessions/noble_disparu/equipes/equipe-03-chasseurs/02-guerrier.html" },
            { labelFr: "Druide", labelEn: "Druid", roleFr: "Primal / Soins", roleEn: "Primal / Healing", href: "./sessions/noble_disparu/equipes/equipe-03-chasseurs/03-druide.html" },
            { labelFr: "Barde", labelEn: "Bard", roleFr: "Chants / Social", roleEn: "Buffs / Social", href: "./sessions/noble_disparu/equipes/equipe-03-chasseurs/04-barde.html" }
          ]
        },
        {
          id: "equipe-04-urbaine",
          titleFr: "Équipe 4 — Escouade Urbaine",
          titleEn: "Party 4 — Urban Squad",
          diffFr: "Moyen • Enquête & Style",
          diffEn: "Medium • Investigation & Style",
          descFr: "Duelliste flamboyant, tireur d'élite, enquêteur discret et soutien social.",
          descEn: "Flamboyant duelist, sharpshooter, stealthy scout, and social support.",
          members: [
            { labelFr: "Bretteur", labelEn: "Swashbuckler", roleFr: "Panache / Duel", roleEn: "Panache / Duel", href: "./sessions/noble_disparu/equipes/equipe-04-urbaine/01-bretteur.html" },
            { labelFr: "Roublard", labelEn: "Rogue", roleFr: "Infiltration / Enquête", roleEn: "Stealth / Skills", href: "./sessions/noble_disparu/equipes/equipe-04-urbaine/02-roublard.html" },
            { labelFr: "Pistolero", labelEn: "Gunslinger", roleFr: "Critiques à distance", roleEn: "Ranged Crits", href: "./sessions/noble_disparu/equipes/equipe-04-urbaine/03-pistolero.html" },
            { labelFr: "Barde", labelEn: "Bard", roleFr: "Social / Buffs", roleEn: "Social / Buffs", href: "./sessions/noble_disparu/equipes/equipe-04-urbaine/04-barde.html" },
            { labelFr: "Prêtre (5e)", labelEn: "Cleric (5th)", roleFr: "Soins / Protection", roleEn: "Healing / Protection", optional: true, href: "./sessions/noble_disparu/equipes/equipe-04-urbaine/05-pretre.html" }
          ]
        },
        {
          id: "equipe-05-occultistes",
          titleFr: "Équipe 5 — Occultistes & Esprits",
          titleEn: "Party 5 — Occultists & Spirits",
          diffFr: "Avancé • 4 joueurs",
          diffEn: "Advanced • 4 players",
          descFr: "Classes tactiques spécialisées dans l'ésotérisme, les faiblesses et les esprits.",
          descEn: "Tactical classes focused on esoterica, monster weaknesses, and spirits.",
          members: [
            { labelFr: "Animiste", labelEn: "Animist", roleFr: "Apparitions / Divin", roleEn: "Apparitions / Divine", href: "./sessions/noble_disparu/equipes/equipe-05-occultistes/01-animiste.html" },
            { labelFr: "Psychique", labelEn: "Psychic", roleFr: "Psyché / Salve", roleEn: "Psyche / Burst", href: "./sessions/noble_disparu/equipes/equipe-05-occultistes/02-psychique.html" },
            { labelFr: "Invocateur", labelEn: "Summoner", roleFr: "Eidolon / Duo", roleEn: "Eidolon / Duo", href: "./sessions/noble_disparu/equipes/equipe-05-occultistes/03-invocateur.html" },
            { labelFr: "Thaumaturge", labelEn: "Thaumaturge", roleFr: "Faiblesses / Savoir", roleEn: "Weaknesses / Lore", href: "./sessions/noble_disparu/equipes/equipe-05-occultistes/04-thaumaturge.html" }
          ]
        }
      ]
    },
    {
      id: "session_libre",
      active: false,
      badgeFr: "Mode Libre • Campagne / Création",
      badgeEn: "Open Mode • Campaign / Custom",
      titleFr: "Session Libre / Création de Personnage",
      titleEn: "Open Session / Character Creation",
      subtitleFr: "Utilise ce mode pour une session 0, une campagne perso ou créer ton personnage PF2e Remaster",
      subtitleEn: "Use this mode for Session 0, a custom campaign, or building your PF2e Remaster character",
      scheduleFr: "Flexible — Session 0 / Campagne",
      scheduleEn: "Flexible — Session 0 / Campaign",
      locationFr: "Table / En ligne",
      locationEn: "Tabletop / Online",
      levelFr: "Niv. 1–20",
      levelEn: "Lv 1–20",
      playersFr: "Tout groupe",
      playersEn: "Any party",
      durationFr: "Libre",
      durationEn: "Open",
      ancestryRuleFr: "Toutes ascendances (selon accord MJ)",
      ancestryRuleEn: "All ancestries (with GM approval)",
      pitchFr: "Espace prêt pour une Session 0 ou une campagne personnalisée : construis ton personnage de niveau 1 à 20 avec le Constructeur hors-ligne, explore les 54 ascendances, 166 historiques et 25 classes, et garde tous tes aides-mémoire sous la main pendant la partie.",
      pitchEn: "Ready-to-use space for Session 0 or a custom campaign: build your Level 1–20 character with the offline Builder, browse 54 ancestries, 166 backgrounds, and 25 classes, and keep every cheat sheet handy at the table.",
      checklistFr: [
        "Ouvre le Constructeur de Personnage (Niv. 1–20) dans la Trousse Joueur ci-dessous.",
        "Explore le Dictionnaire des Ascendances, le Dictionnaire des Historiques et le Comparateur des 25 Classes.",
        "Vérifie les règles de richesse de départ et les options de table (ex. Free Archetype) avec ton MJ."
      ],
      checklistEn: [
        "Open the Character Builder (Lv 1–20) in the Player Kit below.",
        "Browse the Ancestries Dictionary, Backgrounds Dictionary, and 25 Classes Comparator.",
        "Confirm starting wealth and table rules (e.g., Free Archetype) with your GM."
      ],
      tableRulesFr: [
        "Règles Pathfinder 2e Remaster (Player Core / Player Core 2).",
        "Tes personnages créés dans le Constructeur et tes notes de session sont sauvegardés localement sur cet appareil."
      ],
      tableRulesEn: [
        "Pathfinder 2e Remaster rules (Player Core / Player Core 2).",
        "Characters built in the Builder and your session notes are saved locally on this device."
      ],
      partyPortalHref: "./outils/constructeur_personnage.html",
      partyPortalLabelFr: "🛠 Ouvrir le Constructeur de Personnage (Niv. 1–20)",
      partyPortalLabelEn: "🛠 Open the Character Builder (Lv 1–20)",
      parties: []
    }
  ]
};
