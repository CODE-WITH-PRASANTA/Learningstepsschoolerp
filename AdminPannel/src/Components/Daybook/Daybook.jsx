
import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowDownToLine,
  ArrowUpFromLine,
  Printer,
  FileSpreadsheet,
  CalendarDays,
  RefreshCw,
  Wallet,
} from "lucide-react";
import "./Daybook.css";

const DEMO_TRANSACTIONS = [
  // Income
  { id: 1, date: "2026-12-10", type: "income", category: "Academic Fees", source: "Rahul Das - Class 5", amount: 4500 },
  { id: 2, date: "2026-12-10", type: "income", category: "Academic Fees", source: "Priya Sahu - Class 8", amount: 5200 },
  { id: 3, date: "2026-12-10", type: "income", category: "Transporter Fees", source: "Amit Nayak - Route 01", amount: 1200 },
  { id: 4, date: "2026-12-10", type: "income", category: "Transporter Fees", source: "Sneha Das - Route 02", amount: 1500 },
  { id: 5, date: "2026-12-10", type: "income", category: "Hostel Fees", source: "Rohit Behera - Room 12", amount: 3500 },
  { id: 6, date: "2026-12-10", type: "income", category: "Hostel Fees", source: "Ananya Jena - Room 08", amount: 3500 },

  // Expenses
  { id: 7, date: "2026-12-10", type: "expense", category: "Electricity Bill", source: "Electricity Bill", amount: 2800 },
  { id: 8, date: "2026-12-10", type: "expense", category: "Stationery", source: "School Stationery", amount: 1450 },
  { id: 9, date: "2026-12-10", type: "expense", category: "Staff Salary", source: "Teaching Staff Salary", amount: 12000 },
  { id: 10, date: "2026-12-10", type: "expense", category: "Maintenance", source: "Building Maintenance", amount: 2200 },

  // Additional dates for testing the date filter
  { id: 11, date: "2026-12-09", type: "income", category: "Academic Fees", source: "Karan Mohanty - Class 4", amount: 4000 },
  { id: 12, date: "2026-12-09", type: "income", category: "Transporter Fees", source: "Bus Route 03", amount: 1000 },
  { id: 13, date: "2026-12-09", type: "expense", category: "Sports Equipment", source: "Sports Equipment Purchase", amount: 1800 },
  { id: 14, date: "2026-12-08", type: "income", category: "Hostel Fees", source: "Hostel Fee Collection", amount: 3000 },
  { id: 15, date: "2026-12-08", type: "expense", category: "Water Bill", source: "Water Bill", amount: 900 },
];

const INCOME_CATEGORIES = [
  "Academic Fees",
  "Transporter Fees",
  "Hostel Fees",
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);

const formatDate = (date) => {
  if (!date) return "-";
  const [year, month, day] = date.split("-");
  return `${day}/${month}/${year}`;
};

const escapeCSV = (value) =>
  `"${String(value ?? "").replace(/"/g, '""')}"`;

export default function Daybook() {
  const [selectedDate, setSelectedDate] = useState("2026-12-10");
  const [activeDate, setActiveDate] = useState("2026-12-10");
  const [hasFetched, setHasFetched] = useState(true);

  const dayTransactions = useMemo(
    () =>
      DEMO_TRANSACTIONS.filter(
        (item) => item.date === activeDate
      ),
    [activeDate]
  );

  const incomeTransactions = dayTransactions.filter(
    (item) => item.type === "income"
  );

  const expenseTransactions = dayTransactions.filter(
    (item) => item.type === "expense"
  );

  const totalIncome = incomeTransactions.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const totalExpenses = expenseTransactions.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const closingBalance = totalIncome - totalExpenses;

  const incomeByCategory = INCOME_CATEGORIES.map((category) => ({
    category,
    rows: incomeTransactions.filter(
      (item) => item.category === category
    ),
  }));

  const handleFetchData = () => {
    setActiveDate(selectedDate);
    setHasFetched(true);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExcel = () => {
    const rows = [
      ["DAY BOOK REPORT"],
      ["Selected Date", formatDate(activeDate)],
      [],
      ["INCOME"],
      ["Sr No.", "Category", "Source", "Amount"],
      ...incomeTransactions.map((item, index) => [
        index + 1,
        item.category,
        item.source,
        item.amount,
      ]),
      ["", "", "Total Income", totalIncome],
      [],
      ["EXPENSES"],
      ["Sr No.", "Ledger", "Description", "Amount"],
      ...expenseTransactions.map((item, index) => [
        index + 1,
        item.category,
        item.source,
        item.amount,
      ]),
      ["", "", "Total Expenses", totalExpenses],
      [],
      ["Closing Balance", closingBalance],
    ];

    const csvContent =
      "\uFEFF" +
      rows.map((row) => row.map(escapeCSV).join(",")).join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Daybook-${activeDate}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="daybook-page">
      <div className="daybook-heading">
        

        <div className="daybook-heading-actions">
          <button
            type="button"
            className="daybook-icon-btn daybook-print-btn"
            onClick={handlePrint}
            title="Print Day Book"
          >
            <Printer size={17} />
            <span>Print</span>
          </button>

          <button
            type="button"
            className="daybook-icon-btn daybook-excel-btn"
            onClick={handleExcel}
            title="Download Excel"
          >
            <FileSpreadsheet size={17} />
            <span>Excel</span>
          </button>
        </div>
      </div>

      <div className="daybook-filter-panel">
        <div className="daybook-date-field">
          <label htmlFor="daybook-date">
            <CalendarDays size={14} />
            Select Date
          </label>
          <input
            id="daybook-date"
            type="date"
            value={selectedDate}
            onChange={(event) => setSelectedDate(event.target.value)}
          />
        </div>

        <button
          type="button"
          className="daybook-fetch-btn"
          onClick={handleFetchData}
        >
          <RefreshCw size={15} />
          Fetch Data
        </button>
      </div>

      {hasFetched && (
        <>
          <section className="daybook-report-card daybook-income-card">
            <div className="daybook-section-heading">
              <div className="daybook-section-title">
                <span className="daybook-section-icon income-icon">
                  <ArrowDownToLine size={23} strokeWidth={2.8} />
                </span>
                <h3>Income</h3>
                <span className="daybook-total-badge income-total">
                  TOTAL: {formatCurrency(totalIncome)}
                </span>
              </div>
              <span className="daybook-section-date">
                {formatDate(activeDate)}
              </span>
            </div>

            {incomeByCategory.map(({ category, rows }) => {
              const categoryTotal = rows.reduce(
                (sum, item) => sum + item.amount,
                0
              );

              return (
                <div className="daybook-category-block" key={category}>
                  <div className="daybook-category-heading">
                    {category}
                  </div>

                  {rows.length > 0 ? (
                    <>
                      <div className="daybook-table-wrap">
                        <table className="daybook-table">
                          <thead>
                            <tr>
                              <th>SR NO.</th>
                              <th>SOURCE</th>
                              <th>AMOUNT</th>
                            </tr>
                          </thead>
                          <tbody>
                            {rows.map((item, index) => (
                              <tr key={item.id}>
                                <td>{index + 1}</td>
                                <td>{item.source}</td>
                                <td className="daybook-amount-cell">
                                  {formatCurrency(item.amount)}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="daybook-mobile-list">
                        {rows.map((item, index) => (
                          <div className="daybook-mobile-item" key={item.id}>
                            <div className="daybook-mobile-item-top">
                              <span className="daybook-row-number">
                                #{index + 1}
                              </span>
                              <strong>{formatCurrency(item.amount)}</strong>
                            </div>
                            <p>{item.source}</p>
                            <span>{category}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="daybook-no-data">No data</div>
                  )}

                  <div className="daybook-category-total">
                    <span>{category} Total:</span>
                    <strong>{formatCurrency(categoryTotal)}</strong>
                  </div>
                </div>
              );
            })}

            <div className="daybook-grand-total income-grand-total">
              <span>Total Income:</span>
              <strong>{formatCurrency(totalIncome)}</strong>
            </div>
          </section>

          <section className="daybook-report-card daybook-expense-card">
            <div className="daybook-section-heading">
              <div className="daybook-section-title">
                <span className="daybook-section-icon expense-icon">
                  <ArrowUpFromLine size={23} strokeWidth={2.8} />
                </span>
                <h3>Expenses</h3>
                <span className="daybook-total-badge expense-total">
                  TOTAL: {formatCurrency(totalExpenses)}
                </span>
              </div>
              <span className="daybook-section-date">
                {formatDate(activeDate)}
              </span>
            </div>

            {expenseTransactions.length > 0 ? (
              <>
                <div className="daybook-table-wrap">
                  <table className="daybook-table">
                    <thead>
                      <tr>
                        <th>SR NO.</th>
                        <th>LEDGER</th>
                        <th>AMOUNT</th>
                      </tr>
                    </thead>
                    <tbody>
                      {expenseTransactions.map((item, index) => (
                        <tr key={item.id}>
                          <td>{index + 1}</td>
                          <td>
                            <div className="daybook-ledger-name">
                              {item.category}
                              <small>{item.source}</small>
                            </div>
                          </td>
                          <td className="daybook-amount-cell">
                            {formatCurrency(item.amount)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="daybook-mobile-list">
                  {expenseTransactions.map((item, index) => (
                    <div className="daybook-mobile-item" key={item.id}>
                      <div className="daybook-mobile-item-top">
                        <span className="daybook-row-number">
                          #{index + 1}
                        </span>
                        <strong>{formatCurrency(item.amount)}</strong>
                      </div>
                      <p>{item.category}</p>
                      <span>{item.source}</span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="daybook-no-data">No data</div>
            )}

            <div className="daybook-grand-total expense-grand-total">
              <span>Total Expenses:</span>
              <strong>{formatCurrency(totalExpenses)}</strong>
            </div>
          </section>

          <section className="daybook-balance-card">
            <div className="daybook-balance-info">
              <span className="daybook-balance-icon">
                <Wallet size={22} />
              </span>
              <div>
                <span>Closing Balance</span>
                <small>Income minus expenses</small>
              </div>
            </div>
            <strong className={closingBalance < 0 ? "negative-balance" : ""}>
              {formatCurrency(closingBalance)}
            </strong>
          </section>
        </>
      )}
    </div>
  );
}
