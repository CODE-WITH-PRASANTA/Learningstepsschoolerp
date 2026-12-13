
import React, { useMemo, useState } from "react";
import "./Cirtificateclearance.css";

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

const DEFAULT_STREAMS = [
  "Primary",
  "Secondary",
];

const EMPTY_FILTERS = {
  classNo: "",
  stream: "",
  feeType: "school",
};

export default function Cirtificateclearance({
  students = DEFAULT_STUDENTS,
  clearanceRecords = [],
}) {
  const studentList = Array.isArray(students) ? students : [];
  const records = Array.isArray(clearanceRecords)
    ? clearanceRecords
    : [];

  const [filters, setFilters] = useState({
    ...EMPTY_FILTERS,
    classNo: String(studentList[0]?.classNo ?? ""),
  });

  const [appliedFilters, setAppliedFilters] = useState({
    ...EMPTY_FILTERS,
    classNo: String(studentList[0]?.classNo ?? ""),
  });

  const [perPage, setPerPage] = useState(20);
  const [page, setPage] = useState(1);

  const classes = useMemo(
    () =>
      [
        ...new Set(
          studentList
            .map((s) => String(s.classNo ?? ""))
            .filter(Boolean)
        ),
      ].sort((a, b) => Number(a) - Number(b)),
    [studentList]
  );

  // STREAM OPTIONS
  const streams = useMemo(() => {
    const actualStreams = studentList
      .map((s) => s.stream ?? s.streamName ?? "")
      .filter(Boolean);

    return [
      ...new Set([
        ...DEFAULT_STREAMS,
        ...actualStreams,
      ]),
    ].sort();
  }, [studentList]);

  // Identify actual clearance records.
  const clearanceStudents = useMemo(() => {
    return studentList
      .map((student) => {
        const externalRecord = records.find(
          (record) =>
            String(record.studentId ?? record.id) ===
            String(student.id)
        );

        const certificateData =
          externalRecord ||
          student.certificateClearance ||
          student.clearance ||
          (
            student.certificateStatus !== undefined
              ? {
                  status: student.certificateStatus,
                  certificateType: student.certificateType,
                  requestedDate: student.requestedDate,
                  clearedDate: student.clearedDate,
                  feesStatus: student.feesStatus,
                  dueAmount: student.dueAmount,
                  remark: student.clearanceRemark,
                  feeType: student.feeType,
                }
              : null
          );

        if (!certificateData) return null;

        return {
          ...student,
          clearance: certificateData,
        };
      })
      .filter(Boolean);
  }, [studentList, records]);

  // Apply class, stream and fee-type filters.
  const filteredStudents = useMemo(() => {
    return clearanceStudents.filter((student) => {
      const clearance = student.clearance;

      const matchesClass =
        !appliedFilters.classNo ||
        String(student.classNo) === appliedFilters.classNo;

      const matchesStream =
        !appliedFilters.stream ||
        String(student.stream ?? student.streamName ?? "") ===
          appliedFilters.stream;

      const recordFeeType = String(
        clearance.feeType || "school"
      ).toLowerCase();

      const matchesFeeType =
        recordFeeType === appliedFilters.feeType;

      return (
        matchesClass &&
        matchesStream &&
        matchesFeeType
      );
    });
  }, [clearanceStudents, appliedFilters]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStudents.length / perPage)
  );

  const currentPage = Math.min(page, totalPages);

  const visibleStudents = filteredStudents.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  const handleFilterChange = (key, value) => {
    setFilters((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const handleGet = () => {
    setAppliedFilters({ ...filters });
    setPage(1);
  };

  const handleReset = () => {
    const reset = {
      ...EMPTY_FILTERS,
      classNo: "",
    };

    setFilters(reset);
    setAppliedFilters(reset);
    setPage(1);
  };

  const handlePrint = () => {
    window.print();
  };

  const money = (amount) =>
    `₹ ${Number(amount || 0).toLocaleString("en-IN")}`;

  return (
    <div className="certificate-page">

      {/* FILTER TOOLBAR */}
      <div className="certificate-toolbar">

        <div className="certificate-filter-group">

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

          {/* FEE TYPE */}
          <select
            value={filters.feeType}
            onChange={(e) =>
              handleFilterChange("feeType", e.target.value)
            }
            aria-label="Select fee type"
          >
            <option value="school">School Fees</option>
            <option value="transport">Transport Fees</option>
          </select>

          <button
            type="button"
            className="certificate-get-btn"
            onClick={handleGet}
          >
            Get
          </button>

          <button
            type="button"
            className="certificate-reset-btn"
            onClick={handleReset}
          >
            Reset
          </button>

        </div>

        {/* PAGINATION */}
        <div className="certificate-pagination">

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
          >
            »
          </button>

        </div>
      </div>

      {/* RESULTS */}
      {visibleStudents.length > 0 ? (

        <div className="certificate-results">

          <div className="certificate-table-heading">
            <div>
              <h3>Certificate Clearance</h3>
              <p>
                {appliedFilters.feeType === "school"
                  ? "School Fees"
                  : "Transport Fees"}{" "}
                | Total Records: {filteredStudents.length}
              </p>
            </div>

            <button
              type="button"
              className="certificate-print-btn"
              onClick={handlePrint}
            >
              ▣ Print
            </button>
          </div>

          <div className="certificate-table-wrapper">
            <table className="certificate-table">

              <thead>
                <tr>
                  <th>SR. NO.</th>
                  <th>SCHOLAR NO.</th>
                  <th>NAME</th>
                  <th>FATHER NAME</th>
                  <th>CONTACT</th>
                  <th>CLASS</th>
                  <th>SECTION</th>
                  <th>CERTIFICATE TYPE</th>
                  <th>FEES STATUS</th>
                  <th>DUE AMOUNT</th>
                  <th>REQUESTED DATE</th>
                  <th>CLEARED DATE</th>
                  <th>STATUS</th>
                  <th>REMARK</th>
                </tr>
              </thead>

              <tbody>
                {visibleStudents.map((student, index) => {
                  const clearance = student.clearance;
                  const status = clearance.status || "Pending";

                  return (
                    <tr key={student.id}>
                      <td>
                        {(currentPage - 1) * perPage + index + 1}
                      </td>

                      <td>{student.scholarNo || "-"}</td>

                      <td className="certificate-student-name">
                        {student.name || "-"}
                      </td>

                      <td>{student.fatherName || "-"}</td>
                      <td>{student.contact || "-"}</td>
                      <td>{student.classNo || "-"}</td>
                      <td>{student.section || "-"}</td>

                      <td>
                        {clearance.certificateType || "-"}
                      </td>

                      <td>
                        {clearance.feesStatus || "-"}
                      </td>

                      <td>{money(clearance.dueAmount)}</td>
                      <td>{clearance.requestedDate || "-"}</td>
                      <td>{clearance.clearedDate || "-"}</td>

                      <td>
                        <span
                          className={`certificate-status ${String(
                            status
                          ).toLowerCase()}`}
                        >
                          {status}
                        </span>
                      </td>

                      <td>{clearance.remark || "-"}</td>
                    </tr>
                  );
                })}
              </tbody>

            </table>
          </div>

          <div className="certificate-footer">
            Showing {visibleStudents.length} of{" "}
            {filteredStudents.length} records
          </div>

        </div>

      ) : (

        <div className="certificate-empty">

          <svg
            className="certificate-empty-illustration"
            viewBox="0 0 200 230"
            role="img"
            aria-label="No records illustration"
          >
            <ellipse cx="100" cy="218" rx="65" ry="7" fill="#edf0f2" />
            <path d="M76 68 C70 23 128 17 133 65 L133 105 L68 105 Z" fill="#191919" />
            <ellipse cx="101" cy="72" rx="24" ry="31" fill="#f2ad91" />
            <path d="M77 61 Q65 104 72 124 L83 107 L84 68 M125 59 Q140 103 132 126 L119 108 L120 66" fill="#191919" />
            <circle cx="92" cy="72" r="2" fill="#282020" />
            <circle cx="110" cy="72" r="2" fill="#282020" />
            <path d="M96 87 Q101 91 106 87" fill="none" stroke="#a54f48" strokeWidth="1.5" />
            <path d="M94 100 L94 115 L108 115 L108 100" fill="#eaa18a" />
            <path d="M91 111 L78 117 L64 151 L81 159 L86 143 L84 181 L121 181 L118 143 L125 159 L141 151 L125 117 L109 111 Z" fill="#f59c28" />
            <rect x="97" y="125" width="10" height="13" rx="2" fill="#fff" />
            <path d="M67 123 L53 144 L65 166 L73 160 L68 145 L80 132" fill="#f2ad91" />
            <path d="M126 123 L139 151 L147 185 L138 190 L130 159 L119 137" fill="#f2ad91" />
            <path d="M84 179 L119 179 L116 215 L101 215 L99 183 L96 215 L81 215 Z" fill="#13972b" />
            <path d="M81 214 L96 214 L95 223 L78 223 Q74 219 81 214" fill="#191919" />
            <path d="M103 214 L116 214 L123 222 L105 223 Q101 220 103 214" fill="#191919" />
            <path d="M35 113 L57 105 L71 142 L48 150 Z" fill="#e8e9eb" />
            <path d="M140 155 L171 155 L175 197 L146 197 Z" fill="#e96c9c" />
          </svg>

          <h3>No Fees Found</h3>

        </div>

      )}

    </div>
  );
}
