import type { ResultTemplateKey } from "../config/template";

export interface Student {
  id: string;
  name: string;
  className: string;
}

export type Section = "primary" | "secondary";

export const PRIMARY_CLASSES = ["P1", "P2", "P3", "P4", "P5", "P6"] as const;
export const SECONDARY_CLASSES = ["JSS 1", "JSS 2", "JSS 3 A", "JSS 3 B"] as const;
export const CLASSES = [...PRIMARY_CLASSES, ...SECONDARY_CLASSES] as const;
export type ClassName = (typeof CLASSES)[number];

export const SECTIONS: { id: Section; title: string; classes: readonly string[] }[] = [
  { id: "primary", title: "Primary School", classes: PRIMARY_CLASSES },
  { id: "secondary", title: "Secondary School", classes: SECONDARY_CLASSES },
];

/** French-system tag shown in the UI so teachers know which group they're picking. Not printed on result sheets. */
export const CLASS_TAG: Record<string, string> = {
  P1: "CP1",
  P2: "CP2",
  P3: "CE1",
  P4: "CE2",
  P5: "CM1",
  P6: "CM2",
  "JSS 1": "6ème",
  "JSS 2": "5ème",
  "JSS 3 A": "4ème",
  "JSS 3 B": "3ème",
};

/** Which result-sheet layout (subjects) a class uses. */
export function getTemplateKeyForClass(className: string): ResultTemplateKey {
  if (className === "P1" || className === "P2") return "primaryLower";
  if ((PRIMARY_CLASSES as readonly string[]).includes(className)) return "primaryUpper";
  return "secondary";
}

export const STUDENTS: Student[] = [
  // ── PRIMARY ── (from "liste des classe.docx", 2026–2027)
  // P1 (CP1) — 15 pupils
  { id: "p1-01", name: "ADJEDOMOLE Joyce", className: "P1" },
  { id: "p1-02", name: "AHONSU Gim", className: "P1" },
  { id: "p1-03", name: "ANABA David Chibuzor", className: "P1" },
  { id: "p1-04", name: "ANABA Destiny Chinecherem", className: "P1" },
  { id: "p1-05", name: "ANANI Essi Yasmine", className: "P1" },
  { id: "p1-06", name: "ANELE Uchenna Sunday", className: "P1" },
  { id: "p1-07", name: "DZELOU Dieudonné", className: "P1" },
  { id: "p1-08", name: "EDO Kodjo Jesse Aziel", className: "P1" },
  { id: "p1-09", name: "ETSE Ami Meslie", className: "P1" },
  { id: "p1-10", name: "GBAGUIDI Essenam Precious Miracle", className: "P1" },
  { id: "p1-11", name: "HANON Komlan Germain", className: "P1" },
  { id: "p1-12", name: "KOVI Kossi Dzidula", className: "P1" },
  { id: "p1-13", name: "OBINNA Chizoba Favor", className: "P1" },
  { id: "p1-14", name: "TOHONOU Goudjo Yann", className: "P1" },
  { id: "p1-15", name: "UGWOKE Kamsiyochukwu", className: "P1" },
  // P2 (CP2) — 13 pupils
  { id: "p2-01", name: "ADJOYI Jeff Olivier Bright", className: "P2" },
  { id: "p2-02", name: "AGBEYOMEY Annabel", className: "P2" },
  { id: "p2-03", name: "AMEDODJI Maël Vémianu Jerubsom", className: "P2" },
  { id: "p2-04", name: "ANELE Ikenna Alexander", className: "P2" },
  { id: "p2-05", name: "ARINZE Munachiso Favour", className: "P2" },
  { id: "p2-06", name: "AVOGAN Kwami Mawulolo", className: "P2" },
  { id: "p2-07", name: "AWOUDOR Kokou Michéken", className: "P2" },
  { id: "p2-08", name: "AYENA Michèle", className: "P2" },
  { id: "p2-09", name: "DOTTO Rhema Kessinonou Eyram", className: "P2" },
  { id: "p2-10", name: "IKECHUKWU Grace", className: "P2" },
  { id: "p2-11", name: "OBINNA Chinedu Samuel", className: "P2" },
  { id: "p2-12", name: "PODJAGBO Romi Ebénezer", className: "P2" },
  { id: "p2-13", name: "UGWUANYI Thankgod Chinaza", className: "P2" },
  // P3 (CE1) — 19 pupils
  { id: "p3-01", name: "ABOUDOULAYE Rabi", className: "P3" },
  { id: "p3-02", name: "ADADEMEY Péniel Liberté", className: "P3" },
  { id: "p3-03", name: "AFANVI Yawa Fidèle", className: "P3" },
  { id: "p3-04", name: "ALI Chiamanda", className: "P3" },
  { id: "p3-05", name: "ALI Chisimdili", className: "P3" },
  { id: "p3-06", name: "COLLEY Kodjo Moise Mario", className: "P3" },
  { id: "p3-07", name: "DEGAHOUE Audrick Kodjo", className: "P3" },
  { id: "p3-08", name: "DZELOU Enoch", className: "P3" },
  { id: "p3-09", name: "ETSE Kossi Nyuiemedi Evson", className: "P3" },
  { id: "p3-10", name: "FEDA Komi Maël", className: "P3" },
  { id: "p3-11", name: "IKWECHUKWU Elijah", className: "P3" },
  { id: "p3-12", name: "MAKOU Schama Goodness", className: "P3" },
  { id: "p3-13", name: "OBINNA Sonia Chiemerie", className: "P3" },
  { id: "p3-14", name: "OSSAI Abraham Anthony", className: "P3" },
  { id: "p3-15", name: "UGWUANYI Oluebube Vivian", className: "P3" },
  { id: "p3-16", name: "WATINAM Asséham Paulin", className: "P3" },
  { id: "p3-17", name: "WATINAM Asséwassou Paul", className: "P3" },
  { id: "p3-18", name: "YAKPEY Komlan Bessaleel", className: "P3" },
  { id: "p3-19", name: "N'WAOGBURU David", className: "P3" },
  // P4 (CE2) — 13 pupils
  { id: "p4-01", name: "ADELEKE Favour", className: "P4" },
  { id: "p4-02", name: "ADOMPRE Divine Favour", className: "P4" },
  { id: "p4-03", name: "AGBEYOMEY Abigail", className: "P4" },
  { id: "p4-04", name: "AHIALEGBEDZI Caleb Elikem", className: "P4" },
  { id: "p4-05", name: "AKUJOR John Oziomachukwu", className: "P4" },
  { id: "p4-06", name: "AMABLE Godefroy Brice", className: "P4" },
  { id: "p4-07", name: "BAKOYA Nerhon Clovis", className: "P4" },
  { id: "p4-08", name: "DABLA Kossi", className: "P4" },
  { id: "p4-09", name: "DANSOU Sarah", className: "P4" },
  { id: "p4-10", name: "DEGAHOUE Auguste", className: "P4" },
  { id: "p4-11", name: "GBENYO Ivana Merveille", className: "P4" },
  { id: "p4-12", name: "EKUE Eunice", className: "P4" },
  { id: "p4-13", name: "IHOU Christ", className: "P4" },
  // P5 (CM1) — 12 pupils
  { id: "p5-01", name: "AFANVI Kokou Wilfried", className: "P5" },
  { id: "p5-02", name: "AHONSU Neil", className: "P5" },
  { id: "p5-03", name: "ALI Akachukwu David", className: "P5" },
  { id: "p5-04", name: "AMUZU Wisdom", className: "P5" },
  { id: "p5-05", name: "BOCCO Gift", className: "P5" },
  { id: "p5-06", name: "CIRSOVIUS Caleb Joshua", className: "P5" },
  { id: "p5-07", name: "GEDJA Blessing Ekpotanye Afi", className: "P5" },
  { id: "p5-08", name: "GUIHO Jean - Marie Vianney", className: "P5" },
  { id: "p5-09", name: "KODJO Mawupemo Pélagie", className: "P5" },
  { id: "p5-10", name: "SALLAH Grace", className: "P5" },
  { id: "p5-11", name: "TELE Ati Kossie Edith", className: "P5" },
  { id: "p5-12", name: "UGWOKE Amarachi", className: "P5" },
  // P6 (CM2) — 10 pupils
  { id: "p6-01", name: "ADJAKPLEY Josué Famuel Kodjo", className: "P6" },
  { id: "p6-02", name: "ADJOYI Olou - Fela Younice", className: "P6" },
  { id: "p6-03", name: "ADJEGAN Komi Jacques", className: "P6" },
  { id: "p6-04", name: "ADOMPRE Emmanuel", className: "P6" },
  { id: "p6-05", name: "AKUETEY Kpakpo Samuel", className: "P6" },
  { id: "p6-06", name: "AMETE Aguilar Ruth", className: "P6" },
  { id: "p6-07", name: "HOTONYO Jean Marie Bénoit", className: "P6" },
  { id: "p6-08", name: "MESSAN Joseph-Obed", className: "P6" },
  { id: "p6-09", name: "NYAMEDI Kokou Yeria", className: "P6" },
  { id: "p6-10", name: "RASHED AZIZ Abdul Latif", className: "P6" },
  // ── SECONDARY ── (from "liste des classe.docx", 2026–2027)
  // JSS 1 (6ème) — 12 students
  { id: "jss1-01", name: "ALI Chukwubuikem Joshua", className: "JSS 1" },
  { id: "jss1-02", name: "AHAMADAH Prince Marc", className: "JSS 1" },
  { id: "jss1-03", name: "AMETE Rebecca Esther", className: "JSS 1" },
  { id: "jss1-04", name: "AVOUGLAH Afi Daphney", className: "JSS 1" },
  { id: "jss1-05", name: "DENIE Afi Esther", className: "JSS 1" },
  { id: "jss1-06", name: "ETSE Komi Godwin", className: "JSS 1" },
  { id: "jss1-07", name: "LAWOGNI Nawal Olabissi", className: "JSS 1" },
  { id: "jss1-08", name: "MAKOU Ayawa Sharon - Rose", className: "JSS 1" },
  { id: "jss1-09", name: "OBINA David Chibuzor", className: "JSS 1" },
  { id: "jss1-10", name: "OBINNA Jemimah Oluchi", className: "JSS 1" },
  { id: "jss1-11", name: "TOKA Abla Joyce Bruna", className: "JSS 1" },
  { id: "jss1-12", name: "UGWUANYI Mmasi Chukwu Faith", className: "JSS 1" },
  // JSS 2 (5ème) — 8 students
  { id: "jss2-01", name: "ADADEMEY Sephora Paula", className: "JSS 2" },
  { id: "jss2-02", name: "AKUJOR Chijioke Richard", className: "JSS 2" },
  { id: "jss2-03", name: "AYENI Kehinde Convenant Omokhafe", className: "JSS 2" },
  { id: "jss2-04", name: "AYENI Taiwo Miracle Omikutana", className: "JSS 2" },
  { id: "jss2-05", name: "DABLA Komi Isaac", className: "JSS 2" },
  { id: "jss2-06", name: "MIDJAYE Eya Dela", className: "JSS 2" },
  { id: "jss2-07", name: "RASHED AZIZ Mohammed Taofick", className: "JSS 2" },
  { id: "jss2-08", name: "YOLOU Raissa", className: "JSS 2" },
  // JSS 3 A (4ème) — 11 students
  { id: "jss3a-01", name: "ADELEKE Mercy Iyanun", className: "JSS 3 A" },
  { id: "jss3a-02", name: "AKUETEY Adoudé Tinyool Sheila", className: "JSS 3 A" },
  { id: "jss3a-03", name: "OBINNA Blessing Amarachi", className: "JSS 3 A" },
  { id: "jss3a-04", name: "BAKOYA Dilonne Alvin", className: "JSS 3 A" },
  { id: "jss3a-05", name: "BOCCO Keysha", className: "JSS 3 A" },
  { id: "jss3a-06", name: "DAMALI Guillaumette", className: "JSS 3 A" },
  { id: "jss3a-07", name: "ESSE Sabine", className: "JSS 3 A" },
  { id: "jss3a-08", name: "HOTONYO Koffi Joy Espoir", className: "JSS 3 A" },
  { id: "jss3a-09", name: "IKECHUKWU Emmanuel", className: "JSS 3 A" },
  { id: "jss3a-10", name: "LAWOGNI Nailath Olamidé", className: "JSS 3 A" },
  { id: "jss3a-11", name: "SUNDAY Great Onyedikachi Kodjo", className: "JSS 3 A" },
  // JSS 3 B (3ème) — 7 students
  { id: "jss3b-01", name: "ADJOYI Achley Déborah", className: "JSS 3 B" },
  { id: "jss3b-02", name: "AKUJOR Oluchi Precious", className: "JSS 3 B" },
  { id: "jss3b-03", name: "AYENA Bénit Merveille Céphas", className: "JSS 3 B" },
  { id: "jss3b-04", name: "IJEOMA Enoch", className: "JSS 3 B" },
  { id: "jss3b-05", name: "IKWEGBURU Grace Chinazaekpere", className: "JSS 3 B" },
  { id: "jss3b-06", name: "OBINNA Favour", className: "JSS 3 B" },
  { id: "jss3b-07", name: "KONOU Kodjovi Isidore", className: "JSS 3 B" },
];

export function getStudentsByClass(className: string): Student[] {
  return STUDENTS.filter((s) => s.className === className);
}

export function getStudentById(id: string): Student | undefined {
  return STUDENTS.find((s) => s.id === id);
}

/** Returns the class name as it should appear on the printed result sheet. */
export function getPrintClassName(className: string): string {
  if ((PRIMARY_CLASSES as readonly string[]).includes(className)) {
    return `Primary ${className.slice(1)}`;
  }
  if (className === "JSS 3 B") return "JSS 3 ( 3e )";
  if (className === "JSS 3 A") return "JSS 3";
  return className;
}
