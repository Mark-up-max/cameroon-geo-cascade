import {
  REGIONS,
  DEPARTEMENTS,
  ARRONDISSEMENTS,
  COMMUNES,
  COMMUNAUTES_URBAINES,
} from "./data/cameroon-data";
import {
  Region,
  Departement,
  Arrondissement,
  Commune,
  CommunauteUrbaine,
  RegionHierarchy,
  TerritorySearchResult,
  TerritoryStatistics,
  NearestTerritory,
  TerritoryEntity,
} from "./types";

export * from "./types";
export * from "./data/cameroon-data";

/** Normalise un identifiant (casse/espaces). */
const normalizeId = (value: string): string => value.trim().toUpperCase();

/** Normalise un texte pour la recherche (minuscules, sans accents). */
const fold = (value: string): string =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

const toRadians = (degrees: number): number => (degrees * Math.PI) / 180;

/** Distance orthodromique (formule de Haversine) en kilomètres. */
function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

// ---------------------------------------------------------------------------
// Régions
// ---------------------------------------------------------------------------

/** Récupère toutes les 10 régions du Cameroun. */
export function getRegions(): Region[] {
  return REGIONS;
}

/**
 * Récupère une région par son id, code ou geoId
 * (ex: "AD", "ad", "CM001", ou son nom FR/EN).
 */
export function getRegionById(id: string): Region | undefined {
  const normalized = normalizeId(id);
  const folded = fold(id);
  return REGIONS.find(
    (r) =>
      r.id === normalized ||
      r.code === normalized ||
      r.geoId === normalized ||
      fold(r.nameFr) === folded ||
      fold(r.nameEn) === folded
  );
}

/** Alias explicite de {@link getRegionById}. */
export function getRegionByCode(code: string): Region | undefined {
  return getRegionById(code);
}

// ---------------------------------------------------------------------------
// Départements
// ---------------------------------------------------------------------------

/** Récupère les 58 départements du Cameroun. */
export function getDepartements(): Departement[] {
  return DEPARTEMENTS;
}

/** Récupère un département par son id ou geoId (ex: "LT-WOU", "CM005004"). */
export function getDepartementById(id: string): Departement | undefined {
  const normalized = normalizeId(id);
  return DEPARTEMENTS.find((d) => d.id === normalized || d.geoId === normalized);
}

/** Récupère les départements d'une région donnée (id, code, geoId ou nom). */
export function getDepartementsByRegion(regionId: string): Departement[] {
  const region = getRegionById(regionId);
  if (!region) return [];
  return DEPARTEMENTS.filter((d) => d.regionId === region.id);
}

// ---------------------------------------------------------------------------
// Arrondissements
// ---------------------------------------------------------------------------

/** Récupère les 360 arrondissements du Cameroun. */
export function getArrondissements(): Arrondissement[] {
  return ARRONDISSEMENTS;
}

/** Récupère un arrondissement par son id ou geoId. */
export function getArrondissementById(id: string): Arrondissement | undefined {
  const normalized = normalizeId(id);
  return ARRONDISSEMENTS.find((a) => a.id === normalized || a.geoId === normalized);
}

/** Récupère les arrondissements d'un département donné. */
export function getArrondissementsByDepartement(departementId: string): Arrondissement[] {
  const departement = getDepartementById(departementId);
  if (!departement) return [];
  return ARRONDISSEMENTS.filter((a) => a.departementId === departement.id);
}

/** Récupère les arrondissements d'une région donnée. */
export function getArrondissementsByRegion(regionId: string): Arrondissement[] {
  const region = getRegionById(regionId);
  if (!region) return [];
  return ARRONDISSEMENTS.filter((a) => a.regionId === region.id);
}

/** Récupère les arrondissements d'une communauté urbaine. */
export function getArrondissementsByCommunauteUrbaine(cuId: string): Arrondissement[] {
  const cu = getCommunauteUrbaineById(cuId);
  if (!cu) return [];
  const set = new Set(cu.arrondissementIds);
  return ARRONDISSEMENTS.filter((a) => set.has(a.id));
}

// ---------------------------------------------------------------------------
// Communes
// ---------------------------------------------------------------------------

/** Récupère les 360 communes du Cameroun. */
export function getCommunes(): Commune[] {
  return COMMUNES;
}

/** Récupère une commune par son id ou geoId. */
export function getCommuneById(id: string): Commune | undefined {
  const normalized = normalizeId(id);
  return COMMUNES.find((c) => c.id === normalized || c.geoId === normalized);
}

/** Récupère les communes d'un arrondissement donné. */
export function getCommunesByArrondissement(arrondissementId: string): Commune[] {
  const arrondissement = getArrondissementById(arrondissementId);
  if (!arrondissement) return [];
  return COMMUNES.filter((c) => c.arrondissementId === arrondissement.id);
}

/** Récupère les communes d'un département donné. */
export function getCommunesByDepartement(departementId: string): Commune[] {
  const departement = getDepartementById(departementId);
  if (!departement) return [];
  return COMMUNES.filter((c) => c.departementId === departement.id);
}

/** Récupère les communes d'une région donnée. */
export function getCommunesByRegion(regionId: string): Commune[] {
  const region = getRegionById(regionId);
  if (!region) return [];
  return COMMUNES.filter((c) => c.regionId === region.id);
}

// ---------------------------------------------------------------------------
// Communautés urbaines
// ---------------------------------------------------------------------------

/** Récupère les 14 communautés urbaines. */
export function getCommunautesUrbaines(): CommunauteUrbaine[] {
  return COMMUNAUTES_URBAINES;
}

/** Récupère une communauté urbaine par son id ou son nom. */
export function getCommunauteUrbaineById(id: string): CommunauteUrbaine | undefined {
  const normalized = normalizeId(id);
  const folded = fold(id);
  return COMMUNAUTES_URBAINES.find(
    (cu) =>
      cu.id === normalized ||
      fold(cu.nameFr) === folded ||
      fold(cu.nameEn) === folded
  );
}

/** Récupère la communauté urbaine d'un arrondissement, si elle existe. */
export function getCommunauteUrbaineByArrondissement(
  arrondissementId: string
): CommunauteUrbaine | undefined {
  const commune = getCommunesByArrondissement(arrondissementId)[0];
  return commune?.communauteUrbaineId
    ? getCommunauteUrbaineById(commune.communauteUrbaineId)
    : undefined;
}

/** Récupère les communautés urbaines d'une région. */
export function getCommunautesUrbainesByRegion(regionId: string): CommunauteUrbaine[] {
  const region = getRegionById(regionId);
  if (!region) return [];
  return COMMUNAUTES_URBAINES.filter((cu) => cu.regionId === region.id);
}

// ---------------------------------------------------------------------------
// Hiérarchie et résolution générique
// ---------------------------------------------------------------------------

/** Construit l'arbre complet d'une région (départements → arrondissements → communes). */
export function getRegionHierarchy(regionId: string): RegionHierarchy | undefined {
  const region = getRegionById(regionId);
  if (!region) return undefined;

  const departements = DEPARTEMENTS.filter((d) => d.regionId === region.id).map((departement) => {
    const arrondissements = ARRONDISSEMENTS.filter(
      (a) => a.departementId === departement.id
    ).map((arrondissement) => {
      const communes = COMMUNES.filter((c) => c.arrondissementId === arrondissement.id);
      const cuId = communes[0]?.communauteUrbaineId;
      const communauteUrbaine = cuId ? getCommunauteUrbaineById(cuId) : undefined;
      return {
        ...arrondissement,
        communes,
        ...(communauteUrbaine ? { communauteUrbaine } : {}),
      };
    });
    return { ...departement, arrondissements };
  });

  return { ...region, departements };
}

/** Construit l'arbre complet du Cameroun. */
export function getHierarchy(): RegionHierarchy[] {
  return REGIONS.map((r) => getRegionHierarchy(r.id)).filter(
    (h): h is RegionHierarchy => h !== undefined
  );
}

/** Résout une entité territoriale à partir de son geoId officiel. */
export function getTerritoryByGeoId(geoId: string): TerritoryEntity | undefined {
  const normalized = normalizeId(geoId);
  const region = REGIONS.find((r) => r.geoId === normalized);
  if (region) return { level: "region", region };
  const departement = DEPARTEMENTS.find((d) => d.geoId === normalized);
  if (departement) return { level: "departement", departement };
  const arrondissement = ARRONDISSEMENTS.find((a) => a.geoId === normalized);
  if (arrondissement) return { level: "arrondissement", arrondissement };
  return undefined;
}

// ---------------------------------------------------------------------------
// Recherche
// ---------------------------------------------------------------------------

/**
 * Recherche textuelle libre (FR/EN, insensible aux accents et à la casse)
 * sur les régions, départements, arrondissements, communes et communautés urbaines.
 */
export function searchTerritory(query: string): TerritorySearchResult {
  const q = fold(query);
  if (!q) {
    return {
      regions: [],
      departements: [],
      arrondissements: [],
      communes: [],
      communautesUrbaines: [],
    };
  }

  const matches = (...values: (string | undefined)[]): boolean =>
    values.some((v) => v !== undefined && fold(v).includes(q));

  return {
    regions: REGIONS.filter((r) => matches(r.nameFr, r.nameEn, r.capital, r.code)),
    departements: DEPARTEMENTS.filter((d) =>
      matches(d.nameFr, d.nameEn, d.capital, d.code)
    ),
    arrondissements: ARRONDISSEMENTS.filter((a) => matches(a.nameFr, a.nameEn)),
    communes: COMMUNES.filter((c) => matches(c.nameFr, c.nameEn)),
    communautesUrbaines: COMMUNAUTES_URBAINES.filter((cu) =>
      matches(cu.nameFr, cu.nameEn, cu.chefLieu)
    ),
  };
}

// ---------------------------------------------------------------------------
// Statistiques et géolocalisation
// ---------------------------------------------------------------------------

/** Statistiques de couverture territoriale, globales et par région. */
export function getStatistics(): TerritoryStatistics {
  const byRegion = REGIONS.map((region) => ({
    regionId: region.id,
    regionName: region.nameFr,
    departements: DEPARTEMENTS.filter((d) => d.regionId === region.id).length,
    arrondissements: ARRONDISSEMENTS.filter((a) => a.regionId === region.id).length,
    communes: COMMUNES.filter((c) => c.regionId === region.id).length,
    communautesUrbaines: COMMUNAUTES_URBAINES.filter((cu) => cu.regionId === region.id)
      .length,
  }));

  return {
    regions: REGIONS.length,
    departements: DEPARTEMENTS.length,
    arrondissements: ARRONDISSEMENTS.length,
    communes: COMMUNES.length,
    communautesUrbaines: COMMUNAUTES_URBAINES.length,
    byRegion,
  };
}

/**
 * Trouve l'arrondissement (et sa commune/département/région) le plus proche
 * d'un couple latitude/longitude (WGS84).
 */
export function findNearestArrondissement(
  latitude: number,
  longitude: number
): NearestTerritory | undefined {
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return undefined;

  let nearest: Arrondissement | undefined;
  let nearestDistance = Number.POSITIVE_INFINITY;

  for (const arrondissement of ARRONDISSEMENTS) {
    if (
      typeof arrondissement.latitude !== "number" ||
      typeof arrondissement.longitude !== "number"
    ) {
      continue;
    }
    const distance = haversineKm(
      latitude,
      longitude,
      arrondissement.latitude,
      arrondissement.longitude
    );
    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearest = arrondissement;
    }
  }

  if (!nearest) return undefined;

  const departement = getDepartementById(nearest.departementId);
  const region = getRegionById(nearest.regionId);
  if (!departement || !region) return undefined;

  return {
    arrondissement: nearest,
    commune: getCommunesByArrondissement(nearest.id)[0],
    departement,
    region,
    distanceKm: Math.round(nearestDistance * 1000) / 1000,
  };
}
