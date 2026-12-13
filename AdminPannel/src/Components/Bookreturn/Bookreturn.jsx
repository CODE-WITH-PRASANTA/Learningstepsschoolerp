
import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./Bookreturn.css";

const Icon = ({ name, size = 18 }) => {
  const paths = {
    plus: <path d="M12 5v14M5 12h14" />,
    close: <path d="m18 6-12 12M6 6l12 12" />,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
    edit: <><path d="m15 5 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16Z" /><path d="M13 20h7" /></>,
    trash: <><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6" /><path d="M10 11v5m4-5v5" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    print: <path d="M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M7 14h10v7H7z" />,
    excel: <><path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10Z" /><path d="M13 3v7h7M8 13l4 5m0-5-4 5" /></>,
    refresh: <><path d="M20 7v5h-5M4 17v-5h5" /><path d="M5.5 9a7 7 0 0 1 12-2L20 12M4 12l2.5 5a7 7 0 0 0 12-2" /></>,
    left: <path d="m15 18-6-6 6-6" />,
    right: <path d="m9 18 6-6-6-6" />,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    check: <path d="m5 12 4 4L19 6" />,
  };

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true">
      {paths[name] || paths.user}
    </svg>
  );
};

const today = () => new Date().toISOString().slice(0, 10);

const initialRecords = [
  { id: 1, type: "Student", name: "Aarav Sharma", memberId: "STU-1024", book: "The Alchemist", code: "BK-001", issueDate: "2026-12-02", dueDate: "2026-12-10", returnDate: "2026-12-10", quantity: 1, status: "Returned" },
  { id: 2, type: "Staff", name: "Priya Mishra", memberId: "EMP-014", book: "Wings of Fire", code: "BK-002", issueDate: "2026-12-04", dueDate: "2026-12-12", returnDate: "2026-12-13", quantity: 1, status: "Late Return" },
  { id: 3, type: "Student", name: "Rohan Das", memberId: "STU-1038", book: "Mathematics Class X", code: "BK-003", issueDate: "2026-12-05", dueDate: "2026-12-12", returnDate: "2026-12-11", quantity: 1, status: "Returned" },
  { id: 4, type: "Student", name: "Ananya Patel", memberId: "STU-1051", book: "The Secret Garden", code: "BK-004", issueDate: "2026-12-08", dueDate: "2026-12-15", returnDate: "2026-12-16", quantity: 1, status: "Late Return" },
  { id: 5, type: "Staff", name: "Rahul Das", memberId: "EMP-021", book: "Atomic Habits", code: "BK-005", issueDate: "2026-12-10", dueDate: "2026-12-17", returnDate: "2026-12-17", quantity: 1, status: "Returned" },
  { id: 6, type: "Student", name: "Sneha Das", memberId: "STU-1062", book: "English Grammar", code: "BK-006", issueDate: "2026-12-01", dueDate: "2026-12-09", returnDate: "2026-12-09", quantity: 2, status: "Returned" },
  { id: 7, type: "Staff", name: "Amit Kumar", memberId: "EMP-028", book: "Computer Networks", code: "BK-007", issueDate: "2026-12-03", dueDate: "2026-12-11", returnDate: "2026-12-12", quantity: 1, status: "Late Return" },
  { id: 8, type: "Student", name: "Kavya Roy", memberId: "STU-1080", book: "Physics Fundamentals", code: "BK-008", issueDate: "2026-12-06", dueDate: "2026-12-14", returnDate: "2026-12-14", quantity: 1, status: "Returned" },
  { id: 9, type: "Student", name: "Dev Patel", memberId: "STU-1091", book: "History of India", code: "BK-009", issueDate: "2026-12-07", dueDate: "2026-12-15", returnDate: "2026-12-16", quantity: 1, status: "Late Return" },
  { id: 10, type: "Staff", name: "Neha Sharma", memberId: "EMP-032", book: "Learning Psychology", code: "BK-010", issueDate: "2026-12-09", dueDate: "2026-12-17", returnDate: "2026-12-17", quantity: 1, status: "Returned" },
];

const blankForm = () => ({
  type: "Student",
  name: "",
  memberId: "",
  book: "",
  code: "",
  issueDate: today(),
  dueDate: "",
  returnDate: today(),
  quantity: 1,
  status: "Returned",
});

const formatDate = (value) => {
  if (!value) return "—";
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export default function Bookreturn() {
  const [records, setRecords] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [appliedDates, setAppliedDates] = useState({ start: "", end: "" });
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);

  const [popup, setPopup] = useState(null);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(blankForm());
  const [errors, setErrors] = useState({});

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deletePosition, setDeletePosition] = useState({ top: 100, left: 100 });
  const deleteAnchor = useRef(null);
  const deletePopupRef = useRef(null);

  useEffect(() => {
    if (!popup && !deleteTarget) return;

    const oldOverflow = document.body.style.overflow;
    const oldPadding = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;

    return () => {
      document.body.style.overflow = oldOverflow;
      document.body.style.paddingRight = oldPadding;
    };
  }, [popup, deleteTarget]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();

    return records.filter((item) => {
      const matchesSearch = !term ||
        [item.name, item.memberId, item.book, item.code, item.type, item.status]
          .some((value) => String(value).toLowerCase().includes(term));

      const matchesStart = !appliedDates.start || item.returnDate >= appliedDates.start;
      const matchesEnd = !appliedDates.end || item.returnDate <= appliedDates.end;

      return matchesSearch && matchesStart && matchesEnd;
    });
  }, [records, search, appliedDates]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentRecords = filtered.slice((page - 1) * pageSize, page * pageSize);

  useEffect(() => {
    setPage((old) => Math.min(old, totalPages));
  }, [totalPages]);

  const openAdd = () => {
    setSelected(null);
    setForm(blankForm());
    setErrors({});
    setPopup("add");
  };

  const openEdit = (item) => {
    setSelected(item);
    setForm({ ...item });
    setErrors({});
    setPopup("edit");
  };

  const openView = (item) => {
    setSelected(item);
    setPopup("view");
  };

  const closePopup = () => {
    setPopup(null);
    setSelected(null);
    setErrors({});
  };

  const changeField = (field, value) => {
    setForm((old) => ({ ...old, [field]: value }));
    setErrors((old) => ({ ...old, [field]: "" }));
  };

  const submitForm = () => {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (!form.memberId.trim()) nextErrors.memberId = "ID is required.";
    if (!form.book.trim()) nextErrors.book = "Book name is required.";
    if (!form.code.trim()) nextErrors.code = "Book code is required.";
    if (!form.issueDate) nextErrors.issueDate = "Issue date is required.";
    if (!form.dueDate) nextErrors.dueDate = "Due date is required.";
    if (!form.returnDate) nextErrors.returnDate = "Return date is required.";

    if (form.dueDate && form.issueDate && form.dueDate < form.issueDate) {
      nextErrors.dueDate = "Due date must be after issue date.";
    }

    if (form.returnDate && form.issueDate && form.returnDate < form.issueDate) {
      nextErrors.returnDate = "Return date cannot be before issue date.";
    }

    if (!Number.isInteger(Number(form.quantity)) || Number(form.quantity) < 1) {
      nextErrors.quantity = "Enter a valid quantity.";
    }

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    const savedRecord = { ...form, quantity: Number(form.quantity) };

    if (popup === "edit" && selected) {
      setRecords((old) =>
        old.map((item) => item.id === selected.id
          ? { ...savedRecord, id: selected.id }
          : item)
      );
    } else {
      const newRecord = {
        ...savedRecord,
        id: Math.max(0, ...records.map((item) => item.id)) + 1,
      };
      setRecords((old) => [newRecord, ...old]);
      setPage(1);
    }

    closePopup();
  };

  const openDelete = (item, event) => {
    deleteAnchor.current = event.currentTarget;
    setDeleteTarget(item);
  };

  const closeDelete = () => {
    setDeleteTarget(null);
    deleteAnchor.current = null;
  };

  useEffect(() => {
    if (!deleteTarget) return;

    const calculatePosition = () => {
      const anchor = deleteAnchor.current;
      if (!anchor) return;

      const rect = anchor.getBoundingClientRect();
      const width = Math.min(340, window.innerWidth - 24);
      const height = deletePopupRef.current?.offsetHeight || 215;
      const gap = 9;
      const margin = 12;

      let left = rect.right - width;
      let top = rect.bottom + gap;

      if (top + height > window.innerHeight - margin) {
        top = rect.top - height - gap;
      }

      top = Math.max(margin, Math.min(top, window.innerHeight - height - margin));
      left = Math.max(margin, Math.min(left, window.innerWidth - width - margin));

      setDeletePosition({ top, left });
    };

    calculatePosition();
    const raf = requestAnimationFrame(calculatePosition);
    window.addEventListener("resize", calculatePosition);
    window.addEventListener("scroll", calculatePosition, true);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", calculatePosition);
      window.removeEventListener("scroll", calculatePosition, true);
    };
  }, [deleteTarget]);

  const confirmDelete = () => {
    if (!deleteTarget) return;
    setRecords((old) => old.filter((item) => item.id !== deleteTarget.id));
    closeDelete();
  };

  const applyDates = () => {
    setAppliedDates({ start: startDate, end: endDate });
    setPage(1);
  };

  const resetFilters = () => {
    setSearch("");
    setStartDate("");
    setEndDate("");
    setAppliedDates({ start: "", end: "" });
    setPage(1);
  };

  const exportExcel = () => {
    const headers = [
      "ID", "Type", "Name", "Member ID", "Book", "Book Code",
      "Issue Date", "Due Date", "Return Date", "Quantity", "Status",
    ];

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const rows = filtered.map((item) =>
      [
        item.id, item.type, item.name, item.memberId, item.book, item.code,
        item.issueDate, item.dueDate, item.returnDate, item.quantity, item.status,
      ].map(escapeCSV).join(",")
    );

    const csv = [headers.map(escapeCSV).join(","), ...rows].join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Book-Return-Records.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const statusBadge = (status) => (
    <span className={`br-status br-status-${status.toLowerCase().replace(/\s+/g, "-")}`}>
      <span className="br-status-dot" />
      {status}
    </span>
  );

  const actions = (item) => (
    <div className="br-actions">
      <button className="br-action br-action-view" type="button"
        title="View details" aria-label="View details" onClick={() => openView(item)}>
        <Icon name="eye" size={17} />
      </button>
      <button className="br-action br-action-edit" type="button"
        title="Edit record" aria-label="Edit record" onClick={() => openEdit(item)}>
        <Icon name="edit" size={16} />
      </button>
      <button className="br-action br-action-delete" type="button"
        title="Delete record" aria-label="Delete record" onClick={(event) => openDelete(item, event)}>
        <Icon name="trash" size={16} />
      </button>
    </div>
  );

  const field = (label, key, type = "text", placeholder = "") => (
    <div className="br-field" key={key}>
      <label htmlFor={`br-${key}`}>
        {label}<span className="br-required">*</span>
      </label>
      <input
        id={`br-${key}`}
        type={type}
        min={key === "quantity" ? 1 : undefined}
        value={form[key] ?? ""}
        placeholder={placeholder}
        onChange={(event) => changeField(key, event.target.value)}
        className={errors[key] ? "br-field-invalid" : ""}
      />
      {errors[key] && <span className="br-field-error">{errors[key]}</span>}
    </div>
  );

  const drawerTitle = popup === "add"
    ? "Add Book Return"
    : popup === "edit"
      ? "Edit Book Return"
      : "Book Return Details";

  const actionText = popup === "add" ? "Add" : "Update";

  return (
    <div className="br-page">
      <div className="br-page-header">
        <button className="br-primary-btn" onClick={openAdd} type="button">
          <Icon name="plus" size={17} />
          <span>Add Book Return</span>
        </button>
      </div>

      <section className="br-main">
        <div className="br-top-toolbar">
          <div className="br-date-group">
            <div className="br-date-control">
              <label>Start Date</label>
              <div className="br-date-input">
                <Icon name="calendar" size={16} />
                <input type="date" value={startDate}
                  onChange={(e) => setStartDate(e.target.value)} />
              </div>
            </div>

            <div className="br-date-control">
              <label>End Date</label>
              <div className="br-date-input">
                <Icon name="calendar" size={16} />
                <input type="date" min={startDate || undefined} value={endDate}
                  onChange={(e) => setEndDate(e.target.value)} />
              </div>
            </div>

            <button className="br-get-btn" onClick={applyDates}>Get</button>
          </div>

          <div className="br-export-group">
            <button className="br-secondary-btn" onClick={() => window.print()}>
              <Icon name="print" size={16} /> Print
            </button>
            <button className="br-secondary-btn" onClick={exportExcel}>
              <Icon name="excel" size={16} /> Excel
            </button>
          </div>
        </div>

        <div className="br-table-toolbar">
          <div className="br-search">
            <Icon name="search" size={18} />
            <input type="search" placeholder="Search by name, book or ID..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
            {search && (
              <button type="button" onClick={() => setSearch("")} aria-label="Clear search">
                <Icon name="close" size={15} />
              </button>
            )}
          </div>

          <button className="br-reset-btn" onClick={resetFilters}>
            <Icon name="refresh" size={15} /> Reset
          </button>

          <div className="br-pagination">
            <select value={pageSize} onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(1);
            }} aria-label="Records per page">
              <option value={5}>5 Per Page</option>
              <option value={10}>10 Per Page</option>
              <option value={20}>20 Per Page</option>
              <option value={50}>50 Per Page</option>
            </select>

            <span>
              {filtered.length
                ? `${(page - 1) * pageSize + 1}–${Math.min(page * pageSize, filtered.length)} of ${filtered.length}`
                : "0–0"}
            </span>

            <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}
              aria-label="Previous page">
              <Icon name="left" size={17} />
            </button>
            <button disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}
              aria-label="Next page">
              <Icon name="right" size={17} />
            </button>
          </div>
        </div>

        {currentRecords.length > 0 ? (
          <>
            <div className="br-table-container">
              <table className="br-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Student / Staff</th>
                    <th>Book Information</th>
                    <th>Issue Date</th>
                    <th>Due Date</th>
                    <th>Return Date</th>
                    <th>Qty.</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentRecords.map((item, index) => (
                    <tr key={item.id}>
                      <td className="br-number">{(page - 1) * pageSize + index + 1}</td>
                      <td>
                        <div className="br-person">
                          <div className="br-avatar">{item.name.charAt(0)}</div>
                          <div>
                            <strong>{item.name}</strong>
                            <small>{item.type} · {item.memberId}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="br-book-info">
                          <strong>{item.book}</strong>
                          <small>{item.code}</small>
                        </div>
                      </td>
                      <td>{formatDate(item.issueDate)}</td>
                      <td>{formatDate(item.dueDate)}</td>
                      <td>{formatDate(item.returnDate)}</td>
                      <td>{item.quantity}</td>
                      <td>{statusBadge(item.status)}</td>
                      <td>{actions(item)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="br-mobile-list">
              {currentRecords.map((item, index) => (
                <article className="br-mobile-card" key={item.id}>
                  <div className="br-mobile-card-top">
                    <div className="br-person">
                      <div className="br-avatar">{item.name.charAt(0)}</div>
                      <div>
                        <strong>{item.name}</strong>
                        <small>{item.type} · {item.memberId}</small>
                      </div>
                    </div>
                    {statusBadge(item.status)}
                  </div>
                  <div className="br-mobile-book">
                    <strong>{item.book}</strong>
                    <small>{item.code}</small>
                  </div>
                  <div className="br-mobile-meta">
                    <div><small>Issue Date</small><strong>{formatDate(item.issueDate)}</strong></div>
                    <div><small>Due Date</small><strong>{formatDate(item.dueDate)}</strong></div>
                    <div><small>Return Date</small><strong>{formatDate(item.returnDate)}</strong></div>
                    <div><small>Quantity</small><strong>{item.quantity}</strong></div>
                  </div>
                  <div className="br-mobile-actions">{actions(item)}</div>
                </article>
              ))}
            </div>
          </>
        ) : (
          <div className="br-empty"><h3>Data Not Found</h3></div>
        )}

        <div className="br-table-bottom">
          Showing <strong>{currentRecords.length}</strong> of{" "}
          <strong>{filtered.length}</strong> records
        </div>
      </section>

      {popup && createPortal(
        <div className="br-overlay" onMouseDown={closePopup}>
          <aside className="br-drawer" role="dialog" aria-modal="true"
            onMouseDown={(e) => e.stopPropagation()}>

            <div className="br-drawer-header">
              <h3>{drawerTitle}</h3>

              {/* Mobile ADD / UPDATE button stays beside the X button */}
              <div className="br-drawer-header-right">
                {popup !== "view" && (
                  <button type="button"
                    className="br-primary-btn br-header-submit"
                    onClick={submitForm}>
                    {actionText}
                  </button>
                )}

                <button className="br-close-btn" type="button"
                  onClick={closePopup} aria-label="Close popup">
                  <Icon name="close" size={20} />
                </button>
              </div>
            </div>

            {popup === "view" ? (
              <>
                <div className="br-drawer-body">
                  <div className="br-view-profile">
                    <div className="br-avatar br-view-avatar">
                      {selected?.name?.charAt(0)}
                    </div>
                    <h3>{selected?.name}</h3>
                    <p>{selected?.type} · {selected?.memberId}</p>
                    {statusBadge(selected?.status || "Returned")}
                  </div>

                  <div className="br-view-details">
                    {[
                      ["Book Name", selected?.book],
                      ["Book Code", selected?.code],
                      ["Issue Date", formatDate(selected?.issueDate)],
                      ["Due Date", formatDate(selected?.dueDate)],
                      ["Return Date", formatDate(selected?.returnDate)],
                      ["Quantity", selected?.quantity],
                      ["Status", selected?.status],
                    ].map(([label, value]) => (
                      <div className="br-view-row" key={label}>
                        <span>{label}</span>
                        <strong>{value ?? "—"}</strong>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="br-drawer-footer">
                  <button className="br-cancel-btn" onClick={closePopup}>Close</button>
                  <button className="br-primary-btn" onClick={() => openEdit(selected)}>
                    <Icon name="edit" size={15} /> Edit
                  </button>
                </div>
              </>
            ) : (
              <form id="br-book-form" className="br-drawer-form"
                onSubmit={(e) => { e.preventDefault(); submitForm(); }} noValidate>

                <div className="br-drawer-body">
                  <div className="br-form-section">
                    <div className="br-section-title">
                      <span>01</span>
                      <div>
                        <h4>Member Information</h4>
                        <p>Select who returned the book.</p>
                      </div>
                    </div>

                    <div className="br-type-options">
                      <label className={form.type === "Student" ? "active" : ""}>
                        <input type="radio" name="type" checked={form.type === "Student"}
                          onChange={() => changeField("type", "Student")} />
                        <Icon name="user" size={17} /> Student
                      </label>
                      <label className={form.type === "Staff" ? "active" : ""}>
                        <input type="radio" name="type" checked={form.type === "Staff"}
                          onChange={() => changeField("type", "Staff")} />
                        <Icon name="user" size={17} /> Staff
                      </label>
                    </div>

                    {field(`${form.type} Name`, "name", "text", "Enter full name")}
                    {field("Admission / Employee ID", "memberId", "text", "Enter ID")}
                  </div>

                  <div className="br-form-section">
                    <div className="br-section-title">
                      <span>02</span>
                      <div>
                        <h4>Book Information</h4>
                        <p>Enter the returned book details.</p>
                      </div>
                    </div>

                    {field("Book Name", "book", "text", "Enter book name")}
                    {field("Book Code", "code", "text", "Enter book code")}
                    {field("Quantity", "quantity", "number", "Enter quantity")}

                    <div className="br-field">
                      <label htmlFor="br-status">Return Status<span className="br-required">*</span></label>
                      <select id="br-status" value={form.status}
                        onChange={(e) => changeField("status", e.target.value)}>
                        <option value="Returned">Returned</option>
                        <option value="Late Return">Late Return</option>
                      </select>
                    </div>
                  </div>

                  <div className="br-form-section">
                    <div className="br-section-title">
                      <span>03</span>
                      <div>
                        <h4>Issue & Return Schedule</h4>
                        <p>Enter issue, due and actual return dates.</p>
                      </div>
                    </div>

                    {field("Issue Date", "issueDate", "date")}
                    {field("Due Date", "dueDate", "date")}
                    {field("Return Date", "returnDate", "date")}
                  </div>
                </div>

                <div className="br-drawer-footer br-desktop-footer">
                  <button type="button" className="br-cancel-btn" onClick={closePopup}>
                    Cancel
                  </button>
                  <button type="submit" className="br-primary-btn">
                    <Icon name="check" size={16} /> {actionText}
                  </button>
                </div>
              </form>
            )}
          </aside>
        </div>,
        document.body
      )}

      {deleteTarget && createPortal(
        <div className="br-delete-overlay" onMouseDown={(e) => {
          if (e.target === e.currentTarget) closeDelete();
        }}>
          <div ref={deletePopupRef} className="br-delete-popup"
            style={{ top: `${deletePosition.top}px`, left: `${deletePosition.left}px` }}
            role="alertdialog" aria-modal="true">
            <div className="br-delete-header">
              <h3>Delete Book Return</h3>
              <button className="br-close-btn" type="button" onClick={closeDelete}
                aria-label="Close">
                <Icon name="close" size={19} />
              </button>
            </div>
            <div className="br-delete-body">
              <div className="br-delete-warning"><Icon name="trash" size={22} /></div>
              <div>
                <h4>Are you sure?</h4>
                <p>You are about to delete the return record for <strong>{deleteTarget.name}</strong>.</p>
                <span>This action cannot be undone.</span>
              </div>
            </div>
            <div className="br-delete-footer">
              <button className="br-cancel-btn" onClick={closeDelete}>Cancel</button>
              <button className="br-delete-confirm" onClick={confirmDelete}>
                <Icon name="trash" size={15} /> Delete
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
