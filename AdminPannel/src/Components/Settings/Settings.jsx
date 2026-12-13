
import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowLeft,
  Plus,
  Pencil,
  Trash2,
  X,
  ChevronLeft,
  ChevronRight,
  Search,
  RotateCcw,
  Save,
  CheckCircle2,
} from "lucide-react";
import "./Settings.css";

const initialLeaveTypes = [
  {
    id: 1,
    name: "CL",
    code: "101",
    paidType: "Unpaid",
    carryForward: false,
  },
];

const initialComponents = [
  {
    id: 1,
    name: "Tea",
    type: "Deduction",
    amountType: "Rupees",
  },
];

const initialQualifications = [
  { id: 1, name: "MA" },
  { id: 2, name: "Bed." },
];

const tabs = [
  "General Settings",
  "Leave Types",
  "Salary Components",
  "Qualification",
];

const emptyForms = {
  leave: {
    name: "",
    code: "",
    paidType: "Paid",
    carryForward: false,
  },
  component: {
    name: "",
    type: "Allowance",
    amountType: "Rupees",
  },
  qualification: {
    name: "",
  },
};

const Settings = () => {
  const [activeTab, setActiveTab] = useState("General Settings");

  const [halfDayHours, setHalfDayHours] = useState("");
  const [fixedThirtyDays, setFixedThirtyDays] = useState(false);

  const [leaveTypes, setLeaveTypes] = useState(initialLeaveTypes);
  const [components, setComponents] = useState(initialComponents);
  const [qualifications, setQualifications] = useState(initialQualifications);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerType, setDrawerType] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForms.leave);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [deleteItem, setDeleteItem] = useState(null);
  const [deletePosition, setDeletePosition] = useState({
    top: 0,
    left: 0,
  });

  const [toast, setToast] = useState("");

  const isMobile = () =>
    typeof window !== "undefined" && window.innerWidth <= 767;

  const getCurrentData = () => {
    if (activeTab === "Leave Types") return leaveTypes;
    if (activeTab === "Salary Components") return components;
    return qualifications;
  };

  const getDataType = () => {
    if (activeTab === "Leave Types") return "leave";
    if (activeTab === "Salary Components") return "component";
    return "qualification";
  };

  const getTitle = () => {
    if (drawerType === "leave") return "Leave Type";
    if (drawerType === "component") return "Component";
    return "Qualification";
  };

  const getActionTitle = () =>
    editingId !== null ? "Update" : "Add";

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2500);
  };

  useEffect(() => {
    setSearch("");
    setPage(1);
  }, [activeTab]);

  useEffect(() => {
    if (!drawerOpen && !deleteItem) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        setDeleteItem(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [drawerOpen, deleteItem]);

  useEffect(() => {
    if (!deleteItem) return;

    const updateDeletePosition = () => {
      setDeletePosition((current) => {
        const width = Math.min(320, window.innerWidth - 28);
        const height = 175;
        const margin = 14;

        let left = current.left;
        let top = current.top;

        left = Math.max(
          margin,
          Math.min(left, window.innerWidth - width - margin)
        );

        top = Math.max(
          margin,
          Math.min(top, window.innerHeight - height - margin)
        );

        return { left, top };
      });
    };

    window.addEventListener("resize", updateDeletePosition);
    return () => window.removeEventListener("resize", updateDeletePosition);
  }, [deleteItem]);

  const filteredData = useMemo(() => {
    const data = getCurrentData();

    return data.filter((item) =>
      Object.values(item)
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase().trim())
    );
  }, [activeTab, leaveTypes, components, qualifications, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredData.length / pageSize)
  );

  const paginatedData = filteredData.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  useEffect(() => {
    setPage((current) => Math.min(current, totalPages));
  }, [totalPages]);

  const openAdd = () => {
    const type = getDataType();

    setDrawerType(type);
    setEditingId(null);
    setForm({ ...emptyForms[type] });
    setDrawerOpen(true);
  };

  const openEdit = (item) => {
    const type = getDataType();

    setDrawerType(type);
    setEditingId(item.id);
    setForm({
      ...emptyForms[type],
      ...item,
    });
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setEditingId(null);
  };

  const handleFormChange = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name?.trim()) {
      showToast("Please enter the required name.");
      return;
    }

    if (
      drawerType === "leave" &&
      (!form.code || !String(form.code).trim())
    ) {
      showToast("Please enter leave code.");
      return;
    }

    const setters = {
      leave: setLeaveTypes,
      component: setComponents,
      qualification: setQualifications,
    };

    const setter = setters[drawerType];

    if (!setter) return;

    setter((previous) => {
      if (editingId !== null) {
        return previous.map((item) =>
          item.id === editingId
            ? { ...item, ...form, id: editingId }
            : item
        );
      }

      const newItem = {
        ...form,
        id: Date.now(),
      };

      return [...previous, newItem];
    });

    closeDrawer();
    setSearch("");
    setPage(1);

    showToast(
      editingId !== null
        ? "Record updated successfully."
        : "Record added successfully."
    );
  };

  const openDelete = (item, event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const popupWidth = Math.min(320, window.innerWidth - 28);
    const popupHeight = 175;
    const margin = 14;

    let left = rect.right - popupWidth;
    let top = rect.bottom + 10;

    if (top + popupHeight > window.innerHeight - margin) {
      top = rect.top - popupHeight - 10;
    }

    if (top < margin) {
      top = Math.max(
        margin,
        Math.min(
          rect.top + rect.height / 2 - popupHeight / 2,
          window.innerHeight - popupHeight - margin
        )
      );
    }

    if (left < margin) {
      left = margin;
    }

    if (left + popupWidth > window.innerWidth - margin) {
      left = window.innerWidth - popupWidth - margin;
    }

    setDeletePosition({ top, left });

    setDeleteItem({
      id: item.id,
      name: item.name,
      type: getDataType(),
    });
  };

  const confirmDelete = () => {
    if (!deleteItem) return;

    const setters = {
      leave: setLeaveTypes,
      component: setComponents,
      qualification: setQualifications,
    };

    setters[deleteItem.type]((previous) =>
      previous.filter((item) => item.id !== deleteItem.id)
    );

    setDeleteItem(null);
    showToast("Record deleted successfully.");
  };

  const handleGeneralSave = () => {
    if (
      halfDayHours !== "" &&
      (Number(halfDayHours) <= 0 || Number(halfDayHours) > 24)
    ) {
      showToast("Enter valid working hours (1–24).");
      return;
    }

    showToast("Salary settings saved successfully.");
  };

  const getTableTitle = () => {
    if (activeTab === "Leave Types") return "Manage Leave Types";
    if (activeTab === "Salary Components") return "Salary Components";
    return "Qualifications";
  };

  const getDescription = () => {
    if (activeTab === "Leave Types")
      return "Configure paid, unpaid and carry-forward leave rules.";

    if (activeTab === "Salary Components")
      return "Manage allowances and deductions.";

    return "Manage staff qualification master data.";
  };

  const getAddButtonText = () => {
    if (activeTab === "Leave Types") return "Add Leave Type";
    if (activeTab === "Salary Components") return "Add Component";
    return "Add Qualification";
  };

  const renderDrawerFields = () => {
    if (drawerType === "leave") {
      return (
        <>
          <div className="salary-field">
            <label>
              Leave Name <span>*</span>
            </label>
            <input
              type="text"
              placeholder="Enter leave name"
              value={form.name}
              onChange={(e) =>
                handleFormChange("name", e.target.value)
              }
              required
              autoFocus
            />
          </div>

          <div className="salary-field">
            <label>
              Leave Code <span>*</span>
            </label>
            <input
              type="text"
              placeholder="Enter leave code"
              value={form.code}
              onChange={(e) =>
                handleFormChange("code", e.target.value)
              }
              required
            />
          </div>

          <div className="salary-field">
            <label>Leave Paid Type</label>
            <select
              value={form.paidType}
              onChange={(e) =>
                handleFormChange("paidType", e.target.value)
              }
            >
              <option value="Paid">Paid</option>
              <option value="Unpaid">Unpaid</option>
            </select>
          </div>

          <div className="salary-switch-field">
            <label>Carry Forward to Next Year?</label>
            <label className="salary-switch">
              <input
                type="checkbox"
                checked={form.carryForward}
                onChange={(e) =>
                  handleFormChange(
                    "carryForward",
                    e.target.checked
                  )
                }
              />
              <span className="salary-switch-track" />
            </label>
          </div>
        </>
      );
    }

    if (drawerType === "component") {
      return (
        <>
          <div className="salary-field">
            <label>
              Component Name <span>*</span>
            </label>
            <input
              type="text"
              placeholder="Enter component name"
              value={form.name}
              onChange={(e) =>
                handleFormChange("name", e.target.value)
              }
              required
              autoFocus
            />
          </div>

          <div className="salary-field">
            <label>Component Type</label>
            <select
              value={form.type}
              onChange={(e) =>
                handleFormChange("type", e.target.value)
              }
            >
              <option value="Allowance">Allowance</option>
              <option value="Deduction">Deduction</option>
            </select>
          </div>

          <div className="salary-field">
            <label>Amount Type</label>
            <select
              value={form.amountType}
              onChange={(e) =>
                handleFormChange("amountType", e.target.value)
              }
            >
              <option value="Rupees">Rupees (Fixed)</option>
              <option value="Percentage">Percentage (%)</option>
            </select>
          </div>
        </>
      );
    }

    return (
      <div className="salary-field">
        <label>
          Qualification Name <span>*</span>
        </label>
        <input
          type="text"
          placeholder="Enter qualification name"
          value={form.name}
          onChange={(e) =>
            handleFormChange("name", e.target.value)
          }
          required
          autoFocus
        />
      </div>
    );
  };

  const renderTable = () => {
    return (
      <div className="salary-table-wrap">
        <table className="salary-table">
          <thead>
            {activeTab === "Leave Types" && (
              <tr>
                <th>S.NO</th>
                <th>LEAVE NAME</th>
                <th>CODE</th>
                <th>PAID TYPE</th>
                <th>CARRY FORWARD</th>
                <th className="salary-action-heading">ACTIONS</th>
              </tr>
            )}

            {activeTab === "Salary Components" && (
              <tr>
                <th>S.NO</th>
                <th>NAME</th>
                <th>TYPE</th>
                <th>AMOUNT TYPE</th>
                <th className="salary-action-heading">ACTIONS</th>
              </tr>
            )}

            {activeTab === "Qualification" && (
              <tr>
                <th>S.NO</th>
                <th>NAME</th>
                <th className="salary-action-heading">ACTIONS</th>
              </tr>
            )}
          </thead>

          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((item, index) => (
                <tr key={item.id}>
                  <td>
                    {(page - 1) * pageSize + index + 1}
                  </td>

                  {activeTab === "Leave Types" && (
                    <>
                      <td>{item.name}</td>
                      <td>
                        <span className="salary-code-badge">
                          {item.code}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`salary-status ${
                            item.paidType === "Paid"
                              ? "paid"
                              : "unpaid"
                          }`}
                        >
                          {item.paidType}
                        </span>
                      </td>
                      <td>
                        {item.carryForward ? "Yes" : "No"}
                      </td>
                    </>
                  )}

                  {activeTab === "Salary Components" && (
                    <>
                      <td>{item.name}</td>
                      <td>
                        <span
                          className={`salary-status ${
                            item.type === "Allowance"
                              ? "paid"
                              : "unpaid"
                          }`}
                        >
                          {item.type}
                        </span>
                      </td>
                      <td>
                        <span className="salary-code-badge">
                          {item.amountType}
                        </span>
                      </td>
                    </>
                  )}

                  {activeTab === "Qualification" && (
                    <td>{item.name}</td>
                  )}

                  <td className="salary-actions">
                    <button
                      type="button"
                      className="salary-icon-btn edit"
                      title="Edit"
                      aria-label={`Edit ${item.name}`}
                      onClick={() => openEdit(item)}
                    >
                      <Pencil size={15} />
                    </button>

                    <button
                      type="button"
                      className="salary-icon-btn delete"
                      title="Delete"
                      aria-label={`Delete ${item.name}`}
                      onClick={(event) =>
                        openDelete(item, event)
                      }
                    >
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={
                    activeTab === "Leave Types"
                      ? 6
                      : activeTab === "Salary Components"
                      ? 5
                      : 3
                  }
                  className="salary-empty"
                >
                  No Result Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="salary-settings-page">
      
      <div className="salary-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            className={
              activeTab === tab ? "active" : ""
            }
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "General Settings" ? (
        <section className="salary-main-card">
          <div className="salary-section-heading">
            <h3>Salary &amp; Attendance Rules</h3>
            <p>
              Configure monthly salary calculation and half-day
              attendance rules.
            </p>
          </div>

          <div className="salary-setting-box">
            <label htmlFor="halfDayHours">
              कितने समय बाद Half Day लागू जायेगी? (घंटों में -
              Hours)
            </label>

            <input
              id="halfDayHours"
              type="number"
              min="1"
              max="24"
              step="0.5"
              placeholder="Enter hours, e.g. 5"
              value={halfDayHours}
              onChange={(e) =>
                setHalfDayHours(e.target.value)
              }
            />

            <small>
              Example: Enter 5 to apply Half Day after 5 working
              hours.
            </small>
          </div>

          <div className="salary-calculation-box">
            <div className="salary-calculation-top">
              <div>
                <h4>Salary Calculation</h4>
                <p>
                  By default, salary will be calculated as per days
                  in the month. Enable the switch to always calculate
                  salary with fixed 30 days.
                </p>
              </div>

              <span className="salary-days-badge">
                {fixedThirtyDays ? "Fixed 30 Days" : "Month Days Wise"}
              </span>
            </div>

            <div className="salary-switch-field">
              <label htmlFor="fixedThirtyDays">
                Use Fixed 30 Days
              </label>

              <label className="salary-switch">
                <input
                  id="fixedThirtyDays"
                  type="checkbox"
                  checked={fixedThirtyDays}
                  onChange={(e) =>
                    setFixedThirtyDays(e.target.checked)
                  }
                />
                <span className="salary-switch-track" />
              </label>
            </div>
          </div>

          <button
            type="button"
            className="salary-primary-btn salary-general-save"
            onClick={handleGeneralSave}
          >
            <Save size={17} />
            Save Settings
          </button>
        </section>
      ) : (
        <section className="salary-main-card salary-list-card">
          <div className="salary-list-heading">
            <div className="salary-section-heading">
              <h3>{getTableTitle()}</h3>
              <p>{getDescription()}</p>
            </div>

            <button
              type="button"
              className="salary-primary-btn salary-add-btn"
              onClick={openAdd}
            >
              <Plus size={18} />
              {getAddButtonText()}
            </button>
          </div>

          <div className="salary-table-toolbar">
            <div className="salary-search">
              <Search size={17} />
              <input
                type="search"
                placeholder="Search records..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
            </div>

            <button
              type="button"
              className="salary-reset-btn"
              onClick={() => {
                setSearch("");
                setPage(1);
              }}
            >
              <RotateCcw size={15} />
              Reset
            </button>
          </div>

          {renderTable()}

          <div className="salary-pagination">
            <div className="salary-page-size">
              <span>Show</span>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPage(1);
                }}
                aria-label="Rows per page"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
              <span>entries</span>
            </div>

            <div className="salary-page-controls">
              <span>
                {filteredData.length === 0
                  ? "0–0 of 0"
                  : `${(page - 1) * pageSize + 1}–${Math.min(
                      page * pageSize,
                      filteredData.length
                    )} of ${filteredData.length}`}
              </span>

              <button
                type="button"
                disabled={page <= 1}
                onClick={() =>
                  setPage((previous) => previous - 1)
                }
                aria-label="Previous page"
              >
                <ChevronLeft size={17} />
              </button>

              <span className="salary-current-page">
                {page}
              </span>

              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() =>
                  setPage((previous) => previous + 1)
                }
                aria-label="Next page"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </section>
      )}

      {drawerOpen &&
        createPortal(
          <div
            className="salary-popup-overlay"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) closeDrawer();
            }}
          >
            <aside
              className="salary-drawer"
              role="dialog"
              aria-modal="true"
              aria-labelledby="salary-drawer-title"
            >
              <div className="salary-drawer-header">
                <h3 id="salary-drawer-title">
                  {editingId !== null ? "Edit" : "Add"}{" "}
                  {getTitle()}
                </h3>

                <div className="salary-drawer-header-actions">
                  <button
                    type="submit"
                    form="salary-drawer-form"
                    className="salary-primary-btn salary-mobile-header-action"
                  >
                    {getActionTitle()}
                  </button>

                  <button
                    type="button"
                    className="salary-close-btn"
                    onClick={closeDrawer}
                    aria-label="Close popup"
                  >
                    <X size={21} />
                  </button>
                </div>
              </div>

              <form
                id="salary-drawer-form"
                className="salary-drawer-form"
                onSubmit={handleSubmit}
              >
                <div className="salary-drawer-body">
                  {renderDrawerFields()}
                </div>

                <div className="salary-drawer-footer">
                  <button
                    type="button"
                    className="salary-secondary-btn"
                    onClick={closeDrawer}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="salary-primary-btn"
                  >
                    {getActionTitle()}
                  </button>
                </div>
              </form>
            </aside>
          </div>,
          document.body
        )}

      {deleteItem &&
        createPortal(
          <div
            className="salary-delete-overlay"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) {
                setDeleteItem(null);
              }
            }}
          >
            <div
              className="salary-delete-popup"
              role="alertdialog"
              aria-modal="true"
              style={{
                top: deletePosition.top,
                left: deletePosition.left,
              }}
            >
              <div className="salary-delete-header">
                <h3>Confirm Delete</h3>

                <button
                  type="button"
                  className="salary-close-btn"
                  onClick={() => setDeleteItem(null)}
                  aria-label="Close delete confirmation"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="salary-delete-content">
                <div className="salary-delete-icon">
                  <Trash2 size={21} />
                </div>

                <div>
                  <h4>Are you sure?</h4>
                  <p>
                    Do you really want to delete{" "}
                    <strong>{deleteItem.name}</strong>? This action
                    cannot be undone.
                  </p>
                </div>
              </div>

              <div className="salary-delete-footer">
                <button
                  type="button"
                  className="salary-secondary-btn"
                  onClick={() => setDeleteItem(null)}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className="salary-danger-btn"
                  onClick={confirmDelete}
                >
                  <Trash2 size={15} />
                  Delete
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {toast &&
        createPortal(
          <div className="salary-toast" role="status">
            <CheckCircle2 size={18} />
            {toast}
          </div>,
          document.body
        )}
    </div>
  );
};

export default Settings;
