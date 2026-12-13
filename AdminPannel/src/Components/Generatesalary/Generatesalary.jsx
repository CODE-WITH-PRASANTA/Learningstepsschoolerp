
import React, { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  CalendarDays,
  Search,
  Wallet,
  Users,
  IndianRupee,
  CircleDollarSign,
  Plus,
  X,
  Printer,
  FileSpreadsheet,
  CheckCircle2,
  Eye,
  CreditCard,
} from "lucide-react";
import "./Generatesalary.css";

const initialEmployees = [
  { id: 1, name: "Aarav Sharma", code: "EMP001", department: "Teaching", designation: "Senior Teacher", salary: 32000, advance: 3000, paid: 0 },
  { id: 2, name: "Priya Das", code: "EMP002", department: "Administration", designation: "Office Executive", salary: 24000, advance: 2000, paid: 0 },
  { id: 3, name: "Rahul Mishra", code: "EMP003", department: "Teaching", designation: "Math Teacher", salary: 28000, advance: 0, paid: 0 },
  { id: 4, name: "Sneha Patel", code: "EMP004", department: "Accounts", designation: "Accountant", salary: 26000, advance: 1500, paid: 0 },
  { id: 5, name: "Rohan Kumar", code: "EMP005", department: "Transport", designation: "Driver", salary: 18000, advance: 2500, paid: 0 },
  { id: 6, name: "Ananya Roy", code: "EMP006", department: "Teaching", designation: "English Teacher", salary: 30000, advance: 0, paid: 0 },
  { id: 7, name: "Vikash Sahu", code: "EMP007", department: "Security", designation: "Security Guard", salary: 16000, advance: 1000, paid: 0 },
  { id: 8, name: "Meera Nair", code: "EMP008", department: "Administration", designation: "Receptionist", salary: 19000, advance: 0, paid: 0 },
  { id: 9, name: "Amit Behera", code: "EMP009", department: "Transport", designation: "Bus Assistant", salary: 15000, advance: 1000, paid: 0 },
  { id: 10, name: "Kavita Singh", code: "EMP010", department: "Teaching", designation: "Science Teacher", salary: 29000, advance: 2000, paid: 0 },
];

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value || 0);

export default function Generatesalary() {
  const [monthInput, setMonthInput] = useState("");
  const [activeMonth, setActiveMonth] = useState("");
  const [employees, setEmployees] = useState(initialEmployees);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All Departments");
  const [modal, setModal] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [amount, setAmount] = useState("");
  const [paymentMode, setPaymentMode] = useState("Cash");
  const [note, setNote] = useState("");
  const [toast, setToast] = useState("");

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  };

  const monthLabel = activeMonth
    ? new Date(`${activeMonth}-01T00:00:00`).toLocaleDateString("en-IN", {
        month: "long",
        year: "numeric",
      })
    : "";

  const departments = [
    "All Departments",
    ...new Set(employees.map((employee) => employee.department)),
  ];

  const filteredEmployees = useMemo(
    () =>
      employees.filter((employee) => {
        const matchesSearch =
          employee.name.toLowerCase().includes(search.toLowerCase()) ||
          employee.code.toLowerCase().includes(search.toLowerCase());

        const matchesDepartment =
          department === "All Departments" ||
          employee.department === department;

        return matchesSearch && matchesDepartment;
      }),
    [employees, search, department]
  );

  const totals = useMemo(
    () =>
      employees.reduce(
        (acc, employee) => {
          acc.salary += employee.salary;
          acc.advance += employee.advance;
          acc.paid += employee.paid;
          acc.balance += Math.max(
            0,
            employee.salary - employee.advance - employee.paid
          );
          return acc;
        },
        { salary: 0, advance: 0, paid: 0, balance: 0 }
      ),
    [employees]
  );

  const handleGet = () => {
    if (!monthInput) {
      showToast("Please select a month first.");
      return;
    }
    setActiveMonth(monthInput);
    setSearch("");
    setDepartment("All Departments");
  };

  const openPayment = (employee, type) => {
    setSelectedEmployee(employee);
    setAmount("");
    setPaymentMode("Cash");
    setNote("");
    setModal(type);
  };

  const savePayment = (event) => {
    event.preventDefault();

    const value = Number(amount);
    if (!value || value <= 0) {
      showToast("Please enter a valid amount.");
      return;
    }

    if (modal === "advance" && value > selectedEmployee.salary - selectedEmployee.advance) {
      showToast("Advance cannot exceed the remaining salary.");
      return;
    }

    if (
      modal === "settle" &&
      value > selectedEmployee.salary - selectedEmployee.advance - selectedEmployee.paid
    ) {
      showToast("Amount cannot exceed the remaining balance.");
      return;
    }

    setEmployees((prev) =>
      prev.map((employee) => {
        if (employee.id !== selectedEmployee.id) return employee;

        return modal === "advance"
          ? { ...employee, advance: employee.advance + value }
          : { ...employee, paid: employee.paid + value };
      })
    );

    setModal(null);
    showToast(
      modal === "advance"
        ? "Advance payment added successfully."
        : "Salary payment recorded successfully."
    );
  };

  const exportCSV = () => {
    const header = [
      "Employee ID",
      "Employee Name",
      "Department",
      "Monthly Salary",
      "Advance",
      "Paid",
      "Net Payable",
    ];

    const rows = filteredEmployees.map((employee) => [
      employee.code,
      employee.name,
      employee.department,
      employee.salary,
      employee.advance,
      employee.paid,
      Math.max(0, employee.salary - employee.advance - employee.paid),
    ]);

    const csv = [header, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Salary-${activeMonth}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    showToast("Salary report exported successfully.");
  };

  const printSalary = () => window.print();

  const getBalance = (employee) =>
    Math.max(0, employee.salary - employee.advance - employee.paid);

  return (
    <div className="generate-salary-page">
     

      <section className="gs-main-panel">
        <div className="gs-month-control">
          <label htmlFor="gs-month">Select Month:</label>
          <div className="gs-month-row">
            <input
              id="gs-month"
              type="month"
              value={monthInput}
              onChange={(event) => setMonthInput(event.target.value)}
            />
            <button type="button" onClick={handleGet} className="gs-get-btn">
              Get
            </button>
          </div>
        </div>

        {!activeMonth ? (
          <div className="gs-empty-state">
            <div className="gs-empty-icon">
              <CalendarDays size={39} />
            </div>
            <h3>No Month Selected</h3>
            <p>
              Please select a month and click Get to view employee
              <br className="gs-desktop-break" />
              salary details and settle advance payments.
            </p>
          </div>
        ) : (
          <>
            <div className="gs-summary-grid">
              <div className="gs-summary-card">
                <div className="gs-summary-icon blue">
                  <Users size={21} />
                </div>
                <div>
                  <span>Total Employees</span>
                  <strong>{employees.length}</strong>
                </div>
              </div>

              <div className="gs-summary-card">
                <div className="gs-summary-icon purple">
                  <IndianRupee size={21} />
                </div>
                <div>
                  <span>Total Salary</span>
                  <strong>{money(totals.salary)}</strong>
                </div>
              </div>

              <div className="gs-summary-card">
                <div className="gs-summary-icon orange">
                  <Wallet size={21} />
                </div>
                <div>
                  <span>Advance Paid</span>
                  <strong>{money(totals.advance)}</strong>
                </div>
              </div>

              <div className="gs-summary-card">
                <div className="gs-summary-icon green">
                  <CircleDollarSign size={21} />
                </div>
                <div>
                  <span>Net Payable</span>
                  <strong>{money(totals.balance)}</strong>
                </div>
              </div>
            </div>

            <div className="gs-toolbar">
              <div className="gs-toolbar-filters">
                <div className="gs-search">
                  <Search size={17} />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search employee..."
                  />
                </div>

                <select
                  value={department}
                  onChange={(event) => setDepartment(event.target.value)}
                  className="gs-department-select"
                >
                  {departments.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div className="gs-toolbar-actions">
                <button type="button" onClick={exportCSV}>
                  <FileSpreadsheet size={16} />
                  Excel
                </button>
                <button type="button" onClick={printSalary}>
                  <Printer size={16} />
                  Print
                </button>
              </div>
            </div>

            <div className="gs-table-heading">
              <div>
                <h3>Employee Salary Details</h3>
                <p>Salary records for {monthLabel}</p>
              </div>
              <span>{filteredEmployees.length} employees</span>
            </div>

            <div className="gs-table-wrap">
              <table className="gs-table">
                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Department</th>
                    <th>Monthly Salary</th>
                    <th>Advance</th>
                    <th>Paid</th>
                    <th>Net Payable</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEmployees.map((employee) => (
                    <tr key={employee.id}>
                      <td>
                        <div className="gs-employee">
                          <div className="gs-avatar">
                            {employee.name.charAt(0)}
                          </div>
                          <div>
                            <strong>{employee.name}</strong>
                            <small>{employee.code} · {employee.designation}</small>
                          </div>
                        </div>
                      </td>
                      <td><span className="gs-department-tag">{employee.department}</span></td>
                      <td className="gs-money">{money(employee.salary)}</td>
                      <td className="gs-advance-money">{money(employee.advance)}</td>
                      <td className="gs-paid-money">{money(employee.paid)}</td>
                      <td className="gs-net-money">{money(getBalance(employee))}</td>
                      <td>
                        <div className="gs-row-actions">
                          <button
                            type="button"
                            className="gs-advance-btn"
                            onClick={() => openPayment(employee, "advance")}
                          >
                            <Plus size={14} /> Advance
                          </button>
                          <button
                            type="button"
                            className="gs-settle-btn"
                            disabled={getBalance(employee) <= 0}
                            onClick={() => openPayment(employee, "settle")}
                          >
                            <CreditCard size={14} /> Settle
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredEmployees.length === 0 && (
                    <tr>
                      <td colSpan="7" className="gs-no-results">
                        No employees found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="gs-table-footer">
              <span>Showing {filteredEmployees.length} of {employees.length} employees</span>
              <strong>Total Net Payable: {money(totals.balance)}</strong>
            </div>
          </>
        )}
      </section>

      {modal && selectedEmployee &&
        createPortal(
          <div className="gs-modal-overlay" onMouseDown={() => setModal(null)}>
            <form
              className="gs-payment-modal"
              onSubmit={savePayment}
              onMouseDown={(event) => event.stopPropagation()}
            >
              <div className="gs-modal-header">
                <div>
                  <h3>{modal === "advance" ? "Add Advance Payment" : "Settle Salary"}</h3>
                  <p>{selectedEmployee.name} · {selectedEmployee.code}</p>
                </div>
                <button
                  type="button"
                  className="gs-modal-close"
                  onClick={() => setModal(null)}
                  aria-label="Close"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="gs-modal-body">
                <div className="gs-payment-info">
                  <div>
                    <span>Monthly Salary</span>
                    <strong>{money(selectedEmployee.salary)}</strong>
                  </div>
                  <div>
                    <span>Advance Already Paid</span>
                    <strong>{money(selectedEmployee.advance)}</strong>
                  </div>
                  <div>
                    <span>Remaining Payable</span>
                    <strong>{money(getBalance(selectedEmployee))}</strong>
                  </div>
                </div>

                <label className="gs-form-label">
                  {modal === "advance" ? "Advance Amount" : "Settlement Amount"}
                  <div className="gs-amount-input">
                    <IndianRupee size={17} />
                    <input
                      type="number"
                      min="1"
                      max={
                        modal === "advance"
                          ? selectedEmployee.salary - selectedEmployee.advance
                          : getBalance(selectedEmployee)
                      }
                      value={amount}
                      onChange={(event) => setAmount(event.target.value)}
                      placeholder="Enter amount"
                      required
                    />
                  </div>
                </label>

                <label className="gs-form-label">
                  Payment Mode
                  <select
                    value={paymentMode}
                    onChange={(event) => setPaymentMode(event.target.value)}
                  >
                    <option>Cash</option>
                    <option>UPI</option>
                    <option>Bank Transfer</option>
                    <option>Cheque</option>
                  </select>
                </label>

                <label className="gs-form-label">
                  Remarks
                  <textarea
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                    placeholder="Add payment remarks (optional)"
                    rows="3"
                  />
                </label>
              </div>

              <div className="gs-modal-footer">
                <button
                  type="button"
                  className="gs-cancel-btn"
                  onClick={() => setModal(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="gs-save-btn">
                  <CheckCircle2 size={16} />
                  {modal === "advance" ? "Save Advance" : "Confirm Payment"}
                </button>
              </div>
            </form>
          </div>,
          document.body
        )}

      {toast && (
        <div className="gs-toast">
          <CheckCircle2 size={17} />
          {toast}
        </div>
      )}
    </div>
  );
}
