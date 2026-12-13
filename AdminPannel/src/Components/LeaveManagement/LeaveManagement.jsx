
import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowLeft, FileText, Send, ClipboardList, Search, CalendarDays,
  UserRoundSearch, ChevronDown, ChevronRight, ChevronLeft, Plus,
  X, Pencil, Trash2, Check, CheckCircle2, XCircle, Clock3,
  RefreshCw, Filter, Eye, BriefcaseBusiness, CalendarCheck, Wallet
} from "lucide-react";
import "./LeaveManagement.css";

const staffData = [
  { id: 1, name: "Anjali Sharma", code: "EMP001", department: "Teaching", mobile: "9876543210", designation: "Senior Teacher" },
  { id: 2, name: "Rahul Kumar", code: "EMP002", department: "Accounts", mobile: "9876543211", designation: "Accountant" },
  { id: 3, name: "Priya Das", code: "EMP003", department: "Teaching", mobile: "9876543212", designation: "Computer Teacher" },
  { id: 4, name: "Amit Patel", code: "EMP004", department: "Administration", mobile: "9876543213", designation: "Office Assistant" },
  { id: 5, name: "Sneha Mohanty", code: "EMP005", department: "Administration", mobile: "9876543214", designation: "Receptionist" },
];

const initialRequests = [
  { id: 1, staffId: 1, type: "Casual Leave", from: "2026-12-14", to: "2026-12-15", days: 2, reason: "Personal work", status: "Pending", applied: "2026-12-08" },
  { id: 2, staffId: 2, type: "Sick Leave", from: "2026-12-03", to: "2026-12-04", days: 2, reason: "Not feeling well", status: "Approved", applied: "2026-12-02" },
  { id: 3, staffId: 3, type: "Earned Leave", from: "2026-12-18", to: "2026-12-20", days: 3, reason: "Family function", status: "Pending", applied: "2026-12-09" },
  { id: 4, staffId: 4, type: "Casual Leave", from: "2026-11-25", to: "2026-11-25", days: 1, reason: "Personal appointment", status: "Rejected", applied: "2026-11-23" },
  { id: 5, staffId: 5, type: "Sick Leave", from: "2026-12-10", to: "2026-12-11", days: 2, reason: "Medical rest", status: "Approved", applied: "2026-12-09" },
];

const initialBalances = {
  1: { casual: 8, sick: 10, earned: 12 },
  2: { casual: 7, sick: 9, earned: 15 },
  3: { casual: 6, sick: 10, earned: 11 },
  4: { casual: 8, sick: 8, earned: 10 },
  5: { casual: 9, sick: 10, earned: 12 },
};

const leaveTypes = ["Casual Leave", "Sick Leave", "Earned Leave", "Unpaid Leave"];
const emptyForm = { staffId: "", type: "Casual Leave", from: "", to: "", reason: "" };

const formatDate = (date) => {
  if (!date) return "—";
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit", month: "short", year: "numeric"
  });
};

const calculateDays = (from, to) => {
  if (!from || !to || from > to) return 0;
  return Math.round((new Date(to) - new Date(from)) / 86400000) + 1;
};

const getStaff = (id) => staffData.find((staff) => staff.id === Number(id));

const LeaveManagement = () => {
  const [page, setPage] = useState("home");
  const [requests, setRequests] = useState(initialRequests);
  const [balances] = useState(initialBalances);

  const [selectedStaff, setSelectedStaff] = useState(null);
  const [staffSearch, setStaffSearch] = useState("");
  const [staffDropdown, setStaffDropdown] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deletePosition, setDeletePosition] = useState({ top: 0, left: 0 });
  const [toast, setToast] = useState("");

  // Prevent background scrolling while a popup is open.
  useEffect(() => {
    if (!modal && !deleteTarget) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [modal, deleteTarget]);

  // Keep the delete popup inside the viewport.
  useEffect(() => {
    if (!deleteTarget) return;

    const reposition = () => {
      const { anchor } = deleteTarget;
      if (!anchor) return;

      const rect = anchor.getBoundingClientRect();
      const popupWidth = Math.min(340, window.innerWidth - 24);
      const popupHeight = 210;
      const gap = 8;

      let left = rect.right - popupWidth;
      left = Math.max(12, Math.min(left, window.innerWidth - popupWidth - 12));

      let top = rect.bottom + gap;
      if (top + popupHeight > window.innerHeight - 12) {
        top = rect.top - popupHeight - gap;
      }
      top = Math.max(12, Math.min(top, window.innerHeight - popupHeight - 12));

      setDeletePosition({ top, left });
    };

    reposition();
    window.addEventListener("resize", reposition);
    window.addEventListener("scroll", reposition, true);

    return () => {
      window.removeEventListener("resize", reposition);
      window.removeEventListener("scroll", reposition, true);
    };
  }, [deleteTarget]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setModal(null);
        setDeleteTarget(null);
        setStaffDropdown(false);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const counts = useMemo(() => ({
    All: requests.length,
    Pending: requests.filter((r) => r.status === "Pending").length,
    Approved: requests.filter((r) => r.status === "Approved").length,
    Rejected: requests.filter((r) => r.status === "Rejected").length,
  }), [requests]);

  const filteredRequests = useMemo(() => {
    const query = search.trim().toLowerCase();

    return requests.filter((request) => {
      const staff = getStaff(request.staffId);
      const matchesStatus = statusFilter === "All" || request.status === statusFilter;
      const matchesSearch = !query || [
        staff?.name, staff?.code, staff?.department,
        request.type, request.reason, request.status
      ].join(" ").toLowerCase().includes(query);

      return matchesStatus && matchesSearch;
    });
  }, [requests, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredRequests.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const visibleRequests = filteredRequests.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setCurrentPage(1);
  };

  const openAdd = () => {
    setForm(emptyForm);
    setEditingId(null);
    setFormError("");
    setModal("add");
  };

  const openEdit = (request) => {
    setForm({
      staffId: String(request.staffId),
      type: request.type,
      from: request.from,
      to: request.to,
      reason: request.reason,
    });
    setEditingId(request.id);
    setFormError("");
    setModal("edit");
  };

  const openDelete = (request, event) => {
    setDeleteTarget({
      id: request.id,
      staffName: getStaff(request.staffId)?.name || "this staff member",
      anchor: event.currentTarget,
    });
  };

  const closeModal = () => {
    setModal(null);
    setFormError("");
  };

  const updateForm = (key, value) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    setFormError("");
  };

  const submitForm = (event) => {
    event.preventDefault();

    if (!form.staffId || !form.from || !form.to || !form.reason.trim()) {
      setFormError("Please fill in all required fields.");
      return;
    }

    if (form.to < form.from) {
      setFormError("End date cannot be earlier than start date.");
      return;
    }

    const days = calculateDays(form.from, form.to);

    if (modal === "edit") {
      setRequests((previous) => previous.map((item) =>
        item.id === editingId
          ? { ...item, ...form, staffId: Number(form.staffId), days }
          : item
      ));
      setToast("Leave request updated successfully.");
    } else {
      const newRequest = {
        id: Date.now(),
        ...form,
        staffId: Number(form.staffId),
        days,
        status: "Pending",
        applied: new Date().toISOString().slice(0, 10),
      };
      setRequests((previous) => [newRequest, ...previous]);
      setToast("Leave request added successfully.");
    }

    closeModal();
    setPage("list");
    setStatusFilter("All");
    setCurrentPage(1);
  };

  const confirmDelete = () => {
    const id = deleteTarget?.id;
    if (!id) return;
    setRequests((previous) => previous.filter((item) => item.id !== id));
    setDeleteTarget(null);
    setToast("Leave request deleted successfully.");
  };

  const changeStatus = (id, status) => {
    setRequests((previous) => previous.map((item) =>
      item.id === id ? { ...item, status } : item
    ));
    setToast(`Leave request ${status.toLowerCase()}.`);
  };

  const goTo = (nextPage) => {
    setPage(nextPage);
    setModal(null);
    setDeleteTarget(null);
    setStaffDropdown(false);
  };

  const selectStaff = (staff) => {
    setSelectedStaff(staff);
    setStaffSearch("");
    setStaffDropdown(false);
  };

  const staffOptions = staffData.filter((staff) =>
    `${staff.name} ${staff.code} ${staff.mobile} ${staff.department}`
      .toLowerCase().includes(staffSearch.toLowerCase())
  );

  const staffRequests = selectedStaff
    ? requests.filter((r) => r.staffId === selectedStaff.id)
    : [];

  const leaveSummary = selectedStaff ? [
    { label: "Casual Leave", key: "casual", used: staffRequests.filter((r) => r.type === "Casual Leave" && r.status === "Approved").reduce((sum, r) => sum + r.days, 0), total: balances[selectedStaff.id].casual },
    { label: "Sick Leave", key: "sick", used: staffRequests.filter((r) => r.type === "Sick Leave" && r.status === "Approved").reduce((sum, r) => sum + r.days, 0), total: balances[selectedStaff.id].sick },
    { label: "Earned Leave", key: "earned", used: staffRequests.filter((r) => r.type === "Earned Leave" && r.status === "Approved").reduce((sum, r) => sum + r.days, 0), total: balances[selectedStaff.id].earned },
  ] : [];

  const pageTitle = {
    home: "Leave Management",
    statement: "Leave Statement",
    apply: "Leave Apply",
    list: "Leave Request List",
  }[page];

  const renderStaffPicker = (placeholder = "Search staff by name, code, mobile or department...") => (
    <div className="lm-staff-picker">
      <div className="lm-staff-picker-control">
        <Search size={17} />
        <input
          value={staffSearch}
          onChange={(e) => {
            setStaffSearch(e.target.value);
            setStaffDropdown(true);
          }}
          onFocus={() => setStaffDropdown(true)}
          placeholder={selectedStaff ? selectedStaff.name : placeholder}
        />
        {selectedStaff && (
          <button type="button" className="lm-clear-staff" onClick={() => setSelectedStaff(null)}>
            <X size={15} />
          </button>
        )}
        <button type="button" className="lm-picker-toggle" onClick={() => setStaffDropdown(!staffDropdown)}>
          <ChevronDown size={18} />
        </button>
      </div>

      {staffDropdown && (
        <>
          <button className="lm-picker-dismiss" aria-label="Close staff options" onClick={() => setStaffDropdown(false)} />
          <div className="lm-staff-options">
            {staffOptions.length ? staffOptions.map((staff) => (
              <button
                type="button"
                key={staff.id}
                className="lm-staff-option"
                onClick={() => selectStaff(staff)}
              >
                <span className="lm-avatar">{staff.name.charAt(0)}</span>
                <span>
                  <strong>{staff.name}</strong>
                  <small>{staff.code} · {staff.department}</small>
                </span>
              </button>
            )) : <div className="lm-no-options">No staff found</div>}
          </div>
        </>
      )}
    </div>
  );

  const renderEmpty = (title = "No Result Found", description = "No records match your search or selected filters.") => (
    <div className="lm-empty">
      <Search size={35} strokeWidth={1.7} />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );

  const renderRequestTable = (rows, showActions = true) => (
    <div className="lm-table-wrap">
      <table className="lm-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Staff Details</th>
            <th>Leave Type</th>
            <th>From Date</th>
            <th>To Date</th>
            <th>Days</th>
            <th>Reason</th>
            <th>Status</th>
            {showActions && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((request, index) => {
            const staff = getStaff(request.staffId);
            return (
              <tr key={request.id}>
                <td>{(safePage - 1) * pageSize + index + 1}</td>
                <td>
                  <div className="lm-table-staff">
                    <span className="lm-avatar">{staff?.name.charAt(0)}</span>
                    <span>
                      <strong>{staff?.name}</strong>
                      <small>{staff?.code} · {staff?.department}</small>
                    </span>
                  </div>
                </td>
                <td>{request.type}</td>
                <td>{formatDate(request.from)}</td>
                <td>{formatDate(request.to)}</td>
                <td>{request.days}</td>
                <td className="lm-reason-cell" title={request.reason}>{request.reason}</td>
                <td><span className={`lm-status ${request.status.toLowerCase()}`}>{request.status}</span></td>
                {showActions && (
                  <td>
                    <div className="lm-actions">
                      <button type="button" title="Edit" className="lm-icon-btn edit" onClick={() => openEdit(request)}>
                        <Pencil size={16} />
                      </button>
                      {request.status === "Pending" && (
                        <>
                          <button type="button" title="Approve" className="lm-icon-btn approve" onClick={() => changeStatus(request.id, "Approved")}>
                            <Check size={17} />
                          </button>
                          <button type="button" title="Reject" className="lm-icon-btn reject" onClick={() => changeStatus(request.id, "Rejected")}>
                            <X size={17} />
                          </button>
                        </>
                      )}
                      <button type="button" title="Delete" className="lm-icon-btn delete" onClick={(event) => openDelete(request, event)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="lm-page">
      {/* PAGE HEADER */}
      

      {/* HOME: THREE MODULE CARDS */}
      {page === "home" && (
        <section className="lm-home-grid">
          <button type="button" className="lm-home-card" onClick={() => goTo("statement")}>
            <span className="lm-home-icon"><FileText size={29} /></span>
            <h2>Leave Statement</h2>
            <p>View staff-wise leave balance and history</p>
          </button>
          <button type="button" className="lm-home-card" onClick={() => goTo("apply")}>
            <span className="lm-home-icon"><Send size={29} /></span>
            <h2>Leave Apply</h2>
            <p>Apply leave on behalf of a staff</p>
          </button>
          <button type="button" className="lm-home-card" onClick={() => goTo("list")}>
            <span className="lm-home-icon"><ClipboardList size={29} /></span>
            <h2>Leave Request List</h2>
            <p>Approve or reject pending leave requests</p>
          </button>
        </section>
      )}

      {/* LEAVE STATEMENT */}
      {page === "statement" && (
        <section className="lm-content-section">
          <button className="lm-back-button" type="button" onClick={() => goTo("home")}>
            <ArrowLeft size={16} /> Back
          </button>

          <div className="lm-statement-toolbar">
            <div>
              <h2>Staff Leave Statement</h2>
              <p>Select a staff to view complete leave history</p>
            </div>
            <div className="lm-statement-search">{renderStaffPicker()}</div>
          </div>

          {!selectedStaff ? renderEmpty("No Staff Selected", "Pick a staff above to see balance, used leaves and date-wise approval history.") : (
            <div className="lm-statement-content">
              <div className="lm-staff-profile">
                <span className="lm-profile-avatar">{selectedStaff.name.charAt(0)}</span>
                <div>
                  <h3>{selectedStaff.name}</h3>
                  <p>{selectedStaff.designation} · {selectedStaff.code}</p>
                  <small>{selectedStaff.department} · {selectedStaff.mobile}</small>
                </div>
              </div>

              <h3 className="lm-section-heading">Leave Balance</h3>
              <div className="lm-balance-grid">
                {leaveSummary.map((item) => (
                  <div className="lm-balance-card" key={item.key}>
                    <div className="lm-balance-icon"><CalendarCheck size={20} /></div>
                    <span>{item.label}</span>
                    <strong>{Math.max(0, item.total - item.used)} <small>days remaining</small></strong>
                    <div className="lm-progress">
                      <span style={{ width: `${Math.min(100, item.used / item.total * 100)}%` }} />
                    </div>
                    <small>{item.used} used · {item.total} total</small>
                  </div>
                ))}
              </div>

              <div className="lm-section-title-row">
                <h3 className="lm-section-heading">Leave History</h3>
                <span>{staffRequests.length} records</span>
              </div>
              {staffRequests.length ? (
                <div className="lm-table-wrap">
                  <table className="lm-table">
                    <thead>
                      <tr><th>#</th><th>Leave Type</th><th>From</th><th>To</th><th>Days</th><th>Reason</th><th>Status</th></tr>
                    </thead>
                    <tbody>
                      {staffRequests.map((r, i) => (
                        <tr key={r.id}>
                          <td>{i + 1}</td><td>{r.type}</td><td>{formatDate(r.from)}</td>
                          <td>{formatDate(r.to)}</td><td>{r.days}</td><td>{r.reason}</td>
                          <td><span className={`lm-status ${r.status.toLowerCase()}`}>{r.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : renderEmpty("No Result Found", "No leave history is available for this staff member.")}
            </div>
          )}
        </section>
      )}

      {/* LEAVE APPLY */}
      {page === "apply" && (
        <section className="lm-content-section">
          <button className="lm-back-button" type="button" onClick={() => goTo("home")}>
            <ArrowLeft size={16} /> Back
          </button>

          <div className="lm-apply-layout">
            <div className="lm-panel">
              <div className="lm-panel-heading"><UserRoundSearch size={18} /> Select Staff</div>
              <div className="lm-panel-body">
                {renderStaffPicker()}
                {!selectedStaff ? (
                  <div className="lm-panel-empty">
                    <UserRoundSearch size={35} />
                    <p>Select a staff to view leave balance</p>
                  </div>
                ) : (
                  <div className="lm-selected-staff">
                    <div className="lm-staff-profile compact">
                      <span className="lm-profile-avatar">{selectedStaff.name.charAt(0)}</span>
                      <div><h3>{selectedStaff.name}</h3><p>{selectedStaff.code} · {selectedStaff.department}</p></div>
                    </div>
                    {leaveSummary.map((item) => (
                      <div className="lm-mini-balance" key={item.key}>
                        <span>{item.label}</span>
                        <strong>{Math.max(0, item.total - item.used)} days left</strong>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="lm-panel">
              <div className="lm-panel-heading"><CalendarDays size={18} /> Leave Application Form</div>
              <div className="lm-panel-body">
                {!selectedStaff ? (
                  <div className="lm-panel-empty">
                    <CalendarDays size={35} />
                    <p>Please select a staff to apply leave</p>
                  </div>
                ) : (
                  <form className="lm-apply-form" onSubmit={(event) => {
                    event.preventDefault();
                    if (!form.from || !form.to || !form.reason.trim()) {
                      setFormError("Please complete all fields.");
                      return;
                    }
                    if (form.to < form.from) {
                      setFormError("End date cannot be earlier than start date.");
                      return;
                    }
                    const request = {
                      id: Date.now(),
                      staffId: selectedStaff.id,
                      type: form.type,
                      from: form.from,
                      to: form.to,
                      days: calculateDays(form.from, form.to),
                      reason: form.reason.trim(),
                      status: "Pending",
                      applied: new Date().toISOString().slice(0, 10),
                    };
                    setRequests((previous) => [request, ...previous]);
                    setForm(emptyForm);
                    setFormError("");
                    setToast("Leave application submitted.");
                    goTo("list");
                  }}>
                    <div className="lm-form-field full">
                      <label>Staff Name</label>
                      <input value={`${selectedStaff.name} (${selectedStaff.code})`} readOnly />
                    </div>
                    <div className="lm-form-field">
                      <label>Leave Type <span>*</span></label>
                      <select value={form.type} onChange={(e) => updateForm("type", e.target.value)}>
                        {leaveTypes.map((type) => <option key={type}>{type}</option>)}
                      </select>
                    </div>
                    <div className="lm-form-field">
                      <label>Total Days</label>
                      <input value={calculateDays(form.from, form.to) || ""} readOnly placeholder="Auto calculated" />
                    </div>
                    <div className="lm-form-field">
                      <label>From Date <span>*</span></label>
                      <input type="date" value={form.from} onChange={(e) => updateForm("from", e.target.value)} required />
                    </div>
                    <div className="lm-form-field">
                      <label>To Date <span>*</span></label>
                      <input type="date" min={form.from || undefined} value={form.to} onChange={(e) => updateForm("to", e.target.value)} required />
                    </div>
                    <div className="lm-form-field full">
                      <label>Reason for Leave <span>*</span></label>
                      <textarea rows="3" value={form.reason} onChange={(e) => updateForm("reason", e.target.value)} placeholder="Enter reason for leave..." required />
                    </div>
                    {formError && <p className="lm-form-error full">{formError}</p>}
                    <div className="lm-form-actions full">
                      <button type="button" className="lm-secondary-btn" onClick={() => setForm(emptyForm)}>Reset</button>
                      <button type="submit" className="lm-primary-btn"><Send size={16} /> Submit Application</button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* LEAVE REQUEST LIST */}
      {page === "list" && (
        <section className="lm-content-section">
          <button className="lm-back-button" type="button" onClick={() => goTo("home")}>
            <ArrowLeft size={16} /> Back
          </button>

          <div className="lm-stat-grid">
            <div className="lm-stat-card total"><span>TOTAL REQUESTS</span><strong>{counts.All}</strong></div>
            <div className="lm-stat-card pending"><span>PENDING APPROVAL</span><strong>{counts.Pending}</strong></div>
            <div className="lm-stat-card approved"><span>APPROVED</span><strong>{counts.Approved}</strong></div>
            <div className="lm-stat-card rejected"><span>REJECTED</span><strong>{counts.Rejected}</strong></div>
          </div>

          <div className="lm-list-toolbar">
            <div className="lm-filter-tabs">
              {["All", "Pending", "Approved", "Rejected"].map((status) => (
                <button
                  type="button"
                  key={status}
                  className={`lm-filter-tab ${status.toLowerCase()} ${statusFilter === status ? "active" : ""}`}
                  onClick={() => { setStatusFilter(status); setCurrentPage(1); }}
                >
                  {status} ({counts[status]})
                </button>
              ))}
            </div>

            <div className="lm-list-tools">
              <div className="lm-search-box">
                <Search size={16} />
                <input
                  placeholder="Search staff, leave type, reason..."
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                />
                {search && <button type="button" onClick={() => setSearch("")}><X size={14} /></button>}
              </div>
              <button className="lm-reset-btn" type="button" title="Reset filters" onClick={resetFilters}><RefreshCw size={17} /></button>
              <button className="lm-add-btn" type="button" onClick={openAdd}><Plus size={17} /> Add Leave</button>
            </div>
          </div>

          {filteredRequests.length ? (
            <>
              {renderRequestTable(visibleRequests)}
              <div className="lm-pagination">
                <span>
                  Showing {filteredRequests.length ? (safePage - 1) * pageSize + 1 : 0}
                  {" - "}{Math.min(safePage * pageSize, filteredRequests.length)}
                  {" of "}{filteredRequests.length}
                </span>
                <div className="lm-pagination-controls">
                  <label>Per Page
                    <select value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1); }}>
                      <option value={5}>5</option><option value={10}>10</option><option value={20}>20</option>
                    </select>
                  </label>
                  <button type="button" disabled={safePage <= 1} onClick={() => setCurrentPage((p) => p - 1)}><ChevronLeft size={17} /></button>
                  <strong>{safePage} / {totalPages}</strong>
                  <button type="button" disabled={safePage >= totalPages} onClick={() => setCurrentPage((p) => p + 1)}><ChevronRight size={17} /></button>
                </div>
              </div>
            </>
          ) : (
            <>
              {renderEmpty("No Result Found", "No leave requests match your selected search or filter.")}
              <div className="lm-empty-reset"><button type="button" className="lm-secondary-btn" onClick={resetFilters}>Reset Filters</button></div>
            </>
          )}
        </section>
      )}

      {/* ADD / EDIT MODAL */}
      {modal && createPortal(
        <div className="lm-modal-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
          <section className="lm-modal" role="dialog" aria-modal="true" aria-labelledby="lm-modal-title">
            <header className="lm-modal-header">
              <div>
                <h2 id="lm-modal-title">{modal === "edit" ? "Edit Leave Request" : "Add Leave Request"}</h2>
                <p>{modal === "edit" ? "Update the selected leave details" : "Enter staff leave application details"}</p>
              </div>
              <div className="lm-modal-header-actions">
                <button type="submit" form="lm-request-form" className="lm-modal-mobile-action">
                  {modal === "edit" ? "Update" : "Add"}
                </button>
                <button type="button" className="lm-modal-close" onClick={closeModal} aria-label="Close popup"><X size={21} /></button>
              </div>
            </header>

            <form id="lm-request-form" className="lm-modal-form" onSubmit={submitForm}>
              <div className="lm-modal-body">
                <div className="lm-form-field full">
                  <label>Select Staff <span>*</span></label>
                  <select value={form.staffId} onChange={(e) => updateForm("staffId", e.target.value)} required>
                    <option value="">Select staff member</option>
                    {staffData.map((staff) => <option key={staff.id} value={staff.id}>{staff.name} ({staff.code})</option>)}
                  </select>
                </div>

                <div className="lm-form-field">
                  <label>Leave Type <span>*</span></label>
                  <select value={form.type} onChange={(e) => updateForm("type", e.target.value)}>
                    {leaveTypes.map((type) => <option key={type}>{type}</option>)}
                  </select>
                </div>

                <div className="lm-form-field">
                  <label>Total Days</label>
                  <input value={calculateDays(form.from, form.to) || ""} readOnly placeholder="Auto calculated" />
                </div>

                <div className="lm-form-field">
                  <label>From Date <span>*</span></label>
                  <input type="date" value={form.from} onChange={(e) => updateForm("from", e.target.value)} required />
                </div>

                <div className="lm-form-field">
                  <label>To Date <span>*</span></label>
                  <input type="date" min={form.from || undefined} value={form.to} onChange={(e) => updateForm("to", e.target.value)} required />
                </div>

                <div className="lm-form-field full">
                  <label>Reason for Leave <span>*</span></label>
                  <textarea rows="4" value={form.reason} onChange={(e) => updateForm("reason", e.target.value)} placeholder="Enter reason for leave..." required />
                </div>

                {formError && <p className="lm-form-error full">{formError}</p>}
              </div>

              <footer className="lm-modal-footer">
                <button type="button" className="lm-secondary-btn" onClick={closeModal}>Cancel</button>
                <button type="submit" className="lm-primary-btn">
                  {modal === "edit" ? <><Check size={16} /> Update Request</> : <><Plus size={16} /> Add Request</>}
                </button>
              </footer>
            </form>
          </section>
        </div>,
        document.body
      )}

      {/* DELETE CONFIRMATION: ANCHORED TO CLICKED ROW */}
      {deleteTarget && createPortal(
        <div className="lm-delete-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) setDeleteTarget(null); }}>
          <section
            className="lm-delete-popup"
            role="alertdialog"
            aria-modal="true"
            style={{ top: deletePosition.top, left: deletePosition.left }}
          >
            <header className="lm-delete-header">
              <h3>Delete Leave Request</h3>
              <button type="button" className="lm-modal-close" onClick={() => setDeleteTarget(null)} aria-label="Close delete confirmation"><X size={20} /></button>
            </header>
            <div className="lm-delete-content">
              <span className="lm-delete-symbol"><Trash2 size={23} /></span>
              <p>Are you sure you want to delete the leave request of <strong>{deleteTarget.staffName}</strong>?</p>
              <small>This action cannot be undone.</small>
            </div>
            <footer className="lm-delete-footer">
              <button type="button" className="lm-secondary-btn" onClick={() => setDeleteTarget(null)}>Cancel</button>
              <button type="button" className="lm-delete-confirm" onClick={confirmDelete}><Trash2 size={15} /> Delete</button>
            </footer>
          </section>
        </div>,
        document.body
      )}

      {toast && <div className="lm-toast"><CheckCircle2 size={18} /> {toast}</div>}
    </div>
  );
};

export default LeaveManagement;
