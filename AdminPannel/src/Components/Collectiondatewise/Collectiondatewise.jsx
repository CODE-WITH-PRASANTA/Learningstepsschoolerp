
import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ChevronLeft,
  ChevronRight as RightArrow,
  Printer,
  FileSpreadsheet,
  CalendarDays,
  RefreshCw,
} from "lucide-react";

import "./CollectionDateWise.css";
import Nodatadoll from "../../assets/recipt-no-data-doll.png";

/* =========================================
   DEFAULT STUDENTS
========================================= */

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

/* =========================================
   COLLECTION DATA

   Only actual matching records will appear.
   Add more records here when required.
========================================= */

const COLLECTION_DATA = [
  {
    id: 1,
    date: "2026-11-04",
    studentId: 3,
    academicOpening: 28,
    transportOpening: 0,
    academic: 0,
    transport: 0,
    cash: 28,
    bank: 0,
  },
];

/* =========================================
   HELPERS
========================================= */

const formatDate = (date) => {
  if (!date) return "";

  const [year, month, day] = date.split("-");
  return `${day}/${month}/${year}`;
};

const formatAmount = (value) => {
  return Number(value || 0).toFixed(2);
};

const downloadCSV = (rows, filename) => {
  const csv = rows
    .map((row) =>
      row
        .map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`)
        .join(",")
    )
    .join("\n");

  const blob = new Blob(["\uFEFF" + csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
};

/* =========================================
   MAIN COMPONENT
========================================= */

const CollectionDateWise = () => {
  const [startDate, setStartDate] = useState("2026-11-01");
  const [endDate, setEndDate] = useState("2026-11-30");

  const [appliedDates, setAppliedDates] = useState({
    start: "2026-11-01",
    end: "2026-11-30",
  });

  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  /* =========================================
     DATE FILTERING

     Only dates having actual records
     within the selected range are returned.
  ========================================= */

  const reportData = useMemo(() => {
    if (
      !appliedDates.start ||
      !appliedDates.end ||
      appliedDates.start > appliedDates.end
    ) {
      return [];
    }

    const matchedRecords = COLLECTION_DATA.filter((item) => {
      return (
        item.date >= appliedDates.start &&
        item.date <= appliedDates.end
      );
    });

    const grouped = {};

    matchedRecords.forEach((item) => {
      if (!grouped[item.date]) {
        grouped[item.date] = {
          date: item.date,
          academicOpening: 0,
          transportOpening: 0,
          academic: 0,
          transport: 0,
          cash: 0,
          bank: 0,
          students: [],
        };
      }

      const row = grouped[item.date];

      row.academicOpening += Number(item.academicOpening || 0);
      row.transportOpening += Number(item.transportOpening || 0);
      row.academic += Number(item.academic || 0);
      row.transport += Number(item.transport || 0);
      row.cash += Number(item.cash || 0);
      row.bank += Number(item.bank || 0);

      const student = DEFAULT_STUDENTS.find(
        (s) => s.id === item.studentId
      );

      if (student) {
        row.students.push(student.name);
      }
    });

    return Object.values(grouped).sort((a, b) =>
      a.date.localeCompare(b.date)
    );
  }, [appliedDates]);

  /* =========================================
     TOTAL CALCULATIONS
  ========================================= */

  const totals = useMemo(() => {
    return reportData.reduce(
      (acc, item) => {
        acc.academicOpening += item.academicOpening;
        acc.transportOpening += item.transportOpening;
        acc.academic += item.academic;
        acc.transport += item.transport;
        acc.cash += item.cash;
        acc.bank += item.bank;

        return acc;
      },
      {
        academicOpening: 0,
        transportOpening: 0,
        academic: 0,
        transport: 0,
        cash: 0,
        bank: 0,
      }
    );
  }, [reportData]);

  const grandTotal = totals.academic + totals.transport;
  const paymentTotal = totals.cash + totals.bank;

  /* =========================================
     PAGINATION
  ========================================= */

  const totalPages = Math.max(
    1,
    Math.ceil(reportData.length / pageSize)
  );

  const startIndex = (currentPage - 1) * pageSize;

  const visibleData = reportData.slice(
    startIndex,
    startIndex + pageSize
  );

  /* =========================================
     GET REPORT
  ========================================= */

  const handleGetReport = () => {
    if (!startDate || !endDate) {
      alert("Please select both dates.");
      return;
    }

    if (startDate > endDate) {
      alert("Start date cannot be greater than end date.");
      return;
    }

    setAppliedDates({
      start: startDate,
      end: endDate,
    });

    setCurrentPage(1);
  };

  /* =========================================
     RESET
  ========================================= */

  const handleReset = () => {
    setStartDate("");
    setEndDate("");

    setAppliedDates({
      start: "",
      end: "",
    });

    setCurrentPage(1);
  };

  /* =========================================
     PRINT
  ========================================= */

  const handlePrint = () => {
    if (!reportData.length) return;
    window.print();
  };

  /* =========================================
     EXPORT
  ========================================= */

  const handleExport = () => {
    if (!reportData.length) return;

    const rows = [
      ["COLLECTION DATE WISE REPORT"],
      [`Start Date: ${formatDate(appliedDates.start)}`],
      [`End Date: ${formatDate(appliedDates.end)}`],
      [],
      [
        "DEPOSIT DATE",
        "ACADEMIC OPENING",
        "TRANSPORT OPENING",
        "ACADEMIC",
        "TRANSPORT",
        "TOTAL",
        "CASH",
        "BANK",
        "PAYMENT TOTAL",
      ],
      ...reportData.map((item) => [
        formatDate(item.date),
        item.academicOpening,
        item.transportOpening,
        item.academic,
        item.transport,
        item.academic + item.transport,
        item.cash,
        item.bank,
        item.cash + item.bank,
      ]),
      [
        "TOTAL",
        totals.academicOpening,
        totals.transportOpening,
        totals.academic,
        totals.transport,
        grandTotal,
        totals.cash,
        totals.bank,
        paymentTotal,
      ],
    ];

    downloadCSV(rows, "Collection-Date-Wise-Report.csv");
  };

  /* =========================================
     PAGE SIZE
  ========================================= */

  const handlePageSize = (e) => {
    setPageSize(Number(e.target.value));
    setCurrentPage(1);
  };

  const goToPage = (page) => {
    setCurrentPage(
      Math.min(Math.max(page, 1), totalPages)
    );
  };

  /* =========================================
     UI
  ========================================= */

  return (
    <div className="collection-date-page">

      {/* HEADER */}

      <div className="cdw-header">

        <div className="cdw-heading-left">

          

          

        </div>

        <div className="cdw-header-actions">

          <button
            className="cdw-icon-button"
            onClick={handlePrint}
            disabled={!reportData.length}
            title="Print"
          >
            <Printer size={20} />
          </button>

          <button
            className="cdw-icon-button"
            onClick={handleExport}
            disabled={!reportData.length}
            title="Export Excel"
          >
            <FileSpreadsheet size={20} />
          </button>

          <select
            className="cdw-page-select"
            value={pageSize}
            onChange={handlePageSize}
          >
            <option value={10}>10 Per Page</option>
            <option value={20}>20 Per Page</option>
            <option value={50}>50 Per Page</option>
            <option value={100}>100 Per Page</option>
          </select>

          <div className="cdw-pagination">

            <button
              onClick={() => goToPage(1)}
              disabled={currentPage === 1 || !reportData.length}
              title="First Page"
            >
              <ChevronsLeft size={21} />
            </button>

            <span>
              {reportData.length ? startIndex + 1 : 0}
              {" - "}
              {Math.min(
                startIndex + pageSize,
                reportData.length
              )}
            </span>

            <button
              onClick={() => goToPage(totalPages)}
              disabled={
                currentPage === totalPages ||
                !reportData.length
              }
              title="Last Page"
            >
              <ChevronsRight size={21} />
            </button>

          </div>

        </div>
      </div>

      {/* MAIN CONTENT */}

      <div className="cdw-main-content">

        {/* DATE FILTER */}

        <div className="cdw-filter-area">

          <div className="cdw-date-field">

            <label>
              Start Date <span>*</span>
            </label>

            <div className="cdw-date-input-wrap">

              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />

              <CalendarDays size={19} />

            </div>
          </div>

          <div className="cdw-date-field">

            <label>
              End Date <span>*</span>
            </label>

            <div className="cdw-date-input-wrap">

              <input
                type="date"
                value={endDate}
                min={startDate || undefined}
                onChange={(e) => setEndDate(e.target.value)}
              />

              <CalendarDays size={19} />

            </div>
          </div>

          <div className="cdw-filter-actions">

            <button
              className="cdw-get-report"
              onClick={handleGetReport}
            >
              Get Report
            </button>

            <button
              className="cdw-reset-button"
              onClick={handleReset}
            >
              <RefreshCw size={15} />
              Reset
            </button>

          </div>

        </div>

        {/* REPORT OR NO DATA */}

        {reportData.length > 0 ? (

          <div className="cdw-report-area">

            <div className="cdw-tables-grid">

              {/* FIRST TABLE */}

              <div className="cdw-table-card">

                <div className="cdw-table-scroll">

                  <table className="cdw-table">

                    <thead>
                      <tr>
                        <th>DEPOSIT DATE</th>
                        <th>ACADEMIC OPENING</th>
                        <th>TRANSPORT OPENING</th>
                        <th>ACADEMIC</th>
                        <th>TRANSPORT</th>
                        <th>TOTAL</th>
                      </tr>
                    </thead>

                    <tbody>

                      {visibleData.map((item) => (
                        <tr key={item.date}>
                          <td>{formatDate(item.date)}</td>

                          <td>
                            {formatAmount(item.academicOpening)}
                          </td>

                          <td>
                            {formatAmount(item.transportOpening)}
                          </td>

                          <td>
                            {item.academic
                              ? formatAmount(item.academic)
                              : "-"}
                          </td>

                          <td>
                            {item.transport
                              ? formatAmount(item.transport)
                              : "-"}
                          </td>

                          <td className="cdw-number-strong">
                            {formatAmount(
                              item.academic + item.transport
                            )}
                          </td>
                        </tr>
                      ))}

                      <tr className="cdw-total-row">
                        <td>Total</td>
                        <td>{formatAmount(totals.academicOpening)}</td>
                        <td>{formatAmount(totals.transportOpening)}</td>
                        <td>{formatAmount(totals.academic)}</td>
                        <td>{formatAmount(totals.transport)}</td>
                        <td>{formatAmount(grandTotal)}</td>
                      </tr>

                    </tbody>
                  </table>
                </div>
              </div>

              {/* SECOND TABLE */}

              <div className="cdw-table-card">

                <div className="cdw-table-scroll">

                  <table className="cdw-table cdw-payment-table">

                    <thead>
                      <tr>
                        <th>DEPOSIT DATE</th>
                        <th>CASH</th>
                        <th>BANK</th>
                        <th>TOTAL</th>
                      </tr>
                    </thead>

                    <tbody>

                      {visibleData.map((item) => (
                        <tr key={item.date}>
                          <td>{formatDate(item.date)}</td>

                          <td>{formatAmount(item.cash)}</td>

                          <td>
                            {item.bank
                              ? formatAmount(item.bank)
                              : "-"}
                          </td>

                          <td className="cdw-number-strong">
                            {formatAmount(item.cash + item.bank)}
                          </td>
                        </tr>
                      ))}

                      <tr className="cdw-total-row">
                        <td>Total</td>
                        <td>{formatAmount(totals.cash)}</td>
                        <td>{formatAmount(totals.bank)}</td>
                        <td>{formatAmount(paymentTotal)}</td>
                      </tr>

                    </tbody>
                  </table>
                </div>
              </div>

            </div>

            {/* PAGINATION FOOTER */}

            <div className="cdw-report-footer">

              <span>
                Showing {startIndex + 1}–
                {Math.min(
                  startIndex + pageSize,
                  reportData.length
                )} of {reportData.length} deposit dates
              </span>

              <div className="cdw-footer-pagination">

                <button
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft size={17} />
                </button>

                <span>
                  {currentPage} / {totalPages}
                </span>

                <button
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  <RightArrow size={17} />
                </button>

              </div>
            </div>

          </div>

        ) : (

          /* NO MATCHING RECORD */

          <div className="cdw-no-data">

            <img
              src={Nodatadoll}
              alt="No Data Found"
            />

            <h3>No Records Found!</h3>

            <p>
              No collection records were found
              for the selected date range.
            </p>

            <span>
              Please select another date range.
            </span>

          </div>

        )}

      </div>
    </div>
  );
};

export default CollectionDateWise;
