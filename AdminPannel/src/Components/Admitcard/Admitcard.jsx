
import React, { useState } from "react";
import {
  Printer,
  CalendarDays,
  ChevronDown,
  X,
  Clock,
} from "lucide-react";

import "./Admitcard.css";

const Admitcard = () => {
  const [orientation, setOrientation] = useState("landscape");

  const [filters, setFilters] = useState({
    limit: "5",
    className: "",
    section: "",
    exam: "",
    sort: "",
  });

  const [showTable, setShowTable] = useState(false);
  const [showExamModal, setShowExamModal] = useState(false);

  const [examDate, setExamDate] = useState("");
  const [examTime, setExamTime] = useState("");

  // Backend will provide student data later.
  const [students] = useState([]);

  const [selectedStudents, setSelectedStudents] = useState([]);

  // Handle filter changes
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // Show student columns after clicking Get
  const handleGetStudents = () => {
    setShowTable(true);
    setSelectedStudents([]);
  };

  // Select all students
  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedStudents(students.map((student) => student.id));
    } else {
      setSelectedStudents([]);
    }
  };

  // Print admit cards
  const handlePrint = () => {
    if (students.length === 0) return;

    window.print();
  };

  // Table columns
  const columns = [
    { key: "srNo", label: "SR NO." },
    { key: "scholarNo", label: "SCHOLAR NO." },
    { key: "rollNo", label: "ROLL NO." },
    { key: "name", label: "NAME" },
    { key: "fatherName", label: "FATHER NAME" },
  ];

  return (
    <div className="admit-page">

      {/* ==============================
          PRINT ORIENTATION
      ============================== */}

      <div className="admit-orientation">

        <label className="admit-orientation-title">
          Print Orientation:
        </label>

        <div className="admit-radio-group">

          <label className="admit-radio">
            <input
              type="radio"
              name="orientation"
              value="landscape"
              checked={orientation === "landscape"}
              onChange={() => setOrientation("landscape")}
            />

            <span>
              Landscape (दोनों Card ek row में)
            </span>
          </label>

          <label className="admit-radio">
            <input
              type="radio"
              name="orientation"
              value="portrait"
              checked={orientation === "portrait"}
              onChange={() => setOrientation("portrait")}
            />

            <span>
              Portrait (दोनों Card ek column में)
            </span>
          </label>

        </div>
      </div>

      {/* ==============================
          FILTER SECTION
      ============================== */}

      <div className="admit-filter-wrapper">

        <div className="admit-filter">

          {/* Number of Students */}

          <div className="admit-select-box">

            <select
              value={filters.limit}
              onChange={(e) =>
                handleFilterChange("limit", e.target.value)
              }
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="100">100</option>
              <option value="all">All</option>
            </select>

            <ChevronDown size={17} />

          </div>

          {/* Class */}

          <div className="admit-select-box">

            <select
              value={filters.className}
              onChange={(e) =>
                handleFilterChange("className", e.target.value)
              }
            >
              <option value="">Select Class</option>
              <option value="Nursery">Nursery</option>
              <option value="LKG">LKG</option>
              <option value="UKG">UKG</option>
              <option value="Class 1">Class 1</option>
              <option value="Class 2">Class 2</option>
              <option value="Class 3">Class 3</option>
              <option value="Class 4">Class 4</option>
              <option value="Class 5">Class 5</option>
              <option value="Class 6">Class 6</option>
              <option value="Class 7">Class 7</option>
              <option value="Class 8">Class 8</option>
              <option value="Class 9">Class 9</option>
              <option value="Class 10">Class 10</option>
              <option value="Class 11">Class 11</option>
              <option value="Class 12">Class 12</option>
            </select>

            <ChevronDown size={17} />

          </div>

          {/* Section */}

          <div className="admit-select-box">

            <select
              value={filters.section}
              onChange={(e) =>
                handleFilterChange("section", e.target.value)
              }
            >
              <option value="">Select Section</option>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
              <option value="D">D</option>
            </select>

            <ChevronDown size={17} />

          </div>

          {/* Examination */}

          <div className="admit-select-box">

            <select
              value={filters.exam}
              onChange={(e) =>
                handleFilterChange("exam", e.target.value)
              }
            >
              <option value="">Select Exam</option>
              <option value="first test">First Test</option>
              <option value="half yearly">Half Yearly</option>
              <option value="second test">Second Test</option>
              <option value="annual">Annual Examination</option>
            </select>

            <ChevronDown size={17} />

          </div>

          {/* Sorting */}

          <div className="admit-select-box admit-sort-box">

            <select
              value={filters.sort}
              onChange={(e) =>
                handleFilterChange("sort", e.target.value)
              }
            >
              <option value="">Name / Roll No.</option>
              <option value="roll">Roll Number</option>
              <option value="az">Name (A-Z)</option>
              <option value="za">Name (Z-A)</option>
            </select>

            <ChevronDown size={17} />

          </div>

          {/* Get Button */}

          <button
            type="button"
            className="admit-get-btn"
            onClick={handleGetStudents}
          >
            Get
          </button>

          <div className="admit-filter-spacer" />

          {/* Exam Date Time */}

          <button
            type="button"
            className="admit-date-btn"
            onClick={() => setShowExamModal(true)}
          >
            <CalendarDays size={17} />

            Exam Date Time
          </button>

          {/* Print Admit Cards */}

          <button
            type="button"
            className="admit-print-btn"
            onClick={handlePrint}
            disabled={students.length === 0}
          >
            <Printer size={17} />

            Print Admit Cards
          </button>

        </div>
      </div>

      {/* ==============================
          STUDENT TABLE
          SHOW AFTER CLICKING GET
      ============================== */}

      {showTable && (

        <div className="admit-table-section">

          <div className="admit-table-responsive">

            <table className="admit-table">

              <thead>

                <tr>

                  <th className="admit-checkbox-column">

                    <input
                      type="checkbox"
                      checked={
                        students.length > 0 &&
                        selectedStudents.length === students.length
                      }
                      onChange={(e) =>
                        handleSelectAll(e.target.checked)
                      }
                    />

                  </th>

                  {columns.map((column) => (

                    <th key={column.key}>
                      {column.label}
                    </th>

                  ))}

                </tr>

              </thead>

              <tbody>

                {students.length > 0 ? (

                  students.map((student, index) => (

                    <tr key={student.id || index}>

                      <td>

                        <input
                          type="checkbox"
                          checked={selectedStudents.includes(student.id)}
                          onChange={(e) => {
                            setSelectedStudents((prev) =>
                              e.target.checked
                                ? [...prev, student.id]
                                : prev.filter(
                                    (id) => id !== student.id
                                  )
                            );
                          }}
                        />

                      </td>

                      <td>
                        {student.srNo || index + 1}
                      </td>

                      <td>
                        {student.scholarNo}
                      </td>

                      <td>
                        {student.rollNo}
                      </td>

                      <td>
                        {student.name}
                      </td>

                      <td>
                        {student.fatherName}
                      </td>

                    </tr>

                  ))

                ) : (

                  <tr className="admit-empty-row">
                    <td colSpan={6}></td>
                  </tr>

                )}

              </tbody>

            </table>

          </div>

          {students.length === 0 && (

            <div className="admit-empty-message">
              Student records will appear here when connected
              to the student database.
            </div>

          )}

        </div>

      )}

      {/* ==============================
          EXAM DATE TIME MODAL
      ============================== */}

      {showExamModal && (

        <div
          className="admit-modal-overlay"
          onClick={() => setShowExamModal(false)}
        >

          <div
            className="admit-modal"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Modal Header */}

            <div className="admit-modal-header">

              <div>
                <h3>Exam Date & Time</h3>
                <p>Set examination schedule</p>
              </div>

              {/* Modal Close Button */}

              <button
                type="button"
                className="admit-modal-close"
                onClick={() => setShowExamModal(false)}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

            </div>

            {/* Modal Body */}

            <div className="admit-modal-body">

              <label>
                Examination Date
              </label>

              <input
                type="date"
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
              />

              <label>
                Examination Time
              </label>

              <div className="admit-time-input">

                <Clock size={18} />

                <input
                  type="time"
                  value={examTime}
                  onChange={(e) => setExamTime(e.target.value)}
                />

              </div>

            </div>

            {/* Modal Footer */}

            <div className="admit-modal-actions">

              <button
                type="button"
                className="admit-cancel-btn"
                onClick={() => setShowExamModal(false)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="admit-save-btn"
                onClick={() => setShowExamModal(false)}
              >
                Save
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default Admitcard;
