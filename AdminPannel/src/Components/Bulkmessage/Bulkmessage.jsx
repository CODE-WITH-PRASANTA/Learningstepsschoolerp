
import React, { useEffect, useRef, useState } from "react";
import "./Bulkmessage.css";

const API_BASE_URL = import.meta.env.VITE_API_URL || "";

const API = {
  students: "/api/students/bulk-message",
};

// FIXED FRONTEND OPTIONS

const CLASS_OPTIONS = Array.from({ length: 12 }, (_, i) => ({
  _id: String(i + 1),
  name: `Class ${i + 1}`,
}));

const STREAM_OPTIONS = [
  { _id: "primary", name: "Primary" },
  { _id: "secondary", name: "Secondary" },
];

const TYPE_OPTIONS = [
  { _id: "exam", name: "Exam" },
  { _id: "test", name: "Test" },
];

const EXAM_OPTIONS = [
  { _id: "yearly", name: "Yearly" },
  { _id: "pt-1", name: "PT-1" },
  { _id: "nb-1", name: "NB-1" },
  { _id: "se-1", name: "SE-1" },
  { _id: "t-1", name: "T-1" },
  { _id: "pt-2", name: "PT-2" },
  { _id: "nb-2", name: "NB-2" },
  { _id: "se-2", name: "SE-2" },
];

const TEST_OPTIONS = [
  { _id: "1", name: "1" },
  { _id: "2", name: "2" },
  { _id: "3", name: "3" },
  { _id: "1st-test", name: "1st Test" },
];

const CLASS_SECTIONS = {
  "1": ["A", "B", "C", "D"],
  "2": ["A", "B", "C", "D"],
  "3": ["A", "B", "C", "D"],
  "4": ["A", "B", "C", "D"],
  "5": ["A", "B", "C", "D"],
  "6": ["A", "B", "C", "D"],
  "7": ["A", "B", "C", "D"],
  "8": ["A", "B", "C", "D"],
  "9": ["A", "B", "C", "D"],
  "10": ["A", "B", "C", "D"],
  "11": ["A", "B", "C", "D"],
  "12": ["A", "B", "C", "D"],
};

const getId = (item) =>
  String(
    item?._id ??
    item?.id ??
    item?.value ??
    item?.studentId ??
    ""
  );

const getName = (item) =>
  item?.name ??
  item?.className ??
  item?.studentName ??
  item?.fullName ??
  item?.title ??
  item?.label ??
  "";

const normalizeList = (response) => {
  if (Array.isArray(response)) return response;

  const data = response?.data;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.students)) return data.students;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(response?.results)) return response.results;
  if (Array.isArray(response?.items)) return response.items;

  return [];
};

// API REQUEST

async function apiRequest(url, options = {}) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.message ||
      data.error ||
      `Request failed: ${response.status}`
    );
  }

  return data;
}

// REUSABLE CUSTOM DROPDOWN

function CustomDropdown({
  label,
  placeholder,
  value,
  options = [],
  onChange,
  multiple = false,
  required = false,
  disabled = false,
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleOutside = (event) => {
      if (!wrapperRef.current?.contains(event.target)) {
        setOpen(false);
        setSearch("");
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        setSearch("");
      }
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const selectedIds = multiple
    ? value.filter((id) => id !== "ALL")
    : [];

  const allSelected =
    multiple &&
    options.length > 0 &&
    options.every((item) => selectedIds.includes(getId(item)));

  const selectedItem = multiple
    ? null
    : options.find((item) => getId(item) === value);

  const filteredOptions = options.filter((item) =>
    getName(item).toLowerCase().includes(search.toLowerCase())
  );

  const displayValue = () => {
    if (multiple) {
      if (allSelected) return "All Sections";
      if (!selectedIds.length) return placeholder;
      if (selectedIds.length === 1) {
        return selectedIds[0];
      }
      return `${selectedIds.length} Sections Selected`;
    }

    return selectedItem ? getName(selectedItem) : placeholder;
  };

  const toggleOption = (item) => {
    const id = getId(item);

    if (!multiple) {
      onChange(id);
      setOpen(false);
      setSearch("");
      return;
    }

    let updated = [...selectedIds];

    if (updated.includes(id)) {
      updated = updated.filter((itemId) => itemId !== id);
    } else {
      updated.push(id);
    }

    if (updated.length === options.length) {
      onChange(["ALL", ...options.map(getId)]);
    } else {
      onChange(updated);
    }
  };

  const toggleAll = () => {
    if (allSelected) {
      onChange([]);
    } else {
      onChange(["ALL", ...options.map(getId)]);
    }
  };

  return (
    <div
      className={`bm-field ${disabled ? "bm-field-disabled" : ""}`}
      ref={wrapperRef}
    >
      <label className="bm-label">
        {label}
        {required && <span className="bm-required"> *</span>}
      </label>

      <button
        type="button"
        className={`bm-select ${open ? "bm-select-active" : ""}`}
        disabled={disabled}
        onClick={() => {
          setOpen((previous) => !previous);
          setSearch("");
        }}
        aria-expanded={open}
      >
        <span
          className={`bm-select-value ${
            !multiple && !selectedItem
              ? "bm-placeholder"
              : multiple && !selectedIds.length
              ? "bm-placeholder"
              : ""
          }`}
        >
          {displayValue()}
        </span>

        <span className="bm-chevron">
          <svg viewBox="0 0 16 16" fill="none">
            <path
              d="m4 6 4 4 4-4"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      {open && (
        <div className="bm-dropdown">
          {options.length > 5 && (
            <div className="bm-search">
              <svg viewBox="0 0 24 24" fill="none">
                <circle
                  cx="11"
                  cy="11"
                  r="7"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="m16 16 4 4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>

              <input
                autoFocus
                placeholder="Search options..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          )}

          {multiple && (
            <button
              type="button"
              className="bm-select-all"
              onClick={toggleAll}
            >
              <span>
                {allSelected ? "Deselect All" : "Select All"}
              </span>

              <span className="bm-select-all-count">
                {selectedIds.length}/{options.length}
              </span>
            </button>
          )}

          <div className="bm-options">
            {filteredOptions.length === 0 ? (
              <div className="bm-no-options">
                No options found
              </div>
            ) : (
              filteredOptions.map((item) => {
                const id = getId(item);
                const checked = multiple
                  ? selectedIds.includes(id)
                  : value === id;

                return (
                  <button
                    type="button"
                    key={id}
                    className={`bm-option ${
                      checked ? "bm-option-selected" : ""
                    }`}
                    onClick={() => toggleOption(item)}
                  >
                    {multiple && (
                      <span
                        className={`bm-checkbox ${
                          checked ? "checked" : ""
                        }`}
                      >
                        {checked && "✓"}
                      </span>
                    )}

                    <span>{getName(item)}</span>

                    {!multiple && checked && (
                      <span className="bm-option-tick">✓</span>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// MAIN COMPONENT

export default function Bulkmessage() {
  const [selectedClass, setSelectedClass] = useState("5");

  const [selectedStream, setSelectedStream] = useState("");
  const [selectedSections, setSelectedSections] = useState([
    "ALL",
    "A",
    "B",
    "C",
    "D",
  ]);

  const [selectedType, setSelectedType] = useState("");
  const [selectedExam, setSelectedExam] = useState("");

  const [students, setStudents] = useState([]);
  const [selectedStudents, setSelectedStudents] = useState([]);

  const [loading, setLoading] = useState(false);
  const [showStudents, setShowStudents] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const currentSections = CLASS_SECTIONS[selectedClass] || [];

  const sectionOptions = currentSections.map((section) => ({
    _id: section,
    name: `Section ${section}`,
  }));

  const examOptions =
    selectedType === "exam"
      ? EXAM_OPTIONS
      : selectedType === "test"
      ? TEST_OPTIONS
      : [];

  // RESET STUDENT DATA

  const resetStudents = () => {
    setStudents([]);
    setSelectedStudents([]);
    setShowStudents(false);
    setError("");
    setSuccess("");
  };

  // CLASS CHANGE

  const handleClassChange = (value) => {
    setSelectedClass(value);

    const sections = CLASS_SECTIONS[value] || [];

    setSelectedSections(
      sections.length
        ? ["ALL", ...sections]
        : []
    );

    setSelectedStream("");
    setSelectedType("");
    setSelectedExam("");

    resetStudents();
  };

  // STREAM CHANGE

  const handleStreamChange = (value) => {
    setSelectedStream(value);
    resetStudents();
  };

  // SECTION CHANGE

  const handleSectionChange = (value) => {
    setSelectedSections(value);
    resetStudents();
  };

  // TYPE CHANGE

  const handleTypeChange = (value) => {
    setSelectedType(value);
    setSelectedExam("");
    resetStudents();
  };

  // EXAM CHANGE

  const handleExamChange = (value) => {
    setSelectedExam(value);
    resetStudents();
  };

  // GET STUDENTS

  const handleGetStudents = async () => {
    setError("");
    setSuccess("");

    if (!selectedClass) {
      setError("Please select a class.");
      return;
    }

    if (!selectedStream) {
      setError("Please select a stream.");
      return;
    }

    if (!selectedSections.length) {
      setError("Please select at least one section.");
      return;
    }

    if (!selectedType) {
      setError("Please select Exam or Test.");
      return;
    }

    if (!selectedExam) {
      setError("Please select an exam or test.");
      return;
    }

    const sectionIds = selectedSections.includes("ALL")
      ? currentSections
      : selectedSections.filter((id) => id !== "ALL");

    if (!sectionIds.length) {
      setError("Please select at least one section.");
      return;
    }

    const payload = {
      classId: selectedClass,
      streamId: selectedStream,
      sectionIds,
      typeId: selectedType,
      examId: selectedExam,
    };

    setLoading(true);
    setShowStudents(false);
    setStudents([]);
    setSelectedStudents([]);

    try {
      const result = await apiRequest(API.students, {
        method: "POST",
        body: JSON.stringify(payload),
      });

      const list = normalizeList(result);

      setStudents(list);

      setSelectedStudents(
        list.map(getId).filter(Boolean)
      );

      setShowStudents(true);

      setSuccess(
        list.length
          ? `${list.length} students loaded successfully.`
          : "No students found for these selections."
      );
    } catch (err) {
      setStudents([]);
      setSelectedStudents([]);
      setError(err.message || "Unable to fetch students.");
    } finally {
      setLoading(false);
    }
  };

  // STUDENT DETAILS

  const getStudentName = (student) =>
    student.name ||
    student.studentName ||
    student.fullName ||
    "Unnamed Student";

  const getStudentRoll = (student) =>
    student.rollNumber ||
    student.rollNo ||
    student.admissionNo ||
    student.studentId ||
    "—";

  const getStudentSection = (student) =>
    student.section?.name ||
    student.sectionName ||
    student.section ||
    "—";

  // SELECT INDIVIDUAL STUDENT

  const toggleStudent = (id) => {
    if (!id) return;

    setSelectedStudents((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  // SELECT ALL STUDENTS

  const toggleAllStudents = () => {
    const ids = students.map(getId).filter(Boolean);

    const allSelected =
      ids.length > 0 &&
      ids.every((id) => selectedStudents.includes(id));

    setSelectedStudents(allSelected ? [] : ids);
  };

  const allStudentsSelected =
    students.filter((student) => getId(student)).length > 0 &&
    students
      .filter((student) => getId(student))
      .every((student) => selectedStudents.includes(getId(student)));

  // CONTINUE EVENT

  const handleContinue = () => {
    const selectedStudentList = students.filter((student) =>
      selectedStudents.includes(getId(student))
    );

    window.dispatchEvent(
      new CustomEvent("bulk-message-students-selected", {
        detail: {
          studentIds: selectedStudents,
          students: selectedStudentList,
          filters: {
            classId: selectedClass,
            streamId: selectedStream,
            sectionIds: selectedSections.includes("ALL")
              ? currentSections
              : selectedSections.filter((id) => id !== "ALL"),
            typeId: selectedType,
            examId: selectedExam,
          },
        },
      })
    );
  };

  return (
    <div className="bm-page">

      {/* PAGE HEADER */}

      <div className="bm-page-heading">
        <div>
          <span className="bm-heading-tag">COMMUNICATION</span>
          <h2>Bulk Message</h2>
          <p>Select students according to their class, stream and examination.</p>
        </div>

        <div className="bm-heading-icon">
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* FILTER CARD */}

      <div className="bm-filter-card">

        <div className="bm-card-heading">
          <div>
            <h3>Student Filters</h3>
            <p>Choose the required student details below.</p>
          </div>

          <span className="bm-filter-badge">FILTERS</span>
        </div>

        <div className="bm-toolbar">

          <CustomDropdown
            label="Select Class"
            placeholder="Choose class"
            value={selectedClass}
            options={CLASS_OPTIONS}
            onChange={handleClassChange}
          />

          <CustomDropdown
            label="Select Stream"
            placeholder="Choose stream"
            value={selectedStream}
            options={STREAM_OPTIONS}
            onChange={handleStreamChange}
            required
          />

          <CustomDropdown
            label="Select Section"
            placeholder="Choose section"
            value={selectedSections}
            options={sectionOptions}
            onChange={handleSectionChange}
            multiple
            required
          />

          <CustomDropdown
            label="Select Type"
            placeholder="Choose type"
            value={selectedType}
            options={TYPE_OPTIONS}
            onChange={handleTypeChange}
            required
          />

          <CustomDropdown
            label={selectedType === "test" ? "Select Test" : "Select Exam"}
            placeholder={
              selectedType
                ? selectedType === "test"
                  ? "Choose test"
                  : "Choose exam"
                : "Select type first"
            }
            value={selectedExam}
            options={examOptions}
            onChange={handleExamChange}
            required
            disabled={!selectedType}
          />

        </div>

        {/* FILTER SUMMARY */}

        <div className="bm-filter-summary">
          <div className="bm-summary-left">
            <span className="bm-summary-dot" />
            <span>
              {`Class ${selectedClass}`}
              {selectedStream
                ? ` · ${STREAM_OPTIONS.find(
                    (item) => item._id === selectedStream
                  )?.name}`
                : ""}
              {selectedSections.length
                ? ` · ${
                    selectedSections.includes("ALL")
                      ? "All Sections"
                      : selectedSections.filter((id) => id !== "ALL").join(", ")
                  }`
                : ""}
            </span>
          </div>

          <button
            type="button"
            className="bm-reset-btn"
            onClick={() => {
              setSelectedClass("5");
              setSelectedStream("");
              setSelectedSections(["ALL", "A", "B", "C", "D"]);
              setSelectedType("");
              setSelectedExam("");
              resetStudents();
            }}
          >
            Reset Filters
          </button>
        </div>

        {/* ACTIONS */}

        <div className="bm-toolbar-actions">

          <button
            type="button"
            className="bm-get-btn"
            onClick={handleGetStudents}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="bm-spinner" />
                Fetching...
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 5v14m-7-7 7 7 7-7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Get Students
              </>
            )}
          </button>

          <button
            type="button"
            className="bm-view-btn"
            disabled={!students.length || loading}
            onClick={() => setShowStudents((previous) => !previous)}
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <circle
                cx="12"
                cy="12"
                r="3"
                stroke="currentColor"
                strokeWidth="1.7"
              />
            </svg>

            {showStudents ? "Hide Students" : "View Students"}
          </button>

        </div>
      </div>

      {/* ALERTS */}

      {(error || success) && (
        <div
          className={`bm-alert ${
            error ? "bm-alert-error" : "bm-alert-success"
          }`}
          role="status"
        >
          <span className="bm-alert-icon">
            {error ? "!" : "✓"}
          </span>

          <span className="bm-alert-message">
            {error || success}
          </span>

          <button
            type="button"
            aria-label="Dismiss message"
            onClick={() => {
              setError("");
              setSuccess("");
            }}
          >
            ×
          </button>
        </div>
      )}

      {/* EMPTY STATE */}

      {!showStudents && !loading && (
        <div className="bm-empty-state">
          <div className="bm-empty-icon">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m7-9a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm13 9v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <h3>Ready to Find Students?</h3>
          <p>
            Select your class, stream, section and examination.
            Click Get Students to load the student list.
          </p>
        </div>
      )}

      {/* LOADING */}

      {loading && (
        <div className="bm-loading-state">
          <span className="bm-spinner bm-spinner-large" />
          <h3>Fetching Students</h3>
          <p>Please wait while we retrieve student records.</p>
        </div>
      )}

      {/* STUDENT TABLE */}

      {showStudents && students.length > 0 && (
        <div className="bm-student-panel">

          <div className="bm-student-header">
            <div>
              <span className="bm-heading-tag">STUDENT RECORDS</span>
              <h3>Selected Class Students</h3>
              <p>Review and select students for bulk messaging.</p>
            </div>

            <div className="bm-student-header-right">
              <div className="bm-total-count">
                <strong>{students.length}</strong>
                <span>Total Students</span>
              </div>

              <div className="bm-selected-count">
                <strong>{selectedStudents.length}</strong>
                <span>Selected</span>
              </div>
            </div>
          </div>

          <div className="bm-table-wrapper">
            <table className="bm-table">
              <thead>
                <tr>
                  <th className="bm-check-column">
                    <input
                      type="checkbox"
                      checked={allStudentsSelected}
                      onChange={toggleAllStudents}
                      aria-label="Select all students"
                    />
                  </th>

                  <th>SL No.</th>
                  <th>Student Name</th>
                  <th>Roll Number</th>
                  <th>Section</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student, index) => {
                  const id = getId(student);
                  const checked = selectedStudents.includes(id);

                  return (
                    <tr
                      key={id || index}
                      className={checked ? "bm-row-selected" : ""}
                    >
                      <td>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleStudent(id)}
                          disabled={!id}
                          aria-label={`Select ${getStudentName(student)}`}
                        />
                      </td>

                      <td>{index + 1}</td>

                      <td className="bm-student-name">
                        {getStudentName(student)}
                      </td>

                      <td>{getStudentRoll(student)}</td>

                      <td>
                        <span className="bm-section-tag">
                          {getStudentSection(student)}
                        </span>
                      </td>

                      <td>
                        <span className="bm-status-tag">
                          Available
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="bm-student-footer">
            <div>
              <strong>{selectedStudents.length}</strong> of{" "}
              {students.length} students selected
            </div>

            <button
              type="button"
              className="bm-continue-btn"
              disabled={!selectedStudents.length}
              onClick={handleContinue}
            >
              Continue
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12h14m-7-7 7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

        </div>
      )}

      {/* NO STUDENTS FOUND */}

      {showStudents && students.length === 0 && !loading && (
        <div className="bm-empty-state bm-no-students">
          <div className="bm-empty-icon">
            <svg viewBox="0 0 24 24" fill="none">
              <circle
                cx="11"
                cy="11"
                r="7"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <path
                d="m16 16 4 4"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <h3>No Students Found</h3>
          <p>Try changing your selected filters and search again.</p>
        </div>
      )}

    </div>
  );
}
