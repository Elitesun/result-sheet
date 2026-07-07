export interface Student {
  id: string;
  name: string;
  className: string;
}

export const CLASSES = ["JSS 1", "JSS 2", "JSS 3 A", "JSS 3 B"] as const;
export type ClassName = (typeof CLASSES)[number];

/** French-system tag shown in the UI so teachers know which group they're picking. Not printed on result sheets. */
export const CLASS_TAG: Record<string, string> = {
  "JSS 1": "6ème",
  "JSS 2": "5ème",
  "JSS 3 A": "4ème",
  "JSS 3 B": "3ème",
};

export const STUDENTS: Student[] = [
  // JSS 1 (6ème) — 12 students
  { id: "6e-01", name: "ADADEMEY Sephora Paula", className: "JSS 1" },
  { id: "6e-02", name: "AKUJOR Chijioke Richard", className: "JSS 1" },
  { id: "6e-03", name: "AYENI Kehinde Convenant Omokhafe", className: "JSS 1" },
  { id: "6e-04", name: "AYENI Taiwo Miracle Omikutana", className: "JSS 1" },
  { id: "6e-05", name: "DABLA Komi Isaac", className: "JSS 1" },
  { id: "6e-06", name: "HOMEKOU Yawa Aimée", className: "JSS 1" },
  { id: "6e-07", name: "IKWEGBURU Chidiebere Emmanuel", className: "JSS 1" },
  { id: "6e-08", name: "MIDJAYE Eya Dela", className: "JSS 1" },
  { id: "6e-09", name: "OBINNA Jemimah Oluchi", className: "JSS 1" },
  { id: "6e-10", name: "OGUNGBENI Taofick", className: "JSS 1" },
  { id: "6e-11", name: "VUKEY Bereca Bright", className: "JSS 1" },
  { id: "6e-12", name: "YOLOU Raissa", className: "JSS 1" },
  // JSS 2 (5ème) — 13 students
  { id: "5e-01", name: "ADELEKE Mercy Iyanun", className: "JSS 2" },
  { id: "5e-02", name: "AKUETEY Adoudé Tinyool Sheila", className: "JSS 2" },
  { id: "5e-03", name: "BAKOYA Dilonne Alvin", className: "JSS 2" },
  { id: "5e-04", name: "BOCCO Keysha", className: "JSS 2" },
  { id: "5e-05", name: "DAMALI Guillaumette", className: "JSS 2" },
  { id: "5e-06", name: "ESSE SABINE", className: "JSS 2" },
  { id: "5e-07", name: "HOTONYO Koffi Joy Espoir", className: "JSS 2" },
  { id: "5e-08", name: "IKECHUKWU Emmanuel", className: "JSS 2" },
  { id: "5e-09", name: "KAKOU Gervine Abla Gracia", className: "JSS 2" },
  { id: "5e-10", name: "LAWOGNI Nailath Olamidé", className: "JSS 2" },
  { id: "5e-11", name: "SUNDAY Favour", className: "JSS 2" },
  { id: "5e-12", name: "SUNDAY Great Onyedikachi Kodjo", className: "JSS 2" },
  { id: "5e-13", name: "VIDEHA MERVEILLE", className: "JSS 2" },
  // JSS 3 A (4ème) — 7 students
  { id: "4e-01", name: "AKUJOR Oluchi Precious", className: "JSS 3 A" },
  { id: "4e-02", name: "AYENA Bénit Merveille Céphas", className: "JSS 3 A" },
  { id: "4e-03", name: "IJEOMA Enoch", className: "JSS 3 A" },
  { id: "4e-04", name: "IKWEGBURU Chiderah Precious", className: "JSS 3 A" },
  { id: "4e-05", name: "IKWEGBURU Grace Chinazaekpere", className: "JSS 3 A" },
  { id: "4e-06", name: "KONOU Kodjovi Isidore", className: "JSS 3 A" },
  { id: "4e-07", name: "OBINNA Favour", className: "JSS 3 A" },
  // JSS 3 B (3ème) — 5 students
  { id: "3e-01", name: "AHIALEGBEDZI Yawa Jennifer", className: "JSS 3 B" },
  { id: "3e-02", name: "AMUZU Israel Wolanyo Tsidkenu", className: "JSS 3 B" },
  { id: "3e-03", name: "BENTO Adeyemi Justine", className: "JSS 3 B" },
  { id: "3e-04", name: "KEDE Koffi Daniel", className: "JSS 3 B" },
  { id: "3e-05", name: "KONTEVI Afito Monique", className: "JSS 3 B" },
];

export function getStudentsByClass(className: string): Student[] {
  return STUDENTS.filter((s) => s.className === className);
}

export function getStudentById(id: string): Student | undefined {
  return STUDENTS.find((s) => s.id === id);
}

/** Returns the class name as it should appear on the printed result sheet. */
export function getPrintClassName(className: string): string {
  if (className === "JSS 3 B") return "JSS 3 ( 3e )";
  if (className === "JSS 3 A") return "JSS 3";
  return className;
}
