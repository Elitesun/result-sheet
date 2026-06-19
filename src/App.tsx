import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "./App.css";
import { ClassDashboard } from "./components/ClassDashboard";
import { ResultForm } from "./components/ResultForm";
import { ResultPreview } from "./components/ResultPreview";
import {
  createDefaultRatings,
  createEmptyMarks,
  RESULT_TEMPLATES,
} from "./config/template";
import {
  CLASS_TAG,
  CLASSES,
  getStudentById,
  getStudentsByClass,
} from "./data/students";
import type {
  GlobalSettings,
  StoredResult,
  StudentInfo,
  SubjectMark,
} from "./types/result";
import { computeResults } from "./utils/calculations";
import { clampScore } from "./utils/grading";
import { exportElementsToPdf } from "./utils/pdfExport";
import { computeClassPositions, toOrdinal } from "./utils/positions";
import {
  loadAllResults,
  loadResult,
  loadSettings,
  saveResult,
  saveSettings,
} from "./utils/storage";

type Screen =
  | { type: "class-select" }
  | { type: "class-dashboard"; className: string }
  | { type: "student-form"; studentId: string };

// All 37 students are secondary-level classes (6ème → 3ème)
const TEMPLATE_KEY = "secondary" as const;
const activeTemplate = RESULT_TEMPLATES[TEMPLATE_KEY];

interface StudentMeta {
  sex: string;
  age: string;
  schoolOpen: number;
  present: number;
  absent: number;
  promoted: boolean;
}

function App() {
  const [screen, setScreen] = useState<Screen>({ type: "class-select" });
  const [allResults, setAllResults] = useState<Record<string, StoredResult>>(
    loadAllResults,
  );
  const [settings, setSettings] = useState<GlobalSettings>(loadSettings);

  // Form state — only meaningful when screen.type === "student-form"
  const [marks, setMarks] = useState<Record<string, SubjectMark>>(
    createEmptyMarks(activeTemplate),
  );
  const [ratings, setRatings] = useState<Record<string, number>>(
    createDefaultRatings(activeTemplate),
  );
  const [studentMeta, setStudentMeta] = useState<StudentMeta>({
    sex: "",
    age: "",
    schoolOpen: 55,
    present: 55,
    absent: 0,
    promoted: false,
  });
  const [isExporting, setIsExporting] = useState(false);

  const frontPageRef = useRef<HTMLDivElement>(null);
  const backPageRef = useRef<HTMLDivElement>(null);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load saved data when entering a student form
  useEffect(() => {
    if (screen.type !== "student-form") return;
    const existing = loadResult(screen.studentId);
    if (existing) {
      setMarks(existing.marks as Record<string, SubjectMark>);
      setRatings(existing.ratings);
      setStudentMeta({
        sex: existing.sex,
        age: existing.age,
        schoolOpen: existing.schoolOpen,
        present: existing.present,
        absent: existing.absent,
        promoted: existing.promoted ?? false,
      });
    } else {
      setMarks(createEmptyMarks(activeTemplate));
      setRatings(createDefaultRatings(activeTemplate));
      setStudentMeta({ sex: "", age: "", schoolOpen: 55, present: 55, absent: 0, promoted: false });
    }
  }, [screen]);

  const triggerSave = useCallback(
    (
      studentId: string,
      nextMarks: Record<string, SubjectMark>,
      nextRatings: Record<string, number>,
      nextMeta: StudentMeta,
    ) => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      saveTimerRef.current = setTimeout(() => {
        const stored: Omit<StoredResult, "savedAt"> = {
          marks: nextMarks,
          ratings: nextRatings,
          sex: nextMeta.sex,
          age: nextMeta.age,
          schoolOpen: nextMeta.schoolOpen,
          present: nextMeta.present,
          absent: nextMeta.absent,
          promoted: nextMeta.promoted,
        };
        saveResult(studentId, stored);
        setAllResults(loadAllResults());
      }, 300);
    },
    [],
  );

  // Derived data for student-form screen
  const currentStudentId =
    screen.type === "student-form" ? screen.studentId : null;
  const currentStudent = currentStudentId
    ? getStudentById(currentStudentId)
    : null;
  const classStudents = currentStudent
    ? getStudentsByClass(currentStudent.className)
    : [];

  const positions = useMemo(() => {
    if (!currentStudent) return new Map<string, number>();
    return computeClassPositions(
      classStudents.map((s) => s.id),
      allResults,
      activeTemplate,
    );
  }, [currentStudent, classStudents, allResults]);

  const computed = useMemo(
    () => computeResults(marks, activeTemplate),
    [marks],
  );

  const student: StudentInfo | null = useMemo(() => {
    if (!currentStudent) return null;
    const position = positions.get(currentStudent.id);
    return {
      name: currentStudent.name,
      term: settings.term,
      sex: studentMeta.sex,
      className: currentStudent.className,
      age: studentMeta.age,
      schoolOpen: studentMeta.schoolOpen,
      present: studentMeta.present,
      absent: studentMeta.absent,
      numberInClass: String(classStudents.length),
      positionInClass: position !== undefined ? toOrdinal(position) : "—",
      nextTermBegins: settings.nextTermBegins,
      promoted: studentMeta.promoted,
    };
  }, [currentStudent, positions, settings, studentMeta, classStudents]);

  // Handlers
  function handleStudentChange(
    field: keyof StudentInfo,
    value: string | number,
  ): void {
    if (screen.type !== "student-form") return;

    const metaFields: Array<keyof StudentMeta> = [
      "sex",
      "age",
      "schoolOpen",
      "present",
      "absent",
      "promoted",
    ];
    if ((metaFields as string[]).includes(field)) {
      const nextMeta = { ...studentMeta, [field]: value } as StudentMeta;
      setStudentMeta(nextMeta);
      triggerSave(screen.studentId, marks, ratings, nextMeta);
      return;
    }

    if (field === "term") {
      const nextSettings = { ...settings, term: value as string };
      setSettings(nextSettings);
      saveSettings(nextSettings);
    }
    if (field === "nextTermBegins") {
      const nextSettings = { ...settings, nextTermBegins: value as string };
      setSettings(nextSettings);
      saveSettings(nextSettings);
    }
  }

  function handlePromotedChange(value: boolean): void {
    if (screen.type !== "student-form") return;
    const nextMeta = { ...studentMeta, promoted: value };
    setStudentMeta(nextMeta);
    triggerSave(screen.studentId, marks, ratings, nextMeta);
  }

  function handleMarkChange(
    subjectId: string,
    fieldName: "test" | "exam",
    value: number | null,
  ): void {
    if (screen.type !== "student-form") return;
    const subject = marks[subjectId] ?? { test: null, exam: null };
    const templateSubject = activeTemplate.subjects.find(
      (s) => s.id === subjectId,
    );
    const max =
      fieldName === "test"
        ? (templateSubject?.maxTest ?? 40)
        : (templateSubject?.maxExam ?? 60);
    const nextMarks: Record<string, SubjectMark> = {
      ...marks,
      [subjectId]: {
        ...subject,
        [fieldName]:
          typeof value === "number" ? clampScore(value, 0, max) : null,
      },
    };
    setMarks(nextMarks);
    triggerSave(screen.studentId, nextMarks, ratings, studentMeta);
  }

  function handleRatingChange(itemId: string, value: number): void {
    if (screen.type !== "student-form") return;
    const nextRatings = { ...ratings, [itemId]: clampScore(value, 1, 5) };
    setRatings(nextRatings);
    triggerSave(screen.studentId, marks, nextRatings, studentMeta);
  }

  async function handleExport(): Promise<void> {
    if (!frontPageRef.current || !backPageRef.current || !currentStudent) {
      return;
    }
    try {
      setIsExporting(true);
      const safeName = currentStudent.name
        .trim()
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "");
      await exportElementsToPdf(
        [frontPageRef.current, backPageRef.current],
        `${safeName}-result-sheet.pdf`,
      );
    } finally {
      setIsExporting(false);
    }
  }

  // Navigation
  function goToClass(className: string): void {
    setAllResults(loadAllResults());
    setScreen({ type: "class-dashboard", className });
  }

  function goToStudentForm(studentId: string): void {
    setScreen({ type: "student-form", studentId });
  }

  function goBack(): void {
    if (screen.type === "class-dashboard") {
      setScreen({ type: "class-select" });
    } else if (screen.type === "student-form") {
      const s = getStudentById(screen.studentId);
      setAllResults(loadAllResults());
      setScreen({
        type: "class-dashboard",
        className: s?.className ?? "",
      });
    }
  }

  // ── Screens ──────────────────────────────────────────────────────────────

  if (screen.type === "class-select") {
    return (
      <main className="app-shell class-select-screen">
        <header className="select-header">
          <img src="/logo.png" alt="School logo" className="select-logo" />
          <h1>God Is Alive Academy</h1>
          <p>Academic Year 2025–2026 · Select a class to enter results</p>
        </header>
        <div className="class-grid">
          {CLASSES.map((cls) => {
            const students = getStudentsByClass(cls);
            const done = students.filter((s) => allResults[s.id]).length;
            const allDone = done === students.length;
            return (
              <button
                key={cls}
                className={`class-card ${allDone ? "card-complete" : ""}`}
                onClick={() => goToClass(cls)}
              >
                <span className="card-class-name">{cls}</span>
                <span className="card-class-tag">{CLASS_TAG[cls]}</span>
                <span className="card-student-count">
                  {students.length} students
                </span>
                <span className={`card-progress ${allDone ? "progress-done" : ""}`}>
                  {done}/{students.length} done
                </span>
              </button>
            );
          })}
        </div>
      </main>
    );
  }

  if (screen.type === "class-dashboard") {
    const dashStudents = getStudentsByClass(screen.className);
    return (
      <main className="app-shell dashboard-shell">
        <ClassDashboard
          className={screen.className}
          students={dashStudents}
          allResults={allResults}
          template={activeTemplate}
          onBack={goBack}
          onEditStudent={goToStudentForm}
        />
      </main>
    );
  }

  // student-form
  if (!student) return null;

  return (
    <main className="app-shell">
      <ResultForm
        templateKey={TEMPLATE_KEY}
        template={activeTemplate}
        student={student}
        marks={marks}
        ratings={ratings}
        computed={computed}
        isExporting={isExporting}
        onTemplateChange={() => {
          /* locked to secondary */
        }}
        onStudentChange={handleStudentChange}
        onPromotedChange={handlePromotedChange}
        onMarkChange={handleMarkChange}
        onRatingChange={handleRatingChange}
        onExport={handleExport}
        onBack={goBack}
      />

      <ResultPreview
        template={activeTemplate}
        student={student}
        ratings={ratings}
        computed={computed}
        frontPageRef={frontPageRef}
        backPageRef={backPageRef}
      />
    </main>
  );
}

export default App;
