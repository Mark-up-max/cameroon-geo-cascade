import { Region, Departement, Arrondissement } from "../types";

export const REGIONS: Region[] = [
  { id: "AD", code: "AD", nameFr: "Adamaoua", nameEn: "Adamawa", capital: "Ngaoundéré" },
  { id: "CE", code: "CE", nameFr: "Centre", nameEn: "Centre", capital: "Yaoundé" },
  { id: "ES", code: "ES", nameFr: "Est", nameEn: "East", capital: "Bertoua" },
  { id: "EN", code: "EN", nameFr: "Extrême-Nord", nameEn: "Far North", capital: "Maroua" },
  { id: "LT", code: "LT", nameFr: "Littoral", nameEn: "Littoral", capital: "Douala" },
  { id: "NO", code: "NO", nameFr: "Nord", nameEn: "North", capital: "Garoua" },
  { id: "NW", code: "NW", nameFr: "Nord-Ouest", nameEn: "North-West", capital: "Bamenda" },
  { id: "OU", code: "OU", nameFr: "Ouest", nameEn: "West", capital: "Bafoussam" },
  { id: "SU", code: "SU", nameFr: "Sud", nameEn: "South", capital: "Ebolowa" },
  { id: "SW", code: "SW", nameFr: "Sud-Ouest", nameEn: "South-West", capital: "Buéa" },
];

export const DEPARTEMENTS: Departement[] = [
  // Adamaoua (5)
  { id: "AD-DJE", code: "DJE", nameFr: "Djérem", nameEn: "Djerem", regionId: "AD", capital: "Tibati" },
  { id: "AD-FAR", code: "FAR", nameFr: "Faro-et-Déo", nameEn: "Faro-et-Deo", regionId: "AD", capital: "Tignère" },
  { id: "AD-MAY", code: "MAY", nameFr: "Mayo-Banyo", nameEn: "Mayo-Banyo", regionId: "AD", capital: "Banyo" },
  { id: "AD-MBA", code: "MBA", nameFr: "Mbéré", nameEn: "Mbere", regionId: "AD", capital: "Meiganga" },
  { id: "AD-VIN", code: "VIN", nameFr: "Vina", nameEn: "Vina", regionId: "AD", capital: "Ngaoundéré" },

  // Centre (10)
  { id: "CE-HAU", code: "HAU", nameFr: "Haute-Sanaga", nameEn: "Haute-Sanaga", regionId: "CE", capital: "Nanga-Eboko" },
  { id: "CE-LEK", code: "LEK", nameFr: "Lekié", nameEn: "Lekie", regionId: "CE", capital: "Monatélé" },
  { id: "CE-MBA", code: "MBA", nameFr: "Mbam-et-Inoubou", nameEn: "Mbam-et-Inoubou", regionId: "CE", capital: "Bafia" },
  { id: "CE-MBK", code: "MBK", nameFr: "Mbam-et-Kim", nameEn: "Mbam-et-Kim", regionId: "CE", capital: "Ntui" },
  { id: "CE-MEF", code: "MEF", nameFr: "Méfou-et-Afamba", nameEn: "Mefou-et-Afamba", regionId: "CE", capital: "Mfou" },
  { id: "CE-MEA", code: "MEA", nameFr: "Méfou-et-Akono", nameEn: "Mefou-et-Akono", regionId: "CE", capital: "Ngoumou" },
  { id: "CE-MFU", code: "MFU", nameFr: "Mfoundi", nameEn: "Mfoundi", regionId: "CE", capital: "Yaoundé" },
  { id: "CE-NYO", code: "NYO", nameFr: "Nyong-et-Kéllé", nameEn: "Nyong-et-Kelle", regionId: "CE", capital: "Éséka" },
  { id: "CE-NYM", code: "NYM", nameFr: "Nyong-et-Mfoumou", nameEn: "Nyong-et-Mfoumou", regionId: "CE", capital: "Akonolinga" },
  { id: "CE-NYO2", code: "NYO2", nameFr: "Nyong-et-So'o", nameEn: "Nyong-et-So'o", regionId: "CE", capital: "Mbalmayo" },

  // Est (4)
  { id: "ES-BOU", code: "BOU", nameFr: "Boumba-et-Ngoko", nameEn: "Boumba-et-Ngoko", regionId: "ES", capital: "Yokadouma" },
  { id: "ES-HAU", code: "HAU", nameFr: "Haut-Nyong", nameEn: "Haut-Nyong", regionId: "ES", capital: "Abong-Mbang" },
  { id: "ES-KAD", code: "KAD", nameFr: "Kadey", nameEn: "Kadey", regionId: "ES", capital: "Batouri" },
  { id: "ES-LOM", code: "LOM", nameFr: "Lom-et-Djérem", nameEn: "Lom-et-Djerem", regionId: "ES", capital: "Bertoua" },

  // Extrême-Nord (6)
  { id: "EN-DIA", code: "DIA", nameFr: "Diamaré", nameEn: "Diamare", regionId: "EN", capital: "Maroua" },
  { id: "EN-LOG", code: "LOG", nameFr: "Logone-et-Chari", nameEn: "Logone-et-Chari", regionId: "EN", capital: "Kousséri" },
  { id: "EN-MAY", code: "MAY", nameFr: "Mayo-Danay", nameEn: "Mayo-Danay", regionId: "EN", capital: "Yagoua" },
  { id: "EN-MAK", code: "MAK", nameFr: "Mayo-Kani", nameEn: "Mayo-Kani", regionId: "EN", capital: "Kaélé" },
  { id: "EN-MAS", code: "MAS", nameFr: "Mayo-Sava", nameEn: "Mayo-Sava", regionId: "EN", capital: "Mora" },
  { id: "EN-MAT", code: "MAT", nameFr: "Mayo-Tsanaga", nameEn: "Mayo-Tsanaga", regionId: "EN", capital: "Mokolo" },

  // Littoral (4)
  { id: "LT-MOU", code: "MOU", nameFr: "Moungo", nameEn: "Moungo", regionId: "LT", capital: "Nkongsamba" },
  { id: "LT-NKM", code: "NKM", nameFr: "Nkam", nameEn: "Nkam", regionId: "LT", capital: "Yabassi" },
  { id: "LT-SAN", code: "SAN", nameFr: "Sanaga-Maritime", nameEn: "Sanaga-Maritime", regionId: "LT", capital: "Édéa" },
  { id: "LT-WOU", code: "WOU", nameFr: "Wouri", nameEn: "Wouri", regionId: "LT", capital: "Douala" },

  // Nord (4)
  { id: "NO-BEN", code: "BEN", nameFr: "Bénoué", nameEn: "Benoue", regionId: "NO", capital: "Garoua" },
  { id: "NO-FAR", code: "FAR", nameFr: "Faro", nameEn: "Faro", regionId: "NO", capital: "Poli" },
  { id: "NO-MAY", code: "MAY", nameFr: "Mayo-Louti", nameEn: "Mayo-Louti", regionId: "NO", capital: "Guider" },
  { id: "NO-MAY2", code: "MAY2", nameFr: "Mayo-Rey", nameEn: "Mayo-Rey", regionId: "NO", capital: "Tcholliré" },

  // Nord-Ouest (7)
  { id: "NW-BOY", code: "BOY", nameFr: "Boyo", nameEn: "Boyo", regionId: "NW", capital: "Fundong" },
  { id: "NW-BUI", code: "BUI", nameFr: "Bui", nameEn: "Bui", regionId: "NW", capital: "Kumbo" },
  { id: "NW-DON", code: "DON", nameFr: "Donga-Mantung", nameEn: "Donga-Mantung", regionId: "NW", capital: "Nkambé" },
  { id: "NW-MEN", code: "MEN", nameFr: "Menchum", nameEn: "Menchum", regionId: "NW", capital: "Wum" },
  { id: "NW-MEZ", code: "MEZ", nameFr: "Mezam", nameEn: "Mezam", regionId: "NW", capital: "Bamenda" },
  { id: "NW-MOM", code: "MOM", nameFr: "Momo", nameEn: "Momo", regionId: "NW", capital: "Mbengwi" },
  { id: "NW-NGO", code: "NGO", nameFr: "Ngo-Ketunjia", nameEn: "Ngo-Ketunjia", regionId: "NW", capital: "Ndop" },

  // Ouest (8)
  { id: "OU-BAM", code: "BAM", nameFr: "Bamboutos", nameEn: "Bamboutos", regionId: "OU", capital: "Mbouda" },
  { id: "OU-HAU", code: "HAU", nameFr: "Haut-Nkam", nameEn: "Haut-Nkam", regionId: "OU", capital: "Bafang" },
  { id: "OU-HAU2", code: "HAU2", nameFr: "Hauts-Plateaux", nameEn: "Hauts-Plateaux", regionId: "OU", capital: "Baham" },
  { id: "OU-KOU", code: "KOU", nameFr: "Koung-Khi", nameEn: "Koung-Khi", regionId: "OU", capital: "Bandjoun" },
  { id: "OU-MEN", code: "MEN", nameFr: "Ménoua", nameEn: "Menoua", regionId: "OU", capital: "Dschang" },
  { id: "OU-MIF", code: "MIF", nameFr: "Mifi", nameEn: "Mifi", regionId: "OU", capital: "Bafoussam" },
  { id: "OU-NDE", code: "NDE", nameFr: "Ndé", nameEn: "Nde", regionId: "OU", capital: "Bangangté" },
  { id: "OU-NOU", code: "NOU", nameFr: "Noun", nameEn: "Noun", regionId: "OU", capital: "Foumban" },

  // Sud (4)
  { id: "SU-DJA", code: "DJA", nameFr: "Dja-et-Lobo", nameEn: "Dja-et-Lobo", regionId: "SU", capital: "Sangmélima" },
  { id: "SU-MVI", code: "MVI", nameFr: "Mvila", nameEn: "Mvila", regionId: "SU", capital: "Ebolowa" },
  { id: "SU-OCE", code: "OCE", nameFr: "Océan", nameEn: "Ocean", regionId: "SU", capital: "Kribi" },
  { id: "SU-VAL", code: "VAL", nameFr: "Vallée-du-Ntem", nameEn: "Vallee-du-Ntem", regionId: "SU", capital: "Ambam" },

  // Sud-Ouest (6)
  { id: "SW-FAK", code: "FAK", nameFr: "Fako", nameEn: "Fako", regionId: "SW", capital: "Limbé" },
  { id: "SW-KOU", code: "KOU", nameFr: "Koupé-Manengouba", nameEn: "Koupe-Manengouba", regionId: "SW", capital: "Bangem" },
  { id: "SW-LEB", code: "LEB", nameFr: "Lebialem", nameEn: "Lebialem", regionId: "SW", capital: "Menji" },
  { id: "SW-MAN", code: "MAN", nameFr: "Manyu", nameEn: "Manyu", regionId: "SW", capital: "Mamfé" },
  { id: "SW-MEM", code: "MEM", nameFr: "Mémé", nameEn: "Meme", regionId: "SW", capital: "Kumba" },
  { id: "SW-NDI", code: "NDI", nameFr: "Ndian", nameEn: "Ndian", regionId: "SW", capital: "Mundemba" },
];

export const ARRONDISSEMENTS: Arrondissement[] = [
  // Mfoundi (Yaoundé)
  { id: "ARR-YDE1", nameFr: "Yaoundé I", nameEn: "Yaounde I", departementId: "CE-MFU", regionId: "CE" },
  { id: "ARR-YDE2", nameFr: "Yaoundé II", nameEn: "Yaounde II", departementId: "CE-MFU", regionId: "CE" },
  { id: "ARR-YDE3", nameFr: "Yaoundé III", nameEn: "Yaounde III", departementId: "CE-MFU", regionId: "CE" },
  { id: "ARR-YDE4", nameFr: "Yaoundé IV", nameEn: "Yaounde IV", departementId: "CE-MFU", regionId: "CE" },
  { id: "ARR-YDE5", nameFr: "Yaoundé V", nameEn: "Yaounde V", departementId: "CE-MFU", regionId: "CE" },
  { id: "ARR-YDE6", nameFr: "Yaoundé VI", nameEn: "Yaounde VI", departementId: "CE-MFU", regionId: "CE" },
  { id: "ARR-YDE7", nameFr: "Yaoundé VII", nameEn: "Yaounde VII", departementId: "CE-MFU", regionId: "CE" },

  // Wouri (Douala)
  { id: "ARR-DLA1", nameFr: "Douala I", nameEn: "Douala I", departementId: "LT-WOU", regionId: "LT" },
  { id: "ARR-DLA2", nameFr: "Douala II", nameEn: "Douala II", departementId: "LT-WOU", regionId: "LT" },
  { id: "ARR-DLA3", nameFr: "Douala III", nameEn: "Douala III", departementId: "LT-WOU", regionId: "LT" },
  { id: "ARR-DLA4", nameFr: "Douala IV", nameEn: "Douala IV", departementId: "LT-WOU", regionId: "LT" },
  { id: "ARR-DLA5", nameFr: "Douala V", nameEn: "Douala V", departementId: "LT-WOU", regionId: "LT" },
  { id: "ARR-DLA6", nameFr: "Douala VI (Manoka)", nameEn: "Douala VI (Manoka)", departementId: "LT-WOU", regionId: "LT" },

  // Vina (Ngaoundéré)
  { id: "ARR-NGAO1", nameFr: "Ngaoundéré I", nameEn: "Ngaoundere I", departementId: "AD-VIN", regionId: "AD" },
  { id: "ARR-NGAO2", nameFr: "Ngaoundéré II", nameEn: "Ngaoundere II", departementId: "AD-VIN", regionId: "AD" },
  { id: "ARR-NGAO3", nameFr: "Ngaoundéré III", nameEn: "Ngaoundere III", departementId: "AD-VIN", regionId: "AD" },
  { id: "ARR-BELEL", nameFr: "Belel", nameEn: "Belel", departementId: "AD-VIN", regionId: "AD" },
  { id: "ARR-MBE", nameFr: "Mbé", nameEn: "Mbe", departementId: "AD-VIN", regionId: "AD" },
  { id: "ARR-NGANHA", nameFr: "Nganha", nameEn: "Nganha", departementId: "AD-VIN", regionId: "AD" },

  // Bénoué (Garoua)
  { id: "ARR-GAR1", nameFr: "Garoua I", nameEn: "Garoua I", departementId: "NO-BEN", regionId: "NO" },
  { id: "ARR-GAR2", nameFr: "Garoua II", nameEn: "Garoua II", departementId: "NO-BEN", regionId: "NO" },
  { id: "ARR-GAR3", nameFr: "Garoua III", nameEn: "Garoua III", departementId: "NO-BEN", regionId: "NO" },

  // Diamaré (Maroua)
  { id: "ARR-MAR1", nameFr: "Maroua I", nameEn: "Maroua I", departementId: "EN-DIA", regionId: "EN" },
  { id: "ARR-MAR2", nameFr: "Maroua II", nameEn: "Maroua II", departementId: "EN-DIA", regionId: "EN" },
  { id: "ARR-MAR3", nameFr: "Maroua III", nameEn: "Maroua III", departementId: "EN-DIA", regionId: "EN" },

  // Lom-et-Djérem (Bertoua)
  { id: "ARR-BER1", nameFr: "Bertoua I", nameEn: "Bertoua I", departementId: "ES-LOM", regionId: "ES" },
  { id: "ARR-BER2", nameFr: "Bertoua II", nameEn: "Bertoua II", departementId: "ES-LOM", regionId: "ES" },

  // Dja-et-Lobo (Sangmélima)
  { id: "ARR-SANG", nameFr: "Sangmélima", nameEn: "Sangmelima", departementId: "SU-DJA", regionId: "SU" },
  { id: "ARR-DJOU", nameFr: "Djoum", nameEn: "Djoum", departementId: "SU-DJA", regionId: "SU" },
  { id: "ARR-MEYO", nameFr: "Meyomessala", nameEn: "Meyomessala", departementId: "SU-DJA", regionId: "SU" },

  // Océan (Kribi)
  { id: "ARR-KRI1", nameFr: "Kribi I", nameEn: "Kribi I", departementId: "SU-OCE", regionId: "SU" },
  { id: "ARR-KRI2", nameFr: "Kribi II", nameEn: "Kribi II", departementId: "SU-OCE", regionId: "SU" },

  // Fako (Limbé / Buéa)
  { id: "ARR-BUEA", nameFr: "Buéa", nameEn: "Buea", departementId: "SW-FAK", regionId: "SW" },
  { id: "ARR-LIM1", nameFr: "Limbé I", nameEn: "Limbe I", departementId: "SW-FAK", regionId: "SW" },
  { id: "ARR-LIM2", nameFr: "Limbé II", nameEn: "Limbe II", departementId: "SW-FAK", regionId: "SW" },

  // Mezam (Bamenda)
  { id: "ARR-BDA1", nameFr: "Bamenda I", nameEn: "Bamenda I", departementId: "NW-MEZ", regionId: "NW" },
  { id: "ARR-BDA2", nameFr: "Bamenda II", nameEn: "Bamenda II", departementId: "NW-MEZ", regionId: "NW" },
  { id: "ARR-BDA3", nameFr: "Bamenda III", nameEn: "Bamenda III", departementId: "NW-MEZ", regionId: "NW" },

  // Mifi (Bafoussam)
  { id: "ARR-BAF1", nameFr: "Bafoussam I", nameEn: "Bafoussam I", departementId: "OU-MIF", regionId: "OU" },
  { id: "ARR-BAF2", nameFr: "Bafoussam II", nameEn: "Bafoussam II", departementId: "OU-MIF", regionId: "OU" },
  { id: "ARR-BAF3", nameFr: "Bafoussam III", nameEn: "Bafoussam III", departementId: "OU-MIF", regionId: "OU" },
];
