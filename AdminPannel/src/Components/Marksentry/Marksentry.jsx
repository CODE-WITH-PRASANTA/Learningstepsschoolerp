
import React, { useMemo, useRef, useState } from "react";
import {
  ChevronDown,
  Download,
  Upload,
  Users,
  Search,
  CheckCircle2,
} from "lucide-react";

import "./Marksentry.css";

const Marksentry = ({
  studentsData = [],
  onUploadResult,
  onMarksChange,
  onGetStudents,
}) => {
  const [filters, setFilters] = useState({
    limit: "5",
    stream: "",
    section: "",
    exam: "first test",
    subject: "",
  });

  const [showTable, setShowTable] = useState(false);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [uploadMessage, setUploadMessage] = useState("");

  const fileInputRef = useRef(null);

  // Backend student data
  const students = Array.isArray(studentsData) ? studentsData : [];

  // Filter changes
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));

    setShowTable(false);
    setUploadMessage("");
    setSearch("");
  };

  // Get student records
  const handleGet = async () => {
    if (
      !filters.stream ||
      !filters.section ||
      !filters.exam ||
      !filters.subject
    ) {
      setShowTable(false);
      setUploadMessage("Please select all details first.");
      return;
    }

    setLoading(true);
    setUploadMessage("");

    try {
      if (onGetStudents) {
        await onGetStudents(filters);
      }

      setShowTable(true);
    } catch (error) {
      console.error("Student fetching error:", error);
      setUploadMessage("Unable to load student records.");
    } finally {
      setLoading(false);
    }
  };

  // Download CSV template
  const handleDownloadTemplate = () => {
    const headers = [
      "Scholar Number",
      "Roll Number",
      "Student Name",
      "Father Name",
      "Stream",
      "Section",
      "Exam",
      "Subject",
      "Maximum Marks",
      "Obtained Marks",
      "Remarks",
    ];

    const csvContent = headers.join(",") + "\n";

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "marks-entry-template.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  // Upload button
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  // Upload result file
  const handleFileUpload = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const validExtension = /\.(csv|xls|xlsx)$/i.test(file.name);

    if (!validExtension) {
      setUploadMessage("Please upload a CSV, XLS or XLSX file.");
      event.target.value = "";
      return;
    }

    if (onUploadResult) {
      try {
        await onUploadResult(file, filters);
        setUploadMessage("Result file submitted successfully.");
      } catch (error) {
        console.error("Upload error:", error);
        setUploadMessage("Upload failed. Please try again.");
      }
    } else {
      setUploadMessage(
        "File selected. Connect your backend upload API to save results."
      );
    }

    event.target.value = "";
  };

  // Search students
  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();

    let result = students.filter((student) => {
      if (!query) return true;

      return [
        student.name,
        student.studentName,
        student.scholarNo,
        student.scholarNumber,
        student.rollNo,
        student.rollNumber,
        student.fatherName,
      ].some((value) =>
        String(value ?? "").toLowerCase().includes(query)
      );
    });

    if (filters.limit !== "all") {
      result = result.slice(0, Number(filters.limit));
    }

    return result;
  }, [students, search, filters.limit]);

  // Table columns
  const columns = [
    { key: "srNo", label: "SR NO." },
    { key: "scholarNo", label: "SCHOLAR NO." },
    { key: "rollNo", label: "ROLL NO." },
    { key: "name", label: "STUDENT NAME" },
    { key: "fatherName", label: "FATHER NAME" },
    { key: "maxMarks", label: "MAX MARKS" },
    { key: "obtainedMarks", label: "OBTAINED MARKS" },
    { key: "remarks", label: "REMARKS" },
  ];

  // Get values from backend student object
  const getStudentValue = (student, key, index) => {
    const aliases = {
      srNo: ["srNo", "serialNo"],
      scholarNo: ["scholarNo", "scholarNumber"],
      rollNo: ["rollNo", "rollNumber"],
      name: ["name", "studentName"],
      fatherName: ["fatherName", "father_name"],
      maxMarks: ["maxMarks", "maximumMarks"],
      obtainedMarks: ["obtainedMarks", "marksObtained"],
      remarks: ["remarks", "remark"],
    };

    if (key === "srNo") {
      return student.srNo ?? student.serialNo ?? index + 1;
    }

    const foundKey = aliases[key]?.find(
      (alias) =>
        student[alias] !== undefined &&
        student[alias] !== null
    );

    return foundKey ? student[foundKey] : "";
  };

  // Update obtained marks
  const handleMarksChange = (student, value) => {
    if (onMarksChange) {
      onMarksChange({
        studentId: student.id,
        rollNo: student.rollNo ?? student.rollNumber,
        obtainedMarks: value,
        filters,
      });
    }
  };

  // Update remarks
  const handleRemarksChange = (student, value) => {
    if (onMarksChange) {
      onMarksChange({
        studentId: student.id,
        rollNo: student.rollNo ?? student.rollNumber,
        remarks: value,
        filters,
      });
    }
  };

  return (
    <div className="marks-page">

      {/* FILTER SECTION */}

      <section className="marks-filter-section">

        <div className="marks-filter-grid">

          {/* Student Limit */}

          <div className="marks-select-box">
            <select
              value={filters.limit}
              onChange={(e) =>
                handleFilterChange("limit", e.target.value)
              }
              aria-label="Number of students"
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="100">100</option>
              <option value="all">All</option>
            </select>

            <ChevronDown />
          </div>

          {/* Stream */}

          <div className="marks-select-box">
            <select
              value={filters.stream}
              onChange={(e) =>
                handleFilterChange("stream", e.target.value)
              }
              aria-label="Select stream"
            >
              <option value="">Select Stream *</option>
              <option value="Science">Science</option>
              <option value="Commerce">Commerce</option>
              <option value="Arts">Arts</option>
              <option value="General">General</option>
            </select>

            <ChevronDown />
          </div>

          {/* Section */}

          <div className="marks-select-box">
            <select
              value={filters.section}
              onChange={(e) =>
                handleFilterChange("section", e.target.value)
              }
              aria-label="Select section"
            >
              <option value="">Select Section *</option>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
              <option value="D">D</option>
            </select>

            <ChevronDown />
          </div>

          {/* Examination */}

          <div className="marks-select-box">
            <select
              value={filters.exam}
              onChange={(e) =>
                handleFilterChange("exam", e.target.value)
              }
              aria-label="Select examination"
            >
              <option value="first test">First Test</option>
              <option value="half yearly">Half Yearly</option>
              <option value="second test">Second Test</option>
              <option value="annual">Annual Examination</option>
            </select>

            <ChevronDown />
          </div>

          {/* Subject */}

          <div className="marks-select-box">
            <select
              value={filters.subject}
              onChange={(e) =>
                handleFilterChange("subject", e.target.value)
              }
              aria-label="Select subject"
            >
              <option value="">Select Subject *</option>
              <option value="English">ENGLISH</option>
              <option value="Hindi">HINDI</option>
              <option value="Science">SCIENCE</option>
              <option value="Computer">Computer</option>
              <option value="Mathematics">MATHEMATICS</option>
              <option value="Social Science">SOCIAL SCIENCE</option>
            </select>

            <ChevronDown />
          </div>

          {/* Get */}

          <button
            type="button"
            className="marks-get-btn"
            onClick={handleGet}
            disabled={loading}
          >
            {loading ? "Loading..." : "Get"}
          </button>

          <div className="marks-filter-spacer" />

          {/* Download Template */}

          <button
            type="button"
            className="marks-template-btn"
            onClick={handleDownloadTemplate}
          >
            <Download size={17} />
            <span>Download Template</span>
          </button>

          {/* Upload Result */}

          <button
            type="button"
            className="marks-upload-btn"
            onClick={handleUploadClick}
          >
            <Upload size={17} />
            <span>Upload Result</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,.xls,.xlsx"
            hidden
            onChange={handleFileUpload}
          />

        </div>

        {/* Feedback */}

        {uploadMessage && (
          <div className="marks-feedback">
            <span>{uploadMessage}</span>
          </div>
        )}

      </section>

      {/* EMPTY STATE */}

      {!showTable && (
        <section className="marks-empty-state">
          <h3>No result found</h3>
        </section>
      )}

      {/* STUDENT TABLE */}

      {showTable && (
        <section className="marks-table-section">

          {/* Table Heading */}

          <div className="marks-table-heading">

            <div className="marks-heading-left">

              <div className="marks-heading-icon">
                <Users size={19} />
              </div>

              <div>
                <h3>Student Marks Entry</h3>

                <p>
                  {filters.stream} / Section {filters.section}
                  {" / "}
                  {filters.subject}
                </p>
              </div>

            </div>

            <span className="marks-student-count">
              {filteredStudents.length} Students
            </span>

          </div>

          {/* Search */}

          <div className="marks-table-toolbar">

            <div className="marks-search-box">
              <Search size={17} />

              <input
                type="search"
                placeholder="Search student, roll number..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

          </div>

          {/* Responsive Table */}

          <div className="marks-table-responsive">

            <table className="marks-table">

              <thead>
                <tr>
                  {columns.map((column) => (
                    <th key={column.key}>
                      {column.label}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>

                {filteredStudents.length > 0 ? (

                  filteredStudents.map((student, index) => (

                    <tr key={student.id ?? student.rollNo ?? index}>

                      {columns.map((column) => (

                        <td key={column.key}>

                          {column.key === "obtainedMarks" ? (

                            <input
                              className="marks-entry-input"
                              type="number"
                              min="0"
                              max={
                                getStudentValue(
                                  student,
                                  "maxMarks",
                                  index
                                ) || undefined
                              }
                              defaultValue={getStudentValue(
                                student,
                                column.key,
                                index
                              )}
                              placeholder="Enter marks"
                              onChange={(e) =>
                                handleMarksChange(
                                  student,
                                  e.target.value
                                )
                              }
                            />

                          ) : column.key === "remarks" ? (

                            <input
                              className="marks-entry-input marks-remarks-input"
                              type="text"
                              defaultValue={getStudentValue(
                                student,
                                column.key,
                                index
                              )}
                              placeholder="Remarks"
                              onChange={(e) =>
                                handleRemarksChange(
                                  student,
                                  e.target.value
                                )
                              }
                            />

                          ) : (

                            getStudentValue(
                              student,
                              column.key,
                              index
                            ) || "—"

                          )}

                        </td>

                      ))}

                    </tr>

                  ))

                ) : (

                  <tr>
                    <td colSpan={columns.length}>
                      <div className="marks-no-records">
                        No result found
                      </div>
                    </td>
                  </tr>

                )}

              </tbody>

            </table>

          </div>

          {/* Table Footer */}

          <div className="marks-table-footer">

            <span>
              Showing {filteredStudents.length} of {students.length} records
            </span>

            <span className="marks-footer-status">
              <CheckCircle2 size={15} />
              Marks Entry
            </span>

          </div>

        </section>
      )}

    </div>
  );
};

export default Marksentry;
