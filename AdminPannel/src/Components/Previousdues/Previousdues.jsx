
import React, { useMemo, useState } from "react";
import "./Previousdues.css";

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
  },
];

export default function Previousdues({
  students = DEFAULT_STUDENTS,
  previousDues = [],
}) {
  const studentList = Array.isArray(students) ? students : [];
  const dueRecords = Array.isArray(previousDues) ? previousDues : [];

  const [filters, setFilters] = useState({
    classNo: studentList[0]?.classNo
      ? String(studentList[0].classNo)
      : "",
    stream: "",
    section: "",
  });

  const [appliedFilters, setAppliedFilters] = useState({
    classNo: studentList[0]?.classNo
      ? String(studentList[0].classNo)
      : "",
    stream: "",
    section: "",
  });

  const [perPage, setPerPage] = useState(20);
  const [page, setPage] = useState(1);

  // Unique filter options from the student list.
  const classes = useMemo(
    () =>
      [...new Set(
        studentList
          .map((student) => String(student.classNo ?? ""))
          .filter(Boolean)
      )].sort((a, b) => Number(a) - Number(b)),
    [studentList]
  );

  const streams = useMemo(
    () =>
      [...new Set(
        studentList
          .map((student) => student.stream ?? student.streamName ?? "")
          .filter(Boolean)
      )],
    [studentList]
  );

  const sections = useMemo(
    () =>
      [...new Set(
        studentList
          .filter(
            (student) =>
              !filters.classNo ||
              String(student.classNo) === filters.classNo
          )
          .filter(
            (student) =>
              !filters.stream ||
              (student.stream ?? student.streamName) === filters.stream
          )
          .map((student) => String(student.section ?? ""))
          .filter(Boolean)
      )].sort(),
    [studentList, filters.classNo, filters.stream]
  );

  // Match previous due records with their students.
  const studentsWithDues = useMemo(() => {
    return studentList
      .map((student) => {
        const record = dueRecords.find(
          (due) =>
            String(due.studentId ?? due.id) === String(student.id)
        );

        const dueData =
          record ||
          student.previousDues ||
          student.previousDue ||
          null;

        if (!dueData) return null;

        const dueAmount =
          typeof dueData === "number"
            ? dueData
            : Number(
                dueData.previousDueAmount ??
                dueData.previousDue ??
                dueData.amount ??
                dueData.dueAmount ??
                0
              );

        if (!Number.isFinite(dueAmount) || dueAmount <= 0) {
          return null;
        }

        return {
          ...student,
          dueAmount,
          dueDate:
            typeof dueData === "object"
              ? dueData.dueDate ?? dueData.date ?? "-"
              : "-",
          feeType:
            typeof dueData === "object"
              ? dueData.feeType ?? "School Fees"
              : "School Fees",
          remark:
            typeof dueData === "object"
              ? dueData.remark ?? student.remark ?? "-"
              : student.remark || "-",
        };
      })
      .filter(Boolean);
  }, [studentList, dueRecords]);

  // Apply filters after clicking Get.
  const filteredStudents = useMemo(() => {
    return studentsWithDues.filter((student) => {
      const matchesClass =
        !appliedFilters.classNo ||
        String(student.classNo) === appliedFilters.classNo;

      const matchesStream =
        !appliedFilters.stream ||
        (student.stream ?? student.streamName) ===
          appliedFilters.stream;

      const matchesSection =
        !appliedFilters.section ||
        String(student.section) === appliedFilters.section;

      return matchesClass && matchesStream && matchesSection;
    });
  }, [studentsWithDues, appliedFilters]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStudents.length / perPage)
  );

  const currentPage = Math.min(page, totalPages);

  const visibleStudents = filteredStudents.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  const totalDue = filteredStudents.reduce(
    (sum, student) => sum + student.dueAmount,
    0
  );

  const money = (amount) =>
    `₹ ${Number(amount || 0).toLocaleString("en-IN")}`;

  const handleFilterChange = (key, value) => {
    setFilters((previous) => ({
      ...previous,
      [key]: value,
      ...(key === "classNo" ? { section: "" } : {}),
      ...(key === "stream" ? { section: "" } : {}),
    }));
  };

  const handleGet = () => {
    setAppliedFilters({ ...filters });
    setPage(1);
  };

  const handleReset = () => {
    const reset = {
      classNo: "",
      stream: "",
      section: "",
    };

    setFilters(reset);
    setAppliedFilters(reset);
    setPage(1);
  };

  // Export currently filtered records to Excel-compatible CSV.
  const handleExcel = () => {
    const headers = [
      "Sr. No.",
      "Scholar No.",
      "Student Name",
      "Father Name",
      "Contact",
      "Class",
      "Section",
      "Stream",
      "Fee Type",
      "Previous Due",
      "Due Date",
      "Remark",
    ];

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const rows = filteredStudents.map((student, index) => [
      index + 1,
      student.scholarNo,
      student.name,
      student.fatherName,
      student.contact,
      student.classNo,
      student.section,
      student.stream ?? student.streamName ?? "",
      student.feeType,
      student.dueAmount,
      student.dueDate,
      student.remark,
    ]);

    const csv = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
      "",
      escapeCSV("Total Previous Due"),
      escapeCSV(totalDue),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Previous_Dues_Report.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="previous-dues-page">

      {/* TOP TOOLBAR */}
      <div className="previous-dues-toolbar">

        <div className="previous-dues-filters">

          {/* CLASS */}
          <select
            value={filters.classNo}
            onChange={(e) =>
              handleFilterChange("classNo", e.target.value)
            }
            aria-label="Select class"
          >
            <option value="">Select Class</option>
            {classes.map((classNo) => (
              <option key={classNo} value={classNo}>
                {classNo}
              </option>
            ))}
          </select>

          {/* STREAM */}
          <select
            value={filters.stream}
            onChange={(e) =>
              handleFilterChange("stream", e.target.value)
            }
            aria-label="Select stream"
          >
            <option value="">Select Stream</option>
            {streams.map((stream) => (
              <option key={stream} value={stream}>
                {stream}
              </option>
            ))}
          </select>

          {/* SECTION */}
          <select
            value={filters.section}
            onChange={(e) =>
              handleFilterChange("section", e.target.value)
            }
            aria-label="Select section"
          >
            <option value="">Select Section *</option>
            {sections.map((section) => (
              <option key={section} value={section}>
                {section}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="previous-dues-get-btn"
            onClick={handleGet}
          >
            Get
          </button>

          <button
            type="button"
            className="previous-dues-reset-btn"
            onClick={handleReset}
          >
            Reset
          </button>

        </div>

        {/* EXPORT BUTTONS */}
        <div className="previous-dues-export">

          <button
            type="button"
            onClick={handlePrint}
            title="Print report"
            aria-label="Print report"
          >
            <span>▣</span>
            <span className="export-label">Print</span>
          </button>

          <button
            type="button"
            onClick={handleExcel}
            title="Export Excel"
            aria-label="Export Excel"
          >
            <span>▦</span>
            <span className="export-label">Excel</span>
          </button>

        </div>

      </div>

      {/* PAGINATION */}
      <div className="previous-dues-pagination">

        <select
          value={perPage}
          onChange={(e) => {
            setPerPage(Number(e.target.value));
            setPage(1);
          }}
          aria-label="Records per page"
        >
          <option value={20}>20 Per Page</option>
          <option value={50}>50 Per Page</option>
          <option value={100}>100 Per Page</option>
        </select>

        <button
          type="button"
          onClick={() => setPage(1)}
          disabled={currentPage === 1}
          aria-label="First page"
        >
          «
        </button>

        <span>
          {filteredStudents.length
            ? `${(currentPage - 1) * perPage + 1} - ${Math.min(
                currentPage * perPage,
                filteredStudents.length
              )}`
            : "0 - 0"}
        </span>

        <button
          type="button"
          onClick={() =>
            setPage((previous) =>
              Math.min(previous + 1, totalPages)
            )
          }
          disabled={currentPage >= totalPages}
          aria-label="Next page"
        >
          »
        </button>

      </div>

      {/* DATA TABLE */}
      {visibleStudents.length > 0 ? (

        <div className="previous-dues-results">

          <div className="previous-dues-summary">
            <div>
              <h3>Previous Dues Report</h3>
              <p>Total Students: {filteredStudents.length}</p>
            </div>

            <div className="previous-dues-total">
              <span>Total Previous Due</span>
              <strong>{money(totalDue)}</strong>
            </div>
          </div>

          <div className="previous-dues-table-wrapper">
            <table className="previous-dues-table">

              <thead>
                <tr>
                  <th>SR. NO.</th>
                  <th>SCHOLAR NO.</th>
                  <th>NAME</th>
                  <th>FATHER NAME</th>
                  <th>CONTACT</th>
                  <th>CLASS</th>
                  <th>SECTION</th>
                  <th>STREAM</th>
                  <th>FEE TYPE</th>
                  <th>PREVIOUS DUE</th>
                  <th>DUE DATE</th>
                  <th>REMARK</th>
                </tr>
              </thead>

              <tbody>
                {visibleStudents.map((student, index) => (
                  <tr key={student.id}>
                    <td>
                      {(currentPage - 1) * perPage + index + 1}
                    </td>
                    <td>{student.scholarNo || "-"}</td>
                    <td className="previous-dues-student-name">
                      {student.name || "-"}
                    </td>
                    <td>{student.fatherName || "-"}</td>
                    <td>{student.contact || "-"}</td>
                    <td>{student.classNo || "-"}</td>
                    <td>{student.section || "-"}</td>
                    <td>
                      {student.stream ?? student.streamName ?? "-"}
                    </td>
                    <td>{student.feeType}</td>
                    <td className="previous-dues-amount">
                      {money(student.dueAmount)}
                    </td>
                    <td>{student.dueDate}</td>
                    <td>{student.remark}</td>
                  </tr>
                ))}
              </tbody>

              <tfoot>
                <tr>
                  <td colSpan="9" className="previous-dues-total-label">
                    Total
                  </td>
                  <td className="previous-dues-amount">
                    {money(totalDue)}
                  </td>
                  <td colSpan="2"></td>
                </tr>
              </tfoot>

            </table>
          </div>

          <div className="previous-dues-footer">
            Showing {visibleStudents.length} of{" "}
            {filteredStudents.length} students
          </div>

        </div>

      ) : (

        /* NO STUDENT FOUND */
        <div className="previous-dues-empty">

          <svg
            className="previous-dues-empty-image"
            viewBox="0 0 200 230"
            role="img"
            aria-label="No student found"
          >
            <ellipse cx="100" cy="218" rx="65" ry="7" fill="#edf0f2" />

            {/* Hair */}
            <path
              d="M76 68 C70 23 128 17 133 65 L133 105 L68 105 Z"
              fill="#191919"
            />

            {/* Face */}
            <ellipse cx="101" cy="72" rx="24" ry="31" fill="#f2ad91" />

            <path
              d="M77 61 Q65 104 72 124 L83 107 L84 68
              M125 59 Q140 103 132 126 L119 108 L120 66"
              fill="#191919"
            />

            <circle cx="92" cy="72" r="2" fill="#282020" />
            <circle cx="110" cy="72" r="2" fill="#282020" />

            <path
              d="M96 87 Q101 91 106 87"
              fill="none"
              stroke="#a54f48"
              strokeWidth="1.5"
            />

            {/* Neck */}
            <path
              d="M94 100 L94 115 L108 115 L108 100"
              fill="#eaa18a"
            />

            {/* Shirt */}
            <path
              d="M91 111 L78 117 L64 151 L81 159
              L86 143 L84 181 L121 181 L118 143
              L125 159 L141 151 L125 117 L109 111 Z"
              fill="#f59c28"
            />

            <rect x="97" y="125" width="10" height="13" rx="2" fill="#fff" />

            {/* Arms */}
            <path
              d="M67 123 L53 144 L65 166 L73 160 L68 145 L80 132"
              fill="#f2ad91"
            />

            <path
              d="M126 123 L139 151 L147 185 L138 190 L130 159 L119 137"
              fill="#f2ad91"
            />

            {/* Trousers */}
            <path
              d="M84 179 L119 179 L116 215 L101 215
              L99 183 L96 215 L81 215 Z"
              fill="#13972b"
            />

            {/* Shoes */}
            <path
              d="M81 214 L96 214 L95 223 L78 223 Q74 219 81 214"
              fill="#191919"
            />

            <path
              d="M103 214 L116 214 L123 222 L105 223 Q101 220 103 214"
              fill="#191919"
            />

            {/* Paper */}
            <path
              d="M35 113 L57 105 L71 142 L48 150 Z"
              fill="#e8e9eb"
            />

            {/* Bag */}
            <path
              d="M140 155 L171 155 L175 197 L146 197 Z"
              fill="#e96c9c"
            />

            <path
              d="M144 155 L169 155 L168 166 L145 166 Z"
              fill="#d94f86"
            />

            {/* Oops speech bubble */}
            <path
              d="M23 15 Q23 7 31 7 L163 7 Q171 7 171 15
              L171 46 Q171 54 163 54 L100 54 L81 68
              L87 54 L31 54 Q23 54 23 46 Z"
              fill="#e93d32"
            />

            <text
              x="97"
              y="27"
              textAnchor="middle"
              fill="white"
              fontSize="12"
              fontWeight="bold"
            >
              Oops!
            </text>

            <text
              x="97"
              y="42"
              textAnchor="middle"
              fill="white"
              fontSize="10"
              fontWeight="bold"
            >
              Data Not Found
            </text>
          </svg>

          <h3>No Student Found</h3>

        </div>

      )}

    </div>
  );
}
