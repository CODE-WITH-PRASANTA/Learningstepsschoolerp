
import React, { useMemo, useState } from "react";
import "./Customreport.css";

const LOGO = "/miss-jessi-logo.webp";

const COLUMNS = [
  ["srNo", "SR No"],
  ["deviceId", "Device Id"],
  ["admissionDate", "Admission Date"],
  ["formNo", "Form No."],
  ["studentName", "Student Name"],
  ["studentContact", "Student Contact"],
  ["studentEmail", "Student Email"],
  ["dob", "DOB"],
  ["aadharNo", "Aadhar No"],
  ["gender", "Gender"],
  ["admissionSource", "Admission Source"],
  ["applicationType", "Application Type"],
  ["isRTE", "Is RTE"],
  ["religion", "Religion"],
  ["category", "Category"],
  ["handicap", "Handicap"],
  ["bloodGroup", "Blood Group"],
  ["fatherName", "Father Name"],
  ["fatherContact", "Father Contact"],
  ["occupation", "Occupation"],
  ["income", "Income"],
  ["motherName", "Mother Name"],
  ["motherContact", "Mother Contact"],
  ["address", "Address"],
  ["guardianName", "Guardian Name"],
  ["guardianContact", "Guardian Contact"],
  ["guardianEmail", "Guardian Email"],
  ["correspondingAddress", "Corresponding Address"],
  ["prevSrNo", "Prev SrNo"],
  ["prevClass", "Prev Class"],
  ["prevStream", "Prev Stream"],
  ["prevSchool", "Prev School"],
  ["prevMaxMarks", "Prev Max Marks"],
  ["prevObtainMarks", "Prev ObtainMarks"],
  ["prevPercentMarks", "Prev Percent Marks"],
  ["prevSchoolAddress", "Prev School Address"],
  ["openingAmount", "Opening Amount"],
  ["apparId", "Appar Id"],
  ["shift", "Shift"],
  ["subjects", "Subjects"],
  ["house", "House"],
  ["fees", "Fees"],
  ["studentPhoto", "Student Photo"],
].map(([key, label]) => ({ key, label }));

const CLASSES = [
  "All Classes", "Nursery", "LKG", "UKG",
  ...Array.from({ length: 12 }, (_, i) => String(i + 1)),
];

const STREAMS = [
  "All Stream", "Primary", "Secondary", "Science", "Commerce", "Arts",
];

const ADMISSION_TYPES = [
  "All Admission", "Regular", "RTE", "New Admission", "Old Admission",
];

const SECTIONS = ["A", "B", "C", "D"];

const INITIAL_STUDENTS = [
  {
    srNo: 1, deviceId: "DEV001", admissionDate: "12-04-2026",
    formNo: "F-1001", studentName: "SAKIL SK",
    studentContact: "9876543210", studentEmail: "sakil@example.com",
    dob: "15-06-2015", aadharNo: "XXXX XXXX 1234",
    gender: "Male", admissionSource: "Online",
    applicationType: "Regular", isRTE: "No", religion: "Islam",
    category: "General", handicap: "No", bloodGroup: "B+",
    fatherName: "Abdul Rahim", fatherContact: "9876500001",
    occupation: "Business", income: "300000",
    motherName: "Ayesha Begum", motherContact: "9876500002",
    address: "Bhubaneswar, Odisha", guardianName: "Abdul Rahim",
    guardianContact: "9876500001", guardianEmail: "guardian@example.com",
    correspondingAddress: "Bhubaneswar", prevSrNo: "P-101",
    prevClass: "4", prevStream: "Primary", prevSchool: "ABC Public School",
    prevMaxMarks: "500", prevObtainMarks: "420",
    prevPercentMarks: "84%", prevSchoolAddress: "Bhubaneswar",
    openingAmount: "5000", apparId: "AP001", shift: "Morning",
    subjects: "English, Maths, Science", house: "Blue",
    fees: "Paid", studentPhoto: "Available",
    className: "5", stream: "Secondary", section: "B",
    admissionType: "Regular",
  },
  {
    srNo: 2, deviceId: "DEV002", admissionDate: "15-04-2026",
    formNo: "F-1002", studentName: "PRIYA DAS",
    studentContact: "9876543211", studentEmail: "priya@example.com",
    dob: "20-08-2014", aadharNo: "XXXX XXXX 5678",
    gender: "Female", admissionSource: "Walk-in",
    applicationType: "Regular", isRTE: "No", religion: "Hindu",
    category: "OBC", handicap: "No", bloodGroup: "A+",
    fatherName: "Prakash Das", fatherContact: "9876500003",
    occupation: "Teacher", income: "400000",
    motherName: "Sunita Das", motherContact: "9876500004",
    address: "Cuttack, Odisha", guardianName: "Prakash Das",
    guardianContact: "9876500003", guardianEmail: "parent@example.com",
    correspondingAddress: "Cuttack", prevSrNo: "P-102",
    prevClass: "5", prevStream: "Secondary", prevSchool: "Modern School",
    prevMaxMarks: "500", prevObtainMarks: "450",
    prevPercentMarks: "90%", prevSchoolAddress: "Cuttack",
    openingAmount: "3000", apparId: "AP002", shift: "Morning",
    subjects: "English, Maths, Science", house: "Red",
    fees: "Unpaid", studentPhoto: "Available",
    className: "5", stream: "Secondary", section: "A",
    admissionType: "Regular",
  },
  {
    srNo: 3, deviceId: "DEV003", admissionDate: "18-04-2026",
    formNo: "F-1003", studentName: "RAHUL KUMAR",
    studentContact: "9876543212", studentEmail: "rahul@example.com",
    dob: "10-01-2013", aadharNo: "XXXX XXXX 9012",
    gender: "Male", admissionSource: "Online",
    applicationType: "RTE", isRTE: "Yes", religion: "Hindu",
    category: "SC", handicap: "No", bloodGroup: "O+",
    fatherName: "Ramesh Kumar", fatherContact: "9876500005",
    occupation: "Farmer", income: "180000",
    motherName: "Rekha Kumar", motherContact: "9876500006",
    address: "Puri, Odisha", guardianName: "Ramesh Kumar",
    guardianContact: "9876500005", guardianEmail: "ramesh@example.com",
    correspondingAddress: "Puri", prevSrNo: "P-103",
    prevClass: "6", prevStream: "Secondary", prevSchool: "City School",
    prevMaxMarks: "500", prevObtainMarks: "390",
    prevPercentMarks: "78%", prevSchoolAddress: "Puri",
    openingAmount: "0", apparId: "AP003", shift: "Afternoon",
    subjects: "English, Maths, Science", house: "Green",
    fees: "Paid", studentPhoto: "Available",
    className: "6", stream: "Secondary", section: "C",
    admissionType: "RTE",
  },
  {
    srNo: 4, deviceId: "DEV004", admissionDate: "20-04-2026",
    formNo: "F-1004", studentName: "ANJALI SAHU",
    studentContact: "9876543213", studentEmail: "anjali@example.com",
    dob: "08-03-2016", aadharNo: "XXXX XXXX 3456",
    gender: "Female", admissionSource: "Online",
    applicationType: "Regular", isRTE: "No", religion: "Hindu",
    category: "General", handicap: "No", bloodGroup: "AB+",
    fatherName: "Suresh Sahu", fatherContact: "9876500007",
    occupation: "Service", income: "350000",
    motherName: "Meena Sahu", motherContact: "9876500008",
    address: "Jaipur, Rajasthan", guardianName: "Suresh Sahu",
    guardianContact: "9876500007", guardianEmail: "suresh@example.com",
    correspondingAddress: "Jaipur", prevSrNo: "P-104",
    prevClass: "3", prevStream: "Primary", prevSchool: "Sunrise School",
    prevMaxMarks: "500", prevObtainMarks: "430",
    prevPercentMarks: "86%", prevSchoolAddress: "Jaipur",
    openingAmount: "2000", apparId: "AP004", shift: "Morning",
    subjects: "English, Maths", house: "Yellow",
    fees: "Paid", studentPhoto: "Available",
    className: "4", stream: "Primary", section: "D",
    admissionType: "Regular",
  },
];

const SCHOOL = {
  name: "Miss Jessi",
  schoolName: "School Name",
  address: "School Address, City, State, India",
  email: "info@school.com",
  phone: "+91 0000000000",
  registration: "School Registration Number",
  session: "2026-27",
};

function CustomSelect({ label, value, options, onChange, required }) {
  return (
    <label className="cx-field">
      {label && (
        <span className="cx-label">
          {label} {required && <b>*</b>}
        </span>
      )}
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="" disabled>Select {label}</option>
        {options.map((item) => (
          <option value={item} key={item}>{item}</option>
        ))}
      </select>
    </label>
  );
}

function SectionSelect({ value, onChange }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="cx-field cx-section-field">
      <div className="cx-select-box">
        <button
          type="button"
          className={`cx-section-trigger ${open ? "focused" : ""}`}
          onClick={() => setOpen(!open)}
        >
          <span className="cx-tags">
            {value.length ? value.map((item) => (
              <span className="cx-tag" key={item}>
                {item}
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    onChange(value.filter((v) => v !== item));
                  }}
                >×</span>
              </span>
            )) : <span className="cx-placeholder">Select Sections</span>}
          </span>
          <span className="cx-chevron">⌄</span>
        </button>

        {open && (
          <>
            <div className="cx-outside" onClick={() => setOpen(false)} />
            <div className="cx-section-menu">
              {SECTIONS.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={value.includes(item) ? "chosen" : ""}
                  onClick={() => onChange(
                    value.includes(item)
                      ? value.filter((v) => v !== item)
                      : [...value, item]
                  )}
                >
                  <span className="cx-check">
                    {value.includes(item) ? "✓" : ""}
                  </span>
                  Section {item}
                </button>
              ))}
              <div className="cx-menu-actions">
                <button onClick={() => onChange(SECTIONS)}>Select all</button>
                <button onClick={() => setOpen(false)}>Done</button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function Customreport() {
  const [step, setStep] = useState(1);
  const [classFilter, setClassFilter] = useState("All Classes");
  const [streamFilter, setStreamFilter] = useState("All Stream");
  const [admissionFilter, setAdmissionFilter] = useState("All Admission");
  const [sections, setSections] = useState([]);
  const [selectedColumns, setSelectedColumns] = useState([]);
  const [sortBy, setSortBy] = useState("");
  const [columnSearch, setColumnSearch] = useState("");
  const [orientation, setOrientation] = useState("landscape");
  const [students] = useState(INITIAL_STUDENTS);

  const visibleColumns = COLUMNS.filter((column) =>
    column.label.toLowerCase().includes(columnSearch.toLowerCase())
  );

  // SORT BY OPTIONS COME ONLY FROM SELECTED COLUMNS.
  const sortOptions = COLUMNS.filter((column) =>
    selectedColumns.includes(column.key)
  );

  const filteredStudents = useMemo(() => {
    let data = students.filter((student) => {
      const classMatch =
        classFilter === "All Classes" || student.className === classFilter;
      const streamMatch =
        streamFilter === "All Stream" || student.stream === streamFilter;
      const admissionMatch =
        admissionFilter === "All Admission" ||
        student.admissionType === admissionFilter;
      const sectionMatch =
        sections.length === 0 || sections.includes(student.section);

      return classMatch && streamMatch && admissionMatch && sectionMatch;
    });

    if (sortBy) {
      data = [...data].sort((a, b) => {
        const first = a[sortBy] ?? "";
        const second = b[sortBy] ?? "";

        if (sortBy === "srNo" || sortBy === "income") {
          return Number(first) - Number(second);
        }

        return String(first).localeCompare(String(second), undefined, {
          numeric: true,
          sensitivity: "base",
        });
      });
    }

    return data;
  }, [students, classFilter, streamFilter, admissionFilter, sections, sortBy]);

  const toggleColumn = (key) => {
    setSelectedColumns((current) => {
      const next = current.includes(key)
        ? current.filter((item) => item !== key)
        : [...current, key];

      if (sortBy === key && !next.includes(key)) setSortBy("");
      return next;
    });
  };

  const selectAll = () => {
    const keys = visibleColumns.map((item) => item.key);
    const allSelected = keys.every((key) => selectedColumns.includes(key));

    setSelectedColumns((current) => {
      const next = allSelected
        ? current.filter((key) => !keys.includes(key))
        : [...new Set([...current, ...keys])];

      if (sortBy && !next.includes(sortBy)) setSortBy("");
      return next;
    });
  };

  const generateReport = () => {
    if (!sections.length) {
      alert("Please select at least one section.");
      return;
    }
    if (!selectedColumns.length) {
      alert("Please select at least one report column.");
      return;
    }
    if (!sortBy) {
      alert("Please select a Sort By column.");
      return;
    }

    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const editFilters = () => {
    setStep(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const reportColumns = COLUMNS.filter((column) =>
    selectedColumns.includes(column.key)
  );

  const exportExcel = () => {
    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csvRows = [
      reportColumns.map((column) => escapeCSV(column.label)).join(","),
      ...filteredStudents.map((student) =>
        reportColumns.map((column) => escapeCSV(student[column.key])).join(",")
      ),
    ];

    const blob = new Blob(["\uFEFF" + csvRows.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "Miss-Jessi-Custom-Report.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const printReport = () => {
    const style = document.createElement("style");
    style.id = "cx-print-orientation";
    style.innerHTML = `@media print { @page { size: ${orientation}; margin: 9mm; } }`;
    document.head.appendChild(style);
    const cleanup = () => {
      document.getElementById("cx-print-orientation")?.remove();
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);
    window.print();
  };

  return (
    <main className="custom-report-page">
      {step === 1 ? (
        <>
          <div className="cx-stepper">
            <div className="cx-step active">
              <span>1</span>
              <strong>Filters &amp; columns</strong>
            </div>
            <div className="cx-step-line" />
            <div className="cx-step">
              <span>2</span>
              <strong>Report</strong>
            </div>
          </div>

          <section className="cx-card cx-filters-card">
            <div className="cx-card-heading">
              <div className="cx-icon">☷</div>
              <div>
                <h3>Filters</h3>
                <p>Choose the students to include in your report</p>
              </div>
            </div>

            <div className="cx-filter-grid">
              <CustomSelect
                label="Select Class"
                required
                value={classFilter}
                onChange={setClassFilter}
                options={CLASSES}
              />
              <CustomSelect
                label="Select Stream"
                required
                value={streamFilter}
                onChange={setStreamFilter}
                options={STREAMS}
              />
              <CustomSelect
                label="Select Admission Type"
                required
                value={admissionFilter}
                onChange={setAdmissionFilter}
                options={ADMISSION_TYPES}
              />
              <SectionSelect value={sections} onChange={setSections} />
              <CustomSelect
                label="Sort By"
                required
                value={sortBy}
                onChange={setSortBy}
                options={sortOptions.map((item) => item.key)}
              />
            </div>

            <div className="cx-filter-bottom">
              <div>
                <span className="cx-info-dot">i</span>
                Select sections and at least one report column below.
              </div>
              <button
                type="button"
                className="cx-generate-btn"
                onClick={generateReport}
              >
                Generate Report <span>→</span>
              </button>
            </div>
          </section>

          <section className="cx-card cx-columns-card">
            <div className="cx-columns-top">
              <div className="cx-card-heading">
                <div className="cx-icon">▥</div>
                <div>
                  <h3>
                    Report Columns
                    <span className="cx-count">
                      {selectedColumns.length} / 43
                    </span>
                  </h3>
                  <p>Choose the information you want to display in your report.</p>
                </div>
              </div>

              <div className="cx-column-tools">
                <div className="cx-search">
                  <span>⌕</span>
                  <input
                    placeholder="Search columns..."
                    value={columnSearch}
                    onChange={(e) => setColumnSearch(e.target.value)}
                  />
                  {columnSearch && (
                    <button onClick={() => setColumnSearch("")}>×</button>
                  )}
                </div>
                <button className="cx-select-all" onClick={selectAll}>
                  {visibleColumns.length > 0 &&
                  visibleColumns.every((item) =>
                    selectedColumns.includes(item.key)
                  ) ? "Deselect all" : "Select all"}
                </button>
              </div>
            </div>

            {sections.length === 0 ? (
              <div className="cx-empty">
                <div className="cx-empty-icon">▥</div>
                <strong>Select sections above</strong>
                <p>Choose one or more sections to configure your report columns.</p>
              </div>
            ) : (
              <>
                <div className="cx-selected-info">
                  <span>
                    <b>{selectedColumns.length}</b> columns selected
                  </span>
                  <button onClick={() => {
                    setSelectedColumns([]);
                    setSortBy("");
                  }}>Clear selection</button>
                </div>

                <div className="cx-column-grid">
                  {visibleColumns.map((column) => (
                    <label className="cx-column-item" key={column.key}>
                      <input
                        type="checkbox"
                        checked={selectedColumns.includes(column.key)}
                        onChange={() => toggleColumn(column.key)}
                      />
                      <span>{column.label}</span>
                    </label>
                  ))}
                  {visibleColumns.length === 0 && (
                    <p className="cx-no-results">No matching columns found.</p>
                  )}
                </div>
              </>
            )}
          </section>
        </>
      ) : (
        <>
          <header className="cx-report-toolbar">
            <div className="cx-report-heading">
              <button className="cx-back" onClick={editFilters}>←</button>
              <div>
                <h2>Custom Report</h2>
                <p>Home <span>›</span> Student <span>›</span> Custom Report</p>
              </div>
            </div>

            <div className="cx-actions">
              <div className="cx-orientation">
                <button
                  className={orientation === "portrait" ? "active" : ""}
                  onClick={() => setOrientation("portrait")}
                >Portrait</button>
                <button
                  className={orientation === "landscape" ? "active" : ""}
                  onClick={() => setOrientation("landscape")}
                >Landscape</button>
              </div>
              <button className="cx-action-button" onClick={printReport}>
                <span>▣</span> Print
              </button>
              <button className="cx-action-button" onClick={exportExcel}>
                <span>↓</span> Export Excel
              </button>
              <button className="cx-edit" onClick={editFilters}>← Edit filters</button>
            </div>
          </header>

          <section className={`cx-report-paper ${orientation}`}>
            <div className="cx-report-topline">
              <span>OFFICIAL SCHOOL DOCUMENT</span>
              <span>SESSION {SCHOOL.session}</span>
            </div>

            <div className="cx-school-header">
              <div className="cx-logo-frame">
                <img
                  src={LOGO}
                  alt="Miss Jessi school logo"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.parentElement.classList.add("logo-error");
                  }}
                />
                <span className="cx-logo-fallback">MJ</span>
              </div>

              <div className="cx-school-details">
                <div className="cx-school-kicker">WELCOME TO</div>
                <h1>{SCHOOL.name}</h1>
                <h2>{SCHOOL.schoolName}</h2>
                <p>{SCHOOL.address}</p>
                <div className="cx-contact-line">
                  <span>{SCHOOL.email}</span>
                  <span>{SCHOOL.phone}</span>
                </div>
                <div className="cx-contact-line">
                  <span>Reg No: {SCHOOL.registration}</span>
                  <span>Session: {SCHOOL.session}</span>
                </div>
              </div>
            </div>

            <div className="cx-report-heading-band">
              <div>
                <span>STUDENT MANAGEMENT</span>
                <h2>Custom Report</h2>
                <p>Student information and admission details</p>
              </div>
              <div className="cx-report-badge">
                <span>REPORT TYPE</span>
                <strong>Custom</strong>
              </div>
            </div>

            <div className="cx-summary-grid">
              <div className="cx-summary-item">
                <span>CLASS</span>
                <strong>{classFilter}</strong>
              </div>
              <div className="cx-summary-item">
                <span>STREAM</span>
                <strong>{streamFilter}</strong>
              </div>
              <div className="cx-summary-item">
                <span>ADMISSION</span>
                <strong>{admissionFilter}</strong>
              </div>
              <div className="cx-summary-item">
                <span>SECTION</span>
                <strong>{sections.join(", ")}</strong>
              </div>
              <div className="cx-summary-item">
                <span>TOTAL STUDENTS</span>
                <strong>{filteredStudents.length}</strong>
              </div>
            </div>

            <div className="cx-table-heading">
              <div>
                <h3>Student Records</h3>
                <p>Sorted by {COLUMNS.find((c) => c.key === sortBy)?.label}</p>
              </div>
              <span>{reportColumns.length} selected fields</span>
            </div>

            <div className="cx-table-container">
              <table className="cx-report-table">
                <thead>
                  <tr>
                    {reportColumns.map((column) => (
                      <th key={column.key}>{column.label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.length ? (
                    filteredStudents.map((student, index) => (
                      <tr key={student.srNo}>
                        {reportColumns.map((column) => (
                          <td key={column.key}>
                            {column.key === "srNo"
                              ? index + 1
                              : student[column.key] ?? "—"}
                          </td>
                        ))}
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={reportColumns.length} className="cx-no-data">
                        No student records found for these filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="cx-report-bottom">
              <div>
                <strong>{SCHOOL.name}</strong>
                <span>Computer generated report</span>
              </div>
              <div>
                <span>Session {SCHOOL.session}</span>
                <strong>Authorized Signature</strong>
              </div>
            </div>
          </section>
        </>
      )}
    </main>
  );
}
