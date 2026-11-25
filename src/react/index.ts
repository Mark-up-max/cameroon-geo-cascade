import React, { useState, useMemo } from "react";
import { Region, Departement, Arrondissement } from "../types";
import { 
  getRegions, 
  getDepartementsByRegion, 
  getArrondissementsByDepartement 
} from "../index";

export interface CameroonCascadeSelectProps {
  initialRegionId?: string;
  initialDepartementId?: string;
  initialArrondissementId?: string;
  language?: "fr" | "en";
  className?: string;
  labels?: {
    region?: string;
    departement?: string;
    arrondissement?: string;
    placeholderRegion?: string;
    placeholderDepartement?: string;
    placeholderArrondissement?: string;
  };
  onChange?: (selection: {
    region: Region | null;
    departement: Departement | null;
    arrondissement: Arrondissement | null;
  }) => void;
}

export function CameroonCascadeSelect({
  initialRegionId = "",
  initialDepartementId = "",
  initialArrondissementId = "",
  language = "fr",
  className = "",
  labels = {},
  onChange,
}: CameroonCascadeSelectProps) {
  const [selectedRegionId, setSelectedRegionId] = useState<string>(initialRegionId);
  const [selectedDepartementId, setSelectedDepartementId] = useState<string>(initialDepartementId);
  const [selectedArrondissementId, setSelectedArrondissementId] = useState<string>(initialArrondissementId);

  const regions = useMemo(() => getRegions(), []);

  const departements = useMemo(() => {
    return selectedRegionId ? getDepartementsByRegion(selectedRegionId) : [];
  }, [selectedRegionId]);

  const arrondissements = useMemo(() => {
    return selectedDepartementId ? getArrondissementsByDepartement(selectedDepartementId) : [];
  }, [selectedDepartementId]);

  const handleRegionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const regionId = e.target.value;
    setSelectedRegionId(regionId);
    setSelectedDepartementId("");
    setSelectedArrondissementId("");

    if (onChange) {
      const region = regions.find((r) => r.id === regionId) || null;
      onChange({ region, departement: null, arrondissement: null });
    }
  };

  const handleDepartementChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const departementId = e.target.value;
    setSelectedDepartementId(departementId);
    setSelectedArrondissementId("");

    if (onChange) {
      const region = regions.find((r) => r.id === selectedRegionId) || null;
      const departement = departements.find((d) => d.id === departementId) || null;
      onChange({ region, departement, arrondissement: null });
    }
  };

  const handleArrondissementChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const arrondissementId = e.target.value;
    setSelectedArrondissementId(arrondissementId);

    if (onChange) {
      const region = regions.find((r) => r.id === selectedRegionId) || null;
      const departement = departements.find((d) => d.id === selectedDepartementId) || null;
      const arrondissement = arrondissements.find((a) => a.id === arrondissementId) || null;
      onChange({ region, departement, arrondissement });
    }
  };

  return (
    <div className={`grid grid-cols-1 md:grid-cols-3 gap-3.5 ${className}`}>
      {/* Région */}
      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
          {labels.region || (language === "en" ? "Region" : "Région")}
        </label>
        <select
          value={selectedRegionId}
          onChange={handleRegionChange}
          className="w-full px-3 py-2 text-sm rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <option value="">
            {labels.placeholderRegion || (language === "en" ? "-- Select Region --" : "-- Choisir une Région --")}
          </option>
          {regions.map((r) => (
            <option key={r.id} value={r.id}>
              {language === "en" ? r.nameEn : r.nameFr} ({r.code})
            </option>
          ))}
        </select>
      </div>

      {/* Département */}
      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
          {labels.departement || (language === "en" ? "Division (Département)" : "Département")}
        </label>
        <select
          value={selectedDepartementId}
          onChange={handleDepartementChange}
          disabled={!selectedRegionId}
          className="w-full px-3 py-2 text-sm rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <option value="">
            {labels.placeholderDepartement || (language === "en" ? "-- Select Division --" : "-- Choisir un Département --")}
          </option>
          {departements.map((d) => (
            <option key={d.id} value={d.id}>
              {language === "en" ? d.nameEn : d.nameFr} ({d.capital})
            </option>
          ))}
        </select>
      </div>

      {/* Arrondissement */}
      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
          {labels.arrondissement || (language === "en" ? "Subdivision (Arrondissement)" : "Arrondissement")}
        </label>
        <select
          value={selectedArrondissementId}
          onChange={handleArrondissementChange}
          disabled={!selectedDepartementId}
          className="w-full px-3 py-2 text-sm rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <option value="">
            {labels.placeholderArrondissement || (language === "en" ? "-- Select Subdivision --" : "-- Choisir un Arrondissement --")}
          </option>
          {arrondissements.map((a) => (
            <option key={a.id} value={a.id}>
              {language === "en" ? a.nameEn : a.nameFr}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
