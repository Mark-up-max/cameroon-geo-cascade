export interface Region {
  id: string;
  code: string;
  nameFr: string;
  nameEn: string;
  capital: string;
}

export interface Departement {
  id: string;
  code: string;
  nameFr: string;
  nameEn: string;
  regionId: string;
  capital: string;
}

export interface Arrondissement {
  id: string;
  nameFr: string;
  nameEn: string;
  departementId: string;
  regionId: string;
}

export interface Commune {
  id: string;
  name: string;
  code?: string;
  arrondissementId: string;
  departementId: string;
  regionId: string;
  latitude?: number;
  longitude?: number;
}
