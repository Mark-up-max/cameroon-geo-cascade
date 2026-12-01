import test from "node:test";
import assert from "node:assert/strict";
import * as geo from "../dist/index.mjs";

const EXPECTED_BY_REGION = {
  AD: { departements: 5, arrondissements: 21 },
  CE: { departements: 10, arrondissements: 70 },
  ES: { departements: 4, arrondissements: 33 },
  EN: { departements: 6, arrondissements: 47 },
  LT: { departements: 4, arrondissements: 34 },
  NO: { departements: 4, arrondissements: 21 },
  NW: { departements: 7, arrondissements: 34 },
  OU: { departements: 8, arrondissements: 40 },
  SU: { departements: 4, arrondissements: 29 },
  SW: { departements: 6, arrondissements: 31 },
};

test("volumétrie officielle", () => {
  assert.equal(geo.getRegions().length, 10);
  assert.equal(geo.getDepartements().length, 58);
  assert.equal(geo.getArrondissements().length, 360);
  assert.equal(geo.getCommunes().length, 360);
  assert.equal(geo.getCommunautesUrbaines().length, 14);
});

test("répartition par région conforme à MINAT/INS", () => {
  const stats = geo.getStatistics();
  for (const region of geo.getRegions()) {
    const expected = EXPECTED_BY_REGION[region.id];
    const actual = stats.byRegion.find((r) => r.regionId === region.id);
    assert.ok(actual, `statistiques manquantes pour ${region.id}`);
    assert.equal(actual.departements, expected.departements, `départements ${region.id}`);
    assert.equal(
      actual.arrondissements,
      expected.arrondissements,
      `arrondissements ${region.id}`
    );
  }
  assert.equal(
    stats.byRegion.reduce((sum, r) => sum + r.arrondissements, 0),
    360
  );
  assert.equal(
    stats.byRegion.reduce((sum, r) => sum + r.departements, 0),
    58
  );
});

test("identifiants uniques", () => {
  const check = (items, label) => {
    const ids = new Set(items.map((i) => i.id));
    assert.equal(ids.size, items.length, `ids dupliqués dans ${label}`);
    for (const item of items) {
      if (item.geoId) assert.ok(item.geoId, `geoId vide dans ${label}`);
    }
  };
  check(geo.getRegions(), "REGIONS");
  check(geo.getDepartements(), "DEPARTEMENTS");
  check(geo.getArrondissements(), "ARRONDISSEMENTS");
  check(geo.getCommunes(), "COMMUNES");
});

test("intégrité référentielle de la hiérarchie", () => {
  const regionIds = new Set(geo.getRegions().map((r) => r.id));
  const depts = new Map(geo.getDepartements().map((d) => [d.id, d]));
  const arrs = new Map(geo.getArrondissements().map((a) => [a.id, a]));
  const cus = new Map(geo.getCommunautesUrbaines().map((c) => [c.id, c]));

  for (const d of geo.getDepartements()) {
    assert.ok(regionIds.has(d.regionId), `région inconnue pour ${d.id}`);
  }

  for (const a of geo.getArrondissements()) {
    const dept = depts.get(a.departementId);
    assert.ok(dept, `département inconnu pour ${a.id}`);
    assert.equal(a.regionId, dept.regionId, `région incohérente pour ${a.id}`);
  }

  for (const c of geo.getCommunes()) {
    const arr = arrs.get(c.arrondissementId);
    assert.ok(arr, `arrondissement inconnu pour ${c.id}`);
    assert.equal(c.departementId, arr.departementId, `département incohérent ${c.id}`);
    assert.equal(c.regionId, arr.regionId, `région incohérente ${c.id}`);
    if (c.communauteUrbaineId) {
      assert.ok(cus.has(c.communauteUrbaineId), `CU inconnue pour ${c.id}`);
    }
  }

  for (const cu of geo.getCommunautesUrbaines()) {
    assert.ok(regionIds.has(cu.regionId), `région inconnue pour ${cu.id}`);
    assert.ok(depts.has(cu.departementId), `département inconnu pour ${cu.id}`);
    assert.ok(cu.arrondissementIds.length > 0, `${cu.id} sans arrondissement`);
    for (const id of cu.arrondissementIds) {
      const arr = arrs.get(id);
      assert.ok(arr, `arrondissement inconnu ${id} dans ${cu.id}`);
      assert.equal(arr.departementId, cu.departementId, `arrondissement hors département ${id}`);
    }
  }
});

test("lookups par id, code, geoId et nom", () => {
  assert.equal(geo.getRegionById("LT").nameFr, "Littoral");
  assert.equal(geo.getRegionById("CM005").nameFr, "Littoral");
  assert.equal(geo.getRegionById("littoral").nameFr, "Littoral");
  assert.equal(geo.getDepartementsByRegion("Littoral").length, 4);
  assert.equal(geo.getDepartementById("CM005004").nameFr, "Wouri");
  assert.equal(geo.getArrondissementsByDepartement("LT-WOU").length, 6);
  assert.equal(geo.getArrondissementById("ARR-DLA1").nameFr, "Douala I");
  assert.equal(geo.getCommunesByArrondissement("ARR-DLA1").length, 1);
  assert.equal(geo.getCommunauteUrbaineByArrondissement("ARR-DLA1").id, "CU-DOUALA");
  assert.equal(geo.getArrondissementsByCommunauteUrbaine("CU-DOUALA").length, 6);
});

test("arbre hiérarchique", () => {
  const centre = geo.getRegionHierarchy("CE");
  assert.equal(centre.departements.length, 10);
  const total = centre.departements.reduce((s, d) => s + d.arrondissements.length, 0);
  assert.equal(total, 70);
  const yaounde = centre.departements.find((d) => d.id === "CE-MFU");
  assert.equal(yaounde.arrondissements.length, 7);
  assert.equal(yaounde.arrondissements[0].communes.length, 1);
  assert.equal(yaounde.arrondissements[0].communauteUrbaine.id, "CU-YAOUNDE");
  assert.equal(geo.getHierarchy().length, 10);
});

test("recherche insensible aux accents et à la casse", () => {
  const result = geo.searchTerritory("yaounde");
  assert.equal(result.arrondissements.length, 7);
  assert.equal(result.communautesUrbaines[0].id, "CU-YAOUNDE");
  assert.equal(result.communes.length, 7);

  const maroua = geo.searchTerritory("MAROUA");
  assert.equal(maroua.arrondissements.length, 3);
  assert.equal(maroua.communautesUrbaines.length, 1);

  const empty = geo.searchTerritory("   ");
  assert.equal(empty.arrondissements.length, 0);
});

test("résolution geoId et géolocalisation", () => {
  assert.equal(geo.getTerritoryByGeoId("CM001").level, "region");
  assert.equal(geo.getTerritoryByGeoId("CM005004").departement.nameFr, "Wouri");
  assert.equal(
    geo.getTerritoryByGeoId("CM005004001").arrondissement.nameFr,
    "Douala I"
  );

  const nearest = geo.findNearestArrondissement(3.848, 11.502);
  assert.ok(nearest);
  assert.equal(nearest.region.id, "CE");
  assert.equal(nearest.departement.id, "CE-MFU");
  assert.ok(nearest.distanceKm < 30);
});
