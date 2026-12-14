import { gradeScaleRows, gradeSummaryRows } from "../config/template";
import { getPrintClassName } from "../data/students";
import type { ResultComputed } from "../utils/calculations";
import type { ResultTemplate, StudentInfo } from "../types/result";
import type { RefObject } from "react";

interface ResultPreviewProps {
  template: ResultTemplate;
  student: StudentInfo;
  ratings: Record<string, number>;
  computed: ResultComputed;
  frontPageRef: RefObject<HTMLDivElement | null>;
  backPageRef: RefObject<HTMLDivElement | null>;
}

/** "73%", or "—" when nothing is obtainable (every subject marked "no mark"). */
function percentOf(obtained: number, obtainable: number): string {
  return obtainable === 0 ? "—" : `${((obtained / obtainable) * 100).toFixed(0)}%`;
}

export function ResultPreview({
  template,
  student,
  ratings,
  computed,
  frontPageRef,
  backPageRef,
}: ResultPreviewProps) {
  return (
    <section className="preview-column" aria-label="Result preview">
      <div className="panel preview-header">
        <h2>Live Preview</h2>
        <p>Both pages below are used for PDF export.</p>
      </div>

      <div className="result-page front-page" ref={frontPageRef}>
        <div className="page-overlay front-overlay">
          <header className="sheet-header">
            <img
              src="/logo.webp"
              alt="School logo"
              className="sheet-logo"
              loading="eager"
              decoding="sync"
            />
            <div>
              <h1>{template.schoolName}</h1>
              <p>{template.schoolAddress}</p>
              <p>{template.schoolContact}</p>
              <p className="sheet-motto">MOTTO: {template.motto}</p>
            </div>
            <p className="academic-year">
              ACADEMIC YEAR: {template.academicYear}
            </p>
          </header>

          <section className="student-meta">
            <p>
              <strong>Name:</strong> {student.name}
            </p>
            <p>
              <strong>Term:</strong> {student.term}
            </p>
            <p>
              <strong>Sex:</strong> {student.sex}
            </p>
            <p>
              <strong>Class:</strong> {getPrintClassName(student.className)}
            </p>
            <p>
              <strong>Age:</strong> {student.age}
            </p>
            <p>
              <strong>No. Times School Open:</strong> {student.schoolOpen}
            </p>
            <p>
              <strong>No. Times Present:</strong> {student.present}
            </p>
            <p>
              <strong>No. Times Absent:</strong> {student.absent}
            </p>
          </section>

          <section className="subjects-section">
            <h3>Performance In Subjects</h3>
            <table
              className={`sheet-table subjects-table ${
                computed.subjects.length > 10 ? "subjects-dense" : ""
              }`}
            >
              <thead>
                <tr>
                  <th>Subjects</th>
                  <th>Test</th>
                  <th>Exam</th>
                  <th>Total</th>
                  <th>Grade</th>
                  <th>Remarks</th>
                </tr>
              </thead>
              <tbody>
                {computed.subjects.map((row) =>
                  row.excluded ? (
                    // No mark for this subject: dashes, not counted in totals.
                    <tr key={row.id}>
                      <td className="subject-name">{row.name}</td>
                      <td>—</td>
                      <td>—</td>
                      <td>—</td>
                      <td>—</td>
                      <td>—</td>
                    </tr>
                  ) : (
                    <tr key={row.id}>
                      <td className="subject-name">{row.name}</td>
                      <td>{row.test}</td>
                      <td>{row.exam}</td>
                      <td>{row.total}</td>
                      <td>{row.grade}</td>
                      <td>{row.remark}</td>
                    </tr>
                  ),
                )}
                <tr className="spacer-row" aria-hidden="true">
                  <td>&nbsp;</td>
                  <td>&nbsp;</td>
                  <td>&nbsp;</td>
                  <td>&nbsp;</td>
                  <td>&nbsp;</td>
                  <td>&nbsp;</td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td>Total Marks Obtainable</td>
                  <td>{computed.testObtainable}</td>
                  <td>{computed.examObtainable}</td>
                  <td>{computed.totalObtainable}</td>
                  <td colSpan={2}></td>
                </tr>
                <tr>
                  <td>Total Marks Obtained</td>
                  <td>{computed.testObtained}</td>
                  <td>{computed.examObtained}</td>
                  <td>{computed.totalObtained}</td>
                  <td colSpan={2}></td>
                </tr>
                <tr>
                  <td>Percentage</td>
                  <td>
                    {percentOf(computed.testObtained, computed.testObtainable)}
                  </td>
                  <td>
                    {percentOf(computed.examObtained, computed.examObtainable)}
                  </td>
                  <td>{computed.percentage}%</td>
                  <td colSpan={2}></td>
                </tr>
              </tfoot>
            </table>
          </section>

          <section className="summary-row report-footer">
            <div className="meta-inline">
              <p>
                <strong>Number In Class:</strong> {student.numberInClass}
              </p>
              <p>
                <strong>Position In Class:</strong> {student.positionInClass}
              </p>
              {/* <p className="promoted-row">
                <strong>Promoted:</strong>
                <span className="sheet-promo-boxes">
                  <span className="sheet-promo-box">
                    {!student.promoted ? "✓" : ""}
                  </span>
                  {" NO "}
                  <span className="sheet-promo-box">
                    {student.promoted ? "✓" : ""}
                  </span>
                  {" YES"}
                </span>
              </p> */}
              <p>
                <strong>Overall Grade:</strong> {computed.overallGrade}
              </p>
            </div>

            <div className="remarks-grid">
              <div className="remark-box">
                <p className="remark-label">Class Teacher's Remark:</p>
                <div className="handwriting-space">
                  {computed.classTeacherRemark}
                </div>
              </div>
              <div className="remark-box">
                <p className="remark-label">Principal's Remark:</p>
                <div className="handwriting-space">
                  {computed.principalRemark}
                </div>
              </div>
            </div>

            <div className="signatures-grid">
              <div>
                <p className="signature-label">
                  Class Teacher Signature / Date
                </p>
                <div className="signature-line"></div>
              </div>
              <div>
                <p className="signature-label">Principal Signature / Date</p>
                <div className="signature-line"></div>
              </div>
            </div>

            <p className="next-term-line">
              <strong>Next Term Begins:</strong> {student.nextTermBegins}
            </p>
          </section>
        </div>
      </div>

      <div className="result-page back-page" ref={backPageRef}>
        <div className="page-overlay back-overlay">
          <h2 className="back-title">Affective And Psychomotor Records</h2>
          <table className="sheet-table ratings-table">
            <thead>
              <tr>
                <th>Skills</th>
                <th>5</th>
                <th>4</th>
                <th>3</th>
                <th>2</th>
                <th>1</th>
              </tr>
            </thead>
            <tbody>
              {template.ratingItems.map((item) => (
                <tr key={item.id}>
                  <td>{item.label}</td>
                  {[5, 4, 3, 2, 1].map((score) => (
                    <td key={`${item.id}-${score}`} className="center-cell">
                      {ratings[item.id] === score ? "✓" : ""}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <div className="summary-blocks">
            <div>
              <h3>Scale</h3>
              <table className="sheet-table compact-table">
                <tbody>
                  {gradeScaleRows.map((row) => (
                    <tr key={row.grade}>
                      <td>{row.grade}</td>
                      <td>{row.label}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <h3>Grade Summary</h3>
              <table className="sheet-table compact-table">
                <thead>
                  <tr>
                    <th>Remark</th>
                    <th>Grade</th>
                    <th>Range</th>
                  </tr>
                </thead>
                <tbody>
                  {gradeSummaryRows.map((row) => (
                    <tr key={row.grade}>
                      <td>{row.remark}</td>
                      <td>{row.grade}</td>
                      <td>{row.range}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
