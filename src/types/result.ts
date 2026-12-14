export type Grade = "A" | "B" | "C" | "D" | "E" | "E-" | "F";

export interface StoredResult {
  sex: string;
  age: string;
  schoolOpen: number;
  present: number;
  absent: number;
  promoted: boolean;
  marks: Record<string, SubjectMark>;
  ratings: Record<string, number>;
  savedAt: string;
}

export interface GlobalSettings {
  term: string;
  nextTermBegins: string;
}

export interface SubjectTemplate {
  id: string;
  name: string;
  maxTest: number;
  maxExam: number;
}

export interface SubjectMark {
  test: number | null;
  exam: number | null;
  /** No mark for this subject (not tested): shown as "—" and left out of totals/percentage. */
  excluded?: boolean;
}

export interface StudentInfo {
  name: string;
  term: string;
  sex: string;
  className: string;
  age: string;
  schoolOpen: number;
  present: number;
  absent: number;
  numberInClass: string;
  positionInClass: string;
  nextTermBegins: string;
  promoted: boolean;
}

export interface RatingItem {
  id: string;
  label: string;
}

export interface ResultTemplate {
  schoolName: string;
  schoolAddress: string;
  schoolContact: string;
  academicYear: string;
  motto: string;
  subjects: SubjectTemplate[];
  ratingItems: RatingItem[];
}
