
import React, { useState } from "react";
import {
  ChevronRight,
  ChevronDown,
  X,
} from "lucide-react";
import "./PTMreport.css";

const PTMreport = () => {
  const [classValue, setClassValue] = useState("5");
  const [streamValue, setStreamValue] = useState("Primary");
  const [sectionValue, setSectionValue] = useState("A");

  const [students, setStudents] = useState([]);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [searched, setSearched] = useState(false);

  // GET STUDENTS
  const handleGet = () => {
    if (!classValue || !streamValue || !sectionValue) {
      alert("Please select all fields.");
      return;
    }

    // Connect your student API here.
    setStudents([]);
    setSelectedStudents([]);
    setSearched(true);
  };

  // SELECT ALL STUDENTS
  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedStudents(
        students.map((student) => student.id)
      );
    } else {
      setSelectedStudents([]);
    }
  };

  // SELECT INDIVIDUAL STUDENT
  const handleSelectStudent = (id) => {
    setSelectedStudents((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  // CHECK BUTTON
  const handleCheck = () => {
    if (selectedStudents.length === 0) {
      alert("Please select at least one student.");
      return;
    }

    alert(`${selectedStudents.length} student(s) selected.`);
  };

  const isAllSelected =
    students.length > 0 &&
    selectedStudents.length === students.length;

  return (
    <div className="ptmReport">

      {/* ================= MAIN CONTENT ================= */}

      <div className="ptmReport__content">

        {/* ================= FILTER SECTION ================= */}

        <div className="ptmReport__filterSection">

          <div className="ptmReport__filters">

            {/* CLASS */}

            <div className="ptmReport__selectBox">
              <select
                value={classValue}
                onChange={(e) => setClassValue(e.target.value)}
                aria-label="Select class"
              >
                <option value="">Select Class</option>

                {Array.from({ length: 12 }, (_, i) => i + 1).map(
                  (item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  )
                )}
              </select>

              <ChevronDown size={19} />
            </div>

            {/* STREAM */}

            <div className="ptmReport__selectBox">
              <select
                value={streamValue}
                onChange={(e) => setStreamValue(e.target.value)}
                aria-label="Select stream"
              >
                <option value="">Select Stream</option>
                <option value="Primary">Primary</option>
                <option value="Secondary">Secondary</option>
                <option value="Higher Secondary">
                  Higher Secondary
                </option>
              </select>

              <button
                className="ptmReport__clearBtn"
                onClick={() => setStreamValue("")}
                aria-label="Clear stream"
                type="button"
              >
                <X size={17} />
              </button>

              <span className="ptmReport__selectDivider"></span>

              <ChevronDown
                className="ptmReport__dropdownIcon"
                size={19}
              />
            </div>

            {/* SECTION */}

            <div className="ptmReport__selectBox">
              <select
                value={sectionValue}
                onChange={(e) => setSectionValue(e.target.value)}
                aria-label="Select section"
              >
                <option value="">Select Section</option>

                {["A", "B", "C", "D", "E", "F"].map(
                  (item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  )
                )}
              </select>

              <button
                className="ptmReport__clearBtn"
                onClick={() => setSectionValue("")}
                aria-label="Clear section"
                type="button"
              >
                <X size={17} />
              </button>

              <span className="ptmReport__selectDivider"></span>

              <ChevronDown
                className="ptmReport__dropdownIcon"
                size={19}
              />
            </div>

            {/* GET BUTTON */}

            <button
              className="ptmReport__getBtn"
              onClick={handleGet}
            >
              Get
            </button>

          </div>

          {/* CHECK BUTTON */}

          <button
            className="ptmReport__checkBtn"
            onClick={handleCheck}
          >
            Check
          </button>

        </div>

        {/* ================= STUDENT TABLE ================= */}

        <div className="ptmReport__tableWrapper">

          <table className="ptmReport__table">

            <thead>
              <tr>

                <th className="ptmReport__checkboxColumn">
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    onChange={(e) =>
                      handleSelectAll(e.target.checked)
                    }
                    disabled={students.length === 0}
                    aria-label="Select all students"
                  />
                </th>

                <th>SR NO.</th>
                <th>NAME</th>
                <th>FATHER NAME</th>
                <th>ACTION</th>

              </tr>
            </thead>

            <tbody>

              {students.length > 0 ? (
                students.map((student, index) => (
                  <tr key={student.id}>

                    <td className="ptmReport__checkboxColumn">
                      <input
                        type="checkbox"
                        checked={selectedStudents.includes(student.id)}
                        onChange={() =>
                          handleSelectStudent(student.id)
                        }
                        aria-label={`Select ${student.name}`}
                      />
                    </td>

                    <td>{index + 1}</td>
                    <td>{student.name}</td>
                    <td>{student.fatherName}</td>

                    <td>
                      <button
                        className="ptmReport__viewBtn"
                        onClick={() =>
                          console.log("View PTM:", student)
                        }
                      >
                        View
                      </button>
                    </td>

                  </tr>
                ))
              ) : searched ? (
                <tr>
                  <td
                    colSpan="5"
                    className="ptmReport__emptyCell"
                  >
                    <div className="ptmReport__emptyState">

                      <div className="ptmReport__emptyIcon">
                        <svg
                          viewBox="0 0 100 100"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <rect
                            x="19"
                            y="12"
                            width="62"
                            height="76"
                            rx="7"
                            fill="#E1F1FF"
                            stroke="#3478F6"
                            strokeWidth="2"
                          />

                          <path
                            d="M34 35H66M34 48H66M34 61H54"
                            stroke="#3478F6"
                            strokeWidth="4"
                            strokeLinecap="round"
                          />

                          <circle
                            cx="68"
                            cy="72"
                            r="13"
                            fill="#FFFFFF"
                            stroke="#2452A4"
                            strokeWidth="3"
                          />

                          <path
                            d="M77 81L87 91"
                            stroke="#2452A4"
                            strokeWidth="4"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>

                      <h3>No Student Found</h3>

                      <p>
                        No student records available for the
                        selected class and section.
                      </p>

                    </div>
                  </td>
                </tr>
              ) : null}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default PTMreport;
