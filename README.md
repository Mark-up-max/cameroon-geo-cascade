# cameroon-geo-cascade 🇨🇲

> Base de données territoriale officielle du Cameroun et sélecteur en cascade (Régions ➔ Départements ➔ Arrondissements) typé en TypeScript avec composant React prêt à l'emploi.

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue.svg)](https://www.typescriptlang.org/)
[![Cameroon](https://img.shields.io/badge/Cameroon-10%20Regions%20%7C%2058%20D%C3%A9partements-green.svg)](#)

Développé par **Mark William Enguene Mbala** ([@Mark-up-max](https://github.com/Mark-up-max)) pour résoudre un problème récurrent dans l'écosystème tech camerounais : **l'absence d'une bibliothèque légère et standardisée pour gérer le découpage administratif du Cameroun** dans les formulaires d'inscription, les plateformes e-commerce, les systèmes de livraison et les logiciels institutionnels.

---

## 🚀 Installation

```bash
npm install cameroon-geo-cascade
# ou avec yarn
yarn add cameroon-geo-cascade
# ou avec pnpm
pnpm add cameroon-geo-cascade
```

---

## 📦 Utilisation

### 1. En JavaScript / TypeScript (Node.js & Frontend)

```typescript
import { 
  getRegions, 
  getDepartementsByRegion, 
  getArrondissementsByDepartement,
  searchTerritory 
} from "cameroon-geo-cascade";

// Récupérer les 10 régions du Cameroun
const regions = getRegions();
console.log(regions);
// [{ id: 'AD', code: 'AD', nameFr: 'Adamaoua', nameEn: 'Adamawa', capital: 'Ngaoundéré' }, ...]

// Récupérer les départements d'une région (ex: Littoral 'LT')
const departementsLittoral = getDepartementsByRegion("LT");
// [{ id: 'LT-WOU', nameFr: 'Wouri', capital: 'Douala', ... }, ...]

// Récupérer les arrondissements du Wouri (Douala)
const arrondissements = getArrondissementsByDepartement("LT-WOU");
// [{ id: 'ARR-DLA1', nameFr: 'Douala I', ... }, { id: 'ARR-DLA2', nameFr: 'Douala II', ... }, ...]

// Recherche textuelle
const results = searchTerritory("Maroua");
```

---

### 2. En React (Composant clé en main)

```tsx
import React, { useState } from "react";
import { CameroonCascadeSelect } from "cameroon-geo-cascade/react";

export function InscriptionForm() {
  const [address, setAddress] = useState(null);

  return (
    <form>
      <h3>Votre Localisation au Cameroun</h3>
      <CameroonCascadeSelect
        language="fr"
        onChange={(selection) => {
          console.log("Région sélectionnée:", selection.region);
          console.log("Département:", selection.departement);
          console.log("Arrondissement:", selection.arrondissement);
          setAddress(selection);
        }}
      />
    </form>
  );
}
```

---

## 🏛️ Données Incluses

- **10 Régions** : Adamaoua, Centre, Est, Extrême-Nord, Littoral, Nord, Nord-Ouest, Ouest, Sud, Sud-Ouest.
- **58 Départements** avec chefs-lieux et rattachement hiérarchique.
- **Arrondissements majeurs** (Yaoundé I à VII, Douala I à VI, Ngaoundéré, Garoua, Maroua, Bertoua, Sangmélima, Kribi, etc.).

---

## 📄 Licence

MIT © [Mark William Enguene Mbala](https://github.com/Mark-up-max)
