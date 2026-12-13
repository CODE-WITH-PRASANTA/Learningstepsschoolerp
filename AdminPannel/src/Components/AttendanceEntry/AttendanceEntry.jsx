
import React, { useMemo, useState } from "react";
import {
  CalendarDays,
  Search,
  RotateCcw,
  Save,
  Check,
  X,
  Clock,
  Users,
  ClipboardCheck,
  ChevronDown,
  CheckCircle2,
} from "lucide-react";
import "./AttendanceEntry.css";

const initialStudents = [
  { id: 1, roll: "001", name: "Aarav Sharma", className: "Class 5", section: "A", status: "Present" },
  { id: 2, roll: "002", name: "Ananya Das", className: "Class 5", section: "A", status: "Present" },
  { id: 3, roll: "003", name: "Rahul Kumar", className: "Class 5", section: "A", status: "Absent" },
  { id: 4, roll: "004", name: "Priya Singh", className: "Class 5", section: "A", status: "Present" },
  { id: 5, roll: "005", name: "Rohan Patel", className: "Class 5", section: "A", status: "Late" },
  { id: 6, roll: "006", name: "Sneha Roy", className: "Class 5", section: "A", status: "Leave" },
  { id: 7, roll: "007", name: "Aditya Mishra", className: "Class 5", section: "A", status: "Present" },
  { id: 8, roll: "008", name: "Ishita Sahu", className: "Class 5", section: "A", status: "Present" },
  { id: 9, roll: "009", name: "Karan Verma", className: "Class 5", section: "A", status: "Absent" },
  { id: 10, roll: "010", name: "Meera Nair", className: "Class 5", section: "A", status: "Present" },
  { id: 11, roll: "011", name: "Dev Patel", className: "Class 6", section: "A", status: "Present" },
  { id: 12, roll: "012", name: "Pooja Das", className: "Class 6", section: "A", status: "Absent" },
];

const statusOptions = ["Present", "Absent", "Late", "Leave"];

const today = () => {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000).toISOString().slice(0, 10);
};

const AttendanceEntry = () => {
  const [students, setStudents] = useState(initialStudents);
  const [attendanceDate, setAttendanceDate] = useState(today());
  const [selectedClass, setSelectedClass] = useState("Class 5");
  const [selectedSection, setSelectedSection] = useState("A");
  const [searchTerm, setSearchTerm] = useState("");
  const [saved, setSaved] = useState(false);
  const [savedMessage, setSavedMessage] = useState("");

  const classes = ["All Classes", "Class 5", "Class 6", "Class 7", "Class 8", "Class 9", "Class 10"];

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesClass =
        selectedClass === "All Classes" || student.className === selectedClass;
      const matchesSection =
        selectedSection === "All" || student.section === selectedSection;
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        student.name.toLowerCase().includes(search) ||
        student.roll.toLowerCase().includes(search);

      return matchesClass && matchesSection && matchesSearch;
    });
  }, [students, selectedClass, selectedSection, searchTerm]);

  const counts = useMemo(() => {
    return filteredStudents.reduce(
      (total, student) => {
        total[student.status] = (total[student.status] || 0) + 1;
        return total;
      },
      { Present: 0, Absent: 0, Late: 0, Leave: 0 }
    );
  }, [filteredStudents]);

  const updateStatus = (id, status) => {
    setStudents((previous) =>
      previous.map((student) =>
        student.id === id ? { ...student, status } : student
      )
    );
    setSaved(false);
    setSavedMessage("");
  };

  const markAll = (status) => {
    const visibleIds = new Set(filteredStudents.map((student) => student.id));

    setStudents((previous) =>
      previous.map((student) =>
        visibleIds.has(student.id) ? { ...student, status } : student
      )
    );
    setSaved(false);
    setSavedMessage("");
  };

  const resetFilters = () => {
    setSelectedClass("Class 5");
    setSelectedSection("A");
    setSearchTerm("");
    setAttendanceDate(today());
  };

  const saveAttendance = () => {
    if (!filteredStudents.length) {
      setSavedMessage("No student records available to save.");
      setSaved(false);
      return;
    }

    setSaved(true);
    setSavedMessage(
      `Attendance saved for ${filteredStudents.length} students.`
    );
  };

  return (
    <div className="ae-page">
      <div className="ae-heading">
        <div>
          <span className="ae-eyebrow">STUDENT MANAGEMENT</span>
          <h2>Attendance Entry</h2>
          <p>Record and manage daily student attendance.</p>
        </div>

        <div className="ae-date-badge">
          <CalendarDays size={17} />
          {new Date(attendanceDate + "T00:00:00").toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </div>
      </div>

      <div className="ae-summary">
        <div className="ae-summary-card">
          <div className="ae-summary-icon ae-blue">
            <Users size={20} />
          </div>
          <div>
            <span>Total Students</span>
            <h3>{filteredStudents.length}</h3>
          </div>
        </div>

        <div className="ae-summary-card">
          <div className="ae-summary-icon ae-green">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <span>Present</span>
            <h3>{counts.Present}</h3>
          </div>
        </div>

        <div className="ae-summary-card">
          <div className="ae-summary-icon ae-red">
            <X size={20} />
          </div>
          <div>
            <span>Absent</span>
            <h3>{counts.Absent}</h3>
          </div>
        </div>

        <div className="ae-summary-card">
          <div className="ae-summary-icon ae-orange">
            <Clock size={20} />
          </div>
          <div>
            <span>Late / Leave</span>
            <h3>{counts.Late + counts.Leave}</h3>
          </div>
        </div>
      </div>

      <div className="ae-panel">
        <div className="ae-panel-heading">
          <div>
            <h3>Attendance Details</h3>
            <p>Select class, section and date to enter attendance.</p>
          </div>
          <span className="ae-entry-tag">
            <ClipboardCheck size={15} /> Daily Entry
          </span>
        </div>

        <div className="ae-filters">
          <div className="ae-field">
            <label>Attendance Date</label>
            <div className="ae-input-wrap">
              <CalendarDays size={17} />
              <input
                type="date"
                value={attendanceDate}
                max={today()}
                onChange={(e) => {
                  setAttendanceDate(e.target.value);
                  setSaved(false);
                  setSavedMessage("");
                }}
              />
            </div>
          </div>

          <div className="ae-field">
            <label>Class</label>
            <div className="ae-input-wrap">
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
              >
                {classes.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
              <ChevronDown size={16} />
            </div>
          </div>

          <div className="ae-field">
            <label>Section</label>
            <div className="ae-input-wrap">
              <select
                value={selectedSection}
                onChange={(e) => setSelectedSection(e.target.value)}
              >
                {["All", "A", "B", "C"].map((item) => (
                  <option key={item} value={item}>
                    {item === "All" ? "All Sections" : `Section ${item}`}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} />
            </div>
          </div>
        </div>

        <div className="ae-list-toolbar">
          <div className="ae-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search student name or roll number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <button className="ae-reset-btn" onClick={resetFilters}>
            <RotateCcw size={15} /> Reset
          </button>
        </div>

        <div className="ae-bulk-actions">
          <span>Mark all students:</span>
          <button onClick={() => markAll("Present")} className="ae-bulk-present">
            <Check size={14} /> Present
          </button>
          <button onClick={() => markAll("Absent")} className="ae-bulk-absent">
            <X size={14} /> Absent
          </button>
        </div>

        <div className="ae-table-wrap">
          <table className="ae-table">
            <thead>
              <tr>
                <th>Sl. No.</th>
                <th>Roll No.</th>
                <th>Student Name</th>
                <th>Class</th>
                <th>Section</th>
                <th>Attendance Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student, index) => (
                <tr key={student.id}>
                  <td>{index + 1}</td>
                  <td className="ae-roll">{student.roll}</td>
                  <td>
                    <div className="ae-student-name">
                      <span className="ae-avatar">
                        {student.name.charAt(0)}
                      </span>
                      <strong>{student.name}</strong>
                    </div>
                  </td>
                  <td>{student.className}</td>
                  <td>{student.section}</td>
                  <td>
                    <div className="ae-status-options">
                      {statusOptions.map((status) => (
                        <button
                          key={status}
                          type="button"
                          className={`ae-status-btn ${status.toLowerCase()} ${
                            student.status === status ? "active" : ""
                          }`}
                          onClick={() => updateStatus(student.id, status)}
                          aria-pressed={student.status === status}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredStudents.length === 0 && (
            <div className="ae-empty">
              <Search size={30} />
              <h3>No Result Found</h3>
              <p>No students match your selected filters.</p>
            </div>
          )}
        </div>

        <div className="ae-panel-footer">
          <span>
            Showing <strong>{filteredStudents.length}</strong> student(s)
          </span>

          <button
            className="ae-save-btn"
            onClick={saveAttendance}
            disabled={filteredStudents.length === 0}
          >
            <Save size={17} />
            Save Attendance
          </button>
        </div>

        {savedMessage && (
          <div className={`ae-message ${saved ? "success" : "error"}`}>
            {saved ? <CheckCircle2 size={17} /> : <X size={17} />}
            {savedMessage}
          </div>
        )}
      </div>
    </div>
  );
};

export default AttendanceEntry;
