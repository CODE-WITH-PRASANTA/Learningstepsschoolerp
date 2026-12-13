
import React, { useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronDown,
  Search,
  Printer,
  FileSpreadsheet,
  FileText,
  Receipt,
  Wallet,
  TrendingDown,
  X,
  Filter,
} from "lucide-react";
import "./Expensereport.css";

const INITIAL_EXPENSES = [
  { id: 1, date: "2026-12-10", voucher: "PV-001", ledger: "Cash", mode: "Cash", expenseType: "Stationery", amount: 2450, narration: "Office stationery purchase" },
  { id: 2, date: "2026-12-09", voucher: "PV-002", ledger: "SBI Bank", mode: "Online", expenseType: "Electricity", amount: 5800, narration: "Monthly electricity bill" },
  { id: 3, date: "2026-12-08", voucher: "PV-003", ledger: "Cash", mode: "Cash", expenseType: "Maintenance", amount: 3200, narration: "Classroom maintenance" },
  { id: 4, date: "2026-12-07", voucher: "PV-004", ledger: "HDFC Bank", mode: "Cheque", expenseType: "Transport", amount: 12500, narration: "School vehicle fuel expenses" },
  { id: 5, date: "2026-12-06", voucher: "PV-005", ledger: "SBI Bank", mode: "Online", expenseType: "Salary", amount: 45000, narration: "Staff salary payment" },
  { id: 6, date: "2026-12-05", voucher: "PV-006", ledger: "Cash", mode: "Cash", expenseType: "Cleaning", amount: 1800, narration: "Cleaning materials" },
  { id: 7, date: "2026-12-04", voucher: "PV-007", ledger: "HDFC Bank", mode: "Online", expenseType: "Internet", amount: 1499, narration: "Internet service bill" },
  { id: 8, date: "2026-12-03", voucher: "PV-008", ledger: "SBI Bank", mode: "Cheque", expenseType: "Furniture", amount: 8900, narration: "Library furniture repair" },
  { id: 9, date: "2026-12-02", voucher: "PV-009", ledger: "Cash", mode: "Cash", expenseType: "Sports", amount: 2750, narration: "Sports equipment purchase" },
  { id: 10, date: "2026-12-01", voucher: "PV-010", ledger: "SBI Bank", mode: "Online", expenseType: "Examination", amount: 4200, narration: "Examination materials" },
];

const formatDate = (date) => {
  if (!date) return "-";
  const [year, month, day] = date.split("-");
  return `${day}-${month}-${year}`;
};

const formatCurrency = (amount) =>
  `₹ ${Number(amount).toLocaleString("en-IN")}`;

const uniqueValues = (key) => [
  ...new Set(INITIAL_EXPENSES.map((item) => item[key])),
];

export default function Expensereport() {
  const [expenses] = useState(INITIAL_EXPENSES);
  const [startDate, setStartDate] = useState("2026-12-01");
  const [endDate, setEndDate] = useState("2026-12-10");
  const [ledger, setLedger] = useState("All");
  const [mode, setMode] = useState("All");
  const [expenseType, setExpenseType] = useState("All");
  const [sortBy, setSortBy] = useState("Date");
  const [search, setSearch] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({
    startDate: "2026-12-01",
    endDate: "2026-12-10",
    ledger: "All",
    mode: "All",
    expenseType: "All",
    sortBy: "Date",
  });
  const [page, setPage] = useState(1);

  const pageSize = 10;

  const filteredExpenses = useMemo(() => {
    let result = expenses.filter((item) => {
      const matchesDate =
        item.date >= appliedFilters.startDate &&
        item.date <= appliedFilters.endDate;

      const matchesLedger =
        appliedFilters.ledger === "All" ||
        item.ledger === appliedFilters.ledger;

      const matchesMode =
        appliedFilters.mode === "All" ||
        item.mode === appliedFilters.mode;

      const matchesType =
        appliedFilters.expenseType === "All" ||
        item.expenseType === appliedFilters.expenseType;

      const searchText = search.trim().toLowerCase();
      const matchesSearch =
        !searchText ||
        [
          item.voucher,
          item.ledger,
          item.mode,
          item.expenseType,
          item.narration,
          String(item.amount),
        ].some((value) => String(value).toLowerCase().includes(searchText));

      return (
        matchesDate &&
        matchesLedger &&
        matchesMode &&
        matchesType &&
        matchesSearch
      );
    });

    result.sort((a, b) => {
      if (appliedFilters.sortBy === "Amount: Low to High") {
        return a.amount - b.amount;
      }
      if (appliedFilters.sortBy === "Amount: High to Low") {
        return b.amount - a.amount;
      }
      if (appliedFilters.sortBy === "Expense Type") {
        return a.expenseType.localeCompare(b.expenseType);
      }
      return b.date.localeCompare(a.date);
    });

    return result;
  }, [expenses, appliedFilters, search]);

  const totalAmount = filteredExpenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const totalPages = Math.max(1, Math.ceil(filteredExpenses.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginatedExpenses = filteredExpenses.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleGet = () => {
    if (startDate && endDate && startDate > endDate) {
      alert("Start date cannot be after end date.");
      return;
    }

    setAppliedFilters({
      startDate,
      endDate,
      ledger,
      mode,
      expenseType,
      sortBy,
    });
    setPage(1);
  };

  const handleReset = () => {
    setStartDate("2026-12-01");
    setEndDate("2026-12-10");
    setLedger("All");
    setMode("All");
    setExpenseType("All");
    setSortBy("Date");
    setSearch("");
    setAppliedFilters({
      startDate: "2026-12-01",
      endDate: "2026-12-10",
      ledger: "All",
      mode: "All",
      expenseType: "All",
      sortBy: "Date",
    });
    setPage(1);
  };

  const downloadExcel = () => {
    const headers = [
      "S. No.",
      "Date",
      "Voucher No.",
      "Ledger",
      "Payment Mode",
      "Expense Type",
      "Amount",
      "Narration",
    ];

    const rows = filteredExpenses.map((item, index) => [
      index + 1,
      formatDate(item.date),
      item.voucher,
      item.ledger,
      item.mode,
      item.expenseType,
      item.amount,
      item.narration,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Expense_Report.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="expense-report-page">
      <div className="expense-report-header">
        <div className="expense-report-title">
          <div className="expense-report-title-icon">
            <FileText size={22} />
          </div>
          <div>
            <h2>Expense Report</h2>
            <p>View and manage school expense records</p>
          </div>
        </div>

        <div className="expense-report-actions">
          <button
            className="er-btn er-btn-print"
            onClick={() => window.print()}
            type="button"
          >
            <Printer size={15} />
            Print
          </button>
          <button
            className="er-btn er-btn-excel"
            onClick={downloadExcel}
            type="button"
          >
            <FileSpreadsheet size={15} />
            Excel
          </button>
        </div>
      </div>

      <section className="er-filter-panel">
        <div className="er-filter-grid">
          <div className="er-filter-field">
            <label>Start Date</label>
            <div className="er-date-input">
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
              <CalendarDays size={15} />
            </div>
          </div>

          <div className="er-filter-field">
            <label>End Date</label>
            <div className="er-date-input">
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
              <CalendarDays size={15} />
            </div>
          </div>

          <div className="er-filter-field">
            <label>All Ledger</label>
            <div className="er-select-wrap">
              <select value={ledger} onChange={(e) => setLedger(e.target.value)}>
                <option value="All">Select All</option>
                {uniqueValues("ledger").map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
              <ChevronDown size={16} />
            </div>
          </div>

          <div className="er-filter-field">
            <label>All Mode</label>
            <div className="er-select-wrap">
              <select value={mode} onChange={(e) => setMode(e.target.value)}>
                <option value="All">Select All</option>
                {uniqueValues("mode").map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
              <ChevronDown size={16} />
            </div>
          </div>

          <div className="er-filter-field">
            <label>All Expense Type</label>
            <div className="er-select-wrap">
              <select
                value={expenseType}
                onChange={(e) => setExpenseType(e.target.value)}
              >
                <option value="All">Select All</option>
                {uniqueValues("expenseType").map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
              <ChevronDown size={16} />
            </div>
          </div>

          <div className="er-filter-field">
            <label>Sort By</label>
            <div className="er-select-wrap">
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option>Date</option>
                <option>Amount: Low to High</option>
                <option>Amount: High to Low</option>
                <option>Expense Type</option>
              </select>
              <ChevronDown size={16} />
            </div>
          </div>

          <div className="er-filter-buttons">
            <button className="er-btn er-btn-get" onClick={handleGet} type="button">
              <Filter size={14} />
              Get
            </button>
            <button
              className="er-btn er-btn-reset"
              onClick={handleReset}
              type="button"
            >
              <X size={14} />
              Reset
            </button>
          </div>
        </div>
      </section>

      <section className="er-summary-grid">
        <div className="er-summary-card">
          <div className="er-summary-icon"><Receipt size={20} /></div>
          <div>
            <span>Total Expenses</span>
            <strong>{filteredExpenses.length}</strong>
          </div>
        </div>
        <div className="er-summary-card">
          <div className="er-summary-icon er-summary-orange"><TrendingDown size={20} /></div>
          <div>
            <span>Total Amount</span>
            <strong>{formatCurrency(totalAmount)}</strong>
          </div>
        </div>
        <div className="er-summary-card">
          <div className="er-summary-icon er-summary-green"><Wallet size={20} /></div>
          <div>
            <span>Average Expense</span>
            <strong>
              {formatCurrency(
                filteredExpenses.length
                  ? Math.round(totalAmount / filteredExpenses.length)
                  : 0
              )}
            </strong>
          </div>
        </div>
      </section>

      <section className="er-content">
        <div className="er-toolbar">
          <div className="er-search">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search voucher, ledger, expense type..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
            {search && (
              <button
                type="button"
                className="er-clear-search"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>
          <span className="er-count">
            Showing <strong>{filteredExpenses.length}</strong> records
          </span>
        </div>

        {filteredExpenses.length > 0 ? (
          <>
            <div className="er-table-wrap">
              <table className="er-table">
                <thead>
                  <tr>
                    <th>S. NO.</th>
                    <th>DATE</th>
                    <th>VOUCHER NO.</th>
                    <th>LEDGER NAME</th>
                    <th>PAYMENT MODE</th>
                    <th>EXPENSE TYPE</th>
                    <th>AMOUNT</th>
                    <th>NARRATION</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedExpenses.map((item, index) => (
                    <tr key={item.id}>
                      <td>{(currentPage - 1) * pageSize + index + 1}</td>
                      <td>{formatDate(item.date)}</td>
                      <td className="er-voucher">{item.voucher}</td>
                      <td>{item.ledger}</td>
                      <td>{item.mode}</td>
                      <td>
                        <span className="er-type-pill">{item.expenseType}</span>
                      </td>
                      <td className="er-amount">{formatCurrency(item.amount)}</td>
                      <td className="er-narration" title={item.narration}>
                        {item.narration}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="er-mobile-list">
              {paginatedExpenses.map((item, index) => (
                <article className="er-mobile-card" key={item.id}>
                  <div className="er-mobile-card-top">
                    <div>
                      <span className="er-mobile-label">VOUCHER NO.</span>
                      <h3>{item.voucher}</h3>
                      <span className="er-mobile-date">{formatDate(item.date)}</span>
                    </div>
                    <strong className="er-mobile-amount">
                      {formatCurrency(item.amount)}
                    </strong>
                  </div>
                  <div className="er-mobile-details">
                    <div><span>Ledger</span><strong>{item.ledger}</strong></div>
                    <div><span>Payment Mode</span><strong>{item.mode}</strong></div>
                    <div><span>Expense Type</span><strong>{item.expenseType}</strong></div>
                    <div className="er-mobile-narration">
                      <span>Narration</span><strong>{item.narration}</strong>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="er-pagination">
              <span>
                Showing {(currentPage - 1) * pageSize + 1}–
                {Math.min(currentPage * pageSize, filteredExpenses.length)} of{" "}
                {filteredExpenses.length} records
              </span>
              <div className="er-pagination-controls">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => setPage((p) => p - 1)}
                >
                  Previous
                </button>
                <span>{currentPage} / {totalPages}</span>
                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="er-empty">
            <div className="er-empty-icon"><FileText size={30} /></div>
            <h3>No Expense Report Found</h3>
            <p>
              No records match the selected dates or filters.
              Try changing your filters and click Get.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
