
import React, { useMemo, useState } from "react";
import {
  CalendarDays,
  Search,
  CheckCircle2,
  Clock3,
  Wallet,
  Users,
  IndianRupee,
  RotateCcw,
  Printer,
  FileSpreadsheet,
  Check,
  X,
  AlertCircle
} from "lucide-react";
import "./Paysalary.css";

const demoEmployees = [
  { id: 1, name: "Rahul Kumar", designation: "Senior Teacher", department: "Teaching", salary: 35000, paid: false },
  { id: 2, name: "Priya Sharma", designation: "Accountant", department: "Accounts", salary: 28000, paid: false },
  { id: 3, name: "Amit Das", designation: "Office Assistant", department: "Administration", salary: 18000, paid: false },
  { id: 4, name: "Sneha Patel", designation: "Librarian", department: "Library", salary: 24000, paid: false },
  { id: 5, name: "Rakesh Mohanty", designation: "Driver", department: "Transport", salary: 16000, paid: false },
  { id: 6, name: "Anjali Rout", designation: "Receptionist", department: "Administration", salary: 20000, paid: false },
  { id: 7, name: "Sanjay Behera", designation: "Peon", department: "Support Staff", salary: 14000, paid: false },
  { id: 8, name: "Meera Nayak", designation: "Teacher", department: "Teaching", salary: 32000, paid: false },
  { id: 9, name: "Deepak Sahu", designation: "Lab Assistant", department: "Laboratory", salary: 19000, paid: false },
  { id: 10, name: "Pooja Das", designation: "Teacher", department: "Teaching", salary: 30000, paid: false }
];

const formatMoney = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value || 0);

const formatMonth = (value) => {
  if (!value) return "";
  const [year, month] = value.split("-");
  return new Date(Number(year), Number(month) - 1).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric"
  });
};

export default function Paysalary() {
  const [selectedMonth, setSelectedMonth] = useState("");
  const [generatedMonth, setGeneratedMonth] = useState("");
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [message, setMessage] = useState("");
  const [confirmEmployee, setConfirmEmployee] = useState(null);
  const [showBulkConfirm, setShowBulkConfirm] = useState(false);

  const filteredEmployees = useMemo(() => {
    const term = search.trim().toLowerCase();

    return employees.filter((employee) => {
      const matchesSearch =
        !term ||
        employee.name.toLowerCase().includes(term) ||
        employee.designation.toLowerCase().includes(term) ||
        employee.department.toLowerCase().includes(term);

      const matchesStatus =
        statusFilter === "All" ||
        (statusFilter === "Paid" && employee.paid) ||
        (statusFilter === "Pending" && !employee.paid);

      return matchesSearch && matchesStatus;
    });
  }, [employees, search, statusFilter]);

  const totalSalary = employees.reduce((sum, item) => sum + item.salary, 0);
  const paidSalary = employees
    .filter((item) => item.paid)
    .reduce((sum, item) => sum + item.salary, 0);
  const pendingSalary = totalSalary - paidSalary;
  const paidCount = employees.filter((item) => item.paid).length;
  const pendingCount = employees.length - paidCount;

  const handleGenerate = () => {
    if (!selectedMonth) {
      setMessage("Please select a month before generating salaries.");
      return;
    }

    setGeneratedMonth(selectedMonth);
    setEmployees(demoEmployees.map((employee) => ({ ...employee })));
    setSearch("");
    setStatusFilter("All");
    setMessage("");
  };

  const markEmployeePaid = (id) => {
    setEmployees((previous) =>
      previous.map((employee) =>
        employee.id === id ? { ...employee, paid: true } : employee
      )
    );
    setConfirmEmployee(null);
    setMessage("Salary successfully marked as paid.");
  };

  const markAllPaid = () => {
    setEmployees((previous) =>
      previous.map((employee) => ({ ...employee, paid: true }))
    );
    setShowBulkConfirm(false);
    setMessage("All salaries successfully marked as paid.");
  };

  const resetPage = () => {
    setSelectedMonth("");
    setGeneratedMonth("");
    setEmployees([]);
    setSearch("");
    setStatusFilter("All");
    setMessage("");
  };

  const handlePrint = () => window.print();

  const handleExport = () => {
    const headings = [
      "Employee Name",
      "Designation",
      "Department",
      "Month",
      "Salary",
      "Payment Status"
    ];

    const rows = employees.map((employee) => [
      employee.name,
      employee.designation,
      employee.department,
      generatedMonth,
      employee.salary,
      employee.paid ? "Paid" : "Pending"
    ]);

    const csv = [headings, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;"
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `salary-${generatedMonth}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="ps-page">
      <div className="ps-top-panel">
        <div className="ps-month-area">
          <label htmlFor="ps-month">Select Month:</label>
          <div className="ps-month-controls">
            <input
              id="ps-month"
              type="month"
              value={selectedMonth}
              onChange={(event) => {
                setSelectedMonth(event.target.value);
                setMessage("");
              }}
            />
            <button className="ps-generate-btn" onClick={handleGenerate}>
              Generate
            </button>
            {generatedMonth && (
              <button className="ps-reset-btn" onClick={resetPage} title="Reset">
                <RotateCcw size={15} />
                Reset
              </button>
            )}
          </div>
          {message && (
            <div className={`ps-message ${employees.length ? "ps-message-success" : "ps-message-error"}`}>
              {employees.length ? <CheckCircle2 size={15} /> : <AlertCircle size={15} />}
              {message}
              <button onClick={() => setMessage("")} aria-label="Dismiss message">
                <X size={14} />
              </button>
            </div>
          )}
        </div>

        {generatedMonth && (
          <div className="ps-month-badge">
            <CalendarDays size={16} />
            <span>{formatMonth(generatedMonth)}</span>
          </div>
        )}
      </div>

      {!generatedMonth ? (
        <section className="ps-empty-state">
          <div className="ps-empty-icon">
            <CalendarDays size={43} strokeWidth={1.8} />
          </div>
          <h2>No Month Selected</h2>
          <p>
            Please select a month and click Generate to view
            <br className="ps-desktop-break" /> finalized salaries and mark them as paid.
          </p>
        </section>
      ) : (
        <>
          <section className="ps-stats-grid">
            <div className="ps-stat-card">
              <div className="ps-stat-icon ps-icon-blue"><Wallet size={21} /></div>
              <div>
                <span>Total Salary</span>
                <strong>{formatMoney(totalSalary)}</strong>
                <small>{employees.length} employees</small>
              </div>
            </div>

            <div className="ps-stat-card">
              <div className="ps-stat-icon ps-icon-green"><CheckCircle2 size={21} /></div>
              <div>
                <span>Paid Amount</span>
                <strong>{formatMoney(paidSalary)}</strong>
                <small>{paidCount} employees paid</small>
              </div>
            </div>

            <div className="ps-stat-card">
              <div className="ps-stat-icon ps-icon-orange"><Clock3 size={21} /></div>
              <div>
                <span>Pending Amount</span>
                <strong>{formatMoney(pendingSalary)}</strong>
                <small>{pendingCount} employees pending</small>
              </div>
            </div>
          </section>

          <section className="ps-record-card">
            <div className="ps-record-header">
              <div>
                <h2>Monthly Salary Details</h2>
                <p>Review finalized salaries and update payment status.</p>
              </div>

              <div className="ps-header-actions">
                <button className="ps-secondary-btn" onClick={handlePrint}>
                  <Printer size={16} /> Print
                </button>
                <button className="ps-secondary-btn" onClick={handleExport}>
                  <FileSpreadsheet size={16} /> Excel
                </button>
                <button
                  className="ps-mark-all-btn"
                  onClick={() => setShowBulkConfirm(true)}
                  disabled={pendingCount === 0}
                >
                  <Check size={16} /> Mark All Paid
                </button>
              </div>
            </div>

            <div className="ps-toolbar">
              <div className="ps-search">
                <Search size={17} />
                <input
                  type="search"
                  placeholder="Search employee or designation..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
                {search && (
                  <button onClick={() => setSearch("")} aria-label="Clear search">
                    <X size={15} />
                  </button>
                )}
              </div>

              <select
                className="ps-status-filter"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                aria-label="Filter payment status"
              >
                <option value="All">All Status</option>
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
              </select>
            </div>

            <div className="ps-table-wrap">
              <table className="ps-table">
                <thead>
                  <tr>
                    <th>SL.</th>
                    <th>EMPLOYEE DETAILS</th>
                    <th>DEPARTMENT</th>
                    <th>MONTH</th>
                    <th>SALARY AMOUNT</th>
                    <th>PAYMENT STATUS</th>
                    <th className="ps-action-th">ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEmployees.length ? filteredEmployees.map((employee, index) => (
                    <tr key={employee.id}>
                      <td>{index + 1}</td>
                      <td>
                        <div className="ps-employee">
                          <div className="ps-avatar">
                            {employee.name.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase()}
                          </div>
                          <div>
                            <strong>{employee.name}</strong>
                            <span>{employee.designation}</span>
                          </div>
                        </div>
                      </td>
                      <td>{employee.department}</td>
                      <td>{formatMonth(generatedMonth)}</td>
                      <td><strong className="ps-salary-amount">{formatMoney(employee.salary)}</strong></td>
                      <td>
                        <span className={`ps-status-pill ${employee.paid ? "ps-paid" : "ps-pending"}`}>
                          {employee.paid ? <CheckCircle2 size={14} /> : <Clock3 size={14} />}
                          {employee.paid ? "Paid" : "Pending"}
                        </span>
                      </td>
                      <td>
                        {employee.paid ? (
                          <span className="ps-completed-label">
                            <CheckCircle2 size={15} /> Completed
                          </span>
                        ) : (
                          <button
                            className="ps-pay-btn"
                            onClick={() => setConfirmEmployee(employee)}
                          >
                            <Check size={15} /> Mark as Paid
                          </button>
                        )}
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan="7">
                        <div className="ps-no-results">
                          <Search size={24} />
                          <strong>No Result Found</strong>
                          <span>Try another employee name or payment status.</span>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="ps-table-bottom">
              Showing <strong>{filteredEmployees.length}</strong> of <strong>{employees.length}</strong> employees
              <span>{paidCount} paid · {pendingCount} pending</span>
            </div>
          </section>
        </>
      )}

      {(confirmEmployee || showBulkConfirm) && (
        <div
          className="ps-confirm-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setConfirmEmployee(null);
              setShowBulkConfirm(false);
            }
          }}
        >
          <section className="ps-confirm-modal" role="dialog" aria-modal="true">
            <header>
              <div className="ps-confirm-icon"><CheckCircle2 size={22} /></div>
              <div className="ps-confirm-heading">
                <h3>{showBulkConfirm ? "Mark All Salaries as Paid?" : "Confirm Salary Payment"}</h3>
                <p>{showBulkConfirm ? "This will mark every pending employee salary as paid." : "Please confirm this salary payment."}</p>
              </div>
              <button
                className="ps-confirm-close"
                onClick={() => {
                  setConfirmEmployee(null);
                  setShowBulkConfirm(false);
                }}
                aria-label="Close confirmation"
              >
                <X size={19} />
              </button>
            </header>

            <div className="ps-confirm-body">
              {showBulkConfirm ? (
                <>
                  <span>Pending employees</span>
                  <strong>{pendingCount} employees</strong>
                  <span>Pending salary amount</span>
                  <strong>{formatMoney(pendingSalary)}</strong>
                </>
              ) : (
                <>
                  <span>Employee</span>
                  <strong>{confirmEmployee?.name}</strong>
                  <span>Salary amount</span>
                  <strong>{formatMoney(confirmEmployee?.salary)}</strong>
                  <span>Salary month</span>
                  <strong>{formatMonth(generatedMonth)}</strong>
                </>
              )}
            </div>

            <footer>
              <button
                className="ps-confirm-cancel"
                onClick={() => {
                  setConfirmEmployee(null);
                  setShowBulkConfirm(false);
                }}
              >
                Cancel
              </button>
              <button
                className="ps-confirm-action"
                onClick={() => showBulkConfirm ? markAllPaid() : markEmployeePaid(confirmEmployee.id)}
              >
                <Check size={16} /> Confirm Payment
              </button>
            </footer>
          </section>
        </div>
      )}
    </div>
  );
}
