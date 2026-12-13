
import React, { useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileSpreadsheet,
  Printer,
  Search,
  FileText,
  Wallet,
  X,
} from "lucide-react";
import "./Statement.css";

const INITIAL_TRANSACTIONS = [
  {
    id: 1,
    date: "2026-12-01",
    voucherNo: "RV-001",
    type: "Receipt",
    ledger: "Cash",
    debit: 0,
    credit: 12500,
    balance: 12500,
    narration: "Student fee collection",
  },
  {
    id: 2,
    date: "2026-12-02",
    voucherNo: "PV-001",
    type: "Payment",
    ledger: "Cash",
    debit: 3500,
    credit: 0,
    balance: 9000,
    narration: "Office stationery purchase",
  },
  {
    id: 3,
    date: "2026-12-03",
    voucherNo: "RV-002",
    type: "Receipt",
    ledger: "SBI",
    debit: 0,
    credit: 25000,
    balance: 25000,
    narration: "Tuition fee deposited",
  },
  {
    id: 4,
    date: "2026-12-04",
    voucherNo: "PV-002",
    type: "Payment",
    ledger: "SBI",
    debit: 8000,
    credit: 0,
    balance: 17000,
    narration: "Staff salary payment",
  },
  {
    id: 5,
    date: "2026-12-05",
    voucherNo: "RV-003",
    type: "Receipt",
    ledger: "Cash",
    debit: 0,
    credit: 6800,
    balance: 15800,
    narration: "Transport fee collection",
  },
  {
    id: 6,
    date: "2026-12-06",
    voucherNo: "PV-003",
    type: "Payment",
    ledger: "SBI",
    debit: 4200,
    credit: 0,
    balance: 12800,
    narration: "Electricity bill payment",
  },
  {
    id: 7,
    date: "2026-12-07",
    voucherNo: "RV-004",
    type: "Receipt",
    ledger: "SBI",
    debit: 0,
    credit: 15000,
    balance: 27800,
    narration: "Admission fee collection",
  },
  {
    id: 8,
    date: "2026-12-08",
    voucherNo: "PV-004",
    type: "Payment",
    ledger: "Cash",
    debit: 2200,
    credit: 0,
    balance: 13600,
    narration: "Classroom maintenance",
  },
  {
    id: 9,
    date: "2026-12-09",
    voucherNo: "RV-005",
    type: "Receipt",
    ledger: "Cash",
    debit: 0,
    credit: 9500,
    balance: 23100,
    narration: "Examination fee collection",
  },
  {
    id: 10,
    date: "2026-12-10",
    voucherNo: "PV-005",
    type: "Payment",
    ledger: "SBI",
    debit: 5600,
    credit: 0,
    balance: 22200,
    narration: "School equipment purchase",
  },
  {
    id: 11,
    date: "2026-12-10",
    voucherNo: "RV-006",
    type: "Receipt",
    ledger: "SBI",
    debit: 0,
    credit: 18000,
    balance: 40200,
    narration: "Annual fee collection",
  },
  {
    id: 12,
    date: "2026-12-11",
    voucherNo: "PV-006",
    type: "Payment",
    ledger: "Cash",
    debit: 1200,
    credit: 0,
    balance: 21900,
    narration: "Cleaning supplies",
  },
  {
    id: 13,
    date: "2026-12-12",
    voucherNo: "RV-007",
    type: "Receipt",
    ledger: "Cash",
    debit: 0,
    credit: 7200,
    balance: 29100,
    narration: "Library fee collection",
  },
  {
    id: 14,
    date: "2026-12-14",
    voucherNo: "PV-007",
    type: "Payment",
    ledger: "SBI",
    debit: 3000,
    credit: 0,
    balance: 37200,
    narration: "Internet and software charges",
  },
  {
    id: 15,
    date: "2026-12-15",
    voucherNo: "RV-008",
    type: "Receipt",
    ledger: "SBI",
    debit: 0,
    credit: 11000,
    balance: 48200,
    narration: "Student fee collection",
  },
  {
    id: 16,
    date: "2026-12-16",
    voucherNo: "PV-008",
    type: "Payment",
    ledger: "Cash",
    debit: 1800,
    credit: 0,
    balance: 27300,
    narration: "Sports materials",
  },
  {
    id: 17,
    date: "2026-12-18",
    voucherNo: "RV-009",
    type: "Receipt",
    ledger: "Cash",
    debit: 0,
    credit: 5400,
    balance: 32700,
    narration: "Activity fee collection",
  },
  {
    id: 18,
    date: "2026-12-20",
    voucherNo: "PV-009",
    type: "Payment",
    ledger: "SBI",
    debit: 2400,
    credit: 0,
    balance: 45800,
    narration: "Printing and photocopy charges",
  },
];

const LEDGERS = ["All Ledgers", "Cash", "SBI"];

const formatDate = (date) => {
  if (!date) return "-";
  const [year, month, day] = date.split("-");
  return `${day}-${month}-${year}`;
};

const formatMoney = (amount) =>
  `₹ ${Number(amount || 0).toLocaleString("en-IN")}`;

const Statement = () => {
  const [ledger, setLedger] = useState("All Ledgers");
  const [startDate, setStartDate] = useState("2026-12-01");
  const [endDate, setEndDate] = useState("2026-12-10");
  const [appliedFilters, setAppliedFilters] = useState({
    ledger: "All Ledgers",
    startDate: "2026-12-01",
    endDate: "2026-12-10",
  });

  const [transactions] = useState(INITIAL_TRANSACTIONS);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const pageSize = 10;

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((item) => {
        const matchesLedger =
          appliedFilters.ledger === "All Ledgers" ||
          item.ledger === appliedFilters.ledger;

        const matchesStart =
          !appliedFilters.startDate ||
          item.date >= appliedFilters.startDate;

        const matchesEnd =
          !appliedFilters.endDate ||
          item.date <= appliedFilters.endDate;

        const search = searchText.toLowerCase().trim();

        const matchesSearch =
          !search ||
          item.voucherNo.toLowerCase().includes(search) ||
          item.ledger.toLowerCase().includes(search) ||
          item.type.toLowerCase().includes(search) ||
          item.narration.toLowerCase().includes(search);

        return (
          matchesLedger &&
          matchesStart &&
          matchesEnd &&
          matchesSearch
        );
      })
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [transactions, appliedFilters, searchText]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTransactions.length / pageSize)
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedTransactions = filteredTransactions.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const totalDebit = filteredTransactions.reduce(
    (sum, item) => sum + Number(item.debit || 0),
    0
  );

  const totalCredit = filteredTransactions.reduce(
    (sum, item) => sum + Number(item.credit || 0),
    0
  );

  const handleGetStatement = () => {
    if (startDate && endDate && startDate > endDate) {
      window.alert("Start date cannot be later than end date.");
      return;
    }

    setAppliedFilters({
      ledger,
      startDate,
      endDate,
    });
    setCurrentPage(1);
  };

  const handleReset = () => {
    setLedger("All Ledgers");
    setStartDate("");
    setEndDate("");
    setSearchText("");
    setAppliedFilters({
      ledger: "All Ledgers",
      startDate: "",
      endDate: "",
    });
    setCurrentPage(1);
  };

  const exportExcel = () => {
    if (!filteredTransactions.length) {
      window.alert("No statement records available to export.");
      return;
    }

    const headers = [
      "S.No.",
      "Date",
      "Voucher No.",
      "Type",
      "Ledger",
      "Debit",
      "Credit",
      "Balance",
      "Narration",
    ];

    const rows = filteredTransactions.map((item, index) => [
      index + 1,
      formatDate(item.date),
      item.voucherNo,
      item.type,
      item.ledger,
      item.debit,
      item.credit,
      item.balance,
      item.narration,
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
    link.download = "school-statement.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    if (!filteredTransactions.length) {
      window.alert("No statement records available to print.");
      return;
    }
    window.print();
  };

  const getPageNumbers = () => {
    const pages = [];
    const start = Math.max(1, safePage - 2);
    const end = Math.min(totalPages, safePage + 2);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="statement-page">
      <div className="statement-header">
        <div className="statement-heading">
          <div className="statement-heading-icon">
            <FileText size={23} />
          </div>
          <div>
            <h2>Statement</h2>
            <p>View and manage your account transactions</p>
          </div>
        </div>

        <div className="statement-header-actions">
          <button
            type="button"
            className="statement-btn statement-btn-print"
            onClick={handlePrint}
          >
            <Printer size={16} />
            Print
          </button>

          <button
            type="button"
            className="statement-btn statement-btn-excel"
            onClick={exportExcel}
          >
            <FileSpreadsheet size={16} />
            Excel
          </button>
        </div>
      </div>

      <div className="statement-filter-panel">
        <div className="statement-filter-grid">
          <div className="statement-filter-field statement-ledger-field">
            <label htmlFor="statement-ledger">Select Ledger</label>
            <div className="statement-select-wrap">
              <select
                id="statement-ledger"
                value={ledger}
                onChange={(e) => setLedger(e.target.value)}
              >
                {LEDGERS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <ChevronDown size={17} />
            </div>
          </div>

          <div className="statement-filter-field">
            <label htmlFor="statement-start">Start Date</label>
            <div className="statement-date-wrap">
              <input
                id="statement-start"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
              <CalendarDays size={16} />
            </div>
          </div>

          <div className="statement-filter-field">
            <label htmlFor="statement-end">End Date</label>
            <div className="statement-date-wrap">
              <input
                id="statement-end"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
              <CalendarDays size={16} />
            </div>
          </div>

          <div className="statement-filter-buttons">
            <button
              type="button"
              className="statement-btn statement-btn-get"
              onClick={handleGetStatement}
            >
              Get
            </button>

            <button
              type="button"
              className="statement-btn statement-btn-reset"
              onClick={handleReset}
            >
              <X size={15} />
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="statement-summary">
        <div className="statement-summary-card">
          <div className="statement-summary-icon">
            <Wallet size={19} />
          </div>
          <div>
            <span>Total Transactions</span>
            <strong>{filteredTransactions.length}</strong>
          </div>
        </div>

        <div className="statement-summary-card">
          <div className="statement-summary-icon debit-icon">
            <FileText size={19} />
          </div>
          <div>
            <span>Total Debit</span>
            <strong>{formatMoney(totalDebit)}</strong>
          </div>
        </div>

        <div className="statement-summary-card">
          <div className="statement-summary-icon credit-icon">
            <FileText size={19} />
          </div>
          <div>
            <span>Total Credit</span>
            <strong>{formatMoney(totalCredit)}</strong>
          </div>
        </div>
      </div>

      <div className="statement-content">
        <div className="statement-toolbar">
          <div className="statement-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search voucher, ledger or narration..."
              value={searchText}
              onChange={(e) => {
                setSearchText(e.target.value);
                setCurrentPage(1);
              }}
            />
            {searchText && (
              <button
                type="button"
                className="statement-search-clear"
                onClick={() => setSearchText("")}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <span className="statement-record-count">
            Showing <strong>{filteredTransactions.length}</strong> records
          </span>
        </div>

        {filteredTransactions.length > 0 ? (
          <>
            <div className="statement-table-wrap">
              <table className="statement-table">
                <thead>
                  <tr>
                    <th>S. NO.</th>
                    <th>DATE</th>
                    <th>VOUCHER NO.</th>
                    <th>TYPE</th>
                    <th>LEDGER NAME</th>
                    <th>DEBIT</th>
                    <th>CREDIT</th>
                    <th>BALANCE</th>
                    <th>NARRATION</th>
                  </tr>
                </thead>

                <tbody>
                  {paginatedTransactions.map((item, index) => (
                    <tr key={item.id}>
                      <td>{(safePage - 1) * pageSize + index + 1}</td>
                      <td>{formatDate(item.date)}</td>
                      <td className="statement-voucher-number">
                        {item.voucherNo}
                      </td>
                      <td>
                        <span
                          className={`statement-type ${
                            item.type === "Receipt"
                              ? "statement-type-receipt"
                              : "statement-type-payment"
                          }`}
                        >
                          {item.type}
                        </span>
                      </td>
                      <td>{item.ledger}</td>
                      <td className="statement-debit">
                        {item.debit ? formatMoney(item.debit) : "-"}
                      </td>
                      <td className="statement-credit">
                        {item.credit ? formatMoney(item.credit) : "-"}
                      </td>
                      <td className="statement-balance">
                        {formatMoney(item.balance)}
                      </td>
                      <td className="statement-narration">
                        {item.narration}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="statement-mobile-list">
              {paginatedTransactions.map((item, index) => (
                <div className="statement-mobile-card" key={item.id}>
                  <div className="statement-mobile-card-top">
                    <div>
                      <span className="statement-mobile-number">
                        TRANSACTION #
                        {(safePage - 1) * pageSize + index + 1}
                      </span>
                      <h3>{item.voucherNo}</h3>
                      <span className="statement-mobile-date">
                        {formatDate(item.date)}
                      </span>
                    </div>

                    <span
                      className={`statement-type ${
                        item.type === "Receipt"
                          ? "statement-type-receipt"
                          : "statement-type-payment"
                      }`}
                    >
                      {item.type}
                    </span>
                  </div>

                  <div className="statement-mobile-details">
                    <div>
                      <span>Ledger</span>
                      <strong>{item.ledger}</strong>
                    </div>
                    <div>
                      <span>Debit</span>
                      <strong className="statement-debit">
                        {item.debit ? formatMoney(item.debit) : "-"}
                      </strong>
                    </div>
                    <div>
                      <span>Credit</span>
                      <strong className="statement-credit">
                        {item.credit ? formatMoney(item.credit) : "-"}
                      </strong>
                    </div>
                    <div>
                      <span>Balance</span>
                      <strong className="statement-balance">
                        {formatMoney(item.balance)}
                      </strong>
                    </div>
                    <div className="statement-mobile-narration">
                      <span>Narration</span>
                      <strong>{item.narration}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="statement-pagination">
              <span className="statement-pagination-info">
                Showing {(safePage - 1) * pageSize + 1} to{" "}
                {Math.min(safePage * pageSize, filteredTransactions.length)}{" "}
                of {filteredTransactions.length} records
              </span>

              <div className="statement-pagination-controls">
                <button
                  type="button"
                  className="statement-page-btn"
                  disabled={safePage === 1}
                  onClick={() => setCurrentPage((page) => page - 1)}
                  aria-label="Previous page"
                >
                  <ChevronLeft size={16} />
                </button>

                {getPageNumbers().map((page) => (
                  <button
                    type="button"
                    key={page}
                    className={`statement-page-btn ${
                      safePage === page ? "active" : ""
                    }`}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                ))}

                <button
                  type="button"
                  className="statement-page-btn"
                  disabled={safePage === totalPages}
                  onClick={() => setCurrentPage((page) => page + 1)}
                  aria-label="Next page"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="statement-empty">
            <div className="statement-empty-icon">
              <FileText size={29} />
            </div>
            <h3>No Statement Found</h3>
            <p>
              No transactions match the selected ledger and date range.
              Try changing your filters to see available records.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Statement;
