
import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ChevronRight,
  Printer,
  FileSpreadsheet,
  CalendarDays,
  TrendingDown,
  TrendingUp,
  Search,
  RefreshCw,
} from "lucide-react";
import "./Cashbook.css";

const today = "2026-12-10";

const DEMO_INCOME = [
  { id: 1, date: "2026-12-01", ledger: "Tuition Fee", accountType: "Cash", amount: 12500, narration: "Monthly tuition fee collection", party: "Rahul Sharma", admissionNo: "ADM-1001" },
  { id: 2, date: "2026-12-02", ledger: "Admission Fee", accountType: "Cash", amount: 8500, narration: "New admission fee", party: "Priya Das", admissionNo: "ADM-1002" },
  { id: 3, date: "2026-12-04", ledger: "Transport Fee", accountType: "Cash", amount: 6200, narration: "Bus transport fee", party: "Amit Kumar", admissionNo: "ADM-1003" },
  { id: 4, date: "2026-12-07", ledger: "Examination Fee", accountType: "Bank", amount: 4500, narration: "Half yearly examination fee", party: "Sneha Patel", admissionNo: "ADM-1004" },
  { id: 5, date: "2026-12-10", ledger: "Books & Stationery", accountType: "Cash", amount: 3200, narration: "Books and stationery sale", party: "School Office", admissionNo: "ADM-1005" },
];

const DEMO_EXPENSE = [
  { id: 1, date: "2026-12-01", ledger: "Staff Salary", accountType: "Bank", amount: 18000, narration: "Teaching staff salary", expenseType: "Salary" },
  { id: 2, date: "2026-12-03", ledger: "Electricity Bill", accountType: "Cash", amount: 4200, narration: "Monthly electricity bill", expenseType: "Utility" },
  { id: 3, date: "2026-12-05", ledger: "Stationery Purchase", accountType: "Cash", amount: 2800, narration: "Office stationery items", expenseType: "Office Expense" },
  { id: 4, date: "2026-12-08", ledger: "Bus Maintenance", accountType: "Bank", amount: 6500, narration: "School bus servicing", expenseType: "Maintenance" },
  { id: 5, date: "2026-12-10", ledger: "Cleaning Supplies", accountType: "Cash", amount: 1750, narration: "Cleaning materials purchase", expenseType: "Housekeeping" },
];

const formatCurrency = (amount) =>
  `₹ ${Number(amount || 0).toLocaleString("en-IN")}`;

const formatDate = (value) => {
  if (!value) return "-";
  const [year, month, day] = value.split("-");
  return `${day}/${month}/${year}`;
};

const Cashbook = () => {
  const [startDate, setStartDate] = useState("2026-12-01");
  const [endDate, setEndDate] = useState(today);
  const [appliedStart, setAppliedStart] = useState("2026-12-01");
  const [appliedEnd, setAppliedEnd] = useState(today);
  const [searchIncome, setSearchIncome] = useState("");
  const [searchExpense, setSearchExpense] = useState("");
  const [dateError, setDateError] = useState("");

  const incomeRows = useMemo(
    () =>
      DEMO_INCOME.filter(
        (item) => item.date >= appliedStart && item.date <= appliedEnd
      ).filter((item) =>
        [
          item.ledger,
          item.accountType,
          item.narration,
          item.party,
          item.admissionNo,
          item.amount,
          formatDate(item.date),
        ]
          .join(" ")
          .toLowerCase()
          .includes(searchIncome.toLowerCase())
      ),
    [appliedStart, appliedEnd, searchIncome]
  );

  const expenseRows = useMemo(
    () =>
      DEMO_EXPENSE.filter(
        (item) => item.date >= appliedStart && item.date <= appliedEnd
      ).filter((item) =>
        [
          item.ledger,
          item.accountType,
          item.narration,
          item.expenseType,
          item.amount,
          formatDate(item.date),
        ]
          .join(" ")
          .toLowerCase()
          .includes(searchExpense.toLowerCase())
      ),
    [appliedStart, appliedEnd, searchExpense]
  );

  const totalIncome = incomeRows.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  const totalExpense = expenseRows.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  const fetchData = () => {
    if (!startDate || !endDate) {
      setDateError("Please select both dates.");
      return;
    }

    if (startDate > endDate) {
      setDateError("From date cannot be after To date.");
      return;
    }

    setDateError("");
    setAppliedStart(startDate);
    setAppliedEnd(endDate);
    setSearchIncome("");
    setSearchExpense("");
  };

  const resetDates = () => {
    setStartDate("2026-12-01");
    setEndDate(today);
    setAppliedStart("2026-12-01");
    setAppliedEnd(today);
    setDateError("");
    setSearchIncome("");
    setSearchExpense("");
  };

  const downloadExcel = () => {
    const headers = [
      "Section",
      "Sr No",
      "Date",
      "Ledger",
      "Account Type",
      "Amount",
      "Narration",
      "Student / Party",
      "Admission No",
      "Expense Type",
    ];

    const incomeData = incomeRows.map((item, index) => [
      "Income",
      index + 1,
      formatDate(item.date),
      item.ledger,
      item.accountType,
      item.amount,
      item.narration,
      item.party,
      item.admissionNo,
      "",
    ]);

    const expenseData = expenseRows.map((item, index) => [
      "Expense",
      index + 1,
      formatDate(item.date),
      item.ledger,
      item.accountType,
      item.amount,
      item.narration,
      "",
      "",
      item.expenseType,
    ]);

    const csv = [headers, ...incomeData, ...expenseData]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `cash-book-${appliedStart}-to-${appliedEnd}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const printCashbook = () => window.print();

  return (
    <div className="cashbook-page">
      <header className="cashbook-header">
        
        <div className="cashbook-header-actions">
          <button
            type="button"
            className="cashbook-icon-btn cashbook-print-btn"
            onClick={printCashbook}
            title="Print Cash Book"
            aria-label="Print Cash Book"
          >
            <Printer size={18} />
            <span>Print</span>
          </button>

          <button
            type="button"
            className="cashbook-icon-btn cashbook-excel-btn"
            onClick={downloadExcel}
            title="Download Excel"
            aria-label="Download Excel"
          >
            <FileSpreadsheet size={18} />
            <span>Excel</span>
          </button>
        </div>
      </header>

      <section className="cashbook-filter">
        <div className="cashbook-date-field">
          <label htmlFor="cashbook-from">
            Select Date <span>*</span>
          </label>
          <div className="cashbook-date-input">
            <CalendarDays size={16} />
            <input
              id="cashbook-from"
              type="date"
              value={startDate}
              max={endDate || undefined}
              onChange={(event) => setStartDate(event.target.value)}
            />
          </div>
        </div>

        <div className="cashbook-date-field">
          <label htmlFor="cashbook-to">
            Select Date <span>*</span>
          </label>
          <div className="cashbook-date-input">
            <CalendarDays size={16} />
            <input
              id="cashbook-to"
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(event) => setEndDate(event.target.value)}
            />
          </div>
        </div>

        <div className="cashbook-filter-actions">
          <button
            type="button"
            className="cashbook-fetch-btn"
            onClick={fetchData}
          >
            Fetch Data
          </button>
          <button
            type="button"
            className="cashbook-reset-btn"
            onClick={resetDates}
            title="Reset dates"
            aria-label="Reset dates"
          >
            <RefreshCw size={15} />
          </button>
        </div>

        {dateError && (
          <p className="cashbook-date-error">{dateError}</p>
        )}
      </section>

      <div className="cashbook-summary-strip">
        <div>
          <span>Net Cash Flow</span>
          <strong className={totalIncome - totalExpense >= 0 ? "positive" : "negative"}>
            {formatCurrency(totalIncome - totalExpense)}
          </strong>
        </div>
        <div>
          <span>Income Entries</span>
          <strong>{incomeRows.length}</strong>
        </div>
        <div>
          <span>Expense Entries</span>
          <strong>{expenseRows.length}</strong>
        </div>
        <div>
          <span>Selected Period</span>
          <strong>{formatDate(appliedStart)} – {formatDate(appliedEnd)}</strong>
        </div>
      </div>

      <main className="cashbook-panels">
        {/* INCOME PANEL */}
        <section className="cashbook-panel">
          <div className="cashbook-panel-heading">
            <div className="cashbook-panel-title">
              <TrendingDown className="cashbook-income-icon" size={24} />
              <h3>Income</h3>
              <span className="cashbook-total income-total">
                TOTAL: {formatCurrency(totalIncome)}
              </span>
            </div>

            <div className="cashbook-panel-search">
              <Search size={14} />
              <input
                type="search"
                placeholder="Search income..."
                value={searchIncome}
                onChange={(event) => setSearchIncome(event.target.value)}
                aria-label="Search income"
              />
            </div>
          </div>

          <div className="cashbook-table-wrap">
            <table className="cashbook-table income-table">
              <thead>
                <tr>
                  <th>SR NO.</th>
                  <th>DATE</th>
                  <th>LEDGER</th>
                  <th>ACCOUNT TYPE</th>
                  <th>AMOUNT</th>
                  <th>NARRATION</th>
                  <th>STUDENT / PARTY</th>
                  <th>ADMISSION NO</th>
                </tr>
              </thead>
              <tbody>
                {incomeRows.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{formatDate(item.date)}</td>
                    <td className="cashbook-ledger">{item.ledger}</td>
                    <td>{item.accountType}</td>
                    <td className="cashbook-money">{formatCurrency(item.amount)}</td>
                    <td className="cashbook-narration">{item.narration}</td>
                    <td>{item.party}</td>
                    <td>{item.admissionNo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {incomeRows.length === 0 && (
            <div className="cashbook-empty">
              <div className="cashbook-empty-mark">
                <TrendingDown size={22} />
              </div>
              <strong>No income records found</strong>
              <span>There is no income data for the selected dates or search.</span>
            </div>
          )}

          <div className="cashbook-mobile-list">
            {incomeRows.map((item, index) => (
              <article className="cashbook-mobile-card" key={item.id}>
                <div className="cashbook-mobile-card-top">
                  <div>
                    <span className="cashbook-mobile-label">INCOME #{index + 1}</span>
                    <h4>{item.ledger}</h4>
                    <span className="cashbook-mobile-date">{formatDate(item.date)}</span>
                  </div>
                  <strong className="cashbook-mobile-amount">
                    {formatCurrency(item.amount)}
                  </strong>
                </div>
                <div className="cashbook-mobile-details">
                  <div><span>Account Type</span><strong>{item.accountType}</strong></div>
                  <div><span>Student / Party</span><strong>{item.party}</strong></div>
                  <div><span>Admission No.</span><strong>{item.admissionNo}</strong></div>
                  <div className="full"><span>Narration</span><strong>{item.narration}</strong></div>
                </div>
              </article>
            ))}
          </div>

          <div className="cashbook-panel-footer income-footer">
            <span>Total Income:</span>
            <strong>{formatCurrency(totalIncome)}</strong>
          </div>
        </section>

        {/* EXPENSE PANEL */}
        <section className="cashbook-panel">
          <div className="cashbook-panel-heading">
            <div className="cashbook-panel-title">
              <TrendingUp className="cashbook-expense-icon" size={24} />
              <h3>Expense</h3>
              <span className="cashbook-total expense-total">
                TOTAL: {formatCurrency(totalExpense)}
              </span>
            </div>

            <div className="cashbook-panel-search">
              <Search size={14} />
              <input
                type="search"
                placeholder="Search expense..."
                value={searchExpense}
                onChange={(event) => setSearchExpense(event.target.value)}
                aria-label="Search expense"
              />
            </div>
          </div>

          <div className="cashbook-table-wrap">
            <table className="cashbook-table expense-table">
              <thead>
                <tr>
                  <th>SR NO.</th>
                  <th>DATE</th>
                  <th>LEDGER</th>
                  <th>ACCOUNT TYPE</th>
                  <th>AMOUNT</th>
                  <th>NARRATION</th>
                  <th>EXPENSE TYPE</th>
                </tr>
              </thead>
              <tbody>
                {expenseRows.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{formatDate(item.date)}</td>
                    <td className="cashbook-ledger">{item.ledger}</td>
                    <td>{item.accountType}</td>
                    <td className="cashbook-money expense-money">{formatCurrency(item.amount)}</td>
                    <td className="cashbook-narration">{item.narration}</td>
                    <td>{item.expenseType}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {expenseRows.length === 0 && (
            <div className="cashbook-empty">
              <div className="cashbook-empty-mark expense-empty-mark">
                <TrendingUp size={22} />
              </div>
              <strong>No expense records found</strong>
              <span>There is no expense data for the selected dates or search.</span>
            </div>
          )}

          <div className="cashbook-mobile-list">
            {expenseRows.map((item, index) => (
              <article className="cashbook-mobile-card expense-mobile-card" key={item.id}>
                <div className="cashbook-mobile-card-top">
                  <div>
                    <span className="cashbook-mobile-label expense-mobile-label">EXPENSE #{index + 1}</span>
                    <h4>{item.ledger}</h4>
                    <span className="cashbook-mobile-date">{formatDate(item.date)}</span>
                  </div>
                  <strong className="cashbook-mobile-amount expense-mobile-amount">
                    {formatCurrency(item.amount)}
                  </strong>
                </div>
                <div className="cashbook-mobile-details">
                  <div><span>Account Type</span><strong>{item.accountType}</strong></div>
                  <div><span>Expense Type</span><strong>{item.expenseType}</strong></div>
                  <div className="full"><span>Narration</span><strong>{item.narration}</strong></div>
                </div>
              </article>
            ))}
          </div>

          <div className="cashbook-panel-footer expense-footer">
            <span>Total Expense:</span>
            <strong>{formatCurrency(totalExpense)}</strong>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Cashbook;
