import type {
  Grade,
  RatingItem,
  ResultTemplate,
  SubjectMark,
} from "../types/result";

export interface GradeRemarks {
  overall: string;
  teacher: string;
  principal: string;
}

const SCHOOL = {
  schoolName: "GOD IS ALIVE ACADEMY",
  schoolAddress: "04 BP 334 Lome 04 - Togo",
  schoolContact:
    "Cel: +228 96 97 93 57 | Email: godisaliveacademyegaa@gmail.com",
  academicYear: "2026 - 2027",
  motto: "HUMILITY - WISDOM - SUCCESS",
} as const;

/** Same 18 items on every sheet (primary and secondary). */
const RATING_ITEMS: RatingItem[] = [
  { id: "hand_writing", label: "Hand Writing" },
  { id: "verbal_fluency", label: "Verbal Fluency" },
  { id: "games", label: "Games" },
  { id: "sports", label: "Sports" },
  { id: "handling_tools", label: "Handling Tools" },
  { id: "drawing_and_painting", label: "Drawing and Painting" },
  { id: "musical_skills", label: "Musical Skills" },
  { id: "punctuality", label: "Punctuality" },
  { id: "neatness", label: "Neatness" },
  { id: "politeness", label: "Politeness" },
  { id: "honesty", label: "Honesty" },
  { id: "cooperation_with_others", label: "Co-operation With Others" },
  { id: "leadership", label: "Leadership" },
  { id: "helping_others", label: "Helping Others" },
  { id: "emotional_stability", label: "Emotional Stability" },
  { id: "attitude_to_school_work", label: "Attitude to School Work" },
  { id: "perseverance", label: "Perseverance" },
  { id: "attentiveness", label: "Attentiveness" },
];

/** Primary (P1–P6): Test /30 + Exam /70 = 100 per subject. */
const primarySubject = (id: string, name: string) => ({
  id,
  name,
  maxTest: 30,
  maxExam: 70,
});

/** Secondary (JSS): Test /40 + Exam /60 = 100 per subject. */
const secondarySubject = (id: string, name: string) => ({
  id,
  name,
  maxTest: 40,
  maxExam: 60,
});

// Subject ids stay the same when only the name changed, so saved marks keep working.
export const RESULT_TEMPLATES = {
  /** P1–P2 (CP1, CP2) */
  primaryLower: {
    ...SCHOOL,
    subjects: [
      primarySubject("basic_science", "Basic Science"),
      primarySubject("crk", "C.R.S"),
      primarySubject("writing", "Writing"),
      primarySubject("dictation", "Dictation"),
      primarySubject("english_language", "English Language"),
      primarySubject("picture_reading", "Picture Reading"),
      primarySubject("mathematics", "Mathematics"),
      primarySubject("social_studies", "Social Studies"),
      primarySubject("creative_art", "C.C.A"),
      primarySubject("agricultural_science", "Agricultural Science"),
      primarySubject("physical_education", "P.H.E"),
      primarySubject("home_economics", "Home Economics"),
    ],
    ratingItems: RATING_ITEMS,
  },
  /** P3–P6 (CE1, CE2, CM1, CM2) */
  primaryUpper: {
    ...SCHOOL,
    subjects: [
      primarySubject("basic_science", "Basic Science"),
      primarySubject("crk", "C.R.S"),
      primarySubject("civic_education", "Civic Education"),
      primarySubject("writing_dictation", "Dictation / Writing"),
      primarySubject("reading", "Reading"),
      primarySubject("english_language", "English Language"),
      primarySubject("mathematics", "Mathematics"),
      primarySubject("social_studies", "Social Studies"),
      primarySubject("creative_art", "C.C.A"),
      primarySubject("agricultural_science", "Agricultural Science"),
      primarySubject("physical_education", "P.H.E"),
      primarySubject("home_economics", "Home Economics"),
    ],
    ratingItems: RATING_ITEMS,
  },
  /** JSS 1 – JSS 3 (6e – 3e) */
  secondary: {
    ...SCHOOL,
    subjects: [
      secondarySubject("basic_science_tech", "Basic Science and Technology"),
      secondarySubject("crs", "C.R.S"),
      secondarySubject("civic_edu", "Civic Education"),
      secondarySubject("dictation", "Dictation"),
      secondarySubject("english_lang", "English Language"),
      secondarySubject("literature", "Literature"),
      secondarySubject("mathematics", "Mathematics"),
      secondarySubject("social_std", "Social Studies"),
      secondarySubject("cca", "C.C.A"),
      secondarySubject("agric_science", "Agricultural Science"),
      secondarySubject("phe", "P.H.E"),
      secondarySubject("home_economics", "Home Economics"),
    ],
    ratingItems: RATING_ITEMS,
  },
} as const satisfies Record<string, ResultTemplate>;

export type ResultTemplateKey = keyof typeof RESULT_TEMPLATES;

export const RESULT_TEMPLATE: ResultTemplate = RESULT_TEMPLATES.secondary;

export const gradeLabelMap: Record<Grade, string> = {
  A: "Outstanding",
  B: "Excellent",
  C: "Very Good",
  D: "Good",
  E: "Average",
  "E-": "Pass",
  F: "Fail",
};

export const gradeRemarksMap: Record<Grade, GradeRemarks> = {
  A: {
    overall: "Outstanding",
    teacher: "Excellent performance. Keep it up.",
    principal: "Outstanding result. Maintain this standard.",
  },
  B: {
    overall: "Excellent",
    teacher: "Very good performance. Keep improving.",
    principal: "Excellent result. Aim higher.",
  },
  C: {
    overall: "Very Good",
    teacher: "Good performance. More effort needed.",
    principal: "Very good result. Can do better.",
  },
  D: {
    overall: "Good",
    teacher: "Fair performance. Needs more effort.",
    principal: "Good result. Strive to improve.",
  },
  E: {
    overall: "Average",
    teacher: "Average performance. Work harder.",
    principal: "Fair result. Improvement needed.",
  },
  "E-": {
    overall: "Pass",
    teacher: "Weak performance. Must improve.",
    principal: "Below expectation. Work harder.",
  },
  F: {
    overall: "Fail",
    teacher: "Poor performance. Serious effort needed.",
    principal: "Unsatisfactory result. Improve urgently.",
  },
};

export const gradeScaleRows = [
  { grade: "5", label: "Excellence" },
  { grade: "4", label: "Very Good" },
  { grade: "3", label: "Good" },
  { grade: "2", label: "Fair" },
  { grade: "1", label: "Poor" },
] as const;

export const gradeSummaryRows = [
  { remark: "Outstanding", grade: "A", range: "90-100" },
  { remark: "Excellent", grade: "B", range: "80-89" },
  { remark: "Very Good", grade: "C", range: "70-79" },
  { remark: "Good", grade: "D", range: "60-69" },
  { remark: "Average", grade: "E", range: "50-59" },
  { remark: "Pass", grade: "E-", range: "40-49" },
  { remark: "Fail", grade: "F", range: "Below 40" },
] as const;

export function createEmptyMarks(
  template: ResultTemplate = RESULT_TEMPLATE,
): Record<string, SubjectMark> {
  return template.subjects.reduce(
    (acc, subject) => {
      acc[subject.id] = { test: null, exam: null };
      return acc;
    },
    {} as Record<string, SubjectMark>,
  );
}

export function createDefaultRatings(
  template: ResultTemplate = RESULT_TEMPLATE,
): Record<string, number> {
  return template.ratingItems.reduce(
    (acc, item) => {
      acc[item.id] = 3;
      return acc;
    },
    {} as Record<string, number>,
  );
}
