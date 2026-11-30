
import React, { useEffect, useMemo, useState } from "react";
import "./Rtemanagement.css";

const initialGroups = [
  {
    id: 1,
    className: "5",
    stream: "Secondary",
    section: "A",
    students: [
      {
        id: 101,
        srNo: "9999",
        rollNo: "11",
        name: "Anjana",
        gender: "Female",
        dob: "6/7/2023",
        fatherName: "shiv",
        fatherContact: "9876543210",
        motherName: "p",
        motherContact: "N/A",
        admissionNo: "1001",
        contact: "9876543210",
        category: "RTE",
      },
    ],
  },
  {
    id: 2,
    className: "5",
    stream: "Secondary",
    section: "B",
    students: [
      {
        id: 102,
        srNo: "01",
        rollNo: "N/A",
        name: "SAKIL SK",
        gender: "Male",
        dob: "5/7/2026",
        fatherName: "SACHIB SK",
        fatherContact: "123456",
        motherName: "DFFGHJGJ",
        motherContact: "35355365",
        admissionNo: "1002",
        contact: "123456",
        category: "RTE",
      },
    ],
  },
];

const Rtemanagement = () => {
  const [groups] = useState(initialGroups);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [showDetailedView, setShowDetailedView] = useState(false);

  const allStudents = useMemo(
    () => groups.flatMap((group) => group.students),
    [groups]
  );

  const totalStudents = allStudents.length;

  // CLOSE DRAWER USING ESCAPE KEY
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setShowDetailedView(false);
        setSelectedGroup(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // BACK BUTTON
  const handleBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    }
  };

  // PRINT
  const handlePrint = () => {
    window.print();
  };

  // DOWNLOAD EXCEL FILE
  const downloadExcel = (headers, rows, filename) => {
    const tableRows = [
      headers,
      ...rows,
    ]
      .map(
        (row, index) => `
          <tr>
            ${row
              .map((cell) =>
                index === 0
                  ? `<th>${String(cell ?? "")}</th>`
                  : `<td>${String(cell ?? "")}</td>`
              )
              .join("")}
          </tr>
        `
      )
      .join("");

    const excelContent = `
      <html>
        <head>
          <meta charset="UTF-8" />
          <style>
            table {
              border-collapse: collapse;
              width: 100%;
              font-family: Arial, sans-serif;
            }
            th {
              background: #3478F6;
              color: white;
              font-weight: bold;
            }
            th, td {
              border: 1px solid #cccccc;
              padding: 10px;
              text-align: left;
            }
          </style>
        </head>
        <body>
          <table>${tableRows}</table>
        </body>
      </html>
    `;

    const blob = new Blob(["\uFEFF", excelContent], {
      type: "application/vnd.ms-excel;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  // DOWNLOAD MAIN REPORT
  const handleDownloadExcel = () => {
    const headers = [
      "S.No",
      "Class",
      "Stream",
      "Section",
      "Total Students",
    ];

    const rows = groups.map((group, index) => [
      index + 1,
      group.className,
      group.stream,
      group.section,
      group.students.length,
    ]);

    rows.push(["", "", "", "Total Student", totalStudents]);

    downloadExcel(headers, rows, "RTE-Student-Report.xls");
  };

  // DOWNLOAD DETAILED REPORT
  const handleDetailedExport = () => {
    const headers = [
      "SR NO.",
      "ROLL NO.",
      "NAME",
      "GENDER",
      "DOB",
      "FATHER NAME",
      "FATHER CONTACT",
      "MOTHER NAME",
      "MOTHER CONTACT",
      "CLASS",
      "STREAM",
      "SECTION",
    ];

    const rows = groups.flatMap((group) =>
      group.students.map((student) => [
        student.srNo,
        student.rollNo,
        student.name,
        student.gender,
        student.dob,
        student.fatherName,
        student.fatherContact,
        student.motherName,
        student.motherContact,
        group.className,
        group.stream,
        group.section,
      ])
    );

    downloadExcel(
      headers,
      rows,
      "RTE-Detailed-Student-Report.xls"
    );
  };

  // OPEN STUDENT POPUP
  const handleViewStudents = (group) => {
    setSelectedGroup(group);
  };

  // CLOSE STUDENT POPUP
  const closeStudentDetails = () => {
    setSelectedGroup(null);
  };

  // OPEN / CLOSE DETAILED SIDE DRAWER
  const toggleDetailedView = () => {
    setShowDetailedView((prev) => !prev);
  };

  return (
    <div className="rteManagement">

      {/* ================= MAIN HEADER ================= */}

      <div className="rteManagement__header">

        <div className="rteManagement__headerLeft">

          <button
            type="button"
            className="rteManagement__backBtn"
            onClick={handleBack}
            aria-label="Go back"
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M19 12H5M12 19L5 12L12 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="rteManagement__headingContent">
            <h2>RTE Student</h2>
          </div>

        </div>

        <div className="rteManagement__headerActions">

          {/* PRINT */}

          <button
            type="button"
            className="rteManagement__actionBtn rteManagement__printBtn"
            onClick={handlePrint}
            title="Print Report"
            aria-label="Print report"
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M7 8V3H17V8M7 17H5C3.9 17 3 16.1 3 15V10C3 8.9 3.9 8 5 8H19C20.1 8 21 8.9 21 10V15C21 16.1 20.1 17 19 17H17M7 14H17V21H7V14Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M17 11H17.01"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </button>

          {/* DOWNLOAD EXCEL */}

          <button
            type="button"
            className="rteManagement__actionBtn"
            onClick={handleDownloadExcel}
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M12 3V15M7 10L12 15L17 10M4 19H20"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Download Excel</span>
          </button>

          {/* SHOW DETAILED VIEW */}

          <button
            type="button"
            className={`rteManagement__actionBtn ${
              showDetailedView ? "rteManagement__activeBtn" : ""
            }`}
            onClick={toggleDetailedView}
            aria-expanded={showDetailedView}
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M4 5H20M4 12H20M4 19H20M8 5V19M16 5V19"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>

            <span>
              {showDetailedView
                ? "Hide Detailed View"
                : "Show All Detailed View"}
            </span>
          </button>

        </div>
      </div>

      {/* ================= MAIN TABLE ================= */}

      <div className="rteManagement__content">

        <div className="rteManagement__tableWrapper">

          <table className="rteManagement__table">

            <thead>
              <tr>
                <th>#</th>
                <th>CLASS</th>
                <th>STREAM</th>
                <th>SECTION</th>
                <th>TOTAL STUDENTS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {groups.map((group, index) => (
                <tr key={group.id}>
                  <td>{index + 1}</td>
                  <td>{group.className}</td>
                  <td>{group.stream}</td>
                  <td>{group.section}</td>
                  <td>{group.students.length}</td>

                  <td>
                    <button
                      type="button"
                      className="rteManagement__viewBtn"
                      onClick={() => handleViewStudents(group)}
                      title={`View section ${group.section}`}
                      aria-label={`View students in section ${group.section}`}
                    >
                      <svg viewBox="0 0 24 24" fill="none">
                        <path
                          d="M2 12C2 12 5.5 5 12 5C18.5 5 22 12 22 12C22 12 18.5 19 12 19C5.5 19 2 12 2 12Z"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r="3"
                          stroke="currentColor"
                          strokeWidth="1.8"
                        />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}

              <tr className="rteManagement__totalRow">
                <td colSpan="4">
                  <span>Total Student</span>
                </td>
                <td>{totalStudents}</td>
                <td></td>
              </tr>
            </tbody>

          </table>
        </div>

      </div>

      {/* =====================================================
          RIGHT SIDE DETAILED VIEW DRAWER
      ===================================================== */}

      <div
        className={`rteManagement__drawerOverlay ${
          showDetailedView ? "rteManagement__drawerOverlay--open" : ""
        }`}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) {
            setShowDetailedView(false);
          }
        }}
        aria-hidden={!showDetailedView}
      >

        <aside
          className={`rteManagement__drawer ${
            showDetailedView ? "rteManagement__drawer--open" : ""
          }`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="rteDetailedTitle"
          aria-hidden={!showDetailedView}
          inert={!showDetailedView}
        >

          {/* DRAWER HEADER */}

          <div className="rteManagement__drawerHeader">

            <div className="rteManagement__drawerTitle">
              <h2 id="rteDetailedTitle">
                RTE Student Detailed View
              </h2>
              <span>
                Total Students: {totalStudents}
              </span>
            </div>

            <div className="rteManagement__drawerActions">

              <button
                type="button"
                className="rteManagement__actionBtn rteManagement__drawerPrint"
                onClick={handlePrint}
                title="Print Detailed Report"
                aria-label="Print detailed report"
              >
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M7 8V3H17V8M7 17H5C3.9 17 3 16.1 3 15V10C3 8.9 3.9 8 5 8H19C20.1 8 21 8.9 21 10V15C21 16.1 20.1 17 19 17H17M7 14H17V21H7V14Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <button
                type="button"
                className="rteManagement__actionBtn"
                onClick={handleDetailedExport}
              >
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 3V15M7 10L12 15L17 10M4 19H20"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Download Excel</span>
              </button>

              <button
                type="button"
                className="rteManagement__drawerClose"
                onClick={() => setShowDetailedView(false)}
                aria-label="Close detailed view"
                title="Close"
              >
                ×
              </button>

            </div>
          </div>

          {/* DRAWER TABLE */}

          <div className="rteManagement__drawerContent">

            <div className="rteManagement__detailTableWrapper">

              <table className="rteManagement__detailTable">

                <thead>
                  <tr>
                    <th>#</th>
                    <th>SR NO.</th>
                    <th>ROLL NO.</th>
                    <th>NAME</th>
                    <th>GENDER</th>
                    <th>DOB</th>
                    <th>FATHER NAME</th>
                    <th>FATHER CONTACT</th>
                    <th>MOTHER NAME</th>
                    <th>MOTHER CONTACT</th>
                  </tr>
                </thead>

                <tbody>
                  {allStudents.length > 0 ? (
                    allStudents.map((student, index) => (
                      <tr key={student.id}>
                        <td>{index + 1}</td>
                        <td>{student.srNo}</td>
                        <td>{student.rollNo}</td>
                        <td>{student.name}</td>
                        <td>{student.gender}</td>
                        <td>{student.dob}</td>
                        <td>{student.fatherName}</td>
                        <td>{student.fatherContact}</td>
                        <td>{student.motherName}</td>
                        <td>{student.motherContact}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="10" className="rteManagement__empty">
                        No student records found.
                      </td>
                    </tr>
                  )}
                </tbody>

              </table>

            </div>

          </div>

        </aside>
      </div>

      {/* ================= EYE BUTTON POPUP ================= */}

      {selectedGroup && (
        <div
          className="rteManagement__studentOverlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeStudentDetails();
            }
          }}
        >

          <div
            className="rteManagement__studentModal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="rteStudentModalTitle"
          >

            <div className="rteManagement__modalHeader">

              <div>
                <h3 id="rteStudentModalTitle">
                  RTE Student Details
                </h3>
                <p>
                  Class {selectedGroup.className} ·{" "}
                  {selectedGroup.stream} · Section{" "}
                  {selectedGroup.section}
                </p>
              </div>

              <button
                type="button"
                onClick={closeStudentDetails}
                className="rteManagement__modalClose"
                aria-label="Close popup"
              >
                ×
              </button>

            </div>

            <div className="rteManagement__studentCount">

              <div>
                <span>Total Students</span>
                <strong>{selectedGroup.students.length}</strong>
              </div>

              <div>
                <span>Class</span>
                <strong>{selectedGroup.className}</strong>
              </div>

              <div>
                <span>Section</span>
                <strong>{selectedGroup.section}</strong>
              </div>

            </div>

            <div className="rteManagement__modalTableWrapper">

              <table className="rteManagement__modalTable">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>SR NO.</th>
                    <th>ROLL NO.</th>
                    <th>STUDENT NAME</th>
                    <th>FATHER NAME</th>
                    <th>CONTACT</th>
                  </tr>
                </thead>

                <tbody>
                  {selectedGroup.students.map((student, index) => (
                    <tr key={student.id}>
                      <td>{index + 1}</td>
                      <td>{student.srNo}</td>
                      <td>{student.rollNo}</td>
                      <td>{student.name}</td>
                      <td>{student.fatherName}</td>
                      <td>{student.fatherContact}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

            </div>

            <div className="rteManagement__modalFooter">
              <button
                type="button"
                onClick={closeStudentDetails}
                className="rteManagement__closeBtn"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Rtemanagement;
