import React, { useState, useMemo, useId } from "react";
import {
  Region,
  Departement,
  Arrondissement,
  Commune,
  CommunauteUrbaine,
} from "../types";
import {
  getRegions,
  getDepartementsByRegion,
  getArrondissementsByDepartement,
  getCommunesByArrondissement,
  getCommunauteUrbaineByArrondissement,
} from "../index";

export interface CameroonCascadeSelection {
  region: Region | null;
  departement: Departement | null;
  arrondissement: Arrondissement | null;
  /** Commune correspondant à l'arrondissement (1:1 au Cameroun). */
  commune: Commune | null;
  /** Communauté urbaine de rattachement, si l'arrondissement en fait partie. */
  communauteUrbaine: CommunauteUrbaine | null;
}

export interface CameroonCascadeValue {
  regionId?: string;
  departementId?: string;
  arrondissementId?: string;
  communeId?: string;
}

export interface CameroonCascadeLabels {
  region?: string;
  departement?: string;
  arrondissement?: string;
  commune?: string;
  placeholderRegion?: string;
  placeholderDepartement?: string;
  placeholderArrondissement?: string;
  placeholderCommune?: string;
  reset?: string;
}

export interface CameroonCascadeSelectProps {
  /** Valeur contrôlée (ids). Si fournie, le composant ne gère plus son état interne. */
  value?: CameroonCascadeValue;
  /** Valeur initiale non contrôlée. */
  defaultValue?: CameroonCascadeValue;
  /** @deprecated Utiliser `defaultValue.regionId`. */
  initialRegionId?: string;
  /** @deprecated Utiliser `defaultValue.departementId`. */
  initialDepartementId?: string;
  /** @deprecated Utiliser `defaultValue.arrondissementId`. */
  initialArrondissementId?: string;
  /** Affiche un quatrième sélecteur pour la commune. */
  showCommune?: boolean;
  /** Affiche un bouton de réinitialisation. */
  showReset?: boolean;
  disabled?: boolean;
  required?: boolean;
  /** Préfixe des attributs `name` (soumission de formulaire). */
  namePrefix?: string;
  /** Préfixe des `id`/`htmlFor` (accessibilité). */
  idPrefix?: string;
  language?: "fr" | "en";
  className?: string;
  labels?: CameroonCascadeLabels;
  onChange?: (selection: CameroonCascadeSelection) => void;
  onReset?: () => void;
}

const selectClass =
  "w-full px-3 py-2 text-sm rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-emerald-500";
const labelClass =
  "block text-xs font-medium text-neutral-700 dark:text-neutral-300";

export function CameroonCascadeSelect({
  value,
  defaultValue,
  initialRegionId = "",
  initialDepartementId = "",
  initialArrondissementId = "",
  showCommune = false,
  showReset = false,
  disabled = false,
  required = false,
  namePrefix = "cameroon",
  idPrefix,
  language = "fr",
  className = "",
  labels = {},
  onChange,
  onReset,
}: CameroonCascadeSelectProps) {
  const isControlled = value !== undefined;
  const reactId = useId();
  const prefix = idPrefix ?? `cm-geo-${reactId.replace(/[:]/g, "")}`;

  const [internal, setInternal] = useState<{
    regionId: string;
    departementId: string;
    arrondissementId: string;
    communeId: string;
  }>(() => ({
    regionId: defaultValue?.regionId ?? initialRegionId ?? "",
    departementId: defaultValue?.departementId ?? initialDepartementId ?? "",
    arrondissementId:
      defaultValue?.arrondissementId ?? initialArrondissementId ?? "",
    communeId: defaultValue?.communeId ?? "",
  }));

  const current = isControlled
    ? {
        regionId: value?.regionId ?? "",
        departementId: value?.departementId ?? "",
        arrondissementId: value?.arrondissementId ?? "",
        communeId: value?.communeId ?? "",
      }
    : internal;

  const { regionId, departementId, arrondissementId, communeId } = current;

  const regions = useMemo(() => getRegions(), []);

  const departements = useMemo(
    () => (regionId ? getDepartementsByRegion(regionId) : []),
    [regionId]
  );

  const arrondissements = useMemo(
    () => (departementId ? getArrondissementsByDepartement(departementId) : []),
    [departementId]
  );

  const communes = useMemo(
    () => (arrondissementId ? getCommunesByArrondissement(arrondissementId) : []),
    [arrondissementId]
  );

  const buildSelection = (next: {
    regionId: string;
    departementId: string;
    arrondissementId: string;
    communeId: string;
  }): CameroonCascadeSelection => {
    const region = regions.find((r) => r.id === next.regionId) || null;
    const departement =
      (next.departementId
        ? getDepartementsByRegion(next.regionId).find((d) => d.id === next.departementId)
        : undefined) || null;
    const arrondissement =
      (next.arrondissementId
        ? getArrondissementsByDepartement(next.departementId).find(
            (a) => a.id === next.arrondissementId
          )
        : undefined) || null;
    const nextCommunes = next.arrondissementId
      ? getCommunesByArrondissement(next.arrondissementId)
      : [];
    const commune =
      (next.communeId
        ? nextCommunes.find((c) => c.id === next.communeId)
        : undefined) ||
      nextCommunes[0] ||
      null;
    const communauteUrbaine = next.arrondissementId
      ? getCommunauteUrbaineByArrondissement(next.arrondissementId) || null
      : null;
    return { region, departement, arrondissement, commune, communauteUrbaine };
  };

  const apply = (next: {
    regionId: string;
    departementId: string;
    arrondissementId: string;
    communeId: string;
  }) => {
    if (!isControlled) setInternal(next);
    onChange?.(buildSelection(next));
  };

  const handleRegionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    apply({
      regionId: e.target.value,
      departementId: "",
      arrondissementId: "",
      communeId: "",
    });
  };

  const handleDepartementChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    apply({
      regionId,
      departementId: e.target.value,
      arrondissementId: "",
      communeId: "",
    });
  };

  const handleArrondissementChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextArrondissementId = e.target.value;
    const nextCommunes = nextArrondissementId
      ? getCommunesByArrondissement(nextArrondissementId)
      : [];
    apply({
      regionId,
      departementId,
      arrondissementId: nextArrondissementId,
      communeId: nextCommunes[0]?.id ?? "",
    });
  };

  const handleCommuneChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    apply({
      regionId,
      departementId,
      arrondissementId,
      communeId: e.target.value,
    });
  };

  const handleReset = () => {
    const empty = {
      regionId: "",
      departementId: "",
      arrondissementId: "",
      communeId: "",
    };
    if (!isControlled) setInternal(empty);
    onChange?.(buildSelection(empty));
    onReset?.();
  };

  const t = {
    region: labels.region || (language === "en" ? "Region" : "Région"),
    departement:
      labels.departement || (language === "en" ? "Division (Département)" : "Département"),
    arrondissement:
      labels.arrondissement ||
      (language === "en" ? "Subdivision (Arrondissement)" : "Arrondissement"),
    commune: labels.commune || (language === "en" ? "Municipality (Commune)" : "Commune"),
    placeholderRegion:
      labels.placeholderRegion ||
      (language === "en" ? "-- Select Region --" : "-- Choisir une Région --"),
    placeholderDepartement:
      labels.placeholderDepartement ||
      (language === "en" ? "-- Select Division --" : "-- Choisir un Département --"),
    placeholderArrondissement:
      labels.placeholderArrondissement ||
      (language === "en"
        ? "-- Select Subdivision --"
        : "-- Choisir un Arrondissement --"),
    placeholderCommune:
      labels.placeholderCommune ||
      (language === "en" ? "-- Select Municipality --" : "-- Choisir une Commune --"),
    reset: labels.reset || (language === "en" ? "Reset" : "Réinitialiser"),
  };

  const isDisabled = disabled;
  const gridCols = showCommune ? "md:grid-cols-4" : "md:grid-cols-3";

  return (
    <div className={className}>
      <div className={`grid grid-cols-1 ${gridCols} gap-3.5`}>
        <div className="space-y-1.5">
          <label htmlFor={`${prefix}-region`} className={labelClass}>
            {t.region}
          </label>
          <select
            id={`${prefix}-region`}
            name={`${namePrefix}Region`}
            value={regionId}
            onChange={handleRegionChange}
            disabled={isDisabled}
            required={required}
            className={selectClass}
          >
            <option value="">{t.placeholderRegion}</option>
            {regions.map((r) => (
              <option key={r.id} value={r.id}>
                {language === "en" ? r.nameEn : r.nameFr} ({r.code})
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${prefix}-departement`} className={labelClass}>
            {t.departement}
          </label>
          <select
            id={`${prefix}-departement`}
            name={`${namePrefix}Departement`}
            value={departementId}
            onChange={handleDepartementChange}
            disabled={isDisabled || !regionId}
            required={required}
            className={selectClass}
          >
            <option value="">{t.placeholderDepartement}</option>
            {departements.map((d) => (
              <option key={d.id} value={d.id}>
                {language === "en" ? d.nameEn : d.nameFr} ({d.capital})
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${prefix}-arrondissement`} className={labelClass}>
            {t.arrondissement}
          </label>
          <select
            id={`${prefix}-arrondissement`}
            name={`${namePrefix}Arrondissement`}
            value={arrondissementId}
            onChange={handleArrondissementChange}
            disabled={isDisabled || !departementId}
            required={required}
            className={selectClass}
          >
            <option value="">{t.placeholderArrondissement}</option>
            {arrondissements.map((a) => (
              <option key={a.id} value={a.id}>
                {language === "en" ? a.nameEn : a.nameFr}
              </option>
            ))}
          </select>
        </div>

        {showCommune && (
          <div className="space-y-1.5">
            <label htmlFor={`${prefix}-commune`} className={labelClass}>
              {t.commune}
            </label>
            <select
              id={`${prefix}-commune`}
              name={`${namePrefix}Commune`}
              value={communeId || communes[0]?.id || ""}
              onChange={handleCommuneChange}
              disabled={isDisabled || !arrondissementId}
              required={required}
              className={selectClass}
            >
              <option value="">{t.placeholderCommune}</option>
              {communes.map((c) => (
                <option key={c.id} value={c.id}>
                  {language === "en" ? c.nameEn : c.nameFr}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {showReset && (
        <button
          type="button"
          onClick={handleReset}
          disabled={isDisabled}
          className="mt-3 text-xs font-medium text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {t.reset}
        </button>
      )}
    </div>
  );
}

export default CameroonCascadeSelect;
