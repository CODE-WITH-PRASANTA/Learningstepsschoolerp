
import React, { useEffect, useState } from "react";
import "./Marksheet.css";

const layouts = [
  { id: 1, name: "Numeric Only (Compulsory)", theme: "purple", type: "numeric", selected: true },
  { id: 2, name: "Compulsory: Numeric Only", theme: "purple", type: "numeric" },
  { id: 3, name: "Compulsory: Numeric", theme: "plain", type: "table" },
  { id: 4, name: "Numeric Only (Compulsory)", theme: "navy", type: "table" },
  { id: 5, name: "Compulsory: Numeric Only", theme: "plain", type: "table" },
  { id: 6, name: "Landscape", theme: "navy", type: "landscape" },
  { id: 7, name: "Landscape A4/2", theme: "plain", type: "landscape" },
  { id: 8, name: "Annual Progress", theme: "orange", type: "annual", isNew: true },
  { id: 9, name: "Grades Only (Compulsory)", theme: "plain", type: "grades" },
  { id: 10, name: "Sony Style (Clean)", theme: "teal", type: "numeric", isNew: true },
  { id: 11, name: "CBSE Half Yearly", theme: "navy", type: "table", isNew: true },
  { id: 12, name: "CBSE Yearly (PT Based)", theme: "pink", type: "table", isNew: true },
  { id: 13, name: "Class XI-XII Half Yearly", theme: "green", type: "senior", isNew: true },
  { id: 14, name: "Class XI-XII Yearly", theme: "green", type: "senior", isNew: true },
  { id: 15, name: "Full Page Marksheet", theme: "purple", type: "full", isNew: true },
  { id: 16, name: "Progress Report", theme: "plain", type: "progress", isNew: true },
];

const sections = ["All Section", "A", "B", "C", "D"];

const ordinal = (value) => {
  const n = Number(value);
  if (n >= 11 && n <= 13) return `${n}th`;
  return `${n}${n % 10 === 1 ? "st" : n % 10 === 2 ? "nd" : n % 10 === 3 ? "rd" : "th"}`;
};

function TemplatePreview({ layout }) {
  return (
    <div className={`ms-paper ms-${layout.theme} ms-${layout.type}`}>
      <div className="ms-paper-header">
        <div className="ms-school-logo">DS</div>
        <div className="ms-school-info">
          <strong>AGARWAL GROUP OF EDUCATION</strong>
          <span>PUBLIC SCHOOL</span>
          <small>Annual Academic Progress Report</small>
        </div>
        <div className="ms-student-photo">PHOTO</div>
      </div>

      <div className="ms-report-title">
        {layout.type === "annual" ? "ANNUAL PROGRESS REPORT" : "STUDENT REPORT CARD"}
      </div>

      <div className="ms-student-info">
        <div>NAME: <b>STUDENT NAME</b></div>
        <div>CLASS: <b>V</b></div>
        <div>ROLL NO: <b>012</b></div>
        <div>SESSION: <b>2026-27</b></div>
      </div>

      {layout.type === "grades" ? (
        <div className="ms-grade-box">
          <div>ACADEMIC PERFORMANCE</div>
          {["English", "Mathematics", "Science", "Social Science", "Computer"].map((x) => (
            <div className="ms-grade-row" key={x}>
              <span>{x}</span><b>A+</b>
            </div>
          ))}
        </div>
      ) : (
        <div className="ms-marks-table">
          <div className="ms-marks-head">
            <span>SUBJECT</span><span>PT-1</span><span>PT-2</span><span>TOTAL</span>
          </div>
          {["English", "Mathematics", "Science", "Social Science", "Computer", "Odia"].map((x) => (
            <div className="ms-marks-row" key={x}>
              <span>{x}</span><span>18</span><span>19</span><span>37</span>
            </div>
          ))}
        </div>
      )}

      {layout.type === "senior" && (
        <div className="ms-extra-box">
          <b>SUBJECT WISE PERFORMANCE</b>
          <span>Practical Assessment · Theory · Internal Assessment</span>
        </div>
      )}

      <div className="ms-paper-footer">
        <span>Class Teacher</span>
        <span>Principal</span>
      </div>
    </div>
  );
}

export default function Marksheet() {
  const [selectedClass, setSelectedClass] = useState("5");
  const [stream, setStream] = useState("");
  const [section, setSection] = useState("All Section");
  const [group, setGroup] = useState("");
  const [selectedLayout, setSelectedLayout] = useState(1);

  const [layoutOpen, setLayoutOpen] = useState(false);
  const [classLoaded, setClassLoaded] = useState(false);
  const [message, setMessage] = useState("");

  const streamOptions =
    Number(selectedClass) <= 5
      ? ["Secondary", "Primary"]
      : Number(selectedClass) <= 10
        ? ["General"]
        : ["Science", "Commerce", "Arts"];

  useEffect(() => {
    if (!layoutOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") setLayoutOpen(false);
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [layoutOpen]);

  const handleGet = () => {
    if (!selectedClass) {
      setMessage("Please select a class.");
      setClassLoaded(false);
      return;
    }

    if (!stream) {
      setMessage("Please select a stream.");
      setClassLoaded(false);
      return;
    }

    setClassLoaded(true);
    setMessage("");
  };

  const handleLayoutSelect = (id) => {
    setSelectedLayout(id);
    setMessage(`Layout "${layouts.find((item) => item.id === id).name}" selected.`);
  };

  const handlePrint = () => {
    if (!classLoaded) {
      setMessage("Please get class students first.");
      return;
    }

    window.print();
  };

  return (
    <div className="marksheet-page">

      {/* FILTER BAR */}
      <div className="ms-filter-bar">

        <div className="ms-filter-field ms-class-field">
          <label>Select Class</label>
          <select
            value={selectedClass}
            onChange={(e) => {
              setSelectedClass(e.target.value);
              setStream("");
              setClassLoaded(false);
              setMessage("");
            }}
          >
            <option value="">Select Class</option>
            {Array.from({ length: 12 }, (_, i) => (
              <option key={i + 1} value={String(i + 1)}>
                {ordinal(i + 1)}
              </option>
            ))}
          </select>
        </div>

        <div className="ms-filter-field ms-stream-field">
          <label>Select Stream <span>*</span></label>
          <select
            value={stream}
            onChange={(e) => {
              setStream(e.target.value);
              setClassLoaded(false);
            }}
          >
            <option value="">Select Stream</option>
            {streamOptions.map((item) => (
              <option value={item} key={item}>{item}</option>
            ))}
          </select>
        </div>

        <div className="ms-filter-field ms-section-field">
          <label>Select Section</label>
          <select value={section} onChange={(e) => {
            setSection(e.target.value);
            setClassLoaded(false);
          }}>
            {sections.map((item) => (
              <option value={item} key={item}>{item}</option>
            ))}
          </select>
        </div>

        <div className="ms-filter-field ms-group-field">
          <label>Select Publish Marksheet Group</label>
          <select
            value={group}
            onChange={(e) => {
              setGroup(e.target.value);
              setClassLoaded(false);
            }}
          >
            <option value="">Select Publish Marksheet Group</option>
            <option value="YEARLY">YEARLY</option>
            <option value="TERM-1">TERM-1</option>
            <option value="TERM-2">TERM-2</option>
            <option value="HALF-YEARLY">HALF YEARLY</option>
          </select>
        </div>

        <button className="ms-get-button" onClick={handleGet}>
          Get
        </button>

        <button
          className="ms-layout-button"
          onClick={() => setLayoutOpen(true)}
        >
          Marksheet Layout's
        </button>

        <button
          className="ms-print-button"
          onClick={handlePrint}
          disabled={!classLoaded}
        >
          Print
        </button>
      </div>

      {/* MAIN CONTENT */}
      <div className="ms-main-content">
        {message && (
          <div className="ms-message">{message}</div>
        )}

        {!classLoaded ? (
          <div className="ms-empty-message">
            Get Class Student First
          </div>
        ) : (
          <div className="ms-loaded-content">
            <div className="ms-loaded-heading">
              <div>
                <h3>Class {ordinal(selectedClass)} Student List</h3>
                <p>
                  Stream: {stream} &nbsp; | &nbsp; Section: {section}
                </p>
              </div>
              <span className="ms-selected-layout">
                {layouts.find((item) => item.id === selectedLayout)?.name}
              </span>
            </div>

            <div className="ms-demo-table-wrap">
              <table className="ms-demo-table">
                <thead>
                  <tr>
                    <th>Sl. No.</th>
                    <th>Student Name</th>
                    <th>Roll Number</th>
                    <th>Class</th>
                    <th>Section</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>Demo Student</td>
                    <td>001</td>
                    <td>{ordinal(selectedClass)}</td>
                    <td>{section}</td>
                    <td>Ready</td>
                  </tr>
                </tbody>
              </table>
              <p className="ms-demo-note">
                Demo student shown for frontend preview. Connect your student API to load real records.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* LAYOUT MODAL */}
      <div
        className={`ms-modal-overlay ${layoutOpen ? "ms-modal-visible" : ""}`}
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) setLayoutOpen(false);
        }}
        aria-hidden={!layoutOpen}
      >
        <div
          className="ms-layout-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Marksheet Layouts"
        >
          <div className="ms-modal-header">
            <h2>Marksheet Layouts</h2>
            <button
              className="ms-modal-close"
              onClick={() => setLayoutOpen(false)}
              aria-label="Close layouts"
            >
              ×
            </button>
          </div>

          <div className="ms-modal-body">
            <div className="ms-layout-grid">
              {layouts.map((layout) => (
                <button
                  key={layout.id}
                  type="button"
                  className={`ms-layout-card ${
                    selectedLayout === layout.id ? "ms-layout-selected" : ""
                  }`}
                  onClick={() => handleLayoutSelect(layout.id)}
                  aria-pressed={selectedLayout === layout.id}
                  title={layout.name}
                >
                  <div className="ms-preview-container">
                    <TemplatePreview layout={layout} />

                    {layout.isNew && (
                      <span className="ms-new-label">NEW</span>
                    )}

                    {selectedLayout === layout.id && (
                      <span className="ms-selected-check">
                        <svg viewBox="0 0 24 24" fill="none">
                          <path
                            d="m5 12 4.5 4.5L19 7"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    )}
                  </div>

                  <span className="ms-layout-name">{layout.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="ms-modal-footer">
            <span>
              {selectedLayout
                ? `Selected: ${layouts.find((item) => item.id === selectedLayout)?.name}`
                : "Choose a marksheet layout"}
            </span>

            <button
              className="ms-layout-done"
              onClick={() => setLayoutOpen(false)}
            >
              Done
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
