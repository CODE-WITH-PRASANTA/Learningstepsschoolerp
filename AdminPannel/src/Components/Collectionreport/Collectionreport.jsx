
import React, { useMemo, useState } from "react";
import {
  CalendarDays,
  Search,
  Filter,
  RotateCcw,
  Download,
  Printer,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileSearch,
  X,
  Receipt,
  IndianRupee,
  Users,
  SlidersHorizontal,
  Eye,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import "./Collectionreport.css";

/* -------------------------------------------------------
   DEMO STUDENTS
   Replace this array with your actual student/API data.
------------------------------------------------------- */

const DEMO_STUDENTS = [
  {
    id: 1,
    scholarNo: "9999",
    name: "Aarav Sharma",
    fatherName: "Rajesh Sharma",
    classNo: "5",
    section: "A",
    stream: "Primary",
  },
  {
    id: 2,
    scholarNo: "09",
    name: "Ananya Das",
    fatherName: "Suresh Das",
    classNo: "5",
    section: "A",
    stream: "Primary",
  },
  {
    id: 3,
    scholarNo: "01",
    name: "Rohan Patel",
    fatherName: "Mahesh Patel",
    classNo: "5",
    section: "B",
    stream: "Secondary",
  },
  {
    id: 4,
    scholarNo: "09A",
    name: "Nandani Joshi",
    fatherName: "Amit Joshi",
    classNo: "5",
    section: "A",
    stream: "Primary",
  },
  {
    id: 5,
    scholarNo: "01A",
    name: "SAKIL SK",
    fatherName: "Salim SK",
    classNo: "5",
    section: "B",
    stream: "Secondary",
  },
  {
    id: 6,
    scholarNo: "9999A",
    name: "Tanishka Roy",
    fatherName: "Sanjay Roy",
    classNo: "6",
    section: "A",
    stream: "Primary",
  },
];

/* -------------------------------------------------------
   DATE HELPERS
------------------------------------------------------- */

const getLocalDate = (offset = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + offset);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const formatDate = (dateString) => {
  if (!dateString) return "—";

  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatCurrency = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN")}`;

/* -------------------------------------------------------
   DEMO COLLECTION TRANSACTIONS
   Dates are generated relative to today's date.
------------------------------------------------------- */

const DEMO_COLLECTIONS = [
  {
    id: 1,
    receiptNo: "REC-1001",
    scholarNo: "9999",
    date: getLocalDate(0),
    feeType: "Academic Fees",
    installment: "1ST INSTALLMENT",
    paymentMode: "Cash",
    amount: 4500,
    collectedBy: "Demo school",
  },
  {
    id: 2,
    receiptNo: "REC-1002",
    scholarNo: "09",
    date: getLocalDate(0),
    feeType: "Academic Fees",
    installment: "2ND INSTALLMENT",
    paymentMode: "UPI",
    amount: 3500,
    collectedBy: "Demo school",
  },
  {
    id: 3,
    receiptNo: "REC-1003",
    scholarNo: "01",
    date: getLocalDate(0),
    feeType: "Transport Fees",
    installment: "1ST INSTALLMENT",
    paymentMode: "Net Banking",
    amount: 2200,
    collectedBy: "Demo school",
  },
  {
    id: 4,
    receiptNo: "REC-1004",
    scholarNo: "09A",
    date: getLocalDate(-1),
    feeType: "Academic Fees",
    installment: "Opening Amount",
    paymentMode: "Cheque",
    amount: 2800,
    collectedBy: "Demo school",
  },
  {
    id: 5,
    receiptNo: "REC-1005",
    scholarNo: "01A",
    date: getLocalDate(-1),
    feeType: "Transport Fees",
    installment: "2ND INSTALLMENT",
    paymentMode: "Cash",
    amount: 1800,
    collectedBy: "Demo school",
  },
  {
    id: 6,
    receiptNo: "REC-1006",
    scholarNo: "9999A",
    date: getLocalDate(-2),
    feeType: "Academic Fees",
    installment: "3RD INSTALLMENT",
    paymentMode: "Credit Card",
    amount: 5200,
    collectedBy: "Demo school",
  },
];

/* -------------------------------------------------------
   MAIN COMPONENT
------------------------------------------------------- */

const Collectionreport = () => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [user, setUser] = useState("All User");
  const [paymentMode, setPaymentMode] = useState("ALL Mode");

  const [showAdvance, setShowAdvance] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  const [academicFee, setAcademicFee] = useState("All Academic Fees");
  const [transportFee, setTransportFee] = useState("All Transport Fees");
  const [classFilter, setClassFilter] = useState("All Classes");
  const [streamFilter, setStreamFilter] = useState("All Streams");
  const [reportWithInstallment, setReportWithInstallment] = useState(false);

  // Applied filters remain separate from the input fields.
  // This prevents data from appearing before Apply is clicked.
  const [appliedFilters, setAppliedFilters] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const [notice, setNotice] = useState("");

  const studentsByScholarNo = useMemo(() => {
    return DEMO_STUDENTS.reduce((acc, student) => {
      acc[student.scholarNo] = student;
      return acc;
    }, {});
  }, []);

  /* -------------------------------------------------------
     APPLY FILTERS
  ------------------------------------------------------- */

  const handleApply = () => {
    if (!startDate || !endDate) {
      setAppliedFilters(null);
      setNotice("Please select both Start Date and End Date.");
      return;
    }

    if (startDate > endDate) {
      setAppliedFilters(null);
      setNotice("Start Date cannot be later than End Date.");
      return;
    }

    // Requested condition: same start and end date = no results.
    if (startDate === endDate) {
      setAppliedFilters({
        startDate,
        endDate,
        user,
        paymentMode,
        academicFee,
        transportFee,
        classFilter,
        streamFilter,
        reportWithInstallment,
        sameDate: true,
      });

      setCurrentPage(1);
      setNotice("");
      return;
    }

    setAppliedFilters({
      startDate,
      endDate,
      user,
      paymentMode,
      academicFee,
      transportFee,
      classFilter,
      streamFilter,
      reportWithInstallment,
      sameDate: false,
    });

    setCurrentPage(1);
    setNotice("");
  };

  /* -------------------------------------------------------
     RESET FILTERS
  ------------------------------------------------------- */

  const handleReset = () => {
    setStartDate("");
    setEndDate("");
    setUser("All User");
    setPaymentMode("ALL Mode");

    setAcademicFee("All Academic Fees");
    setTransportFee("All Transport Fees");
    setClassFilter("All Classes");
    setStreamFilter("All Streams");
    setReportWithInstallment(false);

    setAppliedFilters(null);
    setCurrentPage(1);
    setNotice("");
    setShowAdvance(false);
  };

  /* -------------------------------------------------------
     FILTER TRANSACTIONS
  ------------------------------------------------------- */

  const filteredTransactions = useMemo(() => {
    if (!appliedFilters || appliedFilters.sameDate) {
      return [];
    }

    return DEMO_COLLECTIONS.map((transaction) => {
      const student = studentsByScholarNo[transaction.scholarNo];

      return {
        ...transaction,
        student,
      };
    }).filter((transaction) => {
      const filters = appliedFilters;
      const student = transaction.student;

      if (!student) return false;

      // Date range
      if (
        transaction.date < filters.startDate ||
        transaction.date > filters.endDate
      ) {
        return false;
      }

      // User
      if (
        filters.user !== "All User" &&
        transaction.collectedBy !== filters.user
      ) {
        return false;
      }

      // Payment mode
      if (
        filters.paymentMode !== "ALL Mode" &&
        transaction.paymentMode !== filters.paymentMode
      ) {
        return false;
      }

      // Academic fees
      if (
        filters.academicFee !== "All Academic Fees" &&
        transaction.feeType === "Academic Fees" &&
        transaction.installment !== filters.academicFee
      ) {
        return false;
      }

      // Transport fees
      if (
        filters.transportFee !== "All Transport Fees" &&
        transaction.feeType === "Transport Fees" &&
        transaction.installment !== filters.transportFee
      ) {
        return false;
      }

      // Specific fee type selection
      if (
        filters.academicFee !== "All Academic Fees" &&
        transaction.feeType !== "Academic Fees"
      ) {
        return false;
      }

      if (
        filters.transportFee !== "All Transport Fees" &&
        transaction.feeType !== "Transport Fees"
      ) {
        return false;
      }

      // Class
      if (
        filters.classFilter !== "All Classes" &&
        student.classNo !== filters.classFilter
      ) {
        return false;
      }

      // Stream
      if (
        filters.streamFilter !== "All Streams" &&
        student.stream !== filters.streamFilter
      ) {
        return false;
      }

      return true;
    });
  }, [appliedFilters, studentsByScholarNo]);

  /* -------------------------------------------------------
     SUMMARY
  ------------------------------------------------------- */

  const totalCollection = filteredTransactions.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );

  const totalTransactions = filteredTransactions.length;

  const totalStudents = new Set(
    filteredTransactions.map((item) => item.scholarNo)
  ).size;

  /* -------------------------------------------------------
     PAGINATION
  ------------------------------------------------------- */

  const totalPages = Math.ceil(totalTransactions / perPage);

  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  const firstItem =
    totalTransactions === 0 ? 0 : (currentPage - 1) * perPage + 1;

  const lastItem = Math.min(currentPage * perPage, totalTransactions);

  /* -------------------------------------------------------
     CSV EXPORT
  ------------------------------------------------------- */

  const handleExport = () => {
    if (!filteredTransactions.length) {
      setNotice("No collection records available to export.");
      return;
    }

    const headers = [
      "Receipt No",
      "Date",
      "Scholar No",
      "Student Name",
      "Father Name",
      "Class",
      "Section",
      "Stream",
      "Fee Type",
      "Installment",
      "Payment Mode",
      "Amount",
      "Collected By",
    ];

    const rows = filteredTransactions.map((item) => [
      item.receiptNo,
      item.date,
      item.student.scholarNo,
      item.student.name,
      item.student.fatherName,
      item.student.classNo,
      item.student.section,
      item.student.stream,
      item.feeType,
      item.installment,
      item.paymentMode,
      item.amount,
      item.collectedBy,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "collection-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  /* -------------------------------------------------------
     PRINT
  ------------------------------------------------------- */

  const handlePrint = () => {
    if (!filteredTransactions.length) {
      setNotice("No collection records available to print.");
      return;
    }

    window.print();
  };

  /* -------------------------------------------------------
     ADVANCE FILTER RESET
  ------------------------------------------------------- */

  const resetAdvanceFilters = () => {
    setAcademicFee("All Academic Fees");
    setTransportFee("All Transport Fees");
    setClassFilter("All Classes");
    setStreamFilter("All Streams");
    setReportWithInstallment(false);
  };

  const handleAdvanceApply = () => {
    setShowAdvance(false);
  };

  /* -------------------------------------------------------
     RENDER
  ------------------------------------------------------- */

  return (
    <div className="cr-page">
      <div className="cr-container">

        {/* PAGE HEADER */}

        <div className="cr-header">
          <div className="cr-heading">
            <div className="cr-heading-icon">
              <Receipt size={22} />
            </div>

            <div>
              <h1>Collection Report</h1>
              <p>View and manage student fee collection transactions</p>
            </div>
          </div>

          <div className="cr-header-actions">
            <button
              type="button"
              className="cr-btn cr-btn-outline"
              onClick={handlePrint}
            >
              <Printer size={16} />
              Print
            </button>

            <button
              type="button"
              className="cr-btn cr-btn-primary"
              onClick={handleExport}
            >
              <Download size={16} />
              Export CSV
            </button>
          </div>
        </div>

        {/* FILTER PANEL */}

        <section className="cr-filter-panel">
          <div className="cr-section-heading">
            <div className="cr-section-title">
              <Filter size={18} />
              <h2>Search Collection</h2>
            </div>

            <button
              type="button"
              className="cr-advance-btn"
              onClick={() => setShowAdvance(true)}
            >
              <SlidersHorizontal size={16} />
              Advance Filter
            </button>
          </div>

          <div className="cr-filter-grid">
            <div className="cr-field">
              <label htmlFor="cr-start-date">From Date</label>
              <div className="cr-input-wrap">
                <CalendarDays size={17} />
                <input
                  id="cr-start-date"
                  type="date"
                  value={startDate}
                  max={endDate || undefined}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
            </div>

            <div className="cr-field">
              <label htmlFor="cr-end-date">To Date</label>
              <div className="cr-input-wrap">
                <CalendarDays size={17} />
                <input
                  id="cr-end-date"
                  type="date"
                  value={endDate}
                  min={startDate || undefined}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </div>

            <div className="cr-field">
              <label htmlFor="cr-user">User</label>
              <div className="cr-select-wrap">
                <select
                  id="cr-user"
                  value={user}
                  onChange={(e) => setUser(e.target.value)}
                >
                  <option>All User</option>
                  <option>Demo school</option>
                </select>
                <ChevronDown size={16} />
              </div>
            </div>

            <div className="cr-field">
              <label htmlFor="cr-payment-mode">Payment Mode</label>
              <div className="cr-select-wrap">
                <select
                  id="cr-payment-mode"
                  value={paymentMode}
                  onChange={(e) => setPaymentMode(e.target.value)}
                >
                  <option>ALL Mode</option>
                  <option>Cash</option>
                  <option>Cheque</option>
                  <option>Net Banking</option>
                  <option>UPI</option>
                  <option>Credit Card</option>
                  <option>Debit Card</option>
                  <option>Payment Gateway</option>
                </select>
                <ChevronDown size={16} />
              </div>
            </div>
          </div>

          <div className="cr-filter-footer">
            <p className="cr-filter-hint">
              Select a date range and click Apply to view collection records.
            </p>

            <div className="cr-filter-actions">
              <button
                type="button"
                className="cr-btn cr-btn-light"
                onClick={handleReset}
              >
                <RotateCcw size={15} />
                Reset
              </button>

              <button
                type="button"
                className="cr-btn cr-btn-primary cr-apply-btn"
                onClick={handleApply}
              >
                <Search size={16} />
                Apply
              </button>
            </div>
          </div>

          {notice && (
            <div className="cr-notice">
              <AlertCircle size={16} />
              <span>{notice}</span>
              <button
                type="button"
                aria-label="Close message"
                onClick={() => setNotice("")}
              >
                <X size={15} />
              </button>
            </div>
          )}
        </section>

        {/* SUMMARY CARDS */}

        <div className="cr-summary-grid">
          <div className="cr-summary-card">
            <div className="cr-summary-icon">
              <IndianRupee size={21} />
            </div>
            <div>
              <span>Total Collection</span>
              <h3>{formatCurrency(totalCollection)}</h3>
            </div>
          </div>

          <div className="cr-summary-card">
            <div className="cr-summary-icon cr-summary-icon-aqua">
              <Receipt size={21} />
            </div>
            <div>
              <span>Total Transactions</span>
              <h3>{totalTransactions}</h3>
            </div>
          </div>

          <div className="cr-summary-card">
            <div className="cr-summary-icon cr-summary-icon-light">
              <Users size={21} />
            </div>
            <div>
              <span>Total Students</span>
              <h3>{totalStudents}</h3>
            </div>
          </div>

          <button
            type="button"
            className="cr-summary-detail-btn"
            onClick={() => setShowSummary(true)}
          >
            <Eye size={17} />
            View Summary
          </button>
        </div>

        {/* TRANSACTION TABLE */}

        <section className="cr-table-panel">
          <div className="cr-table-heading">
            <div>
              <h2>Transaction Details</h2>
              <p>
                {appliedFilters
                  ? `Showing records from ${formatDate(
                      appliedFilters.startDate
                    )} to ${formatDate(appliedFilters.endDate)}`
                  : "Apply date filters to view transaction details"}
              </p>
            </div>

            {appliedFilters && !appliedFilters.sameDate && (
              <span className="cr-result-count">
                {totalTransactions} Records
              </span>
            )}
          </div>

          {!appliedFilters ? (
            <div className="cr-empty-state">
              <div className="cr-empty-icon">
                <CalendarDays size={30} />
              </div>
              <h3>Select Date Range</h3>
              <p>
                Choose From Date and To Date, then click Apply to view student
                collection details.
              </p>
            </div>
          ) : appliedFilters.sameDate || totalTransactions === 0 ? (
            <div className="cr-empty-state">
              <div className="cr-empty-icon">
                <FileSearch size={30} />
              </div>
              <h3>No Collection Found</h3>
              <p>
                {appliedFilters.sameDate
                  ? "Start Date and End Date are the same. Please select a different date range."
                  : "No collection transactions were found for the selected filters. Try another date range or reset your filters."}
              </p>
            </div>
          ) : (
            <>
              <div className="cr-table-scroll">
                <table className="cr-table">
                  <thead>
                    <tr>
                      <th>Receipt No.</th>
                      <th>Date</th>
                      <th>Student Details</th>
                      <th>Class</th>
                      <th>Stream</th>
                      <th>Fee Details</th>
                      <th>Payment Mode</th>
                      <th>Amount</th>
                      <th>Collected By</th>
                    </tr>
                  </thead>

                  <tbody>
                    {paginatedTransactions.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <span className="cr-receipt-number">
                            {item.receiptNo}
                          </span>
                        </td>

                        <td className="cr-date-cell">
                          {formatDate(item.date)}
                        </td>

                        <td>
                          <div className="cr-student-cell">
                            <div className="cr-student-avatar">
                              {item.student.name.charAt(0).toUpperCase()}
                            </div>

                            <div>
                              <strong>{item.student.name}</strong>
                              <span>
                                Scholar No: {item.student.scholarNo}
                              </span>
                            </div>
                          </div>
                        </td>

                        <td>
                          <span className="cr-class-value">
                            {item.student.classNo} - {item.student.section}
                          </span>
                        </td>

                        <td>{item.student.stream}</td>

                        <td>
                          <div className="cr-fee-cell">
                            <strong>{item.feeType}</strong>
                            <span>{item.installment}</span>
                          </div>
                        </td>

                        <td>
                          <span className="cr-payment-tag">
                            {item.paymentMode}
                          </span>
                        </td>

                        <td className="cr-amount-cell">
                          {formatCurrency(item.amount)}
                        </td>

                        <td>{item.collectedBy}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* PAGINATION */}

              <div className="cr-pagination">
                <div className="cr-pagination-left">
                  <span>Rows per page</span>

                  <select
                    value={perPage}
                    onChange={(e) => {
                      setPerPage(Number(e.target.value));
                      setCurrentPage(1);
                    }}
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                    <option value={50}>50</option>
                  </select>

                  <span className="cr-pagination-range">
                    {firstItem}–{lastItem} of {totalTransactions}
                  </span>
                </div>

                <div className="cr-pagination-controls">
                  <button
                    type="button"
                    aria-label="Previous page"
                    disabled={currentPage <= 1}
                    onClick={() =>
                      setCurrentPage((page) => Math.max(1, page - 1))
                    }
                  >
                    <ChevronLeft size={18} />
                  </button>

                  <span>
                    {currentPage} / {totalPages}
                  </span>

                  <button
                    type="button"
                    aria-label="Next page"
                    disabled={currentPage >= totalPages}
                    onClick={() =>
                      setCurrentPage((page) =>
                        Math.min(totalPages, page + 1)
                      )
                    }
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </>
          )}
        </section>
      </div>

      {/* ADVANCE FILTER MODAL */}

      {showAdvance && (
        <div
          className="cr-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setShowAdvance(false);
          }}
        >
          <div className="cr-modal cr-advance-modal">
            <div className="cr-modal-header">
              <div>
                <div className="cr-modal-icon">
                  <SlidersHorizontal size={19} />
                </div>
                <div>
                  <h2>Advance Filter</h2>
                  <p>Refine your collection report</p>
                </div>
              </div>

              <button
                type="button"
                className="cr-modal-close"
                onClick={() => setShowAdvance(false)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="cr-modal-body">
              <div className="cr-advance-grid">
                <div className="cr-field">
                  <label>Academic Fees</label>
                  <div className="cr-select-wrap">
                    <select
                      value={academicFee}
                      onChange={(e) => setAcademicFee(e.target.value)}
                    >
                      <option>All Academic Fees</option>
                      <option>Opening Amount</option>
                      <option>1ST INSTALLMENT</option>
                      <option>2ND INSTALLMENT</option>
                      <option>3RD INSTALLMENT</option>
                      <option>admission</option>
                    </select>
                    <ChevronDown size={16} />
                  </div>
                </div>

                <div className="cr-field">
                  <label>Transport Fees</label>
                  <div className="cr-select-wrap">
                    <select
                      value={transportFee}
                      onChange={(e) => setTransportFee(e.target.value)}
                    >
                      <option>All Transport Fees</option>
                      <option>Opening Amount</option>
                      <option>1ST INSTALLMENT</option>
                      <option>2ND INSTALLMENT</option>
                      <option>3RD INSTALLMENT</option>
                    </select>
                    <ChevronDown size={16} />
                  </div>
                </div>

                <div className="cr-field">
                  <label>Class</label>
                  <div className="cr-select-wrap">
                    <select
                      value={classFilter}
                      onChange={(e) => setClassFilter(e.target.value)}
                    >
                      <option>All Classes</option>
                      <option value="5">Class 5</option>
                      <option value="6">Class 6</option>
                      <option value="7">Class 7</option>
                      <option value="8">Class 8</option>
                    </select>
                    <ChevronDown size={16} />
                  </div>
                </div>

                <div className="cr-field">
                  <label>Stream</label>
                  <div className="cr-select-wrap">
                    <select
                      value={streamFilter}
                      onChange={(e) => setStreamFilter(e.target.value)}
                    >
                      <option>All Streams</option>
                      <option>Primary</option>
                      <option>Secondary</option>
                    </select>
                    <ChevronDown size={16} />
                  </div>
                </div>
              </div>

              <label className="cr-checkbox-row">
                <input
                  type="checkbox"
                  checked={reportWithInstallment}
                  onChange={(e) =>
                    setReportWithInstallment(e.target.checked)
                  }
                />
                <span className="cr-custom-checkbox">
                  <CheckCircle2 size={14} />
                </span>
                <span>Report with Installment</span>
              </label>
            </div>

            <div className="cr-modal-footer">
              <button
                type="button"
                className="cr-btn cr-btn-light"
                onClick={resetAdvanceFilters}
              >
                <RotateCcw size={15} />
                Reset
              </button>

              <button
                type="button"
                className="cr-btn cr-btn-primary"
                onClick={handleAdvanceApply}
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* COLLECTION SUMMARY MODAL */}

      {showSummary && (
        <div
          className="cr-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setShowSummary(false);
          }}
        >
          <div className="cr-modal cr-summary-modal">
            <div className="cr-modal-header">
              <div>
                <div className="cr-modal-icon">
                  <Receipt size={19} />
                </div>
                <div>
                  <h2>Collection Summary</h2>
                  <p>Summary of applied collection records</p>
                </div>
              </div>

              <button
                type="button"
                className="cr-modal-close"
                onClick={() => setShowSummary(false)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="cr-modal-body">
              <div className="cr-summary-modal-grid">
                <div className="cr-summary-modal-item">
                  <span>Total Collection</span>
                  <strong>{formatCurrency(totalCollection)}</strong>
                </div>

                <div className="cr-summary-modal-item">
                  <span>Total Transactions</span>
                  <strong>{totalTransactions}</strong>
                </div>

                <div className="cr-summary-modal-item">
                  <span>Total Students</span>
                  <strong>{totalStudents}</strong>
                </div>
              </div>

              {appliedFilters && (
                <div className="cr-summary-date">
                  <CalendarDays size={16} />
                  <span>
                    {formatDate(appliedFilters.startDate)} —{" "}
                    {formatDate(appliedFilters.endDate)}
                  </span>
                </div>
              )}

              {!appliedFilters && (
                <p className="cr-summary-empty">
                  Apply a date range to calculate the collection summary.
                </p>
              )}
            </div>

            <div className="cr-modal-footer cr-summary-footer">
              <button
                type="button"
                className="cr-btn cr-btn-primary"
                onClick={() => setShowSummary(false)}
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

export default Collectionreport;
