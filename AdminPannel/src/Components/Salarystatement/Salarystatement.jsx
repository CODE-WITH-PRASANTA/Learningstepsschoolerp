
import React, { useMemo, useRef, useState } from "react";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Wallet,
  Printer,
  BriefcaseBusiness,
  Clock3,
  Banknote,
  CircleDollarSign,
} from "lucide-react";

import "./Salarystatement.css";

// Demo staff data
const staffData = [
  {
    id: 1,
    name: "Anjali Sharma",
    employeeId: "EMP001",
    designation: "Senior Teacher",
    department: "Teaching",
    phone: "9876543210",
    basicSalary: 25000,
    hra: 5000,
    allowance: 2500,
    bonus: 1500,
    pf: 1800,
    tax: 500,
    otherDeduction: 200,
    workingDays: 26,
    presentDays: 25,
    bank: "SBI",
    account: "XXXXXX4521",
  },
  {
    id: 2,
    name: "Rahul Kumar",
    employeeId: "EMP002",
    designation: "Accountant",
    department: "Accounts",
    phone: "9876543211",
    basicSalary: 22000,
    hra: 4400,
    allowance: 2000,
    bonus: 1000,
    pf: 1600,
    tax: 400,
    otherDeduction: 0,
    workingDays: 26,
    presentDays: 24,
    bank: "HDFC Bank",
    account: "XXXXXX7832",
  },
  {
    id: 3,
    name: "Priya Das",
    employeeId: "EMP003",
    designation: "Computer Teacher",
    department: "Teaching",
    phone: "9876543212",
    basicSalary: 28000,
    hra: 5600,
    allowance: 3000,
    bonus: 2000,
    pf: 2000,
    tax: 700,
    otherDeduction: 300,
    workingDays: 26,
    presentDays: 26,
    bank: "ICICI Bank",
    account: "XXXXXX6214",
  },
  {
    id: 4,
    name: "Amit Patel",
    employeeId: "EMP004",
    designation: "Office Assistant",
    department: "Administration",
    phone: "9876543213",
    basicSalary: 16000,
    hra: 3200,
    allowance: 1500,
    bonus: 500,
    pf: 1200,
    tax: 200,
    otherDeduction: 100,
    workingDays: 26,
    presentDays: 23,
    bank: "Punjab National Bank",
    account: "XXXXXX9135",
  },
  {
    id: 5,
    name: "Sneha Mohanty",
    employeeId: "EMP005",
    designation: "Receptionist",
    department: "Administration",
    phone: "9876543214",
    basicSalary: 18000,
    hra: 3600,
    allowance: 1800,
    bonus: 1000,
    pf: 1300,
    tax: 300,
    otherDeduction: 100,
    workingDays: 26,
    presentDays: 25,
    bank: "Axis Bank",
    account: "XXXXXX1287",
  },
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const getMonthLabel = (value) => {
  if (!value) return "";

  return new Date(`${value}-01T00:00:00`).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });
};

const Salarystatement = () => {
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [staffSearch, setStaffSearch] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const [fromMonth, setFromMonth] = useState("");
  const [toMonth, setToMonth] = useState("");

  const [statement, setStatement] = useState(false);

  // References for native month pickers
  const fromMonthRef = useRef(null);
  const toMonthRef = useRef(null);

  // Open native month picker
  const openMonthPicker = (ref) => {
    const input = ref.current;

    if (!input) return;

    try {
      if (typeof input.showPicker === "function") {
        input.showPicker();
      } else {
        input.focus();
        input.click();
      }
    } catch {
      input.focus();
      input.click();
    }
  };

  const filteredStaff = useMemo(
    () =>
      staffData.filter((staff) =>
        `${staff.name} ${staff.employeeId} ${staff.designation}`
          .toLowerCase()
          .includes(staffSearch.toLowerCase())
      ),
    [staffSearch]
  );

  const salary = selectedStaff;

  const earnings = salary
    ? salary.basicSalary + salary.hra + salary.allowance + salary.bonus
    : 0;

  const deductions = salary
    ? salary.pf + salary.tax + salary.otherDeduction
    : 0;

  const netSalary = earnings - deductions;

  const handleSelectStaff = (staff) => {
    setSelectedStaff(staff);
    setStaffSearch("");
    setDropdownOpen(false);
    setStatement(false);
  };

  const navigateStaff = (direction) => {
    if (!selectedStaff) {
      handleSelectStaff(
        direction === -1
          ? staffData[staffData.length - 1]
          : staffData[0]
      );
      return;
    }

    const currentIndex = staffData.findIndex(
      (staff) => staff.id === selectedStaff.id
    );

    const nextIndex =
      (currentIndex + direction + staffData.length) % staffData.length;

    handleSelectStaff(staffData[nextIndex]);
  };

  const handleGetStatement = () => {
    if (!selectedStaff) {
      alert("Please select a staff member.");
      return;
    }

    if (!fromMonth || !toMonth) {
      alert("Please select a month range.");
      return;
    }

    if (fromMonth > toMonth) {
      alert("From month cannot be later than To month.");
      return;
    }

    setStatement(true);
  };

  const handlePrint = () => {
    window.print();
  };

  const monthCount = useMemo(() => {
    if (!fromMonth || !toMonth) return 1;

    const [startYear, startMonth] = fromMonth.split("-").map(Number);
    const [endYear, endMonth] = toMonth.split("-").map(Number);

    return (
      (endYear - startYear) * 12 +
      (endMonth - startMonth) +
      1
    );
  }, [fromMonth, toMonth]);

  const periodSalary = {
    earnings: earnings * monthCount,
    deductions: deductions * monthCount,
    net: netSalary * monthCount,
  };

  return (
    <div className="salary-page">
      <div className="salary-main">

        {/* FILTER TOOLBAR */}
        <div className="salary-toolbar">

          {/* STAFF SELECTOR */}
          <div className="salary-staff-selector">

            <button
              className="salary-nav-btn"
              onClick={() => navigateStaff(-1)}
              title="Previous staff"
              type="button"
            >
              <ChevronLeft size={19} />
            </button>

            <div className="salary-dropdown-wrapper">

              <button
                type="button"
                className={`salary-select-btn ${
                  selectedStaff ? "selected" : ""
                }`}
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                <Search size={18} />

                <span>
                  {selectedStaff ? selectedStaff.name : "Select Staff"}
                </span>

                <ChevronRight
                  size={16}
                  className={`salary-dropdown-arrow ${
                    dropdownOpen ? "open" : ""
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div className="salary-dropdown-menu">

                  <div className="salary-dropdown-search">
                    <Search size={16} />

                    <input
                      type="text"
                      placeholder="Search staff..."
                      value={staffSearch}
                      onChange={(e) => setStaffSearch(e.target.value)}
                      autoFocus
                    />
                  </div>

                  <div className="salary-dropdown-list">

                    {filteredStaff.length > 0 ? (
                      filteredStaff.map((staff) => (
                        <button
                          type="button"
                          key={staff.id}
                          className={`salary-staff-option ${
                            selectedStaff?.id === staff.id ? "active" : ""
                          }`}
                          onClick={() => handleSelectStaff(staff)}
                        >
                          <span className="salary-avatar">
                            {staff.name.charAt(0)}
                          </span>

                          <span className="salary-option-info">
                            <strong>{staff.name}</strong>
                            <small>
                              {staff.employeeId} · {staff.designation}
                            </small>
                          </span>
                        </button>
                      ))
                    ) : (
                      <div className="salary-no-staff">
                        No staff found
                      </div>
                    )}

                  </div>
                </div>
              )}

            </div>

            <button
              className="salary-nav-btn"
              onClick={() => navigateStaff(1)}
              title="Next staff"
              type="button"
            >
              <ChevronRight size={19} />
            </button>

          </div>

          {/* MONTH RANGE */}
          <div className="salary-month-range">

            {/* FROM MONTH */}
            <div
              className="salary-month-input"
              onClick={() => openMonthPicker(fromMonthRef)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openMonthPicker(fromMonthRef);
                }
              }}
            >
              <CalendarDays size={18} />

              <input
                ref={fromMonthRef}
                type="month"
                aria-label="From month"
                value={fromMonth}
                onChange={(e) => {
                  setFromMonth(e.target.value);
                  setStatement(false);

                  if (toMonth && e.target.value > toMonth) {
                    setToMonth("");
                  }
                }}
              />
            </div>

            <span className="salary-month-separator">to</span>

            {/* TO MONTH */}
            <div
              className="salary-month-input"
              onClick={() => openMonthPicker(toMonthRef)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openMonthPicker(toMonthRef);
                }
              }}
            >
              <CalendarDays size={18} />

              <input
                ref={toMonthRef}
                type="month"
                aria-label="To month"
                value={toMonth}
                min={fromMonth || undefined}
                onChange={(e) => {
                  setToMonth(e.target.value);
                  setStatement(false);
                }}
              />
            </div>

          </div>

          <button
            type="button"
            className="salary-get-btn"
            onClick={handleGetStatement}
          >
            Get Statement
          </button>

        </div>

        {/* EMPTY STATE */}
        {!statement && (
          <div className="salary-empty-state">

            <div className="salary-empty-icon">
              <CalendarDays size={43} strokeWidth={1.8} />
            </div>

            <h3>No Statement Selected</h3>

            <p>
              Select a staff member and month range, then click Get
              Statement. Use the arrows to move to the previous or
              next staff.
            </p>

            <span className="salary-demo-hint">
              5 demo staff members available
            </span>

          </div>
        )}

        {/* SALARY STATEMENT */}
        {statement && salary && (
          <div className="salary-statement">

            <div className="salary-statement-header">

              <div>
                <span className="salary-section-label">
                  STAFF PAYROLL
                </span>

                <h2>Salary Statement</h2>

                <p>
                  {getMonthLabel(fromMonth)}
                  {fromMonth !== toMonth &&
                    ` - ${getMonthLabel(toMonth)}`}
                </p>
              </div>

              <div className="salary-header-actions">
                <button
                  type="button"
                  className="salary-print-btn"
                  onClick={handlePrint}
                >
                  <Printer size={17} />
                  Print
                </button>
              </div>

            </div>

            {/* STAFF INFORMATION */}
            <div className="salary-profile">

              <div className="salary-profile-avatar">
                {salary.name.charAt(0)}
              </div>

              <div className="salary-profile-details">
                <h3>{salary.name}</h3>
                <p>{salary.designation}</p>
                <span>{salary.employeeId}</span>
              </div>

              <div className="salary-profile-department">
                <span>Department</span>
                <strong>{salary.department}</strong>
              </div>

            </div>

            {/* SUMMARY */}
            <div className="salary-summary-grid">

              <div className="salary-summary-card">
                <div className="salary-summary-icon blue">
                  <Banknote size={21} />
                </div>

                <div>
                  <span>Gross Earnings</span>
                  <h3>{formatCurrency(periodSalary.earnings)}</h3>
                </div>
              </div>

              <div className="salary-summary-card">
                <div className="salary-summary-icon orange">
                  <Wallet size={21} />
                </div>

                <div>
                  <span>Total Deductions</span>
                  <h3>{formatCurrency(periodSalary.deductions)}</h3>
                </div>
              </div>

              <div className="salary-summary-card net">
                <div className="salary-summary-icon green">
                  <CircleDollarSign size={21} />
                </div>

                <div>
                  <span>Net Salary</span>
                  <h3>{formatCurrency(periodSalary.net)}</h3>
                </div>
              </div>

            </div>

            {/* EARNINGS AND DEDUCTIONS */}
            <div className="salary-breakdown-grid">

              <div className="salary-breakdown-card">

                <div className="salary-card-heading">
                  <h3>Earnings</h3>
                  <span>+</span>
                </div>

                <div className="salary-breakdown-row">
                  <span>Basic Salary</span>
                  <strong>
                    {formatCurrency(salary.basicSalary * monthCount)}
                  </strong>
                </div>

                <div className="salary-breakdown-row">
                  <span>House Rent Allowance</span>
                  <strong>
                    {formatCurrency(salary.hra * monthCount)}
                  </strong>
                </div>

                <div className="salary-breakdown-row">
                  <span>Other Allowance</span>
                  <strong>
                    {formatCurrency(salary.allowance * monthCount)}
                  </strong>
                </div>

                <div className="salary-breakdown-row">
                  <span>Bonus</span>
                  <strong>
                    {formatCurrency(salary.bonus * monthCount)}
                  </strong>
                </div>

                <div className="salary-breakdown-total">
                  <span>Total Earnings</span>
                  <strong>{formatCurrency(periodSalary.earnings)}</strong>
                </div>

              </div>

              <div className="salary-breakdown-card">

                <div className="salary-card-heading deduction">
                  <h3>Deductions</h3>
                  <span>-</span>
                </div>

                <div className="salary-breakdown-row">
                  <span>Provident Fund (PF)</span>
                  <strong>
                    {formatCurrency(salary.pf * monthCount)}
                  </strong>
                </div>

                <div className="salary-breakdown-row">
                  <span>Professional / Income Tax</span>
                  <strong>
                    {formatCurrency(salary.tax * monthCount)}
                  </strong>
                </div>

                <div className="salary-breakdown-row">
                  <span>Other Deductions</span>
                  <strong>
                    {formatCurrency(salary.otherDeduction * monthCount)}
                  </strong>
                </div>

                <div className="salary-breakdown-total">
                  <span>Total Deductions</span>
                  <strong>{formatCurrency(periodSalary.deductions)}</strong>
                </div>

              </div>

            </div>

            {/* ATTENDANCE AND PAYMENT */}
            <div className="salary-extra-grid">

              <div className="salary-info-card">

                <h3>
                  <Clock3 size={18} />
                  Attendance Details
                </h3>

                <div className="salary-info-row">
                  <span>Working Days (per month)</span>
                  <strong>{salary.workingDays}</strong>
                </div>

                <div className="salary-info-row">
                  <span>Present Days (per month)</span>
                  <strong>{salary.presentDays}</strong>
                </div>

                <div className="salary-info-row">
                  <span>Absent Days (per month)</span>
                  <strong>{salary.workingDays - salary.presentDays}</strong>
                </div>

              </div>

              <div className="salary-info-card">

                <h3>
                  <BriefcaseBusiness size={18} />
                  Payment Details
                </h3>

                <div className="salary-info-row">
                  <span>Bank Name</span>
                  <strong>{salary.bank}</strong>
                </div>

                <div className="salary-info-row">
                  <span>Account Number</span>
                  <strong>{salary.account}</strong>
                </div>

                <div className="salary-info-row">
                  <span>Employee ID</span>
                  <strong>{salary.employeeId}</strong>
                </div>

              </div>

            </div>

            {/* NET PAY */}
            <div className="salary-net-pay">

              <div>
                <span>NET PAYABLE SALARY</span>

                <h2>{formatCurrency(periodSalary.net)}</h2>

                <small>
                  {monthCount} month{monthCount > 1 ? "s" : ""} ·
                  {" "}{getMonthLabel(fromMonth)}
                  {fromMonth !== toMonth &&
                    ` - ${getMonthLabel(toMonth)}`}
                </small>
              </div>

              <div className="salary-net-icon">
                <CircleDollarSign size={37} />
              </div>

            </div>

            <div className="salary-footer">
              This is a computer-generated demo salary statement.
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default Salarystatement;
