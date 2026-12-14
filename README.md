# PF2e Sessions — Site MJ & Bibliothèque de One-Shots

Dépôt dédié aux **sessions, campagnes, bibliothèque de one-shots et créations d'univers maison** (séparé de `pf2e_compendium` pour garder tes scénarios et secrets à l'abri des joueurs).

## Organisation du site

```text
pf2e_sessions/
├── index.html                  # Portail du site (Bibliothèque One-Shots, Campagnes, Univers, Outils MJ)
├── oneshots/                   # 📚 Bibliothèque de One-Shots
│   └── noble_disparu/          # One-Shot 01 : Le Second Prince Disparu (Niv. 3)
│       ├── scenario_noble_disparu.html
│       ├── fiches_pnj_oneshot.html
│       ├── boss_solar_agonisant.html
│       ├── memo_tour_mj.html
│       ├── equipes_joueurs.html
│       └── equipes/            # 5 équipes pré-tirées (23 fiches Humains Niv. 3)
├── campagnes/                  # 🗺 Futures campagnes suivies & journaux de séances
├── univers/                    # ✦ Lore & mécaniques maison transversales
│   └── ascendance_thymeens.html
└── GEMINI.md                   # Garde-fou PF2e Remaster (Archives of Nethys)
```

## Ajouter un nouveau One-Shot

1. Crée un dossier `oneshots/<slug>/` avec tes fichiers HTML/MD.
2. Ajoute une entrée dans le tableau `ONESHOTS` de `index.html` : il apparaît automatiquement dans la bibliothèque avec ses tags, filtres et boutons d'accès.

## Publier en privé sur GitHub

```bash
git remote add origin https://github.com/<ton-compte>/pf2e-sessions.git
git push -u origin main
```
