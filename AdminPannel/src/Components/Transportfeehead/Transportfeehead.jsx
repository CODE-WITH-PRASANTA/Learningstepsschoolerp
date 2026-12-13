
import React, { useState, useEffect } from "react";
import "./Transportfeehead.css";

const initialFees = [
  { id: 1, name: "Opening Amount", order: 0, fixed: true },
  { id: 2, name: "1ST INSTALLMENT", order: 1, fixed: false },
  { id: 3, name: "Conveyance fee", order: 2, fixed: false },
];

const Transportfeehead = () => {
  const [fees, setFees] = useState(initialFees);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const [selectedFee, setSelectedFee] = useState(null);
  const [feeName, setFeeName] = useState("");
  const [feeOrder, setFeeOrder] = useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [toast, setToast] = useState("");

  // Prevent background scrolling while drawer/modal is open
  useEffect(() => {
    document.body.style.overflow =
      drawerOpen || deleteOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen, deleteOpen]);

  // Toast message
  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2500);
  };

  // Open add drawer
  const handleAdd = () => {
    setSelectedFee(null);
    setFeeName("");
    setFeeOrder(String(fees.length));
    setIsEditing(false);
    setDrawerOpen(true);
  };

  // Open edit drawer
  const handleEdit = (fee) => {
    if (fee.fixed) return;

    setSelectedFee(fee);
    setFeeName(fee.name);
    setFeeOrder(String(fee.order));
    setIsEditing(true);
    setDrawerOpen(true);
  };

  // Close drawer
  const closeDrawer = () => {
    setDrawerOpen(false);
    setSelectedFee(null);
  };

  // Save fee
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!feeName.trim() || feeOrder.trim() === "") {
      showToast("Please fill all required fields.");
      return;
    }

    const orderNumber = Number(feeOrder);

    if (!Number.isFinite(orderNumber) || orderNumber < 0) {
      showToast("Please enter a valid order number.");
      return;
    }

    const duplicate = fees.some(
      (fee) =>
        fee.name.trim().toLowerCase() ===
          feeName.trim().toLowerCase() &&
        fee.id !== selectedFee?.id
    );

    if (duplicate) {
      showToast("This fee name already exists.");
      return;
    }

    if (isEditing && selectedFee) {
      setFees((prev) =>
        prev.map((fee) =>
          fee.id === selectedFee.id
            ? {
                ...fee,
                name: feeName.trim(),
                order: orderNumber,
              }
            : fee
        )
      );

      showToast("Fee name updated successfully!");
    } else {
      const newFee = {
        id: Date.now(),
        name: feeName.trim(),
        order: orderNumber,
        fixed: false,
      };

      setFees((prev) => [...prev, newFee]);
      showToast("Fee name added successfully!");
    }

    closeDrawer();
  };

  // Open delete confirmation
  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setDeleteOpen(true);
  };

  // Confirm delete
  const confirmDelete = () => {
    setFees((prev) =>
      prev.filter((fee) => fee.id !== deleteId)
    );

    setDeleteOpen(false);
    setDeleteId(null);
    showToast("Fee name deleted successfully!");
  };

  // Sort by order number
  const sortedFees = [...fees].sort(
    (a, b) => a.order - b.order
  );

  return (
    <div className="tfh-page">

      {/* TABLE SECTION */}
      <div className="tfh-table-card">
        <div className="tfh-table-wrapper">
          <table className="tfh-table">
            <thead>
              <tr>
                <th className="tfh-serial">S.NO.</th>
                <th>FEES NAME</th>
                <th>ORDER NO.</th>
                <th className="tfh-action-heading">ACTION</th>
              </tr>
            </thead>

            <tbody>
              {sortedFees.map((fee, index) => (
                <tr key={fee.id}>
                  <td className="tfh-serial">
                    {index + 1}
                  </td>

                  <td className="tfh-fee-name">
                    {fee.name}
                  </td>

                  <td>{fee.order}</td>

                  <td className="tfh-actions">
                    {!fee.fixed && (
                      <div className="tfh-action-buttons">

                        {/* EDIT BUTTON */}
                        <button
                          type="button"
                          className="tfh-edit-btn"
                          onClick={() => handleEdit(fee)}
                          title="Edit Fee"
                          aria-label={`Edit ${fee.name}`}
                        >
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M12 20h9" />
                            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L9 17l-4 1 1-4Z" />
                            <path d="M15 5l4 4" />
                          </svg>
                        </button>

                        {/* DELETE BUTTON */}
                        <button
                          type="button"
                          className="tfh-delete-btn"
                          onClick={() =>
                            handleDeleteClick(fee.id)
                          }
                          title="Delete Fee"
                          aria-label={`Delete ${fee.name}`}
                        >
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M3 6h18" />
                            <path d="M8 6V4h8v2" />
                            <path d="M19 6l-1 14H6L5 6" />
                            <path d="M10 11v5M14 11v5" />
                          </svg>
                        </button>

                      </div>
                    )}
                  </td>
                </tr>
              ))}

              {fees.length === 0 && (
                <tr>
                  <td colSpan="4" className="tfh-empty">
                    No fee heads found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* FLOATING ADD BUTTON */}
      <button
        type="button"
        className="tfh-floating-add"
        onClick={handleAdd}
        title="Add Fee Head"
        aria-label="Add Fee Head"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>

      {/* DRAWER OVERLAY */}
      <div
        className={`tfh-overlay ${
          drawerOpen ? "tfh-overlay-show" : ""
        }`}
        onClick={closeDrawer}
        aria-hidden={!drawerOpen}
      />

      {/* RIGHT SIDE DRAWER */}
      <aside
        className={`tfh-drawer ${
          drawerOpen ? "tfh-drawer-open" : ""
        }`}
        aria-hidden={!drawerOpen}
      >

        {/* DRAWER HEADER */}
        <div className="tfh-drawer-header">
          <h2>
            {isEditing ? "Edit Fees Name" : "Add Fees Name"}
          </h2>

          <button
            type="button"
            className="tfh-close-btn"
            onClick={closeDrawer}
            aria-label="Close drawer"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="m18 6-12 12M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* DRAWER FORM */}
        <form
          className="tfh-drawer-form"
          onSubmit={handleSubmit}
        >
          <div className="tfh-form-field">
            <label htmlFor="tfh-fee-name">
              Fees Name <span>*</span>
            </label>

            <input
              id="tfh-fee-name"
              type="text"
              placeholder="Enter Fees Name"
              value={feeName}
              onChange={(e) => setFeeName(e.target.value)}
              autoFocus={drawerOpen}
              required
            />
          </div>

          <div className="tfh-form-field">
            <label htmlFor="tfh-fee-order">
              Order <span>*</span>
            </label>

            <input
              id="tfh-fee-order"
              type="number"
              min="0"
              placeholder="Enter Order"
              value={feeOrder}
              onChange={(e) => setFeeOrder(e.target.value)}
              required
            />
          </div>

          {/* DRAWER FOOTER */}
          <div className="tfh-drawer-footer">
            <button
              type="button"
              className="tfh-cancel-btn"
              onClick={closeDrawer}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="tfh-submit-btn"
            >
              {isEditing ? "Update" : "Save"}
            </button>
          </div>
        </form>
      </aside>

      {/* DELETE CONFIRMATION MODAL */}
      {deleteOpen && (
        <div
          className="tfh-delete-overlay"
          onClick={() => setDeleteOpen(false)}
        >
          <div
            className="tfh-delete-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="tfh-delete-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 6h18" />
                <path d="M8 6V4h8v2" />
                <path d="M19 6l-1 14H6L5 6" />
                <path d="M10 11v5M14 11v5" />
              </svg>
            </div>

            <h3>Delete Fee Name?</h3>

            <p>
              Are you sure you want to delete this fee name?
              This action cannot be undone.
            </p>

            <div className="tfh-delete-actions">
              <button
                type="button"
                className="tfh-modal-cancel"
                onClick={() => setDeleteOpen(false)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="tfh-modal-delete"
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
        <div className="tfh-toast">
          <span className="tfh-toast-check">✓</span>
          {toast}
        </div>
      )}

    </div>
  );
};

export default Transportfeehead;
