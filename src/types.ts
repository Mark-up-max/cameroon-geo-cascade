/**
 * Modèle de données territorial du Cameroun.
 *
 * Hiérarchie : Région ➔ Département ➔ Arrondissement ➔ Commune.
 * Les communautés urbaines (14) regroupent plusieurs arrondissements.
 *
 * Chaque entité possède un `id` interne stable et un `geoId` officiel
 * (Open Admin Data) permettant de faire le lien avec des jeux de données
 * externes (INS, MINAT, HDX, OSM…).
 */

/** Niveau administratif d'une entité territoriale. */
export type TerritoryLevel =
  | "region"
  | "departement"
  | "arrondissement"
  | "commune"
  | "communaute-urbaine";

export interface Region {
  /** Identifiant interne (ex: "AD", "LT"). */
  id: string;
  /** Code officiel court de la région (ex: "AD"). */
  code: string;
  nameFr: string;
  nameEn: string;
  /** Chef-lieu régional. */
  capital: string;
  /** Identifiant officiel Open Admin Data (ex: "CM001"). */
  geoId?: string;
  latitude?: number;
  longitude?: number;
}

export interface Departement {
  /** Identifiant interne unique (ex: "LT-WOU"). */
  id: string;
  /** Code court, non unique au niveau national (ex: "WOU"). */
  code: string;
  nameFr: string;
  nameEn: string;
  /** Région parente (`Region.id`). */
  regionId: string;
  /** Chef-lieu du département. */
  capital: string;
  /** Identifiant officiel Open Admin Data (ex: "CM005004"). */
  geoId?: string;
  latitude?: number;
  longitude?: number;
}

export interface Arrondissement {
  /** Identifiant interne unique. */
  id: string;
  nameFr: string;
  nameEn: string;
  /** Département parent (`Departement.id`). */
  departementId: string;
  /** Région parente (`Region.id`). */
  regionId: string;
  /** Identifiant officiel Open Admin Data (ex: "CM005004001"). */
  geoId?: string;
  latitude?: number;
  longitude?: number;
}

export interface Commune {
  /** Identifiant interne unique (ex: "COM-CM005004001"). */
  id: string;
  nameFr: string;
  nameEn: string;
  /** Arrondissement correspondant (`Arrondissement.id`). */
  arrondissementId: string;
  departementId: string;
  regionId: string;
  /** `geoId` de l'arrondissement correspondant. */
  geoId?: string;
  latitude?: number;
  longitude?: number;
  /** Communauté urbaine de rattachement, le cas échéant. */
  communauteUrbaineId?: string;
  /** @deprecated Utiliser `nameFr`. */
  name?: string;
  /** @deprecated Utiliser `geoId`. */
  code?: string;
}

export interface CommunauteUrbaine {
  /** Identifiant interne unique (ex: "CU-DOUALA"). */
  id: string;
  nameFr: string;
  nameEn: string;
  regionId: string;
  departementId: string;
  /** Ville chef-lieu de la communauté urbaine. */
  chefLieu: string;
  /** Arrondissements membres (`Arrondissement.id`). */
  arrondissementIds: string[];
}

export interface DepartementHierarchy extends Departement {
  arrondissements: ArrondissementHierarchy[];
}

export interface ArrondissementHierarchy extends Arrondissement {
  communes: Commune[];
  communauteUrbaine?: CommunauteUrbaine;
}

export interface RegionHierarchy extends Region {
  departements: DepartementHierarchy[];
}

export interface TerritorySearchResult {
  regions: Region[];
  departements: Departement[];
  arrondissements: Arrondissement[];
  communes: Commune[];
  communautesUrbaines: CommunauteUrbaine[];
}

export interface RegionStatistics {
  regionId: string;
  regionName: string;
  departements: number;
  arrondissements: number;
  communes: number;
  communautesUrbaines: number;
}

export interface TerritoryStatistics {
  regions: number;
  departements: number;
  arrondissements: number;
  communes: number;
  communautesUrbaines: number;
  byRegion: RegionStatistics[];
}

export interface NearestTerritory {
  arrondissement: Arrondissement;
  commune?: Commune;
  departement: Departement;
  region: Region;
  /** Distance orthodromique en kilomètres. */
  distanceKm: number;
}

export type TerritoryEntity =
  | { level: "region"; region: Region }
  | { level: "departement"; departement: Departement }
  | { level: "arrondissement"; arrondissement: Arrondissement };
