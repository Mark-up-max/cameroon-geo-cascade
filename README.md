# cameroon-geo-cascade 🇨🇲

> Référentiel administratif **complet** du Cameroun et sélecteur en cascade typé en TypeScript, avec composant React prêt à l'emploi.

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue.svg)](https://www.typescriptlang.org/)
[![Data](https://img.shields.io/badge/Data-10%20régions%20%7C%2058%20départements%20%7C%20360%20arrondissements-green.svg)](#-données-incluses)

Développé par **Mark William Enguene Mbala** ([@Mark-up-max](https://github.com/Mark-up-max)) pour résoudre un problème récurrent dans l'écosystème tech camerounais : **l'absence d'une bibliothèque légère et standardisée pour gérer le découpage administratif du Cameroun** dans les formulaires d'inscription, les plateformes e-commerce, les systèmes de livraison et les logiciels institutionnels.

---

## 🚀 Installation

```bash
npm install cameroon-geo-cascade
# ou
yarn add cameroon-geo-cascade
# ou
pnpm add cameroon-geo-cascade
```

---

## 🏛️ Données incluses

| Niveau | Nombre | Détail |
|---|---:|---|
| Régions | **10** | Toutes les régions officielles |
| Départements | **58** | Avec chefs-lieux |
| Arrondissements | **360** | Liste officielle complète |
| Communes | **360** | Une commune par arrondissement |
| Communautés urbaines | **14** | Yaoundé, Douala, Edéa, Nkongsamba, Bertoua, Kribi, Ebolowa, Bafoussam, Ngaoundéré, Maroua, Garoua, Bamenda, Limbe, Kumba |

Chaque entité expose un identifiant interne stable (`id`), un identifiant officiel (`geoId`, ex. `CM005004001`) et, quand disponibles, des **coordonnées GPS** (WGS84). Les noms sont fournis en **français et en anglais**.

Répartition par région :

| Région | Départements | Arrondissements |
|---|---:|---:|
| Adamaoua | 5 | 21 |
| Centre | 10 | 70 |
| Est | 4 | 33 |
| Extrême-Nord | 6 | 47 |
| Littoral | 4 | 34 |
| Nord | 4 | 21 |
| Nord-Ouest | 7 | 34 |
| Ouest | 8 | 40 |
| Sud | 4 | 29 |
| Sud-Ouest | 6 | 31 |

---

## 📦 API

### Régions

```ts
import { getRegions, getRegionById, getDepartementsByRegion } from "cameroon-geo-cascade";

getRegions();                 // Region[]
getRegionById("LT");          // Region | undefined (accepte id, code, geoId ou nom)
getDepartementsByRegion("LT"); // Departement[]
```

### Départements

```ts
import {
  getDepartements,
  getDepartementById,
  getArrondissementsByDepartement,
} from "cameroon-geo-cascade";

getDepartements();                    // Departement[]
getDepartementById("LT-WOU");         // Departement | undefined
getArrondissementsByDepartement("LT-WOU"); // Arrondissement[]
```

### Arrondissements & communes

```ts
import {
  getArrondissements,
  getArrondissementById,
  getArrondissementsByRegion,
  getCommunes,
  getCommuneById,
  getCommunesByArrondissement,
  getCommunesByDepartement,
  getCommunesByRegion,
} from "cameroon-geo-cascade";

getArrondissements();                       // 360
getArrondissementById("CM005004001");       // accepte aussi l'id interne
getArrondissementsByRegion("Littoral");     // accepte id/code/geoId/nom
getCommunesByDepartement("LT-WOU");
```

### Communautés urbaines

```ts
import {
  getCommunautesUrbaines,
  getCommunauteUrbaineByArrondissement,
  getArrondissementsByCommunauteUrbaine,
} from "cameroon-geo-cascade";

getCommunautesUrbaines();                              // 14
getCommunauteUrbaineByArrondissement("ARR-DLA1");      // CU-DOUALA
getArrondissementsByCommunauteUrbaine("CU-DOUALA");    // 6
```

### Hiérarchie et résolution

```ts
import {
  getHierarchy,
  getRegionHierarchy,
  getTerritoryByGeoId,
} from "cameroon-geo-cascade";

// Arbre complet : région → départements → arrondissements → communes
const arbre = getRegionHierarchy("CE");
const cameroun = getHierarchy();                 // RegionHierarchy[]
const entite = getTerritoryByGeoId("CM005004");  // { level: "departement", ... }
```

### Recherche, statistiques, géolocalisation

```ts
import {
  searchTerritory,
  getStatistics,
  findNearestArrondissement,
} from "cameroon-geo-cascade";

// Recherche insensible aux accents et à la casse (FR/EN)
searchTerritory("yaounde");
// { regions, departements, arrondissements, communes, communautesUrbaines }

getStatistics();
// { regions: 10, departements: 58, arrondissements: 360, communes: 360, ... byRegion }

// Arrondissement le plus proche d'une position GPS
findNearestArrondissement(3.848, 11.502);
// { arrondissement, commune, departement, region, distanceKm }
```

---

## ⚛️ Composant React

```tsx
import { CameroonCascadeSelect } from "cameroon-geo-cascade/react";

export function InscriptionForm() {
  return (
    <CameroonCascadeSelect
      language="fr"
      showCommune
      showReset
      namePrefix="adresse"
      onChange={(selection) => {
        console.log(selection.region);
        console.log(selection.departement);
        console.log(selection.arrondissement);
        console.log(selection.commune);
        console.log(selection.communauteUrbaine);
      }}
    />
  );
}
```

### Props

| Prop | Type | Défaut | Description |
|---|---|---|---|
| `value` | `CameroonCascadeValue` | — | Mode contrôlé (`{ regionId, departementId, arrondissementId, communeId }`) |
| `defaultValue` | `CameroonCascadeValue` | — | Valeur initiale non contrôlée |
| `initialRegionId` / `initialDepartementId` / `initialArrondissementId` | `string` | `""` | Raccourcis historiques (non contrôlé) |
| `showCommune` | `boolean` | `false` | Affiche le sélecteur de commune |
| `showReset` | `boolean` | `false` | Affiche un bouton de réinitialisation |
| `disabled` / `required` | `boolean` | `false` | États du formulaire |
| `namePrefix` | `string` | `"cameroon"` | Préfixe des attributs `name` |
| `idPrefix` | `string` | auto | Préfixe des `id`/`htmlFor` (a11y) |
| `language` | `"fr" \| "en"` | `"fr"` | Langue de l'interface |
| `labels` | `object` | `{}` | Personnalisation des libellés/placeholders |
| `onChange` | `(selection) => void` | — | Appelé à chaque changement |
| `onReset` | `() => void` | — | Appelé lors de la réinitialisation |

`onChange` reçoit `{ region, departement, arrondissement, commune, communauteUrbaine }` (entités complètes ou `null`).

---

## 🧪 Tests

```bash
npm test          # build + tests (node:test)
npm run typecheck # vérification TypeScript
```

Les tests vérifient la volumétrie officielle (10/58/360/360/14), l'unicité des identifiants, l'intégrité référentielle de la hiérarchie, les lookups, la recherche et la géolocalisation.

---

## 📚 Sources

- Hiérarchie et coordonnées : [Open Admin Data — Cameroon](https://openadmindata.org/cm/) (licence CC-BY-4.0).
- Volumétrie officielle : [MINAT — Services locaux](https://minat.gov.cm/presentation/services-locaux/) (10 régions, 58 départements, 360 arrondissements) et [INS Cameroun](https://ins-cameroun.cm).
- Communes / communautés urbaines : [MINDEVEL](https://www.minddevel.gov.cm/les-communes/).

Merci de conserver l'attribution CC-BY-4.0 pour les données issues d'Open Admin Data.

---

## 📄 Licence

MIT © [Mark William Enguene Mbala](https://github.com/Mark-up-max)
