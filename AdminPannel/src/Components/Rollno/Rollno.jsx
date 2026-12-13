
import React, { useMemo, useState, useEffect } from "react";
import "./Rollno.css";

// Replace these placeholders with your actual student image imports if needed.
const studentOne = "";
const studentTwo = "";
const studentThree = "";

const DEFAULT_STUDENTS = [
  {
    id: 3,
    sNo: 3,
    scholarNo: "09",
    code: "",
    name: "Nandani Joshi",
    fatherName: "Naveen Chandra Joshi",
    contact: "9694949690",
    classNo: "5",
    section: "A",
    shift: "mmm",
    remark: "",
    photo: studentOne,
  },
  {
    id: 2,
    sNo: 2,
    scholarNo: "01",
    code: "",
    name: "SAKIL SK",
    fatherName: "SACHIB SK",
    contact: "123456",
    classNo: "5",
    section: "B",
    shift: "mmm",
    remark: "",
    photo: studentTwo,
  },
  {
    id: 1,
    sNo: 1,
    scholarNo: "9999",
    code: "23",
    name: "Anjana",
    fatherName: "shiv",
    contact: "9876543210",
    classNo: "5",
    section: "A",
    shift: "m",
    remark: "",
    photo: studentThree,
  },
];

const INITIAL_ROLLS = {
  1: "11",
  3: "12",
  2: "13",
};

const STORAGE_KEY = "schoolGeneratedRollNumbers";

const Rollno = () => {
  const [classNo, setClassNo] = useState("5");
  const [category, setCategory] = useState("Secondary");
  const [section, setSection] = useState("A");
  const [sortBy, setSortBy] = useState("name-asc");

  const [startFrom, setStartFrom] = useState("");
  const [students, setStudents] = useState(DEFAULT_STUDENTS);
  const [visibleStudents, setVisibleStudents] = useState([]);
  const [generated, setGenerated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  // Load saved roll numbers
  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "{}"
      );

      const updatedStudents = DEFAULT_STUDENTS.map((student) => ({
        ...student,
        rollNo: saved[student.id] ?? INITIAL_ROLLS[student.id],
      }));

      setStudents(updatedStudents);
    } catch {
      setStudents(
        DEFAULT_STUDENTS.map((student) => ({
          ...student,
          rollNo: INITIAL_ROLLS[student.id],
        }))
      );
    }
  }, []);

  // Category options
  const categoryOptions = [
    "Primary",
    "Secondary",
    "Higher Secondary",
  ];

  // Sort students
  const sortStudents = (list, sortType) => {
    const sorted = [...list];

    switch (sortType) {
      case "roll":
        sorted.sort(
          (a, b) =>
            Number(a.rollNo || 0) - Number(b.rollNo || 0)
        );
        break;

      case "name-desc":
        sorted.sort((a, b) =>
          b.name.localeCompare(a.name)
        );
        break;

      case "name-asc":
      default:
        sorted.sort((a, b) =>
          a.name.localeCompare(b.name)
        );
        break;
    }

    return sorted;
  };

  // Get students matching selected filters
  const getStudents = () => {
    setLoading(true);
    setMessage("");

    setTimeout(() => {
      const filtered = students.filter((student) => {
        const matchesClass =
          student.classNo === classNo;

        const matchesSection =
          student.section === section;

        return matchesClass && matchesSection;
      });

      const sorted = sortStudents(filtered, sortBy);

      setVisibleStudents(sorted);
      setHasSearched(true);
      setGenerated(false);
      setLoading(false);

      if (sorted.length === 0) {
        setMessage("No students found for the selected filters.");
      }
    }, 250);
  };

  // Change sorting without changing the student filters
  const handleSortChange = (value) => {
    setSortBy(value);

    if (hasSearched) {
      setVisibleStudents((previous) =>
        sortStudents(previous, value)
      );
    }
  };

  // Generate roll numbers
  const handleGenerate = () => {
    const start = Number(startFrom);

    if (
      startFrom.trim() === "" ||
      !Number.isInteger(start) ||
      start < 1
    ) {
      setMessage("Please enter a valid starting roll number.");
      return;
    }

    if (!hasSearched) {
      setMessage("Please click Get before generating roll numbers.");
      return;
    }

    if (visibleStudents.length === 0) {
      setMessage("No students available to generate roll numbers.");
      return;
    }

    const updatedList = sortStudents(visibleStudents, sortBy);

    let currentNumber = start;

    const generatedStudents = updatedList.map((student) => ({
      ...student,
      rollNo: String(currentNumber++),
    }));

    setStudents((previous) =>
      previous.map((student) => {
        const updated = generatedStudents.find(
          (item) => item.id === student.id
        );

        return updated || student;
      })
    );

    setVisibleStudents(generatedStudents);
    setGenerated(true);
    setMessage(
      `${generatedStudents.length} roll numbers generated successfully.`
    );
  };

  // Save generated roll numbers
  const handleSave = () => {
    if (!generated || visibleStudents.length === 0) {
      setMessage("Please generate roll numbers before saving.");
      return;
    }

    try {
      const saved = {};

      students.forEach((student) => {
        saved[student.id] = student.rollNo;
      });

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(saved)
      );

      setGenerated(false);
      setMessage("Roll numbers saved successfully!");
    } catch {
      setMessage("Unable to save roll numbers. Please try again.");
    }
  };

  // Reset filters
  const handleReset = () => {
    setClassNo("5");
    setCategory("Secondary");
    setSection("A");
    setSortBy("name-asc");
    setStartFrom("");
    setVisibleStudents([]);
    setGenerated(false);
    setHasSearched(false);
    setMessage("");
  };

  const displayedStudents = useMemo(
    () => visibleStudents,
    [visibleStudents]
  );

  return (
    <div className="rollno-page">
      <div className="rollno-container">

        {/* FILTER SECTION */}
        <div className="rollno-filter-row">

          <div className="rollno-select-wrap">
            <select
              value={classNo}
              onChange={(e) => setClassNo(e.target.value)}
              aria-label="Select class"
            >
              {Array.from({ length: 12 }, (_, index) => (
                <option key={index + 1} value={String(index + 1)}>
                  {index + 1}
                </option>
              ))}
            </select>
          </div>

          <div className="rollno-select-wrap">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Select category"
            >
              {categoryOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="rollno-select-wrap">
            <select
              value={section}
              onChange={(e) => setSection(e.target.value)}
              aria-label="Select section"
            >
              {["A", "B", "C", "D", "E", "F"].map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="rollno-select-wrap rollno-sort-wrap">
            <select
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value)}
              aria-label="Sort students"
            >
              <option value="roll">Roll Number</option>
              <option value="name-asc">Name (A-Z)</option>
              <option value="name-desc">Name (Z-A)</option>
            </select>
          </div>

          <button
            type="button"
            className="rollno-btn rollno-get-btn"
            onClick={getStudents}
            disabled={loading}
          >
            {loading ? "Loading..." : "Get"}
          </button>

          <button
            type="button"
            className="rollno-reset-btn"
            onClick={handleReset}
            title="Reset filters"
          >
            Reset
          </button>
        </div>

        {/* GENERATE SECTION */}
        <div className="rollno-generate-row">

          <input
            type="number"
            min="1"
            value={startFrom}
            onChange={(e) => {
              setStartFrom(e.target.value);
              setMessage("");
            }}
            placeholder="Start From"
            aria-label="Starting roll number"
          />

          <button
            type="button"
            className="rollno-btn rollno-generate-btn"
            onClick={handleGenerate}
          >
            Generate
          </button>
        </div>

        {/* MESSAGE */}
        {message && (
          <div
            className={`rollno-message ${
              message.toLowerCase().includes("successfully")
                ? "success"
                : "error"
            }`}
            role="status"
          >
            {message}
            <button
              type="button"
              onClick={() => setMessage("")}
              aria-label="Close message"
            >
              ×
            </button>
          </div>
        )}

        {/* STUDENT TABLE */}
        <div className="rollno-table-wrapper">
          <table className="rollno-table">
            <thead>
              <tr>
                <th>SR NO.</th>
                <th>ROLL NO.</th>
                <th>SCHOLAR NO.</th>
                <th>MOBILE NO.</th>
                <th>NAME</th>
                <th>FATHER NAME</th>
                <th>CLASS</th>
              </tr>
            </thead>

            <tbody>
              {displayedStudents.length > 0 ? (
                displayedStudents.map((student, index) => (
                  <tr key={student.id}>
                    <td>{index + 1}</td>
                    <td className="rollno-number-cell">
                      {student.rollNo || "—"}
                    </td>
                    <td>{student.scholarNo}</td>
                    <td>{student.contact}</td>
                    <td>{student.name}</td>
                    <td>{student.fatherName}</td>
                    <td>
                      {student.classNo} - {category} - {student.section}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="rollno-empty">
                    {hasSearched
                      ? "No student records found"
                      : "Click Get to display student records"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* SAVE BUTTON */}
        <div className="rollno-save-row">
          <button
            type="button"
            className="rollno-btn rollno-save-btn"
            onClick={handleSave}
            disabled={!generated || displayedStudents.length === 0}
          >
            Save
          </button>
        </div>

      </div>
    </div>
  );
};

export default Rollno;
