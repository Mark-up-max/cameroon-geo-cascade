import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { CameroonCascadeSelect } from "../src/react/index";
import type {
  CameroonCascadeSelection,
  CameroonCascadeValue,
} from "../src/react/index";
import {
  getArrondissementById,
  getCommuneById,
  getCommunauteUrbaineByArrondissement,
  getDepartementById,
  getRegionById,
  getStatistics,
} from "../src/index";

const stats = getStatistics();

function buildSelection(value: CameroonCascadeValue): CameroonCascadeSelection {
  const region = value.regionId ? getRegionById(value.regionId) ?? null : null;
  const departement = value.departementId
    ? getDepartementById(value.departementId) ?? null
    : null;
  const arrondissement = value.arrondissementId
    ? getArrondissementById(value.arrondissementId) ?? null
    : null;
  const commune = value.communeId
    ? getCommuneById(value.communeId) ?? null
    : null;
  const communauteUrbaine = arrondissement
    ? getCommunauteUrbaineByArrondissement(arrondissement.id) ?? null
    : null;

  return { region, departement, arrondissement, commune, communauteUrbaine };
}

function App() {
  const capture = useMemo(
    () => new URLSearchParams(window.location.search).has("capture"),
    []
  );
  const [value, setValue] = useState<CameroonCascadeValue>({});
  const [pulseKey, setPulseKey] = useState(0);
  const selection = useMemo(() => buildSelection(value), [value]);

  useEffect(() => {
    (window as unknown as { __demoReady?: boolean }).__demoReady = true;
  }, []);

  useEffect(() => {
    if (!capture) return;
    const timers: number[] = [];
    const at = (ms: number, next: CameroonCascadeValue) =>
      timers.push(window.setTimeout(() => setValue(next), ms));

    at(900, { regionId: "LT" });
    at(2100, { regionId: "LT", departementId: "LT-WOU" });
    at(3300, {
      regionId: "LT",
      departementId: "LT-WOU",
      arrondissementId: "ARR-DLA1",
    });
    at(4500, {
      regionId: "LT",
      departementId: "LT-WOU",
      arrondissementId: "ARR-DLA1",
      communeId: "COM-CM005004001",
    });
    timers.push(
      window.setTimeout(() => {
        (window as unknown as { __demoDone?: boolean }).__demoDone = true;
      }, 5500)
    );

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [capture]);

  useEffect(() => {
    if (
      !value.regionId &&
      !value.departementId &&
      !value.arrondissementId &&
      !value.communeId
    ) {
      return;
    }
    setPulseKey((key) => key + 1);
  }, [value.regionId, value.departementId, value.arrondissementId, value.communeId]);

  const crumbs = [
    selection.region?.nameFr,
    selection.departement?.nameFr,
    selection.arrondissement?.nameFr,
    selection.commune?.nameFr,
  ].filter((item): item is string => Boolean(item));

  const summary = {
    region: selection.region?.nameFr ?? null,
    departement: selection.departement?.nameFr ?? null,
    arrondissement: selection.arrondissement?.nameFr ?? null,
    commune: selection.commune?.nameFr ?? null,
    communauteUrbaine: selection.communauteUrbaine?.nameFr ?? null,
  };

  return (
    <div className="min-h-screen p-6 md:p-8">
      <div className="mx-auto max-w-6xl">
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 text-sm font-black tracking-tight text-white shadow-lg shadow-emerald-600/25">
              CM
            </div>
            <div>
              <p className="text-sm font-semibold tracking-tight text-neutral-900">
                cameroon-geo-cascade
              </p>
              <p className="text-xs text-neutral-500">
                Référentiel administratif + sélecteur React
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              v1.1.0
            </span>
            <span className="hidden rounded-full border border-neutral-200 bg-white/70 px-3 py-1 text-xs font-medium text-neutral-600 sm:inline">
              TypeScript
            </span>
          </div>
        </header>

        <section className="mt-7">
          <h1 className="max-w-3xl text-3xl font-black leading-tight tracking-tight text-neutral-900 md:text-4xl">
            La localisation camerounaise,
            <span className="text-emerald-600"> en 4 clics.</span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-neutral-600">
            Région → Département → Arrondissement → Commune. Données officielles,
            coordonnées GPS, communautés urbaines et recherche sans accents.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="demo-chip">
              <strong>{stats.regions}</strong> régions
            </span>
            <span className="demo-chip">
              <strong>{stats.departements}</strong> départements
            </span>
            <span className="demo-chip">
              <strong>{stats.arrondissements}</strong> arrondissements
            </span>
            <span className="demo-chip">
              <strong>{stats.communes}</strong> communes
            </span>
            <span className="demo-chip">
              <strong>{stats.communautesUrbaines}</strong> communautés urbaines
            </span>
          </div>
        </section>

        <section className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-5">
          <div className="demo-card relative flex flex-col p-5 lg:col-span-3">
            {pulseKey > 0 && (
              <span
                key={pulseKey}
                className="demo-pulse pointer-events-none absolute inset-0 rounded-2xl"
              />
            )}
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-neutral-900">Sélection</h2>
              <code className="rounded-md bg-neutral-100 px-2 py-1 text-[11px] font-medium text-neutral-600">
                showCommune
              </code>
            </div>

            <div className="mt-4">
              <CameroonCascadeSelect
                value={value}
                showCommune
                showReset
                labels={{
                  placeholderRegion: "Choisir",
                  placeholderDepartement: "Choisir",
                  placeholderArrondissement: "Choisir",
                  placeholderCommune: "Choisir",
                }}
                onChange={(next) =>
                  setValue({
                    regionId: next.region?.id,
                    departementId: next.departement?.id,
                    arrondissementId: next.arrondissement?.id,
                    communeId: next.commune?.id,
                  })
                }
                onReset={() => setValue({})}
              />
            </div>

            <div className="mt-5 rounded-xl border border-neutral-200/80 bg-white/70 px-3 py-2.5">
              {crumbs.length > 0 ? (
                <div className="flex flex-wrap items-center gap-1.5 text-sm">
                  {crumbs.map((crumb, index) => (
                    <React.Fragment key={`${crumb}-${index}`}>
                      {index > 0 && (
                        <span className="text-emerald-500">→</span>
                      )}
                      <span className="font-medium text-neutral-800">{crumb}</span>
                    </React.Fragment>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-neutral-400">
                  Choisissez une région pour commencer…
                </p>
              )}
            </div>

            <div className="mt-auto pt-4">
              <div className="rounded-xl bg-neutral-900 px-4 py-3 text-[11px] leading-5 text-neutral-300">
                <span className="text-emerald-400">{"<"}</span>
                <span className="text-sky-300">CameroonCascadeSelect</span>
                <span className="text-emerald-400"> showCommune showReset </span>
                <span className="text-emerald-400">{"/>"}</span>
              </div>
            </div>
          </div>

          <div className="demo-card flex flex-col p-5 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-neutral-900">onChange()</h2>
              <span className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-600">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                live
              </span>
            </div>

            <pre className="mt-3 flex-1 overflow-hidden rounded-xl bg-neutral-900 p-4 text-[12px] leading-6 text-emerald-100 shadow-inner">
{JSON.stringify(summary, null, 2)}
            </pre>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-neutral-200/80 pt-4">
              <code className="truncate text-[11px] text-neutral-500">
                npm i cameroon-geo-cascade
              </code>
              <span className="shrink-0 rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-semibold text-white">
                MIT
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
