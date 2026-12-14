import {
  gradeLabelMap,
  gradeRemarksMap,
  RESULT_TEMPLATE,
} from "../config/template";
import type { Grade, ResultTemplate, SubjectMark } from "../types/result";
import { getGrade } from "./grading";

export interface SubjectComputed {
  id: string;
  name: string;
  maxTest: number;
  maxExam: number;
  test: number;
  exam: number;
  total: number;
  grade: Grade;
  remark: string;
  /** No mark for this subject: show "—" and leave it out of all totals. */
  excluded: boolean;
}

export interface ResultComputed {
  subjects: SubjectComputed[];
  testObtained: number;
  examObtained: number;
  totalObtained: number;
  testObtainable: number;
  examObtainable: number;
  totalObtainable: number;
  percentage: number;
  overallGrade: Grade;
  overallRemark: string;
  classTeacherRemark: string;
  principalRemark: string;
}

export function computeResults(
  marks: Record<string, SubjectMark>,
  template: ResultTemplate = RESULT_TEMPLATE,
): ResultComputed {
  const subjects = template.subjects.map((subject) => {
    const excluded = marks[subject.id]?.excluded === true;
    const rawTest = marks[subject.id]?.test;
    const rawExam = marks[subject.id]?.exam;
    const test = typeof rawTest === "number" ? rawTest : 0;
    const exam = typeof rawExam === "number" ? rawExam : 0;
    const total = test + exam;
    const grade = getGrade(total);

    return {
      id: subject.id,
      name: subject.name,
      maxTest: subject.maxTest,
      maxExam: subject.maxExam,
      test,
      exam,
      total,
      grade,
      remark: gradeLabelMap[grade],
      excluded,
    };
  });

  // Subjects with "no mark" count for nothing: not in obtained, not in obtainable.
  const counted = subjects.filter((row) => !row.excluded);

  const testObtained = counted.reduce((sum, row) => sum + row.test, 0);
  const examObtained = counted.reduce((sum, row) => sum + row.exam, 0);
  const totalObtained = testObtained + examObtained;

  const testObtainable = counted.reduce((sum, row) => sum + row.maxTest, 0);
  const examObtainable = counted.reduce((sum, row) => sum + row.maxExam, 0);
  const totalObtainable = testObtainable + examObtainable;

  const percentage =
    totalObtainable === 0 ? 0 : (totalObtained / totalObtainable) * 100;
  const roundedPercentage = Number(percentage.toFixed(2));
  const overallGrade = getGrade(roundedPercentage);

  return {
    subjects,
    testObtained,
    examObtained,
    totalObtained,
    testObtainable,
    examObtainable,
    totalObtainable,
    percentage: roundedPercentage,
    overallGrade,
    overallRemark: gradeRemarksMap[overallGrade].overall,
    classTeacherRemark: gradeRemarksMap[overallGrade].teacher,
    principalRemark: gradeRemarksMap[overallGrade].principal,
  };
}
