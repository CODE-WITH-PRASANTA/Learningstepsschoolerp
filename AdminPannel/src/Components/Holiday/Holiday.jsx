
import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Plus, X, Pencil, Trash2, CalendarDays, AlertTriangle } from "lucide-react";
import "./Holiday.css";

const initialHolidays = [
  {
    id: 1,
    holiday: "DEWALI",
    startDate: "2026-11-04",
    endDate: "2026-11-12",
    type: "Student/Staff",
  },
];

const emptyForm = {
  holiday: "",
  startDate: "",
  endDate: "",
  type: "Student/Staff",
};

const formatDate = (date) => {
  if (!date) return "";
  const [year, month, day] = date.split("-");
  return `${day}-${month}-${year}`;
};

const Holiday = () => {
  const [holidays, setHolidays] = useState(initialHolidays);
  const [popup, setPopup] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [selectedId, setSelectedId] = useState(null);
  const [deletePosition, setDeletePosition] = useState({
    top: 0,
    left: 0,
  });
  const [error, setError] = useState("");

  const isFormPopup = popup === "add" || popup === "edit";

  const nextSerial = useMemo(
    () => holidays.length + 1,
    [holidays.length]
  );

  // Lock background scrolling while a popup is open.
  useEffect(() => {
    if (!popup) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") closePopup();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [popup]);

  const closePopup = () => {
    setPopup(null);
    setSelectedId(null);
    setForm(emptyForm);
    setError("");
  };

  const openAddPopup = () => {
    setForm(emptyForm);
    setSelectedId(null);
    setError("");
    setPopup("add");
  };

  const openEditPopup = (item) => {
    setSelectedId(item.id);
    setForm({
      holiday: item.holiday,
      startDate: item.startDate,
      endDate: item.endDate,
      type: item.type,
    });
    setError("");
    setPopup("edit");
  };

  const openDeletePopup = (item, event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const popupWidth = Math.min(340, window.innerWidth - 24);
    const popupHeight = 190;
    const margin = 12;

    let left = rect.left;
    let top = rect.bottom + 10;

    // Keep the popup inside the visible viewport.
    left = Math.max(
      margin,
      Math.min(left, window.innerWidth - popupWidth - margin)
    );

    if (top + popupHeight > window.innerHeight - margin) {
      top = rect.top - popupHeight - 10;
    }

    top = Math.max(
      margin,
      Math.min(top, window.innerHeight - popupHeight - margin)
    );

    setDeletePosition({ top, left });
    setSelectedId(item.id);
    setPopup("delete");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const validateForm = () => {
    if (!form.holiday.trim()) {
      setError("Please enter holiday name.");
      return false;
    }

    if (!form.startDate) {
      setError("Please select start date.");
      return false;
    }

    if (!form.endDate) {
      setError("Please select end date.");
      return false;
    }

    if (form.endDate < form.startDate) {
      setError("End date cannot be earlier than start date.");
      return false;
    }

    if (!form.type) {
      setError("Please select holiday type.");
      return false;
    }

    return true;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    if (popup === "add") {
      const newHoliday = {
        id: Date.now(),
        holiday: form.holiday.trim().toUpperCase(),
        startDate: form.startDate,
        endDate: form.endDate,
        type: form.type,
      };

      setHolidays((previous) => [...previous, newHoliday]);
    }

    if (popup === "edit") {
      setHolidays((previous) =>
        previous.map((item) =>
          item.id === selectedId
            ? {
                ...item,
                holiday: form.holiday.trim().toUpperCase(),
                startDate: form.startDate,
                endDate: form.endDate,
                type: form.type,
              }
            : item
        )
      );
    }

    closePopup();
  };

  const confirmDelete = () => {
    setHolidays((previous) =>
      previous.filter((item) => item.id !== selectedId)
    );

    closePopup();
  };

  return (
    <div className="holiday-page">
      <div className="holiday-table-wrapper">
        <table className="holiday-table">
          <thead>
            <tr>
              <th>S.NO.</th>
              <th>HOLIDAY</th>
              <th>STARTDATE</th>
              <th>ENDDATE</th>
              <th>TYPE</th>
              <th>ACTION</th>
            </tr>
          </thead>

          <tbody>
            {holidays.length > 0 ? (
              holidays.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.holiday}</td>
                  <td>{formatDate(item.startDate)}</td>
                  <td>{formatDate(item.endDate)}</td>
                  <td>{item.type}</td>

                  <td>
                    <div className="holiday-actions">
                      <button
                        type="button"
                        className="holiday-edit-btn"
                        title="Edit Holiday"
                        onClick={() => openEditPopup(item)}
                      >
                        <Pencil size={15} />
                      </button>

                      <button
                        type="button"
                        className="holiday-delete-btn"
                        title="Delete Holiday"
                        onClick={(event) =>
                          openDeletePopup(item, event)
                        }
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="holiday-empty">
                  No Holiday Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Floating Add Button */}
      <button
        type="button"
        className="holiday-floating-add"
        onClick={openAddPopup}
        title="Add Holiday"
        aria-label="Add Holiday"
      >
        <Plus size={25} />
      </button>

      {/* ADD / EDIT POPUP */}
      {isFormPopup &&
        createPortal(
          <div
            className="holiday-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closePopup();
            }}
          >
            <div
              className="holiday-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="holiday-modal-title"
            >
              <div className="holiday-modal-header">
                <div className="holiday-modal-heading">
                  <CalendarDays size={20} />
                  <h2 id="holiday-modal-title">
                    {popup === "add" ? "Add Holiday" : "Edit Holiday"}
                  </h2>
                </div>

                <div className="holiday-header-actions">
                  <button
                    type="submit"
                    form="holiday-form"
                    className="holiday-header-submit"
                  >
                    {popup === "add" ? "Add" : "Update"}
                  </button>

                  <button
                    type="button"
                    className="holiday-close-btn"
                    onClick={closePopup}
                    aria-label="Close popup"
                  >
                    <X size={22} />
                  </button>
                </div>
              </div>

              <form
                id="holiday-form"
                className="holiday-form"
                onSubmit={handleSubmit}
              >
                <div className="holiday-modal-body">
                  <div className="holiday-field">
                    <label htmlFor="holiday-name">
                      Holiday Name <span>*</span>
                    </label>
                    <input
                      id="holiday-name"
                      type="text"
                      name="holiday"
                      placeholder="Enter holiday name"
                      value={form.holiday}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="holiday-field">
                    <label htmlFor="holiday-start">
                      Start Date <span>*</span>
                    </label>
                    <input
                      id="holiday-start"
                      type="date"
                      name="startDate"
                      value={form.startDate}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="holiday-field">
                    <label htmlFor="holiday-end">
                      End Date <span>*</span>
                    </label>
                    <input
                      id="holiday-end"
                      type="date"
                      name="endDate"
                      min={form.startDate || undefined}
                      value={form.endDate}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="holiday-field">
                    <label htmlFor="holiday-type">
                      Holiday Type <span>*</span>
                    </label>
                    <select
                      id="holiday-type"
                      name="type"
                      value={form.type}
                      onChange={handleChange}
                      required
                    >
                      <option value="Student/Staff">Student/Staff</option>
                      <option value="Student">Student</option>
                      <option value="Staff">Staff</option>
                    </select>
                  </div>

                  {error && (
                    <p className="holiday-form-error">{error}</p>
                  )}
                </div>

                <div className="holiday-modal-footer">
                  <button
                    type="button"
                    className="holiday-cancel-btn"
                    onClick={closePopup}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="holiday-submit-btn"
                  >
                    {popup === "add" ? "Add Holiday" : "Update Holiday"}
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}

      {/* DELETE CONFIRMATION POPUP */}
      {popup === "delete" &&
        createPortal(
          <div
            className="holiday-overlay holiday-delete-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closePopup();
            }}
          >
            <div
              className="holiday-delete-modal"
              style={{
                top: `${deletePosition.top}px`,
                left: `${deletePosition.left}px`,
              }}
              role="dialog"
              aria-modal="true"
            >
              <div className="holiday-delete-header">
                <h3>Delete Holiday</h3>
                <button
                  type="button"
                  className="holiday-close-btn"
                  onClick={closePopup}
                  aria-label="Close popup"
                >
                  <X size={21} />
                </button>
              </div>

              <div className="holiday-delete-content">
                <AlertTriangle size={32} />
                <p>Are you sure you want to delete this holiday?</p>
                <span>This action cannot be undone.</span>
              </div>

              <div className="holiday-delete-footer">
                <button
                  type="button"
                  className="holiday-cancel-btn"
                  onClick={closePopup}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className="holiday-confirm-delete"
                  onClick={confirmDelete}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default Holiday;
