import type { Student } from "../data/students";
import type { ResultTemplate, StoredResult } from "../types/result";
import { computeResults } from "../utils/calculations";
import { computeClassPositions, toOrdinal } from "../utils/positions";

interface ClassDashboardProps {
  className: string;
  students: Student[];
  allResults: Record<string, StoredResult>;
  template: ResultTemplate;
  onBack: () => void;
  onEditStudent: (studentId: string) => void;
}

export function ClassDashboard({
  className,
  students,
  allResults,
  template,
  onBack,
  onEditStudent,
}: ClassDashboardProps) {
  const positions = computeClassPositions(
    students.map((s) => s.id),
    allResults,
    template,
  );

  const filled = students.filter((s) => allResults[s.id]).length;

  return (
    <div className="class-dashboard">
      <div className="dashboard-header">
        <button className="nav-back-btn" onClick={onBack}>
          ← All Classes
        </button>
        <div className="dashboard-title-group">
          <h2>Class {className}</h2>
          <span className="fill-count">
            {filled}/{students.length} results entered
          </span>
        </div>
      </div>

      <div className="dashboard-table-wrap">
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Student Name</th>
              <th>Total</th>
              <th>%</th>
              <th>Position</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => {
              const result = allResults[student.id];
              const computed = result
                ? computeResults(result.marks, template)
                : null;
              const position = positions.get(student.id);

              return (
                <tr
                  key={student.id}
                  className={result ? "row-done" : "row-pending"}
                >
                  <td>{index + 1}</td>
                  <td className="student-name-cell">{student.name}</td>
                  <td>
                    {computed
                      ? `${computed.totalObtained}/${computed.totalObtainable}`
                      : "—"}
                  </td>
                  <td>{computed ? `${computed.percentage}%` : "—"}</td>
                  <td>
                    {position !== undefined ? toOrdinal(position) : "—"}
                  </td>
                  <td>
                    <span
                      className={`status-badge ${result ? "badge-done" : "badge-pending"}`}
                    >
                      {result ? "Done" : "Pending"}
                    </span>
                  </td>
                  <td>
                    <button
                      className="row-edit-btn"
                      onClick={() => onEditStudent(student.id)}
                    >
                      {result ? "Edit" : "Enter Marks"}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
