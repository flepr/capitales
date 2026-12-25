# Quiz des capitales

Le quiz des capitales du monde à jouer en famille, chacun son tour, sur un seul téléphone.

**Jouer : https://flepr.github.io/capitales/**

- Seul, avec un record par niveau et par nombre de questions, ou à plusieurs, jusqu'à 8 joueurs.
- Trois niveaux (facile, moyen, difficile), ou un niveau par joueur.
- Trouver la capitale, le pays, ou les deux. Chrono facultatif.
- Après chaque réponse, un globe montre le pays, sa capitale et ses voisins.
- À la fin, la liste de tous les pays joués se partage par SMS, WhatsApp, e-mail, etc.
- En français et en anglais.
- S'installe sur l'écran d'accueil et marche hors connexion. Aucun compte, aucune donnée envoyée.

## Installer sur un téléphone

- **iPhone (Safari)** : ouvrir le site, bouton Partager, puis « Sur l'écran d'accueil ».
- **Android (Chrome)** : ouvrir le site, puis « Installer l'application ».

## Technique

Site statique, sans étape de construction, publié avec GitHub Pages.

| Fichier | Rôle |
|---|---|
| `app.js`, `style.css` | Le jeu |
| `textes.js` | Textes de l'interface en français et en anglais |
| `pays.js`, `pays-en.js` | Pays, capitales, villes pièges, remarques |
| `carte.js` | Contours des pays et position des capitales |
| `flags.js` | Drapeaux |
| `sw.js` | Usage hors connexion |

Pour publier une mise à jour, changer la version dans `app.js` **et** dans `sw.js`.

## In English

A world capitals quiz for the whole family, played in turns on a single phone. Three levels, a globe, a shareable list of answers, French and English. Installable and works offline.

## Crédits

- Contours : [Natural Earth](https://www.naturalearthdata.com/) (domaine public), via world-atlas. La Crimée est rattachée à l'Ukraine.
- Position des capitales : [GeoNames](https://www.geonames.org/) (CC BY 4.0).
- Drapeaux : [country-flag-icons](https://gitlab.com/catamphetamine/country-flag-icons) (MIT).
- Globe : [d3-geo](https://github.com/d3/d3-geo) et [topojson-client](https://github.com/topojson/topojson-client) (ISC).
- Polices : Lilita One et Figtree (SIL Open Font License).
