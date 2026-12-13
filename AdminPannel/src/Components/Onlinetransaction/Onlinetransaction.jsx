
import React, { useMemo, useState } from "react";
import {
  CalendarDays,
  Printer,
  FileSpreadsheet,
  Search,
  RefreshCw,
  Wallet,
  ArrowDownToLine,
} from "lucide-react";
import "./Onlinetransaction.css";

/* =========================================
   SAMPLE TRANSACTION DATA
   Replace this array with your API data.
========================================= */

const INITIAL_TRANSACTIONS = [
  {
    id: 1,
    name: "Amit",
    fatherName: "Shubham",
    className: "1 - Common",
    deposit: 5000,
    discount: 0,
    lateFees: 0,
    mode: "UPI",
    transactionNo: "8ne98uwe9319434n9",
    date: "2026-11-30",
  },
  {
    id: 2,
    name: "Amit",
    fatherName: "Shubham",
    className: "1 - Common",
    deposit: 5000,
    discount: 0,
    lateFees: 0,
    mode: "UPI",
    transactionNo: "8ne98uwe9319434n9",
    date: "2026-11-30",
  },
  {
    id: 3,
    name: "Amit",
    fatherName: "Shubham",
    className: "1 - Common",
    deposit: 5000,
    discount: 0,
    lateFees: 0,
    mode: "UPI",
    transactionNo: "8ne98uwe9319434n9",
    date: "2026-11-30",
  },
  {
    id: 4,
    name: "Amit",
    fatherName: "Shubham",
    className: "1 - Common",
    deposit: 5000,
    discount: 0,
    lateFees: 0,
    mode: "UPI",
    transactionNo: "8ne98uwe9319434n9",
    date: "2026-11-30",
  },
  {
    id: 5,
    name: "Amit",
    fatherName: "Shubham",
    className: "1 - Common",
    deposit: 5000,
    discount: 0,
    lateFees: 0,
    mode: "UPI",
    transactionNo: "8ne98uwe9319434n9",
    date: "2026-11-30",
  },
];

/* =========================================
   HELPERS
========================================= */

const getToday = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const formatDate = (date) => {
  if (!date) return "-";

  const [year, month, day] = date.split("-");
  return `${day}-${month}-${year}`;
};

const formatAmount = (amount) =>
  `₹ ${Number(amount || 0).toLocaleString("en-IN")}`;

/* =========================================
   MAIN COMPONENT
========================================= */

const Onlinetransaction = () => {
  const today = getToday();

  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(today);
  const [selectedMode, setSelectedMode] = useState("All Mode");

  const [transactions] = useState(INITIAL_TRANSACTIONS);

  const [appliedFilters, setAppliedFilters] = useState({
    startDate: today,
    endDate: today,
    mode: "All Mode",
  });

  const [error, setError] = useState("");

  /* =========================================
     FILTER TRANSACTIONS
  ========================================= */

  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const dateMatch =
        item.date >= appliedFilters.startDate &&
        item.date <= appliedFilters.endDate;

      const modeMatch =
        appliedFilters.mode === "All Mode" ||
        item.mode.toLowerCase() === appliedFilters.mode.toLowerCase();

      return dateMatch && modeMatch;
    });
  }, [transactions, appliedFilters]);

  /* =========================================
     SUMMARY
  ========================================= */

  const totalDeposit = filteredTransactions.reduce(
    (total, item) => total + Number(item.deposit || 0),
    0
  );

  const totalDiscount = filteredTransactions.reduce(
    (total, item) => total + Number(item.discount || 0),
    0
  );

  const totalLateFees = filteredTransactions.reduce(
    (total, item) => total + Number(item.lateFees || 0),
    0
  );

  /* =========================================
     APPLY FILTER
  ========================================= */

  const handleGetTransactions = () => {
    if (!startDate || !endDate) {
      setError("Please select both start date and end date.");
      return;
    }

    if (startDate > endDate) {
      setError("Start date cannot be greater than end date.");
      return;
    }

    setError("");

    setAppliedFilters({
      startDate,
      endDate,
      mode: selectedMode,
    });
  };

  /* =========================================
     RESET FILTERS
  ========================================= */

  const handleReset = () => {
    setStartDate(today);
    setEndDate(today);
    setSelectedMode("All Mode");
    setError("");

    setAppliedFilters({
      startDate: today,
      endDate: today,
      mode: "All Mode",
    });
  };

  /* =========================================
     PRINT
  ========================================= */

  const handlePrint = () => {
    if (!filteredTransactions.length) {
      setError("No transactions available to print.");
      return;
    }

    window.print();
  };

  /* =========================================
     EXPORT EXCEL
     Downloads an Excel-compatible .xls file.
  ========================================= */

  const handleExcelExport = () => {
    if (!filteredTransactions.length) {
      setError("No transactions available to export.");
      return;
    }

    const headers = [
      "R. NO.",
      "NAME",
      "FATHER NAME",
      "CLASS",
      "DEPOSIT",
      "DISCOUNT",
      "LATE FEES",
      "MODE/TRANS. NO",
      "DEP. DATE",
    ];

    const rows = filteredTransactions.map((item, index) => [
      index + 1,
      item.name,
      item.fatherName,
      item.className,
      item.deposit,
      item.discount,
      item.lateFees,
      `${item.mode} - ${item.transactionNo}`,
      formatDate(item.date),
    ]);

    const escapeCell = (value) =>
      String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

    const tableHTML = `
      <html>
        <head>
          <meta charset="UTF-8" />
          <style>
            table { border-collapse: collapse; width: 100%; }
            th {
              background: #3156d9;
              color: white;
              font-weight: bold;
            }
            th, td {
              border: 1px solid #cccccc;
              padding: 9px;
              text-align: center;
            }
          </style>
        </head>
        <body>
          <h2>Online Transaction Report</h2>
          <p>From: ${formatDate(appliedFilters.startDate)}</p>
          <p>To: ${formatDate(appliedFilters.endDate)}</p>
          <table>
            <thead>
              <tr>
                ${headers.map((h) => `<th>${escapeCell(h)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  (row) =>
                    `<tr>${row
                      .map((cell) => `<td>${escapeCell(cell)}</td>`)
                      .join("")}</tr>`
                )
                .join("")}
            </tbody>
          </table>
        </body>
      </html>
    `;

    const blob = new Blob(["\ufeff", tableHTML], {
      type: "application/vnd.ms-excel;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `Online_Transaction_${today}.xls`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  /* =========================================
     RENDER
  ========================================= */

  return (
    <div className="online-transaction-page">

      {/* PAGE HEADER */}

      <div className="ot-page-header">
        <div className="ot-heading-left">
          <div className="ot-heading-icon">
            <Wallet size={23} />
          </div>

         
        </div>

        <div className="ot-header-actions">
          <button
            className="ot-action-btn ot-print-btn"
            onClick={handlePrint}
            disabled={!filteredTransactions.length}
          >
            <Printer size={17} />
            <span>Print</span>
          </button>

          <button
            className="ot-action-btn ot-excel-btn"
            onClick={handleExcelExport}
            disabled={!filteredTransactions.length}
          >
            <FileSpreadsheet size={17} />
            <span>Excel</span>
            <ArrowDownToLine size={15} />
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}

      <div className="ot-main-card">

        {/* FILTER SECTION */}

        <div className="ot-filter-section">

          <div className="ot-filter-grid">

            {/* START DATE */}

            <div className="ot-filter-field">
              <label htmlFor="ot-start-date">Start Date</label>

              <div className="ot-date-wrapper">
                <input
                  id="ot-start-date"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  max="9999-12-31"
                />
                <CalendarDays size={18} className="ot-calendar-icon" />
              </div>
            </div>

            {/* END DATE */}

            <div className="ot-filter-field">
              <label htmlFor="ot-end-date">End Date</label>

              <div className="ot-date-wrapper">
                <input
                  id="ot-end-date"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  max="9999-12-31"
                />
                <CalendarDays size={18} className="ot-calendar-icon" />
              </div>
            </div>

            {/* PAYMENT MODE */}

            <div className="ot-filter-field ot-mode-field">
              <label htmlFor="ot-payment-mode">Payment Mode</label>

              <div className="ot-select-wrapper">
                <select
                  id="ot-payment-mode"
                  value={selectedMode}
                  onChange={(e) => setSelectedMode(e.target.value)}
                >
                  <option value="All Mode">All Mode</option>
                  <option value="UPI">UPI</option>
                  <option value="Cash">Cash</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Card">Card</option>
                </select>
              </div>
            </div>

            {/* GET BUTTON */}

            <div className="ot-get-wrapper">
              <button
                className="ot-get-btn"
                onClick={handleGetTransactions}
              >
                <Search size={17} />
                Get
              </button>
            </div>

            {/* RESET BUTTON */}

            <div className="ot-reset-wrapper">
              <button
                className="ot-reset-btn"
                onClick={handleReset}
                title="Reset filters"
              >
                <RefreshCw size={16} />
                Reset
              </button>
            </div>

          </div>

          {error && (
            <div className="ot-error-message">
              {error}
            </div>
          )}
        </div>

        {/* REPORT SUMMARY */}

        <div className="ot-report-summary">

          <div className="ot-summary-item">
            <span className="ot-summary-label">Total Transactions</span>
            <strong>{filteredTransactions.length}</strong>
          </div>

          <div className="ot-summary-item">
            <span className="ot-summary-label">Total Deposit</span>
            <strong>{formatAmount(totalDeposit)}</strong>
          </div>

          <div className="ot-summary-item">
            <span className="ot-summary-label">Total Discount</span>
            <strong>{formatAmount(totalDiscount)}</strong>
          </div>

          <div className="ot-summary-item">
            <span className="ot-summary-label">Total Late Fees</span>
            <strong>{formatAmount(totalLateFees)}</strong>
          </div>

        </div>

        {/* TABLE */}

        <div className="ot-table-section">

          <div className="ot-table-heading">
            <div>
              <h3>Transaction Details</h3>
              <p>
                Showing {filteredTransactions.length} matching transaction
                {filteredTransactions.length !== 1 ? "s" : ""}
              </p>
            </div>

            <span className="ot-result-badge">
              {filteredTransactions.length} Records
            </span>
          </div>

          <div className="ot-table-scroll">

            <table className="ot-transaction-table">

              <thead>
                <tr>
                  <th>R. NO.</th>
                  <th>NAME</th>
                  <th>FATHER NAME</th>
                  <th>CLASS</th>
                  <th>DEPOSIT</th>
                  <th>DISCOUNT</th>
                  <th>LATE FEES</th>
                  <th>MODE/TRANS. NO</th>
                  <th>DEP. DATE</th>
                </tr>
              </thead>

              <tbody>

                {filteredTransactions.length > 0 ? (
                  filteredTransactions.map((item, index) => (
                    <tr key={item.id}>

                      <td className="ot-row-number">
                        {index + 1}
                      </td>

                      <td className="ot-student-name">
                        {item.name}
                      </td>

                      <td>{item.fatherName}</td>

                      <td>{item.className}</td>

                      <td className="ot-amount-cell">
                        {formatAmount(item.deposit)}
                      </td>

                      <td className="ot-amount-cell">
                        {formatAmount(item.discount)}
                      </td>

                      <td className="ot-amount-cell">
                        {formatAmount(item.lateFees)}
                      </td>

                      <td className="ot-mode-cell">
                        <span className="ot-mode-name">
                          {item.mode}
                        </span>
                        <span className="ot-transaction-number">
                          ({item.transactionNo})
                        </span>
                      </td>

                      <td className="ot-date-cell">
                        {formatDate(item.date)}
                      </td>

                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="9" className="ot-empty-cell">
                      <div className="ot-empty-state">
                        <div className="ot-empty-icon">
                          <Search size={27} />
                        </div>
                        <h3>No Transactions Found</h3>
                        <p>
                          No online transactions match the selected
                          date range and payment mode.
                        </p>
                        <button
                          onClick={handleReset}
                          className="ot-empty-reset"
                        >
                          Reset Filters
                        </button>
                      </div>
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

          {/* TABLE FOOTER */}

          <div className="ot-table-footer">
            <span>
              <span className="ot-footer-dot"></span>
              Transaction Report
            </span>

            <span>
              {formatDate(appliedFilters.startDate)} —{" "}
              {formatDate(appliedFilters.endDate)}
            </span>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Onlinetransaction;
