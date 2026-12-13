
import React, { useMemo, useState } from "react";
import "./Librarycard.css";

const studentsData = [
  {
    id: "LIB-2026-001",
    name: "Aarav Sharma",
    roll: "01",
    admission: "ADM-2024-001",
    class: "5",
    section: "Primary",
    group: "A",
    father: "Rajesh Sharma",
    phone: "9876543210",
    blood: "O+",
    issueDate: "12 Dec 2026",
    expiryDate: "31 Mar 2027",
    color: "blue",
  },
  {
    id: "LIB-2026-002",
    name: "Ananya Das",
    roll: "02",
    admission: "ADM-2024-002",
    class: "5",
    section: "Primary",
    group: "A",
    father: "Sanjay Das",
    phone: "9876543211",
    blood: "B+",
    issueDate: "12 Dec 2026",
    expiryDate: "31 Mar 2027",
    color: "pink",
  },
  {
    id: "LIB-2026-003",
    name: "Rohan Patel",
    roll: "03",
    admission: "ADM-2024-003",
    class: "5",
    section: "Primary",
    group: "A",
    father: "Amit Patel",
    phone: "9876543212",
    blood: "A+",
    issueDate: "12 Dec 2026",
    expiryDate: "31 Mar 2027",
    color: "green",
  },
  {
    id: "LIB-2026-004",
    name: "Priya Mishra",
    roll: "04",
    admission: "ADM-2024-004",
    class: "5",
    section: "Primary",
    group: "B",
    father: "Ramesh Mishra",
    phone: "9876543213",
    blood: "AB+",
    issueDate: "12 Dec 2026",
    expiryDate: "31 Mar 2027",
    color: "purple",
  },
  {
    id: "LIB-2026-005",
    name: "Aditya Kumar",
    roll: "05",
    admission: "ADM-2024-005",
    class: "5",
    section: "Primary",
    group: "B",
    father: "Sunil Kumar",
    phone: "9876543214",
    blood: "O-",
    issueDate: "12 Dec 2026",
    expiryDate: "31 Mar 2027",
    color: "orange",
  },
  {
    id: "LIB-2026-006",
    name: "Sneha Rout",
    roll: "06",
    admission: "ADM-2024-006",
    class: "5",
    section: "Primary",
    group: "B",
    father: "Prakash Rout",
    phone: "9876543215",
    blood: "B-",
    issueDate: "12 Dec 2026",
    expiryDate: "31 Mar 2027",
    color: "pink",
  },
  {
    id: "LIB-2026-007",
    name: "Arjun Singh",
    roll: "07",
    admission: "ADM-2024-007",
    class: "5",
    section: "Primary",
    group: "C",
    father: "Vikram Singh",
    phone: "9876543216",
    blood: "A-",
    issueDate: "12 Dec 2026",
    expiryDate: "31 Mar 2027",
    color: "blue",
  },
  {
    id: "LIB-2026-008",
    name: "Diya Mohanty",
    roll: "08",
    admission: "ADM-2024-008",
    class: "5",
    section: "Primary",
    group: "C",
    father: "Debashis Mohanty",
    phone: "9876543217",
    blood: "O+",
    issueDate: "12 Dec 2026",
    expiryDate: "31 Mar 2027",
    color: "green",
  },
  {
    id: "LIB-2026-009",
    name: "Kabir Das",
    roll: "09",
    admission: "ADM-2024-009",
    class: "5",
    section: "Primary",
    group: "D",
    father: "Manoj Das",
    phone: "9876543218",
    blood: "B+",
    issueDate: "12 Dec 2026",
    expiryDate: "31 Mar 2027",
    color: "purple",
  },
  {
    id: "LIB-2026-010",
    name: "Ishita Sahoo",
    roll: "10",
    admission: "ADM-2024-010",
    class: "5",
    section: "Primary",
    group: "D",
    father: "Bikash Sahoo",
    phone: "9876543219",
    blood: "AB-",
    issueDate: "12 Dec 2026",
    expiryDate: "31 Mar 2027",
    color: "orange",
  },
];

const Icon = ({ name, size = 18 }) => {
  const paths = {
    back: <><path d="m15 18-6-6 6-6" /><path d="M20 12H9" /></>,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" /></>,
    print: <><path d="M6 9V2h12v7" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><path d="M6 14h12v8H6z" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M5 21a7 7 0 0 1 14 0" /></>,
    calendar: <><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
    phone: <><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7l.5 2.8a2 2 0 0 1-.6 1.7L8.1 11a16 16 0 0 0 4.9 4.9l1.8-1.9a2 2 0 0 1 1.7-.6l2.8.5a2 2 0 0 1 1.7 2Z" /></>,
    check: <><path d="m5 12 4 4L19 6" /></>,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    filter: <><path d="M4 7h16M7 12h10m-7 5h4" /></>,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
};

const Librarycard = () => {
  const [classValue, setClassValue] = useState("5");
  const [section, setSection] = useState("Primary");
  const [group, setGroup] = useState("");
  const [students, setStudents] = useState(null);
  const [search, setSearch] = useState("");
  const [showNotice, setShowNotice] = useState(false);

  const filteredStudents = useMemo(() => {
    if (!students) return [];

    return students.filter((student) => {
      const term = search.trim().toLowerCase();

      return (
        student.name.toLowerCase().includes(term) ||
        student.id.toLowerCase().includes(term) ||
        student.roll.includes(term) ||
        student.admission.toLowerCase().includes(term)
      );
    });
  }, [students, search]);

  const handleGet = () => {
    const result = studentsData.filter(
      (student) =>
        student.class === classValue &&
        student.section === section &&
        (!group || student.group === group)
    );

    setStudents(result);
    setSearch("");
    setShowNotice(true);

    window.setTimeout(() => setShowNotice(false), 2500);
  };

  const handlePrint = () => {
    if (!filteredStudents.length) return;
    window.print();
  };

  const handleReset = () => {
    setClassValue("5");
    setSection("Primary");
    setGroup("");
    setStudents(null);
    setSearch("");
    setShowNotice(false);
  };

  return (
    <div className="librarycard-page">
      {/* Page Header */}
      <header className="librarycard-header">
        <button
          type="button"
          className="librarycard-back"
          onClick={() => window.history.back()}
          aria-label="Go back"
        >
          <Icon name="back" size={22} />
        </button>

        <div className="librarycard-heading">
          <h1>Library Card</h1>
          <div className="librarycard-breadcrumb">
            <span>Home</span>
            <span className="librarycard-breadcrumb-separator">›</span>
            <span>Library</span>
            <span className="librarycard-breadcrumb-separator">›</span>
            <strong>Library Card</strong>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="librarycard-main">
        {/* Filter Section */}
        <section className="librarycard-filter-panel">
          <div className="librarycard-filter-fields">
            <div className="librarycard-field">
              <label htmlFor="librarycard-class">Class</label>
              <select
                id="librarycard-class"
                value={classValue}
                onChange={(e) => setClassValue(e.target.value)}
              >
                {Array.from({ length: 12 }, (_, i) => String(i + 1)).map(
                  (value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  )
                )}
              </select>
            </div>

            <div className="librarycard-field">
              <label htmlFor="librarycard-section">Section</label>
              <select
                id="librarycard-section"
                value={section}
                onChange={(e) => setSection(e.target.value)}
              >
                <option value="Primary">Primary</option>
                <option value="Secondary">Secondary</option>
                <option value="Senior Secondary">Senior Secondary</option>
              </select>
            </div>

            <div className="librarycard-field librarycard-group-field">
              <label htmlFor="librarycard-group">Group</label>
              <select
                id="librarycard-group"
                value={group}
                onChange={(e) => setGroup(e.target.value)}
              >
                <option value="">Select</option>
                {["A", "B", "C", "D"].map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              className="librarycard-get-btn"
              onClick={handleGet}
            >
              Get
            </button>

            <button
              type="button"
              className="librarycard-reset-btn"
              onClick={handleReset}
              title="Reset filters"
              aria-label="Reset filters"
            >
              <Icon name="filter" size={17} />
              Reset
            </button>
          </div>

          <button
            type="button"
            className="librarycard-print-btn"
            onClick={handlePrint}
            disabled={!filteredStudents.length}
          >
            <Icon name="print" size={17} />
            <span>Print Cards</span>
          </button>
        </section>

        {/* Result Section */}
        {students !== null ? (
          <section className="librarycard-results">
            <div className="librarycard-results-heading">
              <div>
                <span className="librarycard-eyebrow">STUDENT DIRECTORY</span>
                <h2>Generated Library Cards</h2>
                <p>
                  Class {classValue} · {section}
                  {group ? ` · Group ${group}` : " · All Groups"}
                </p>
              </div>

              <div className="librarycard-count">
                <strong>{filteredStudents.length}</strong>
                <span>Cards found</span>
              </div>
            </div>

            {students.length > 0 && (
              <div className="librarycard-search-row">
                <div className="librarycard-search">
                  <Icon name="search" size={18} />
                  <input
                    type="search"
                    placeholder="Search student, roll number or library ID..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      aria-label="Clear search"
                    >
                      <Icon name="close" size={16} />
                    </button>
                  )}
                </div>
                <span className="librarycard-search-hint">
                  Showing {filteredStudents.length} of {students.length}
                </span>
              </div>
            )}

            {filteredStudents.length > 0 ? (
              <div className="librarycard-grid">
                {filteredStudents.map((student) => (
                  <article
                    className="librarycard-card"
                    key={student.id}
                  >
                    <div className={`librarycard-card-top ${student.color}`}>
                      <div className="librarycard-school-icon">
                        <Icon name="book" size={23} />
                      </div>
                      <div className="librarycard-school-name">
                        <strong>DEMO PUBLIC SCHOOL</strong>
                        <span>Knowledge • Discipline • Excellence</span>
                      </div>
                      <div className="librarycard-card-tag">LIBRARY</div>
                    </div>

                    <div className="librarycard-card-body">
                      <div className="librarycard-card-title">
                        <span>STUDENT LIBRARY CARD</span>
                        <span className="librarycard-active">
                          <i />
                          Active
                        </span>
                      </div>

                      <div className="librarycard-student-info">
                        <div className={`librarycard-avatar ${student.color}`}>
                          {student.name
                            .split(" ")
                            .map((part) => part[0])
                            .join("")
                            .slice(0, 2)}
                        </div>

                        <div className="librarycard-student-name">
                          <h3>{student.name}</h3>
                          <span>{student.id}</span>
                        </div>
                      </div>

                      <div className="librarycard-details">
                        <div>
                          <span>Admission No.</span>
                          <strong>{student.admission}</strong>
                        </div>
                        <div>
                          <span>Roll Number</span>
                          <strong>{student.roll}</strong>
                        </div>
                        <div>
                          <span>Class / Section</span>
                          <strong>
                            {student.class} / {student.section}
                          </strong>
                        </div>
                        <div>
                          <span>Group</span>
                          <strong>{student.group}</strong>
                        </div>
                        <div>
                          <span>Father's Name</span>
                          <strong>{student.father}</strong>
                        </div>
                        <div>
                          <span>Blood Group</span>
                          <strong>{student.blood}</strong>
                        </div>
                      </div>

                      <div className="librarycard-contact">
                        <Icon name="phone" size={14} />
                        {student.phone}
                      </div>

                      <div className="librarycard-dates">
                        <div>
                          <span>ISSUE DATE</span>
                          <strong>{student.issueDate}</strong>
                        </div>
                        <div>
                          <span>VALID UNTIL</span>
                          <strong>{student.expiryDate}</strong>
                        </div>
                      </div>

                      <div className="librarycard-barcode">
                        <div className="librarycard-barcode-lines" />
                        <span>{student.id}</span>
                      </div>
                    </div>

                    <div className="librarycard-card-footer">
                      <span>Property of Demo Public School Library</span>
                      <span>Authorized Card</span>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="librarycard-empty">
                <div className="librarycard-empty-icon">
                  <Icon name="book" size={32} />
                </div>
                <h3>{students.length ? "No matching students" : "No records found"}</h3>
                <p>
                  {students.length
                    ? "Try searching with a different student name or ID."
                    : "No student library cards are available for these filters."}
                </p>
                <button type="button" onClick={handleReset}>
                  Reset Filters
                </button>
              </div>
            )}
          </section>
        ) : (
          <section className="librarycard-initial-state">
            <div className="librarycard-empty-icon">
              <Icon name="book" size={34} />
            </div>
            <h2>Student Library Cards</h2>
            <p>
              Select a class, section and group above, then click{" "}
              <strong>Get</strong> to generate library cards.
            </p>
            <div className="librarycard-initial-hint">
              <span><Icon name="check" size={15} /></span>
              Quick card generation
              <span className="librarycard-hint-dot">•</span>
              Print-ready format
            </div>
          </section>
        )}

        {showNotice && students?.length > 0 && (
          <div className="librarycard-toast">
            <Icon name="check" size={18} />
            Library cards generated successfully!
          </div>
        )}
      </main>
    </div>
  );
};

export default Librarycard;
