
import React, { useMemo, useState } from "react";
import "./Deletefees.css";

const CLASSES = Array.from({ length: 12 }, (_, i) => String(i + 1));

const money = (value) =>
  `₹ ${Number(value || 0).toLocaleString("en-IN")}`;

const downloadCSV = (rows) => {
  const csv = rows
    .map((row) =>
      row.map((value) =>
        `"${String(value ?? "").replace(/"/g, '""')}"`
      ).join(",")
    )
    .join("\n");

  const blob = new Blob(["\uFEFF" + csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "Deleted_Fees_Report.csv";
  link.click();

  URL.revokeObjectURL(url);
};

export default function Deletefees({
  deletedFees = [],
}) {
  const [classFilter, setClassFilter] = useState("5");
  const [streamFilter, setStreamFilter] = useState("");
  const [feeType, setFeeType] = useState("All");
  const [studentType, setStudentType] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({
    classNo: "5",
    stream: "",
    feeType: "All",
    studentType: "",
  });

  const [perPage, setPerPage] = useState("20");
  const [page, setPage] = useState(1);

  const records = useMemo(() => {
    return (deletedFees || []).filter((item) => {
      const matchesClass =
        !appliedFilters.classNo ||
        String(item.classNo) === appliedFilters.classNo;

      const matchesStream =
        !appliedFilters.stream ||
        item.stream === appliedFilters.stream;

      const matchesFeeType =
        appliedFilters.feeType === "All" ||
        item.feeType === appliedFilters.feeType;

      const matchesStudentType =
        !appliedFilters.studentType ||
        item.studentType === appliedFilters.studentType;

      return (
        matchesClass &&
        matchesStream &&
        matchesFeeType &&
        matchesStudentType
      );
    });
  }, [deletedFees, appliedFilters]);

  const pageSize =
    perPage === "all" ? Math.max(records.length, 1) : Number(perPage);

  const totalPages = Math.max(
    1,
    Math.ceil(records.length / pageSize)
  );

  const currentPage = Math.min(page, totalPages);

  const pageRecords = records.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const totalAmount = records.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );

  const handleGet = () => {
    setAppliedFilters({
      classNo: classFilter,
      stream: streamFilter,
      feeType,
      studentType,
    });
    setPage(1);
  };

  const handleReset = () => {
    setClassFilter("");
    setStreamFilter("");
    setFeeType("All");
    setStudentType("");
    setAppliedFilters({
      classNo: "",
      stream: "",
      feeType: "All",
      studentType: "",
    });
    setPage(1);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExcel = () => {
    const headers = [
      "SR NO",
      "SCHOLAR NO",
      "STUDENT NAME",
      "FATHER NAME",
      "CONTACT",
      "CLASS",
      "SECTION",
      "STREAM",
      "FEE TYPE",
      "AMOUNT",
      "DELETE DATE",
      "REMARK",
    ];

    const rows = records.map((item, index) => [
      index + 1,
      item.scholarNo,
      item.name,
      item.fatherName,
      item.contact,
      item.classNo,
      item.section,
      item.stream,
      item.feeType,
      item.amount,
      item.deleteDate,
      item.remark,
    ]);

    downloadCSV([headers, ...rows]);
  };

  return (
    <div className="deletefees-container">

      {/* FILTER SECTION */}
      <div className="df-filter-panel">

        <div className="df-field">
          <label>Select Class</label>
          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
          >
            <option value="">All Classes</option>
            {CLASSES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="df-field">
          <label>Select Stream</label>
          <select
            value={streamFilter}
            onChange={(e) => setStreamFilter(e.target.value)}
          >
            <option value="">All Streams</option>
            <option value="Primary">Primary</option>
            <option value="Secondary">Secondary</option>
          </select>
        </div>

        <div className="df-field">
          <label>Fee Type</label>
          <select
            value={feeType}
            onChange={(e) => setFeeType(e.target.value)}
          >
            <option value="All">All Fees</option>
            <option value="School Fees">School Fees</option>
            <option value="Transport Fees">Transport Fees</option>
            <option value="Late Fees">Late Fees</option>
          </select>
        </div>

        <div className="df-field">
          <label>Student Type</label>
          <select
            value={studentType}
            onChange={(e) => setStudentType(e.target.value)}
          >
            <option value="">All Students</option>
            <option value="Regular">Regular</option>
            <option value="New">New</option>
          </select>
        </div>

        <div className="df-filter-buttons">
          <button className="df-get-btn" onClick={handleGet}>
            Get
          </button>

          <button className="df-reset-btn" onClick={handleReset}>
            Reset
          </button>
        </div>

      </div>

      {/* TOOLBAR */}
      <div className="df-toolbar">

        <div className="df-result-count">
          Total Records: <strong>{records.length}</strong>
        </div>

        <div className="df-toolbar-actions">

          <button
            className="df-print-btn"
            onClick={handlePrint}
            type="button"
          >
            <span>▣</span> Print
          </button>

          <button
            className="df-excel-btn"
            onClick={handleExcel}
            type="button"
          >
            <span>▤</span> Excel
          </button>

        </div>
      </div>

      {/* TABLE */}
      <div className="df-table-wrapper">

        {records.length > 0 ? (
          <table className="df-table">
            <thead>
              <tr>
                <th>SR NO.</th>
                <th>SCHOLAR NO.</th>
                <th>NAME</th>
                <th>FATHER NAME</th>
                <th>CONTACT</th>
                <th>CLASS</th>
                <th>SECTION</th>
                <th>STREAM</th>
                <th>FEE TYPE</th>
                <th>AMOUNT</th>
                <th>DELETE DATE</th>
                <th>REMARK</th>
              </tr>
            </thead>

            <tbody>
              {pageRecords.map((item, index) => (
                <tr key={item.id ?? item.scholarNo ?? index}>
                  <td>{(currentPage - 1) * pageSize + index + 1}</td>
                  <td>{item.scholarNo || "-"}</td>
                  <td>{item.name || "-"}</td>
                  <td>{item.fatherName || "-"}</td>
                  <td>{item.contact || "-"}</td>
                  <td>{item.classNo || "-"}</td>
                  <td>{item.section || "-"}</td>
                  <td>{item.stream || "-"}</td>
                  <td>{item.feeType || "-"}</td>
                  <td className="df-amount">
                    {money(item.amount)}
                  </td>
                  <td>{item.deleteDate || "-"}</td>
                  <td>{item.remark || "-"}</td>
                </tr>
              ))}

              <tr className="df-total-row">
                <td colSpan="9">Total</td>
                <td>{money(totalAmount)}</td>
                <td colSpan="2"></td>
              </tr>
            </tbody>
          </table>
        ) : (
          <div className="df-empty-state">
            <div className="df-empty-icon">📂</div>
            <h3>No Fees Found</h3>
            <p>
              No deleted fee records found for the selected filters.
            </p>
          </div>
        )}

      </div>

      {/* PAGINATION */}
      <div className="df-pagination">

        <span>
          Showing {records.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}
          {" - "}
          {Math.min(currentPage * pageSize, records.length)}
          {" of "}
          {records.length}
        </span>

        <div className="df-pagination-controls">

          <select
            value={perPage}
            onChange={(e) => {
              setPerPage(e.target.value);
              setPage(1);
            }}
          >
            <option value="10">10 Per Page</option>
            <option value="20">20 Per Page</option>
            <option value="50">50 Per Page</option>
            <option value="100">100 Per Page</option>
            <option value="all">All Results</option>
          </select>

          <button
            disabled={currentPage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            «
          </button>

          <strong>{currentPage} / {totalPages}</strong>

          <button
            disabled={currentPage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            »
          </button>

        </div>
      </div>

    </div>
  );
}
