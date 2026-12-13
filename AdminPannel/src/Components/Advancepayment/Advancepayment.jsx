
import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Plus, Search, RotateCcw, Printer, FileSpreadsheet, Pencil, Trash2,
  X, Wallet, Users, IndianRupee, CalendarDays, CreditCard, Building2,
  ChevronLeft, ChevronRight, ChevronDown, CheckCircle2, AlertTriangle,
  Banknote, Eye, ArrowUpRight
} from "lucide-react";
import "./Advancepayment.css";

const initialRecords = [
  {
    id: 1, employee: "Rahul Kumar", designation: "Senior Teacher",
    date: "2026-12-10", amount: 15000, mode: "Bank Transfer",
    reference: "TXN2026121001", bank: "SBI Bank",
    remark: "Festival advance"
  },
  {
    id: 2, employee: "Priya Sharma", designation: "Accountant",
    date: "2026-12-09", amount: 10000, mode: "UPI",
    reference: "UPI2026120902", bank: "HDFC Bank",
    remark: "Personal requirement"
  },
  {
    id: 3, employee: "Amit Das", designation: "Office Assistant",
    date: "2026-12-08", amount: 8000, mode: "Cash",
    reference: "CASH-1208", bank: "N/A",
    remark: "Salary advance"
  },
  {
    id: 4, employee: "Sneha Patel", designation: "Librarian",
    date: "2026-12-06", amount: 12000, mode: "Bank Transfer",
    reference: "TXN2026120604", bank: "ICICI Bank",
    remark: "Emergency advance"
  },
  {
    id: 5, employee: "Rakesh Mohanty", designation: "Driver",
    date: "2026-12-05", amount: 5000, mode: "UPI",
    reference: "UPI2026120505", bank: "Axis Bank",
    remark: "Travel advance"
  },
  {
    id: 6, employee: "Anjali Rout", designation: "Receptionist",
    date: "2026-12-03", amount: 7000, mode: "Cash",
    reference: "CASH-1203", bank: "N/A",
    remark: "Personal requirement"
  },
  {
    id: 7, employee: "Sanjay Behera", designation: "Peon",
    date: "2026-12-02", amount: 4000, mode: "Bank Transfer",
    reference: "TXN2026120207", bank: "PNB Bank",
    remark: "Salary advance"
  },
  {
    id: 8, employee: "Meera Nayak", designation: "Teacher",
    date: "2026-11-29", amount: 9000, mode: "UPI",
    reference: "UPI2026112908", bank: "HDFC Bank",
    remark: "Medical requirement"
  },
  {
    id: 9, employee: "Deepak Sahu", designation: "Lab Assistant",
    date: "2026-11-27", amount: 6000, mode: "Cash",
    reference: "CASH-1127", bank: "N/A",
    remark: "Advance payment"
  },
  {
    id: 10, employee: "Pooja Das", designation: "Teacher",
    date: "2026-11-25", amount: 11000, mode: "Bank Transfer",
    reference: "TXN2026112510", bank: "SBI Bank",
    remark: "Family requirement"
  }
];

const emptyForm = {
  employee: "",
  designation: "",
  date: new Date().toISOString().slice(0, 10),
  amount: "",
  mode: "Bank Transfer",
  reference: "",
  bank: "",
  remark: ""
};

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(Number(value) || 0);

const formatDate = (date) => {
  if (!date) return "—";
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit", month: "short", year: "numeric"
  });
};

export default function Advancepayment() {
  const [records, setRecords] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [modeFilter, setModeFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const [formOpen, setFormOpen] = useState(false);
  const [formMode, setFormMode] = useState("add");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState("");

  const [deleteRecord, setDeleteRecord] = useState(null);
  const [deletePosition, setDeletePosition] = useState({ top: 0, left: 0 });
  const deleteAnchorRef = useRef(null);
  const deletePopupRef = useRef(null);

  const filteredRecords = useMemo(() => {
    const term = search.trim().toLowerCase();

    return records.filter((record) => {
      const matchesSearch = !term || [
        record.employee,
        record.designation,
        record.mode,
        record.reference,
        record.bank,
        record.remark
      ].some((value) => String(value || "").toLowerCase().includes(term));

      const matchesMode =
        modeFilter === "All" || record.mode === modeFilter;

      const matchesDate =
        !dateFilter || record.date === dateFilter;

      return matchesSearch && matchesMode && matchesDate;
    });
  }, [records, search, modeFilter, dateFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredRecords.length / pageSize));
  const safePage = Math.min(page, totalPages);

  const pageRecords = filteredRecords.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const totalPaid = records.reduce(
    (sum, item) => sum + Number(item.amount || 0), 0
  );

  const openAdd = () => {
    setFormMode("add");
    setEditingId(null);
    setForm({ ...emptyForm, date: new Date().toISOString().slice(0, 10) });
    setFormError("");
    setFormOpen(true);
    setDeleteRecord(null);
  };

  const openEdit = (record) => {
    setFormMode("edit");
    setEditingId(record.id);
    setForm({
      employee: record.employee || "",
      designation: record.designation || "",
      date: record.date || "",
      amount: String(record.amount ?? ""),
      mode: record.mode || "Bank Transfer",
      reference: record.reference || "",
      bank: record.bank || "",
      remark: record.remark || ""
    });
    setFormError("");
    setFormOpen(true);
    setDeleteRecord(null);
  };

  const closeForm = () => {
    setFormOpen(false);
    setFormError("");
    setEditingId(null);
  };

  const updateField = (key, value) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    setFormError("");
  };

  const submitForm = (event) => {
    event.preventDefault();

    if (!form.employee.trim() || !form.designation.trim() ||
        !form.date || !form.amount || Number(form.amount) <= 0 ||
        !form.mode) {
      setFormError("Please complete all required fields with valid values.");
      return;
    }

    if (formMode === "edit") {
      setRecords((previous) =>
        previous.map((item) =>
          item.id === editingId
            ? { ...item, ...form, amount: Number(form.amount) }
            : item
        )
      );
    } else {
      const newRecord = {
        ...form,
        id: Date.now(),
        amount: Number(form.amount)
      };
      setRecords((previous) => [newRecord, ...previous]);
      setPage(1);
    }

    closeForm();
  };

  const calculateDeletePosition = () => {
    if (!deleteAnchorRef.current) return;

    const rect = deleteAnchorRef.current.getBoundingClientRect();
    const popupWidth = Math.min(360, window.innerWidth - 28);
    const popupHeight = deletePopupRef.current?.offsetHeight || 230;
    const gap = 10;
    const margin = 14;

    let left = rect.right - popupWidth;
    left = Math.max(margin, Math.min(left, window.innerWidth - popupWidth - margin));

    let top = rect.bottom + gap;

    if (top + popupHeight > window.innerHeight - margin) {
      top = rect.top - popupHeight - gap;
    }

    top = Math.max(
      margin,
      Math.min(top, window.innerHeight - popupHeight - margin)
    );

    setDeletePosition({ top, left });
  };

  const openDelete = (record, event) => {
    deleteAnchorRef.current = event.currentTarget;
    setDeleteRecord(record);
    setFormOpen(false);
  };

  useEffect(() => {
    if (!deleteRecord) return;

    const frame = requestAnimationFrame(calculateDeletePosition);
    const handleViewportChange = () => calculateDeletePosition();

    window.addEventListener("resize", handleViewportChange);
    window.addEventListener("scroll", handleViewportChange, true);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", handleViewportChange);
      window.removeEventListener("scroll", handleViewportChange, true);
    };
  }, [deleteRecord]);

  useEffect(() => {
    if (!formOpen && !deleteRecord) return;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [formOpen, deleteRecord]);

  const closeDelete = () => {
    setDeleteRecord(null);
    deleteAnchorRef.current = null;
  };

  const confirmDelete = () => {
    if (!deleteRecord) return;

    const selectedId = deleteRecord.id;
    setRecords((previous) =>
      previous.filter((item) => item.id !== selectedId)
    );
    closeDelete();
  };

  const resetFilters = () => {
    setSearch("");
    setModeFilter("All");
    setDateFilter("");
    setPage(1);
  };

  const handlePrint = () => window.print();

  const handleExport = () => {
    const headers = [
      "Employee", "Designation", "Date", "Amount", "Payment Mode",
      "Reference", "Bank", "Remark"
    ];

    const rows = filteredRecords.map((item) => [
      item.employee, item.designation, item.date, item.amount,
      item.mode, item.reference, item.bank, item.remark
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) =>
          `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(",")
      ).join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "advance-payment-records.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="ap-page">
      <div className="ap-page-header">
        <div>
          <div className="ap-breadcrumb">Accounts <span>/</span> Advance Payment</div>
          <h1>Advance Payment</h1>
          <p>Manage and track employee advance payments.</p>
        </div>

        <button className="ap-primary-btn" onClick={openAdd}>
          <Plus size={18} strokeWidth={2.5} />
          <span>Pay Advance</span>
        </button>
      </div>

      <div className="ap-stats-grid">
        <div className="ap-stat-card">
          <div className="ap-stat-icon ap-stat-blue"><Wallet size={21} /></div>
          <div>
            <span className="ap-stat-label">Total Advance Paid</span>
            <strong>{money(totalPaid)}</strong>
            <small>Across all records</small>
          </div>
          <ArrowUpRight className="ap-stat-trend" size={19} />
        </div>

        <div className="ap-stat-card">
          <div className="ap-stat-icon ap-stat-cyan"><Users size={21} /></div>
          <div>
            <span className="ap-stat-label">Total Transactions</span>
            <strong>{records.length}</strong>
            <small>Advance payment entries</small>
          </div>
          <ArrowUpRight className="ap-stat-trend" size={19} />
        </div>

        <div className="ap-stat-card">
          <div className="ap-stat-icon ap-stat-purple"><IndianRupee size={21} /></div>
          <div>
            <span className="ap-stat-label">Average Advance</span>
            <strong>{money(records.length ? totalPaid / records.length : 0)}</strong>
            <small>Per transaction</small>
          </div>
          <ArrowUpRight className="ap-stat-trend" size={19} />
        </div>
      </div>

      <section className="ap-content-card">
        <div className="ap-section-heading">
          <div>
            <h2>Advance Payment Records</h2>
            <p>View, search and manage all employee advances.</p>
          </div>
          <div className="ap-section-actions">
            <button className="ap-outline-btn" onClick={handlePrint}>
              <Printer size={16} /> <span>Print</span>
            </button>
            <button className="ap-outline-btn" onClick={handleExport}>
              <FileSpreadsheet size={16} /> <span>Excel</span>
            </button>
          </div>
        </div>

        <div className="ap-toolbar">
          <div className="ap-search-box">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search employee, reference, bank..."
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
            />
            {search && (
              <button
                className="ap-search-clear"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <div className="ap-filter-group">
            <label className="ap-filter-control">
              <CreditCard size={16} />
              <select
                value={modeFilter}
                onChange={(event) => {
                  setModeFilter(event.target.value);
                  setPage(1);
                }}
              >
                <option value="All">All Payment Modes</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="UPI">UPI</option>
                <option value="Cash">Cash</option>
                <option value="Cheque">Cheque</option>
              </select>
              <ChevronDown size={15} />
            </label>

            <label className="ap-filter-control ap-date-filter">
              <CalendarDays size={16} />
              <input
                type="date"
                value={dateFilter}
                onChange={(event) => {
                  setDateFilter(event.target.value);
                  setPage(1);
                }}
                aria-label="Filter by date"
              />
            </label>

            <button className="ap-reset-btn" onClick={resetFilters}>
              <RotateCcw size={15} /> Reset
            </button>
          </div>
        </div>

        <div className="ap-table-wrap">
          <table className="ap-table">
            <thead>
              <tr>
                <th>SL.</th>
                <th>EMPLOYEE DETAILS</th>
                <th>PAYMENT DATE</th>
                <th>AMOUNT</th>
                <th>PAYMENT MODE</th>
                <th>REFERENCE / BANK</th>
                <th>REMARK</th>
                <th className="ap-action-heading">ACTION</th>
              </tr>
            </thead>

            <tbody>
              {pageRecords.length ? pageRecords.map((record, index) => (
                <tr key={record.id}>
                  <td className="ap-sl-cell">
                    {(safePage - 1) * pageSize + index + 1}
                  </td>
                  <td>
                    <div className="ap-employee-cell">
                      <div className="ap-avatar">
                        {record.employee.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase()}
                      </div>
                      <div>
                        <strong>{record.employee}</strong>
                        <span>{record.designation}</span>
                      </div>
                    </div>
                  </td>
                  <td className="ap-date-cell">{formatDate(record.date)}</td>
                  <td><strong className="ap-amount">{money(record.amount)}</strong></td>
                  <td>
                    <span className={`ap-mode-pill ${record.mode === "Cash" ? "ap-mode-cash" : record.mode === "UPI" ? "ap-mode-upi" : "ap-mode-bank"}`}>
                      {record.mode}
                    </span>
                  </td>
                  <td>
                    <div className="ap-reference-cell">
                      <strong>{record.reference || "—"}</strong>
                      <span>{record.bank || "—"}</span>
                    </div>
                  </td>
                  <td className="ap-remark-cell" title={record.remark}>
                    {record.remark || "—"}
                  </td>
                  <td>
                    <div className="ap-row-actions">
                      <button
                        className="ap-icon-btn ap-edit-btn"
                        onClick={() => openEdit(record)}
                        title="Edit record"
                        aria-label={`Edit ${record.employee}`}
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        className="ap-icon-btn ap-delete-btn"
                        onClick={(event) => openDelete(record, event)}
                        title="Delete record"
                        aria-label={`Delete ${record.employee}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="8">
                    <div className="ap-empty-state">
                      <Search size={25} />
                      <strong>No Result Found</strong>
                      <span>Try changing your search or filter.</span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="ap-table-footer">
          <div className="ap-page-size">
            <span>Rows per page</span>
            <select
              value={pageSize}
              onChange={(event) => {
                setPageSize(Number(event.target.value));
                setPage(1);
              }}
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
            <span className="ap-record-count">
              {filteredRecords.length
                ? `${(safePage - 1) * pageSize + 1}–${Math.min(safePage * pageSize, filteredRecords.length)} of ${filteredRecords.length}`
                : "0 records"}
            </span>
          </div>

          <div className="ap-pagination">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={safePage <= 1}
              aria-label="Previous page"
            >
              <ChevronLeft size={17} />
            </button>
            <span>Page <strong>{safePage}</strong> of {totalPages}</span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage >= totalPages}
              aria-label="Next page"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </section>

      {formOpen && createPortal(
        <div className="ap-overlay ap-form-overlay" onMouseDown={(event) => {
          if (event.target === event.currentTarget) closeForm();
        }}>
          <section className="ap-modal" role="dialog" aria-modal="true" aria-labelledby="ap-form-title">
            <header className="ap-modal-header">
              <div className="ap-modal-title-wrap">
                <div className="ap-modal-heading-icon"><Wallet size={20} /></div>
                <div>
                  <h2 id="ap-form-title">
                    {formMode === "add" ? "Pay Advance" : "Edit Advance Payment"}
                  </h2>
                  <p>{formMode === "add" ? "Enter employee advance details" : "Update the selected payment details"}</p>
                </div>
              </div>

              <div className="ap-modal-header-actions">
                <button
                  className="ap-mobile-submit"
                  type="submit"
                  form="ap-payment-form"
                >
                  {formMode === "add" ? "Add" : "Update"}
                </button>
                <button className="ap-modal-close" onClick={closeForm} aria-label="Close popup">
                  <X size={20} />
                </button>
              </div>
            </header>

            <form id="ap-payment-form" className="ap-modal-form" onSubmit={submitForm}>
              <div className="ap-modal-body">
                {formError && (
                  <div className="ap-form-error">
                    <AlertTriangle size={17} /> {formError}
                  </div>
                )}

                <div className="ap-form-section-title">Employee Information</div>
                <div className="ap-form-grid">
                  <label className="ap-field">
                    <span>Employee Name <b>*</b></span>
                    <input
                      value={form.employee}
                      onChange={(e) => updateField("employee", e.target.value)}
                      placeholder="Enter employee name"
                      required
                    />
                  </label>
                  <label className="ap-field">
                    <span>Designation <b>*</b></span>
                    <input
                      value={form.designation}
                      onChange={(e) => updateField("designation", e.target.value)}
                      placeholder="Enter designation"
                      required
                    />
                  </label>
                </div>

                <div className="ap-form-section-title">Payment Information</div>
                <div className="ap-form-grid">
                  <label className="ap-field">
                    <span>Payment Date <b>*</b></span>
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => updateField("date", e.target.value)}
                      required
                    />
                  </label>
                  <label className="ap-field">
                    <span>Advance Amount (₹) <b>*</b></span>
                    <input
                      type="number"
                      min="1"
                      step="1"
                      value={form.amount}
                      onChange={(e) => updateField("amount", e.target.value)}
                      placeholder="Enter amount"
                      required
                    />
                  </label>
                  <label className="ap-field">
                    <span>Payment Mode <b>*</b></span>
                    <select
                      value={form.mode}
                      onChange={(e) => updateField("mode", e.target.value)}
                      required
                    >
                      <option>Bank Transfer</option>
                      <option>UPI</option>
                      <option>Cash</option>
                      <option>Cheque</option>
                    </select>
                  </label>
                  <label className="ap-field">
                    <span>Transaction / Reference No.</span>
                    <input
                      value={form.reference}
                      onChange={(e) => updateField("reference", e.target.value)}
                      placeholder="Enter transaction reference"
                    />
                  </label>
                  <label className="ap-field ap-field-full">
                    <span>Bank Name</span>
                    <input
                      value={form.bank}
                      onChange={(e) => updateField("bank", e.target.value)}
                      placeholder="Enter bank name (if applicable)"
                    />
                  </label>
                  <label className="ap-field ap-field-full">
                    <span>Remark</span>
                    <textarea
                      value={form.remark}
                      onChange={(e) => updateField("remark", e.target.value)}
                      placeholder="Add a note about this advance payment..."
                      rows={3}
                    />
                  </label>
                </div>
              </div>

              <footer className="ap-modal-footer">
                <button type="button" className="ap-cancel-btn" onClick={closeForm}>
                  Cancel
                </button>
                <button type="submit" className="ap-primary-btn">
                  <CheckCircle2 size={17} />
                  {formMode === "add" ? "Add Payment" : "Update Payment"}
                </button>
              </footer>
            </form>
          </section>
        </div>,
        document.body
      )}

      {deleteRecord && createPortal(
        <div
          className="ap-overlay ap-delete-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDelete();
          }}
        >
          <section
            ref={deletePopupRef}
            className="ap-delete-popover"
            style={{ top: deletePosition.top, left: deletePosition.left }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="ap-delete-title"
          >
            <header className="ap-delete-header">
              <div className="ap-delete-heading">
                <div className="ap-delete-warning-icon"><AlertTriangle size={19} /></div>
                <div>
                  <h3 id="ap-delete-title">Delete Advance Payment?</h3>
                  <p>Confirm before removing this record.</p>
                </div>
              </div>
              <button className="ap-modal-close" onClick={closeDelete} aria-label="Close delete confirmation">
                <X size={19} />
              </button>
            </header>

            <div className="ap-delete-content">
              <p>
                Are you sure you want to delete the advance payment record for
                {" "}<strong>{deleteRecord.employee}</strong>?
              </p>
              <div className="ap-delete-summary">
                <span>Advance amount</span>
                <strong>{money(deleteRecord.amount)}</strong>
              </div>
              <small>This action cannot be undone.</small>
            </div>

            <footer className="ap-delete-footer">
              <button className="ap-cancel-btn" onClick={closeDelete}>Cancel</button>
              <button className="ap-confirm-delete-btn" onClick={confirmDelete}>
                <Trash2 size={16} /> Delete
              </button>
            </footer>
          </section>
        </div>,
        document.body
      )}
    </div>
  );
}
