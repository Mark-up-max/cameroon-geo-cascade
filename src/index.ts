import { REGIONS, DEPARTEMENTS, ARRONDISSEMENTS } from "./data/cameroon-data";
import { Region, Departement, Arrondissement } from "./types";

export * from "./types";
export * from "./data/cameroon-data";

/**
 * Récupère toutes les 10 régions du Cameroun
 */
export function getRegions(): Region[] {
  return REGIONS;
}

/**
 * Récupère une région par son identifiant ou code (ex: 'AD', 'CE', 'LT')
 */
export function getRegionById(id: string): Region | undefined {
  const normalized = id.trim().toUpperCase();
  return REGIONS.find((r) => r.id === normalized || r.code === normalized);
}

/**
 * Récupère les départements d'une région donnée
 */
export function getDepartementsByRegion(regionId: string): Departement[] {
  const normalized = regionId.trim().toUpperCase();
  return DEPARTEMENTS.filter((d) => d.regionId === normalized);
}

/**
 * Récupère un département par son id (ex: 'AD-VIN', 'CE-MFU', 'LT-WOU')
 */
export function getDepartementById(id: string): Departement | undefined {
  const normalized = id.trim().toUpperCase();
  return DEPARTEMENTS.find((d) => d.id === normalized);
}

/**
 * Récupère les arrondissements d'un département donné
 */
export function getArrondissementsByDepartement(departementId: string): Arrondissement[] {
  const normalized = departementId.trim().toUpperCase();
  return ARRONDISSEMENTS.filter((a) => a.departementId === normalized);
}

/**
 * Récupère les arrondissements d'une région donnée
 */
export function getArrondissementsByRegion(regionId: string): Arrondissement[] {
  const normalized = regionId.trim().toUpperCase();
  return ARRONDISSEMENTS.filter((a) => a.regionId === normalized);
}

/**
 * Recherche textuelle libre (par nom de région, département ou arrondissement)
 */
export function searchTerritory(query: string): {
  regions: Region[];
  departements: Departement[];
  arrondissements: Arrondissement[];
} {
  const q = query.trim().toLowerCase();
  if (!q) {
    return { regions: [], departements: [], arrondissements: [] };
  }

  const regions = REGIONS.filter(
    (r) => r.nameFr.toLowerCase().includes(q) || r.nameEn.toLowerCase().includes(q) || r.capital.toLowerCase().includes(q)
  );

  const departements = DEPARTEMENTS.filter(
    (d) => d.nameFr.toLowerCase().includes(q) || d.nameEn.toLowerCase().includes(q) || d.capital.toLowerCase().includes(q)
  );

  const arrondissements = ARRONDISSEMENTS.filter(
    (a) => a.nameFr.toLowerCase().includes(q) || a.nameEn.toLowerCase().includes(q)
  );

  return { regions, departements, arrondissements };
}
