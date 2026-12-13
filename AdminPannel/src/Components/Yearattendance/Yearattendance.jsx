
import React, { useMemo, useState } from "react";
import "./Yearattendance.css";

const attendanceData = [
  {
    id: 1,
    roll: "001",
    name: "Aarav Sharma",
    months: [96, 92, 98, 94, 95, 97, 93, 96, 98, 94, 95, 97],
  },
  {
    id: 2,
    roll: "002",
    name: "Ananya Das",
    months: [98, 96, 94, 97, 98, 95, 96, 97, 94, 98, 96, 99],
  },
  {
    id: 3,
    roll: "003",
    name: "Rohan Patel",
    months: [85, 88, 90, 87, 91, 89, 92, 90, 88, 91, 93, 90],
  },
  {
    id: 4,
    roll: "004",
    name: "Priya Singh",
    months: [94, 96, 95, 98, 97, 96, 94, 95, 97, 98, 96, 95],
  },
  {
    id: 5,
    roll: "005",
    name: "Aditya Kumar",
    months: [78, 82, 85, 80, 84, 86, 83, 87, 85, 88, 86, 90],
  },
];

const months = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const Yearattendance = () => {
  const [selectedClass, setSelectedClass] = useState("5");
  const [selectedType, setSelectedType] = useState("");
  const [selectedSection, setSelectedSection] = useState("");
  const [showStudents, setShowStudents] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const filteredStudents = useMemo(() => {
    return attendanceData.filter((student) =>
      `${student.name} ${student.roll}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [search]);

  const handleGetStudents = () => {
    if (!selectedClass || !selectedType || !selectedSection) {
      setError("Please select Class, Category and Section.");
      setShowStudents(false);
      return;
    }

    setError("");
    setShowStudents(true);
  };

  const handleReset = () => {
    setSelectedClass("5");
    setSelectedType("");
    setSelectedSection("");
    setSearch("");
    setShowStudents(false);
    setError("");
  };

  const getAverage = (values) => {
    return Math.round(
      values.reduce((total, value) => total + value, 0) /
        values.length
    );
  };

  return (
    <div className="ya-page">
      {/* FILTER SECTION */}
      <div className="ya-filter-area">
        <div className="ya-filter-row">

          {/* CLASS */}
          <div className="ya-filter-item ya-class-filter">
            <select
              value={selectedClass}
              onChange={(e) => {
                setSelectedClass(e.target.value);
                setShowStudents(false);
              }}
              aria-label="Select Class"
            >
              {Array.from({ length: 12 }, (_, index) => (
                <option key={index + 1} value={String(index + 1)}>
                  {index + 1}
                </option>
              ))}
            </select>
          </div>

          {/* CATEGORY */}
          <div className="ya-filter-item ya-category-filter">
            <select
              value={selectedType}
              onChange={(e) => {
                setSelectedType(e.target.value);
                setShowStudents(false);
                setSelectedSection("");
              }}
              aria-label="Select Category"
            >
              <option value="">Select</option>
              <option value="Secondary">Secondary</option>
              <option value="Primary">Primary</option>
            </select>
          </div>

          {/* SECTION */}
          <div className="ya-filter-item ya-section-filter">
            <select
              value={selectedSection}
              onChange={(e) => {
                setSelectedSection(e.target.value);
                setShowStudents(false);
              }}
              aria-label="Select Section"
            >
              <option value="">Select Section *</option>
              <option value="A">Section A</option>
              <option value="B">Section B</option>
              <option value="C">Section C</option>
              <option value="D">Section D</option>
            </select>
          </div>

          {/* GET BUTTON */}
          <button
            type="button"
            className="ya-get-btn"
            onClick={handleGetStudents}
          >
            Get
          </button>

        </div>

        {error && (
          <div className="ya-error">
            {error}
          </div>
        )}
      </div>

      {/* INITIAL EMPTY STATE */}
      {!showStudents && (
        <div className="ya-empty-state">
          Get Class Student First
        </div>
      )}

      {/* ATTENDANCE RESULT */}
      {showStudents && (
        <div className="ya-result-section">

          <div className="ya-result-header">
            <div>
              <h3>Year Attendance</h3>
              <p>
                Class {selectedClass} · {selectedType} ·
                Section {selectedSection}
              </p>
            </div>

            <button
              type="button"
              className="ya-reset-btn"
              onClick={handleReset}
            >
              Reset Filters
            </button>
          </div>

          {/* SEARCH */}
          <div className="ya-table-toolbar">
            <div className="ya-student-count">
              Total Students: <strong>{filteredStudents.length}</strong>
            </div>

            <input
              type="search"
              placeholder="Search student..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search students"
            />
          </div>

          {/* TABLE */}
          <div className="ya-table-wrapper">
            <table className="ya-table">
              <thead>
                <tr>
                  <th className="ya-sticky-first">Sl No.</th>
                  <th>Roll No.</th>
                  <th className="ya-student-name">Student Name</th>

                  {months.map((month) => (
                    <th key={month}>{month}</th>
                  ))}

                  <th className="ya-average-heading">Average</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((student, index) => (
                    <tr key={student.id}>
                      <td className="ya-sticky-first">{index + 1}</td>
                      <td>{student.roll}</td>
                      <td className="ya-student-name">
                        {student.name}
                      </td>

                      {student.months.map((value, monthIndex) => (
                        <td key={monthIndex}>
                          <span
                            className={`ya-percentage ${
                              value >= 90
                                ? "ya-high"
                                : value >= 75
                                ? "ya-medium"
                                : "ya-low"
                            }`}
                          >
                            {value}%
                          </span>
                        </td>
                      ))}

                      <td className="ya-average-cell">
                        {getAverage(student.months)}%
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={16} className="ya-no-data">
                      No students found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="ya-table-note">
            <span>
              <i className="ya-dot ya-green-dot"></i>
              90% and above
            </span>
            <span>
              <i className="ya-dot ya-orange-dot"></i>
              75% - 89%
            </span>
            <span>
              <i className="ya-dot ya-red-dot"></i>
              Below 75%
            </span>
          </div>

        </div>
      )}
    </div>
  );
};

export default Yearattendance;
