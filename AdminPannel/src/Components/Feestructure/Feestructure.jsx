
import React, { useEffect, useMemo, useState } from "react";
import "./Feestructure.css";

const CLASSES = ["1st", "2nd", "3rd", "4th", "5th"];

const STATIONS = [
  "Vidhyadhar Nagar",
  "Shastri Nagar",
  "Mansarovar",
  "Vaishali Nagar",
  "Civil Lines",
];

const TRANSPORT_FEES = [
  "1ST INSTALLMENT",
  "2ND INSTALLMENT",
  "3RD INSTALLMENT",
  "CONVEYANCE FEE",
];

const initialRows = CLASSES.map((className, index) => ({
  id: index + 1,
  className,
  station: "Vidhyadhar Nagar",
  feeName: "1ST INSTALLMENT",
  amount: 1200,
  lateFee: 50,
  lateFeeType: "Month",
  dueDate: "2026-12-01",
  studentType: "all",
}));

const formatDate = (date) => {
  if (!date) return "";
  const [year, month, day] = date.split("-");
  return `${day}-${month}-${year}`;
};

const MultiSelect = ({
  label,
  options,
  selected,
  onChange,
  placeholder,
  allLabel = "Select All",
}) => {
  const [open, setOpen] = useState(false);

  const allSelected = options.every((option) =>
    selected.includes(option)
  );

  const toggleOption = (option) => {
    if (option === "__all") {
      onChange(allSelected ? [] : [...options]);
      return;
    }

    onChange(
      selected.includes(option)
        ? selected.filter((item) => item !== option)
        : [...selected, option]
    );
  };

  const displayText =
    selected.length === 0
      ? placeholder
      : selected.length === options.length
      ? allLabel
      : selected.join(", ");

  return (
    <div className="fs-multi">
      {label && <label className="fs-multi-label">{label}</label>}

      <button
        type="button"
        className={`fs-multi-trigger ${open ? "active" : ""}`}
        onClick={() => setOpen(!open)}
      >
        <span className="fs-multi-value">
          {displayText}
        </span>

        <span className="fs-multi-arrow">
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="m7 10 5 5 5-5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      {open && (
        <>
          <div
            className="fs-dropdown-backdrop"
            onClick={() => setOpen(false)}
          />

          <div className="fs-multi-dropdown">
            <label className="fs-option fs-select-all-option">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={() => toggleOption("__all")}
              />
              <span>{allLabel}</span>
            </label>

            {options.map((option) => (
              <label className="fs-option" key={option}>
                <input
                  type="checkbox"
                  checked={selected.includes(option)}
                  onChange={() => toggleOption(option)}
                />
                <span>{option}</span>
              </label>
            ))}

            <div className="fs-dropdown-footer">
              <button
                type="button"
                onClick={() => onChange([])}
              >
                Clear
              </button>

              <button
                type="button"
                onClick={() => setOpen(false)}
              >
                Done
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const Feestructure = () => {
  const [rows, setRows] = useState(initialRows);

  // Top filters
  const [filterClasses, setFilterClasses] = useState([]);
  const [filterStation, setFilterStation] = useState("All");

  // Drawer
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form
  const [station, setStation] = useState("Vidhyadhar Nagar");
  const [feeName, setFeeName] = useState("");
  const [selectedClasses, setSelectedClasses] = useState([]);
  const [amount, setAmount] = useState("");
  const [dueDate, setDueDate] = useState("2027-03-31");
  const [studentType, setStudentType] = useState("all");
  const [lateFeesEnabled, setLateFeesEnabled] = useState(false);
  const [lateFeeAmount, setLateFeeAmount] = useState("50");
  const [lateFeeType, setLateFeeType] = useState("Month");

  // Delete confirmation
  const [deleteId, setDeleteId] = useState(null);
  const [deleteOpen, setDeleteOpen] = useState(false);

  // Notification
  const [toast, setToast] = useState("");

  useEffect(() => {
    document.body.style.overflow =
      drawerOpen || deleteOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen, deleteOpen]);

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(notify.timer);
    notify.timer = window.setTimeout(() => {
      setToast("");
    }, 2600);
  };

  const resetForm = () => {
    setEditingId(null);
    setStation("Vidhyadhar Nagar");
    setFeeName("");
    setSelectedClasses([]);
    setAmount("");
    setDueDate("2027-03-31");
    setStudentType("all");
    setLateFeesEnabled(false);
    setLateFeeAmount("50");
    setLateFeeType("Month");
  };

  const openAddDrawer = () => {
    resetForm();
    setDrawerOpen(true);
  };

  const openEditDrawer = (row) => {
    setEditingId(row.id);
    setStation(row.station);
    setFeeName(row.feeName);
    setSelectedClasses([row.className]);
    setAmount(String(row.amount));
    setDueDate(row.dueDate);
    setStudentType(row.studentType || "all");
    setLateFeesEnabled(row.lateFee > 0);
    setLateFeeAmount(String(row.lateFee || 50));
    setLateFeeType(row.lateFeeType || "Month");
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
  };

  // Add / update fee definition
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!station || !feeName || selectedClasses.length === 0 ||
        !amount || !dueDate) {
      notify("Please fill all required fields.");
      return;
    }

    if (Number(amount) <= 0) {
      notify("Please enter a valid fees amount.");
      return;
    }

    if (lateFeesEnabled && Number(lateFeeAmount) < 0) {
      notify("Please enter a valid late fee amount.");
      return;
    }

    const feeData = {
      station,
      feeName,
      amount: Number(amount),
      dueDate,
      studentType,
      lateFee: lateFeesEnabled ? Number(lateFeeAmount) : 0,
      lateFeeType,
    };

    if (editingId !== null) {
      setRows((prev) =>
        prev.map((row) =>
          row.id === editingId
            ? {
                ...row,
                ...feeData,
                className: selectedClasses[0],
              }
            : row
        )
      );

      notify("Fees definition updated successfully.");
    } else {
      const newRows = selectedClasses.map((className) => ({
        id: Date.now() + Math.random(),
        className,
        ...feeData,
      }));

      setRows((prev) => [...prev, ...newRows]);

      notify("Fees definition added successfully.");
    }

    closeDrawer();
    resetForm();
  };

  // Delete
  const openDelete = (id) => {
    setDeleteId(id);
    setDeleteOpen(true);
  };

  const confirmDelete = () => {
    setRows((prev) =>
      prev.filter((row) => row.id !== deleteId)
    );

    setDeleteOpen(false);
    setDeleteId(null);
    notify("Fees definition deleted successfully.");
  };

  // Filter table
  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      const classMatch =
        filterClasses.length === 0 ||
        filterClasses.includes(row.className);

      const stationMatch =
        filterStation === "All" ||
        row.station === filterStation;

      return classMatch && stationMatch;
    });
  }, [rows, filterClasses, filterStation]);

  // Excel-compatible CSV export
  const exportExcel = () => {
    const headers = [
      "SR. NO.",
      "CLASS",
      "STATION",
      "FEES NAME",
      "FEES AMOUNT",
      "LATE FEES",
      "DUE DATE",
    ];

    const data = filteredRows.map((row, index) => [
      index + 1,
      row.className,
      row.station,
      row.feeName,
      row.amount,
      row.lateFee
        ? `${row.lateFee} / ${row.lateFeeType}`
        : "No Late Fee",
      formatDate(row.dueDate),
    ]);

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csv = [
      headers.map(escapeCSV).join(","),
      ...data.map((row) => row.map(escapeCSV).join(",")),
    ].join("\r\n");

    const blob = new Blob(
      ["\uFEFF" + csv],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Fees-Structure.csv";
    link.click();

    URL.revokeObjectURL(url);
    notify("Excel-compatible file exported.");
  };

  // Print
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fs-page">

      {/* TOP FILTERS AND ACTIONS */}
      <div className="fs-toolbar">

        <div className="fs-filters">

          <div className="fs-filter-class">
            <MultiSelect
              options={CLASSES}
              selected={filterClasses}
              onChange={setFilterClasses}
              placeholder="Select Class"
              allLabel="Select All"
            />
          </div>

          <div className="fs-filter-station">
            <label className="fs-multi-label">
              Select Station
            </label>

            <div className="fs-station-select-wrap">
              <select
                value={filterStation}
                onChange={(e) => setFilterStation(e.target.value)}
                className="fs-station-select"
              >
                <option value="All">All</option>
                {STATIONS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

        </div>

        <div className="fs-toolbar-actions">
          <button
            type="button"
            className="fs-export-btn fs-print-btn"
            onClick={handlePrint}
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M7 14h10v7H7z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Print
          </button>

          <button
            type="button"
            className="fs-export-btn fs-excel-btn"
            onClick={exportExcel}
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="M13 3v7h7M8 13l5 6m0-6-5 6"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Excel
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="fs-table-card">
        <div className="fs-table-scroll">
          <table className="fs-table">
            <thead>
              <tr>
                <th>SR. NO.</th>
                <th>CLASS</th>
                <th>STATION</th>
                <th>FEES NAME</th>
                <th>FEES AMOUNT</th>
                <th>LATE FEES</th>
                <th>DUE DATE</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredRows.map((row, index) => (
                <tr key={row.id}>
                  <td>{index + 1}</td>
                  <td>{row.className}</td>
                  <td>{row.station.toLowerCase()}</td>
                  <td>{row.feeName}</td>
                  <td>{row.amount}</td>
                  <td>
                    {row.lateFee
                      ? `${row.lateFee} ₹ / ${row.lateFeeType}`
                      : "—"}
                  </td>
                  <td>{formatDate(row.dueDate)}</td>

                  <td>
                    <div className="fs-row-actions">
                      <button
                        type="button"
                        className="fs-edit-btn"
                        onClick={() => openEditDrawer(row)}
                        title="Edit"
                        aria-label="Edit fee definition"
                      >
                        <svg viewBox="0 0 24 24" fill="none">
                          <path
                            d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L9 17l-4 1 1-4Z"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>

                      <button
                        type="button"
                        className="fs-delete-btn"
                        onClick={() => openDelete(row.id)}
                        title="Delete"
                        aria-label="Delete fee definition"
                      >
                        <svg viewBox="0 0 24 24" fill="none">
                          <path
                            d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m5 5v5m4-5v5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredRows.length === 0 && (
                <tr>
                  <td colSpan="8" className="fs-empty">
                    <div className="fs-empty-content">
                      <span>No fee records found</span>
                      <small>
                        Change your filters or add a new fees definition.
                      </small>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="fs-table-bottom">
          <span>
            Showing {filteredRows.length} of {rows.length} records
          </span>
        </div>
      </div>

      {/* ADD FEES DEFINE BUTTON */}
      <button
        type="button"
        className="fs-add-button"
        onClick={openAddDrawer}
      >
        <span>+</span>
        <span>Add Fees Define</span>
      </button>

      {/* DRAWER OVERLAY */}
      <div
        className={`fs-overlay ${drawerOpen ? "show" : ""}`}
        onClick={closeDrawer}
        aria-hidden={!drawerOpen}
      />

      {/* RIGHT DRAWER */}
      <aside
        className={`fs-drawer ${drawerOpen ? "open" : ""}`}
        aria-hidden={!drawerOpen}
      >
        <div className="fs-drawer-header">
          <h2>
            {editingId !== null ? "Edit Fees Define" : "Fees Define"}
          </h2>

          <button
            type="button"
            className="fs-drawer-close"
            onClick={closeDrawer}
            aria-label="Close"
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="m18 6-12 12M6 6l12 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <form className="fs-drawer-form" onSubmit={handleSubmit}>

          {/* STATION */}
          <div className="fs-field">
            <label>Select Station <span>*</span></label>
            <select
              value={station}
              onChange={(e) => setStation(e.target.value)}
              required
            >
              <option value="">Select Station</option>
              {STATIONS.map((item) => (
                <option value={item} key={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* TRANSPORT FEES */}
          <div className="fs-field">
            <label>Select Transport Fees <span>*</span></label>
            <select
              value={feeName}
              onChange={(e) => setFeeName(e.target.value)}
              required
            >
              <option value="">Select Transport Fees</option>
              {TRANSPORT_FEES.map((item) => (
                <option value={item} key={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* CLASS MULTISELECT */}
          <div className="fs-drawer-class">
            <MultiSelect
              options={CLASSES}
              selected={selectedClasses}
              onChange={setSelectedClasses}
              placeholder="Select Class"
              allLabel="All Classes"
            />
          </div>

          {/* FEES AMOUNT */}
          <div className="fs-field">
            <label>Fees Amount <span>*</span></label>
            <input
              type="number"
              min="1"
              placeholder="Enter Fees Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          {/* DUE DATE */}
          <div className="fs-field">
            <label>Select Due Date <span>*</span></label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              required
            />
          </div>

          {/* APPLY TO STUDENTS */}
          <div className="fs-student-options">
            <label className="fs-radio-option">
              <input
                type="radio"
                name="studentType"
                value="all"
                checked={studentType === "all"}
                onChange={() => setStudentType("all")}
              />
              <span>Apply to All Students</span>
            </label>

            <label className="fs-radio-option">
              <input
                type="radio"
                name="studentType"
                value="new"
                checked={studentType === "new"}
                onChange={() => setStudentType("new")}
              />
              <span>Apply to New Students</span>
            </label>
          </div>

          {/* LATE FEES */}
          <div className="fs-late-section">
            <label className="fs-late-checkbox">
              <input
                type="checkbox"
                checked={lateFeesEnabled}
                onChange={(e) =>
                  setLateFeesEnabled(e.target.checked)
                }
              />
              <span>Late Fees</span>
            </label>

            {lateFeesEnabled && (
              <div className="fs-late-fields">
                <div className="fs-field">
                  <label>Late Fees Amount <span>*</span></label>
                  <input
                    type="number"
                    min="0"
                    value={lateFeeAmount}
                    onChange={(e) =>
                      setLateFeeAmount(e.target.value)
                    }
                    placeholder="Enter late fees"
                  />
                </div>

                <div className="fs-field">
                  <label>Late Fees Type</label>
                  <select
                    value={lateFeeType}
                    onChange={(e) =>
                      setLateFeeType(e.target.value)
                    }
                  >
                    <option value="Month">Per Month</option>
                    <option value="Day">Per Day</option>
                    <option value="Fixed">Fixed</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* ONLY ADD / UPDATE BUTTON */}
          <div className="fs-drawer-footer">
            <button type="submit" className="fs-submit-button">
              {editingId !== null ? "Update" : "Add Fees Define"}
            </button>
          </div>

        </form>
      </aside>

      {/* DELETE CONFIRMATION */}
      {deleteOpen && (
        <div
          className="fs-delete-overlay"
          onClick={() => setDeleteOpen(false)}
        >
          <div
            className="fs-delete-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="fs-delete-icon">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m5 5v5m4-5v5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <h3>Delete Fees Define?</h3>

            <p>
              Are you sure you want to delete this fees definition?
              This action cannot be undone.
            </p>

            <div className="fs-delete-actions">
              <button
                type="button"
                className="fs-modal-cancel"
                onClick={() => setDeleteOpen(false)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="fs-modal-delete"
                onClick={confirmDelete}
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST */}
      {toast && (
        <div className="fs-toast">
          <span>✓</span>
          {toast}
        </div>
      )}

    </div>
  );
};

export default Feestructure;
