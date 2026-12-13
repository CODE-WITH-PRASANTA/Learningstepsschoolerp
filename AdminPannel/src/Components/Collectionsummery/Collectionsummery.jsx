
import React, { useMemo } from "react";
import "./Collectionsummery.css";

// Aggregate report example matching your screenshot.
// Replace this with API data when your backend is connected.
const DEFAULT_SUMMARY = [
  {
    id: 1,
    className: "5",
    stream: "Primary",
    section: "A",
    studentCount: 2,
    fees: 8000,
    deposit: 1300,
    discount: 0,
    balance: 6700,
    lateFees: 4,
    collectedLateFees: 0,
  },
  {
    id: 2,
    className: "5",
    stream: "Secondary",
    section: "A",
    studentCount: 2,
    fees: 5900,
    deposit: 2888,
    discount: 100,
    balance: 2912,
    lateFees: 33,
    collectedLateFees: 0,
  },
  {
    id: 3,
    className: "5",
    stream: "Secondary",
    section: "B",
    studentCount: 1,
    fees: 0,
    deposit: 0,
    discount: 0,
    balance: 0,
    lateFees: 0,
    collectedLateFees: 0,
  },
];

const COLUMNS = [
  { key: "className", label: "CLASS", text: true },
  { key: "stream", label: "STREAM", text: true },
  { key: "section", label: "SECTION", text: true },
  { key: "studentCount", label: "NO. OF STUDENT" },
  { key: "fees", label: "FEES" },
  { key: "deposit", label: "DEPOSIT" },
  { key: "discount", label: "DISCOUNT" },
  { key: "balance", label: "BALANCE" },
  { key: "lateFees", label: "LATE FEES" },
  { key: "collectedLateFees", label: "COLLECTED LATE FEES" },
];

const NUMBER_KEYS = [
  "studentCount",
  "fees",
  "deposit",
  "discount",
  "balance",
  "lateFees",
  "collectedLateFees",
];

export default function Collectionsummery({
  summaryData = DEFAULT_SUMMARY,
}) {
  const rows = useMemo(() => {
    if (!Array.isArray(summaryData)) return [];

    return summaryData.map((item, index) => ({
      id: item.id ?? index + 1,
      className: item.className ?? item.classNo ?? item.class ?? "-",
      stream: item.stream ?? "-",
      section: item.section ?? "-",
      studentCount: Number(
        item.studentCount ?? item.noOfStudent ?? item.students ?? 0
      ),
      fees: Number(item.fees ?? 0),
      deposit: Number(item.deposit ?? 0),
      discount: Number(item.discount ?? 0),
      balance: Number(item.balance ?? 0),
      lateFees: Number(item.lateFees ?? item.lateFee ?? 0),
      collectedLateFees: Number(
        item.collectedLateFees ?? item.collectedLateFee ?? 0
      ),
    }));
  }, [summaryData]);

  const totals = useMemo(() => {
    const result = {};

    NUMBER_KEYS.forEach((key) => {
      result[key] = rows.reduce(
        (sum, row) => sum + (Number(row[key]) || 0),
        0
      );
    });

    return result;
  }, [rows]);

  const formatNumber = (value) =>
    Number(value || 0).toLocaleString("en-IN");

  // Excel-compatible CSV export
  const handleExcel = () => {
    if (!rows.length) {
      alert("No collection data available to export.");
      return;
    }

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const header = COLUMNS.map((column) =>
      escapeCSV(column.label)
    ).join(",");

    const body = rows.map((row) =>
      COLUMNS.map((column) =>
        escapeCSV(row[column.key])
      ).join(",")
    );

    const totalRow = [
      "Total",
      "",
      "",
      ...NUMBER_KEYS.map((key) => totals[key]),
    ].map(escapeCSV).join(",");

    const csv = [
      header,
      ...body,
      totalRow,
    ].join("\n");

    const blob = new Blob(
      ["\uFEFF" + csv],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Collection_Report_Summary.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="collection-page">

      {/* ACTION BUTTONS */}
      <div className="collection-toolbar">
        <div className="collection-title">
          <h2>Collection Report Summary</h2>
        </div>

        <div className="collection-actions">
          <button
            type="button"
            className="collection-btn print-btn"
            onClick={handlePrint}
          >
            <span className="btn-icon">▣</span>
            <span>Print</span>
          </button>

          <button
            type="button"
            className="collection-btn excel-btn"
            onClick={handleExcel}
          >
            <span className="btn-icon">▦</span>
            <span>Excel</span>
          </button>
        </div>
      </div>

      {/* MAIN TABLE BOX */}
      <div className="collection-box">

        <div className="collection-table-scroll">
          <table className="collection-table">

            <thead>
              <tr>
                {COLUMNS.map((column) => (
                  <th key={column.key}>
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {rows.length > 0 ? (
                <>
                  {rows.map((row) => (
                    <tr key={row.id}>
                      {COLUMNS.map((column) => (
                        <td
                          key={column.key}
                          className={!column.text ? "number-cell" : ""}
                        >
                          {column.text
                            ? row[column.key]
                            : formatNumber(row[column.key])}
                        </td>
                      ))}
                    </tr>
                  ))}

                  {/* AUTOMATIC TOTAL */}
                  <tr className="collection-total-row">
                    <td>Total</td>
                    <td></td>
                    <td></td>

                    {NUMBER_KEYS.map((key) => (
                      <td key={key} className="number-cell">
                        {formatNumber(totals[key])}
                      </td>
                    ))}
                  </tr>
                </>
              ) : (
                <tr className="collection-empty-row">
                  <td colSpan={COLUMNS.length}>
                    <div className="collection-empty">
                      <span className="empty-symbol">▤</span>
                      <strong>No results found</strong>
                      <span>
                        No collection report data available.
                      </span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        {/* TABLE FOOTER */}
        <div className="collection-footer">
          <span>
            Total Records: <strong>{rows.length}</strong>
          </span>

          <span>
            Total Balance: <strong>₹ {formatNumber(totals.balance)}</strong>
          </span>
        </div>

      </div>
    </div>
  );
}
