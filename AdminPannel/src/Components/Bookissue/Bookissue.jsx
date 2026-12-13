
import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./Bookissue.css";

const Icon = ({ name, size = 18, strokeWidth = 1.8 }) => {
  const paths = {
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
    edit: <><path d="m15 5 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16Z" /><path d="M13 20h7" /></>,
    trash: <><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6" /><path d="M10 11v5m4-5v5" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    print: <><path d="M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M7 14h10v7H7z" /></>,
    excel: <><path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10Z" /><path d="M13 3v7h7M8 13l4 5m0-5-4 5" /></>,
    refresh: <><path d="M20 7v5h-5M4 17v-5h5" /><path d="M5.5 9a7 7 0 0 1 12-2L20 12M4 12l2.5 5a7 7 0 0 0 12-2" /></>,
    left: <path d="m15 18-6-6 6-6" />,
    right: <path d="m9 18 6-6-6-6" />,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    check: <path d="m5 12 4 4L19 6" />,
  };

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name] || paths.book}
    </svg>
  );
};

const initialRecords = [
  { id: 1, type: "Student", name: "Aarav Sharma", memberId: "STU-1024", book: "The Alchemist", code: "BK-001", issueDate: "2026-12-02", dueDate: "2026-12-16", quantity: 1, status: "Issued" },
  { id: 2, type: "Staff", name: "Priya Mishra", memberId: "EMP-014", book: "Wings of Fire", code: "BK-002", issueDate: "2026-12-04", dueDate: "2026-12-18", quantity: 1, status: "Issued" },
  { id: 3, type: "Student", name: "Rohan Das", memberId: "STU-1038", book: "Mathematics Class X", code: "BK-003", issueDate: "2026-12-05", dueDate: "2026-12-12", quantity: 1, status: "Overdue" },
  { id: 4, type: "Student", name: "Ananya Patel", memberId: "STU-1051", book: "The Secret Garden", code: "BK-004", issueDate: "2026-12-08", dueDate: "2026-12-22", quantity: 1, status: "Issued" },
  { id: 5, type: "Staff", name: "Rahul Das", memberId: "EMP-021", book: "Atomic Habits", code: "BK-005", issueDate: "2026-12-10", dueDate: "2026-12-24", quantity: 1, status: "Returned" },
];

const today = () => new Date().toISOString().slice(0, 10);

const blankForm = () => ({
  type: "Student",
  name: "",
  memberId: "",
  book: "",
  code: "",
  issueDate: today(),
  dueDate: "",
  quantity: 1,
  status: "Issued",
});

const formatDate = (value) => {
  if (!value) return "—";
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export default function Bookissue() {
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
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = oldOverflow;
      document.body.style.paddingRight = oldPadding;
    };
  }, [popup, deleteTarget]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();

    return records.filter((item) => {
      const matchesSearch =
        !term ||
        [item.name, item.memberId, item.book, item.code, item.type, item.status]
          .some((value) => String(value).toLowerCase().includes(term));

      const matchesStart =
        !appliedDates.start || item.issueDate >= appliedDates.start;

      const matchesEnd =
        !appliedDates.end || item.issueDate <= appliedDates.end;

      return matchesSearch && matchesStart && matchesEnd;
    });
  }, [records, search, appliedDates]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentRecords = filtered.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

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

  const submitForm = (event) => {
    event.preventDefault();

    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (!form.memberId.trim()) nextErrors.memberId = "ID is required.";
    if (!form.book.trim()) nextErrors.book = "Book name is required.";
    if (!form.code.trim()) nextErrors.code = "Book code is required.";
    if (!form.issueDate) nextErrors.issueDate = "Issue date is required.";
    if (!form.dueDate) nextErrors.dueDate = "Due date is required.";

    if (form.dueDate && form.issueDate && form.dueDate < form.issueDate) {
      nextErrors.dueDate = "Due date must be after issue date.";
    }

    if (!Number.isInteger(Number(form.quantity)) || Number(form.quantity) < 1) {
      nextErrors.quantity = "Enter a valid quantity.";
    }

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    const savedRecord = {
      ...form,
      quantity: Number(form.quantity),
    };

    if (popup === "edit" && selected) {
      setRecords((old) =>
        old.map((item) =>
          item.id === selected.id
            ? { ...savedRecord, id: selected.id }
            : item
        )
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

      top = Math.max(
        margin,
        Math.min(top, window.innerHeight - height - margin)
      );

      left = Math.max(
        margin,
        Math.min(left, window.innerWidth - width - margin)
      );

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
      "ID", "Type", "Name", "Member ID", "Book",
      "Book Code", "Issue Date", "Due Date", "Quantity", "Status",
    ];

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const rows = filtered.map((item) =>
      [
        item.id, item.type, item.name, item.memberId,
        item.book, item.code, item.issueDate,
        item.dueDate, item.quantity, item.status,
      ].map(escapeCSV).join(",")
    );

    const csv = [headers.map(escapeCSV).join(","), ...rows].join("\n");
    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Book-Issue-Records.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const statusBadge = (status) => (
    <span className={`bi-status bi-status-${status.toLowerCase()}`}>
      <span className="bi-status-dot" />
      {status}
    </span>
  );

  const actions = (item) => (
    <div className="bi-actions">
      <button className="bi-action bi-action-view" type="button"
        title="View details" aria-label="View details"
        onClick={() => openView(item)}>
        <Icon name="eye" size={17} />
      </button>

      <button className="bi-action bi-action-edit" type="button"
        title="Edit record" aria-label="Edit record"
        onClick={() => openEdit(item)}>
        <Icon name="edit" size={16} />
      </button>

      <button className="bi-action bi-action-delete" type="button"
        title="Delete record" aria-label="Delete record"
        onClick={(event) => openDelete(item, event)}>
        <Icon name="trash" size={16} />
      </button>
    </div>
  );

  const field = (label, key, type = "text", placeholder = "") => (
    <div className="bi-field" key={key}>
      <label htmlFor={`bi-${key}`}>
        {label}<span className="bi-required">*</span>
      </label>

      <input
        id={`bi-${key}`}
        type={type}
        min={key === "quantity" ? 1 : undefined}
        value={form[key] ?? ""}
        placeholder={placeholder}
        onChange={(event) => changeField(key, event.target.value)}
        className={errors[key] ? "bi-field-invalid" : ""}
      />

      {errors[key] && (
        <span className="bi-field-error">{errors[key]}</span>
      )}
    </div>
  );

  const drawerTitle =
    popup === "add"
      ? "Add Book Issue"
      : popup === "edit"
        ? "Edit Book Issue"
        : "Book Issue Details";

  const actionText = popup === "add" ? "Add" : "Update";

  return (
    <div className="bi-page">
      <div className="bi-page-header">
        

        <button className="bi-primary-btn" onClick={openAdd}>
          <Icon name="plus" size={17} />
          <span>Add Book Issue</span>
        </button>
      </div>

      <section className="bi-main">
        <div className="bi-top-toolbar">
          <div className="bi-date-group">
            <div className="bi-date-control">
              <label>Start Date</label>
              <div className="bi-date-input">
                <Icon name="calendar" size={16} />
                <input type="date" value={startDate}
                  onChange={(e) => setStartDate(e.target.value)} />
              </div>
            </div>

            <div className="bi-date-control">
              <label>End Date</label>
              <div className="bi-date-input">
                <Icon name="calendar" size={16} />
                <input type="date" min={startDate || undefined}
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)} />
              </div>
            </div>

            <button className="bi-get-btn" onClick={applyDates}>Get</button>
          </div>

          <div className="bi-export-group">
            <button className="bi-secondary-btn" onClick={() => window.print()}>
              <Icon name="print" size={16} /> Print
            </button>
            <button className="bi-secondary-btn" onClick={exportExcel}>
              <Icon name="excel" size={16} /> Excel
            </button>
          </div>
        </div>

        <div className="bi-table-toolbar">
          <div className="bi-search">
            <Icon name="search" size={18} />
            <input type="search" placeholder="Search by name, book or ID..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }} />
            {search && (
              <button type="button" onClick={() => setSearch("")}
                aria-label="Clear search">
                <Icon name="close" size={15} />
              </button>
            )}
          </div>

          <button className="bi-reset-btn" onClick={resetFilters}>
            <Icon name="refresh" size={15} /> Reset
          </button>

          <div className="bi-pagination">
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

            <button disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              aria-label="Previous page">
              <Icon name="left" size={17} />
            </button>

            <button disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              aria-label="Next page">
              <Icon name="right" size={17} />
            </button>
          </div>
        </div>

        {currentRecords.length > 0 ? (
          <>
            <div className="bi-table-container">
              <table className="bi-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Student / Staff</th>
                    <th>Book Information</th>
                    <th>Issue Date</th>
                    <th>Due Date</th>
                    <th>Qty.</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {currentRecords.map((item, index) => (
                    <tr key={item.id}>
                      <td className="bi-number">
                        {(page - 1) * pageSize + index + 1}
                      </td>

                      <td>
                        <div className="bi-person">
                          <div className="bi-avatar">
                            {item.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <strong>{item.name}</strong>
                            <small>{item.type} · {item.memberId}</small>
                          </div>
                        </div>
                      </td>

                      <td>
                        <div className="bi-book-info">
                          <strong>{item.book}</strong>
                          <small>{item.code}</small>
                        </div>
                      </td>

                      <td>{formatDate(item.issueDate)}</td>
                      <td>{formatDate(item.dueDate)}</td>
                      <td>{item.quantity}</td>
                      <td>{statusBadge(item.status)}</td>
                      <td>{actions(item)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bi-mobile-list">
              {currentRecords.map((item) => (
                <article className="bi-mobile-card" key={item.id}>
                  <div className="bi-mobile-head">
                    <div className="bi-person">
                      <div className="bi-avatar">
                        {item.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <strong>{item.name}</strong>
                        <small>{item.type} · {item.memberId}</small>
                      </div>
                    </div>
                    {statusBadge(item.status)}
                  </div>

                  <div className="bi-mobile-book">
                    <div className="bi-mobile-book-icon">
                      <Icon name="book" size={19} />
                    </div>
                    <div>
                      <strong>{item.book}</strong>
                      <small>Book code: {item.code}</small>
                    </div>
                  </div>

                  <div className="bi-mobile-meta">
                    <div>
                      <small>Issue Date</small>
                      <strong>{formatDate(item.issueDate)}</strong>
                    </div>
                    <div>
                      <small>Due Date</small>
                      <strong>{formatDate(item.dueDate)}</strong>
                    </div>
                    <div>
                      <small>Quantity</small>
                      <strong>{item.quantity}</strong>
                    </div>
                  </div>

                  <div className="bi-mobile-actions">{actions(item)}</div>
                </article>
              ))}
            </div>
          </>
        ) : (
          <div className="bi-empty">
            <h3>Data Not Found</h3>
          </div>
        )}

        <div className="bi-table-bottom">
          Showing <strong>{currentRecords.length}</strong> of{" "}
          <strong>{filtered.length}</strong> records
        </div>
      </section>

      {popup && createPortal(
        <div className="bi-overlay" onMouseDown={closePopup}>
          <aside className="bi-drawer" role="dialog" aria-modal="true"
            onMouseDown={(e) => e.stopPropagation()}>

            <div className="bi-drawer-header">
              <h3>{drawerTitle}</h3>

              <div className="bi-drawer-header-right">
                {popup !== "view" && (
                  <button type="submit" form="bi-book-form"
                    className="bi-primary-btn bi-header-submit">
                    {actionText}
                  </button>
                )}

                <button className="bi-close-btn" type="button"
                  onClick={closePopup} aria-label="Close popup">
                  <Icon name="close" size={20} />
                </button>
              </div>
            </div>

            {popup === "view" ? (
              <>
                <div className="bi-drawer-body">
                  <div className="bi-view-profile">
                    <div className="bi-avatar bi-view-avatar">
                      {selected?.name?.charAt(0)}
                    </div>
                    <h3>{selected?.name}</h3>
                    <p>{selected?.type} · {selected?.memberId}</p>
                    {statusBadge(selected?.status || "Issued")}
                  </div>

                  <div className="bi-view-details">
                    {[
                      ["Book Name", selected?.book],
                      ["Book Code", selected?.code],
                      ["Issue Date", formatDate(selected?.issueDate)],
                      ["Due Date", formatDate(selected?.dueDate)],
                      ["Quantity", selected?.quantity],
                      ["Status", selected?.status],
                    ].map(([label, value]) => (
                      <div className="bi-view-row" key={label}>
                        <span>{label}</span>
                        <strong>{value ?? "—"}</strong>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bi-drawer-footer">
                  <button className="bi-cancel-btn" onClick={closePopup}>
                    Close
                  </button>
                  <button className="bi-primary-btn"
                    onClick={() => openEdit(selected)}>
                    <Icon name="edit" size={15} /> Edit
                  </button>
                </div>
              </>
            ) : (
              <form id="bi-book-form" className="bi-drawer-form"
                onSubmit={submitForm} noValidate>

                <div className="bi-drawer-body">
                  <div className="bi-form-section">
                    <div className="bi-section-title">
                      <span>01</span>
                      <div>
                        <h4>Member Information</h4>
                        <p>Select who will receive the book.</p>
                      </div>
                    </div>

                    <div className="bi-type-options">
                      <label className={form.type === "Student" ? "active" : ""}>
                        <input type="radio" name="type"
                          checked={form.type === "Student"}
                          onChange={() => changeField("type", "Student")} />
                        <Icon name="user" size={17} /> Student
                      </label>

                      <label className={form.type === "Staff" ? "active" : ""}>
                        <input type="radio" name="type"
                          checked={form.type === "Staff"}
                          onChange={() => changeField("type", "Staff")} />
                        <Icon name="user" size={17} /> Staff
                      </label>
                    </div>

                    {field(`${form.type} Name`, "name", "text", "Enter full name")}
                    {field("Admission / Employee ID", "memberId", "text", "Enter ID")}
                  </div>

                  <div className="bi-form-section">
                    <div className="bi-section-title">
                      <span>02</span>
                      <div>
                        <h4>Book Information</h4>
                        <p>Enter the book and quantity details.</p>
                      </div>
                    </div>

                    {field("Book Name", "book", "text", "Enter book name")}
                    {field("Book Code", "code", "text", "Enter book code")}
                    {field("Quantity", "quantity", "number", "Enter quantity")}

                    <div className="bi-field">
                      <label htmlFor="bi-status">Issue Status</label>
                      <select id="bi-status" value={form.status}
                        onChange={(e) => changeField("status", e.target.value)}>
                        <option value="Issued">Issued</option>
                        <option value="Returned">Returned</option>
                        <option value="Overdue">Overdue</option>
                      </select>
                    </div>
                  </div>

                  <div className="bi-form-section">
                    <div className="bi-section-title">
                      <span>03</span>
                      <div>
                        <h4>Issue & Return Schedule</h4>
                        <p>Choose the issue and expected return dates.</p>
                      </div>
                    </div>

                    {field("Issue Date", "issueDate", "date")}
                    {field("Due Date", "dueDate", "date")}
                  </div>
                </div>

                <div className="bi-drawer-footer bi-desktop-footer">
                  <button type="button" className="bi-cancel-btn"
                    onClick={closePopup}>
                    Cancel
                  </button>
                  <button type="submit" className="bi-primary-btn">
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
        <div className="bi-delete-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeDelete();
          }}>
          <div ref={deletePopupRef} className="bi-delete-popup"
            style={{
              top: `${deletePosition.top}px`,
              left: `${deletePosition.left}px`,
            }}
            role="alertdialog" aria-modal="true">

            <div className="bi-delete-header">
              <h3>Delete Book Issue</h3>
              <button className="bi-close-btn" type="button"
                onClick={closeDelete} aria-label="Close">
                <Icon name="close" size={19} />
              </button>
            </div>

            <div className="bi-delete-body">
              <div className="bi-delete-warning">
                <Icon name="trash" size={22} />
              </div>
              <div>
                <h4>Are you sure?</h4>
                <p>
                  You are about to delete the issue record for{" "}
                  <strong>{deleteTarget.name}</strong>.
                </p>
                <span>This action cannot be undone.</span>
              </div>
            </div>

            <div className="bi-delete-footer">
              <button className="bi-cancel-btn" onClick={closeDelete}>
                Cancel
              </button>
              <button className="bi-delete-confirm" onClick={confirmDelete}>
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
