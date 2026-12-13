
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Plus, X } from "lucide-react";
import "./Designation.css";

const initialDesignations = [
  { id: 1, designation: "Admin", protected: true },
  { id: 2, designation: "Principal", protected: true },
  { id: 3, designation: "Coordinator", protected: true },
  { id: 4, designation: "Teacher", protected: true },
  { id: 5, designation: "Driver", protected: true },
];

const Designation = () => {
  const [designations, setDesignations] = useState(initialDesignations);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [designation, setDesignation] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  const openAddPopup = () => {
    setDesignation("");
    setError("");
    setIsAddOpen(true);
  };

  const closeAddPopup = () => {
    setIsAddOpen(false);
    setDesignation("");
    setError("");
  };

  useEffect(() => {
    if (!isAddOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 150);

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeAddPopup();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isAddOpen]);

  const handleAddDesignation = (event) => {
    event.preventDefault();

    const trimmedValue = designation.trim();

    if (!trimmedValue) {
      setError("Please enter designation.");
      inputRef.current?.focus();
      return;
    }

    const alreadyExists = designations.some(
      (item) =>
        item.designation.toLowerCase() === trimmedValue.toLowerCase()
    );

    if (alreadyExists) {
      setError("This designation already exists.");
      inputRef.current?.focus();
      return;
    }

    const newDesignation = {
      id: Date.now(),
      designation: trimmedValue,
      protected: false,
    };

    setDesignations((previous) => [...previous, newDesignation]);
    closeAddPopup();
  };

  return (
    <div className="designation-page">
      <div className="designation-table-card">
        <div className="designation-table-wrapper">
          <table className="designation-table">
            <thead>
              <tr>
                <th className="designation-sno">S.NO.</th>
                <th>DESIGNATION</th>
                <th className="designation-action">ACTION</th>
              </tr>
            </thead>

            <tbody>
              {designations.length > 0 ? (
                designations.map((item, index) => (
                  <tr key={item.id}>
                    <td className="designation-sno">{index + 1}</td>
                    <td>{item.designation}</td>
                    <td className="designation-action">
                      <span className="designation-not-allowed">
                        Not Allowed
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="designation-empty">
                    No Result Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <button
        type="button"
        className="designation-floating-add"
        onClick={openAddPopup}
        aria-label="Add designation"
        title="Add Designation"
      >
        <Plus size={23} strokeWidth={2} />
      </button>

      {isAddOpen &&
        createPortal(
          <div
            className="designation-popup-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                closeAddPopup();
              }
            }}
          >
            <section
              className="designation-add-drawer"
              role="dialog"
              aria-modal="true"
              aria-labelledby="designation-popup-title"
            >
              <form
                className="designation-add-form"
                onSubmit={handleAddDesignation}
                noValidate
              >
                {/* Popup Header */}
                <div className="designation-popup-header">
                  <h2 id="designation-popup-title">
                    Add New Designation
                  </h2>

                  <div className="designation-popup-header-actions">
                    {/* Mobile Add Button */}
                    <button
                      type="submit"
                      className="designation-mobile-add"
                    >
                      Add
                    </button>

                    <button
                      type="button"
                      className="designation-popup-close"
                      onClick={closeAddPopup}
                      aria-label="Close popup"
                    >
                      <X size={20} />
                    </button>
                  </div>
                </div>

                {/* Independently Scrollable Form Body */}
                <div className="designation-popup-body">
                  <div className="designation-form-group">
                    <label htmlFor="designation-name">
                      Designation <span>*</span>
                    </label>

                    <input
                      ref={inputRef}
                      id="designation-name"
                      type="text"
                      placeholder="Enter designation"
                      value={designation}
                      onChange={(event) => {
                        setDesignation(event.target.value);
                        if (error) setError("");
                      }}
                      maxLength={60}
                      autoComplete="off"
                      aria-invalid={Boolean(error)}
                    />

                    {error && (
                      <p className="designation-error">{error}</p>
                    )}
                  </div>
                </div>

                {/* Desktop Footer */}
                <div className="designation-popup-footer">
                  <button
                    type="button"
                    className="designation-cancel-btn"
                    onClick={closeAddPopup}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="designation-submit-btn"
                  >
                    Add
                  </button>
                </div>
              </form>
            </section>
          </div>,
          document.body
        )}
    </div>
  );
};

export default Designation;
