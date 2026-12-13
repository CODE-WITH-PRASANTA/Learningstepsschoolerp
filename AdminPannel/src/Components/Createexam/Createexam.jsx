
import React, { useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  ClipboardList,
  AlertTriangle,
  Check,
} from "lucide-react";
import "./Createexam.css";

const INITIAL_EXAMS = [
  { id: 1, name: "YEARLY", shortName: "h", order: 70 },
  { id: 2, name: "PT-1", shortName: "1", order: 72 },
  { id: 3, name: "NB-1", shortName: "2", order: 73 },
  { id: 4, name: "SE-1", shortName: "SE", order: 74 },
  { id: 5, name: "T-1", shortName: "T", order: 75 },
  { id: 6, name: "PT-2", shortName: "PT", order: 76 },
  { id: 7, name: "NB-2", shortName: "N", order: 77 },
  { id: 8, name: "SE-2", shortName: "S", order: 78 },
  { id: 9, name: "T-2", shortName: "T", order: 79 },
];

const INITIAL_TESTS = [
  { id: 1, name: "1", shortName: "st", order: 8 },
  { id: 2, name: "2", shortName: "nd", order: 9 },
  { id: 3, name: "3", shortName: "rd", order: 10 },
  { id: 4, name: "first test", shortName: "st", order: 11 },
];

const EMPTY_FORM = {
  name: "",
  shortName: "",
  order: "",
};

export default function Createexam() {
  const [activeTab, setActiveTab] = useState("exam");

  const [exams, setExams] = useState(INITIAL_EXAMS);
  const [tests, setTests] = useState(INITIAL_TESTS);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState("");

  const [deleteItem, setDeleteItem] = useState(null);

  const currentData = activeTab === "exam" ? exams : tests;
  const setCurrentData =
    activeTab === "exam" ? setExams : setTests;

  const itemLabel = activeTab === "exam" ? "Exam" : "Test";

  const openAddModal = () => {
    setEditingId(null);
    setFormData({
      ...EMPTY_FORM,
      order: currentData.length
        ? Math.max(...currentData.map((item) => Number(item.order) || 0)) + 1
        : 1,
    });
    setFormError("");
    setShowModal(true);
  };

  const openEditModal = (item) => {
    setEditingId(item.id);
    setFormData({
      name: item.name,
      shortName: item.shortName,
      order: item.order,
    });
    setFormError("");
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setFormData(EMPTY_FORM);
    setFormError("");
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setFormError(`${itemLabel} name is required.`);
      return;
    }

    if (!formData.shortName.trim()) {
      setFormError("Short name is required.");
      return;
    }

    if (
      formData.order === "" ||
      !Number.isFinite(Number(formData.order))
    ) {
      setFormError("Please enter a valid order number.");
      return;
    }

    if (editingId !== null) {
      setCurrentData((previous) =>
        previous.map((item) =>
          item.id === editingId
            ? {
                ...item,
                name: formData.name.trim(),
                shortName: formData.shortName.trim(),
                order: Number(formData.order),
              }
            : item
        )
      );
    } else {
      const newItem = {
        id: Date.now(),
        name: formData.name.trim(),
        shortName: formData.shortName.trim(),
        order: Number(formData.order),
      };

      setCurrentData((previous) => [...previous, newItem]);
    }

    closeModal();
  };

  const confirmDelete = () => {
    if (!deleteItem) return;

    setCurrentData((previous) =>
      previous.filter((item) => item.id !== deleteItem.id)
    );

    setDeleteItem(null);
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
  };

  return (
    <div className="ce-page">

      {/* TABS */}
      <div className="ce-tabs">
        <button
          type="button"
          className={`ce-tab ${activeTab === "exam" ? "active" : ""}`}
          onClick={() => switchTab("exam")}
        >
          Exam
        </button>

        <button
          type="button"
          className={`ce-tab ${activeTab === "test" ? "active" : ""}`}
          onClick={() => switchTab("test")}
        >
          Test
        </button>
      </div>

      {/* TABLE */}
      <div className="ce-content" key={activeTab}>
        <div className="ce-table-container">
          <table className="ce-table">
            <thead>
              <tr>
                <th className="ce-sno-column">S.NO.</th>
                <th>{activeTab === "exam" ? "EXAM" : "TEST"}</th>
                <th>SHORT NAME</th>
                <th>ORDER</th>
                <th className="ce-action-column">ACTION</th>
              </tr>
            </thead>

            <tbody>
              {currentData.length > 0 ? (
                [...currentData]
                  .sort((a, b) => Number(a.order) - Number(b.order))
                  .map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>
                      <td>{item.name}</td>
                      <td>{item.shortName}</td>
                      <td>{item.order}</td>

                      <td>
                        <div className="ce-action-buttons">
                          <button
                            type="button"
                            className="ce-edit-btn"
                            title="Edit"
                            onClick={() => openEditModal(item)}
                          >
                            <Pencil size={14} />
                          </button>

                          <button
                            type="button"
                            className="ce-delete-btn"
                            title="Delete"
                            onClick={() => setDeleteItem(item)}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
              ) : (
                <tr>
                  <td colSpan="5" className="ce-empty-cell">
                    <div className="ce-empty-state">
                      <ClipboardList size={35} />
                      <h3>No {itemLabel} Found</h3>
                      <p>Click the plus button to add a new {itemLabel.toLowerCase()}.</p>
                    </div>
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
        className="ce-add-button"
        onClick={openAddModal}
        title={`Add ${itemLabel}`}
        aria-label={`Add ${itemLabel}`}
      >
        <Plus size={25} />
      </button>

      {/* ADD / EDIT MODAL */}
      {showModal && (
        <div
          className="ce-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="ce-modal">
            <div className="ce-modal-header">
              <div>
                <h2>
                  {editingId !== null ? "Edit" : "Add"} {itemLabel}
                </h2>
                <p>
                  Enter the {itemLabel.toLowerCase()} details below.
                </p>
              </div>

              <button
                type="button"
                className="ce-modal-close"
                onClick={closeModal}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="ce-modal-body">

                <div className="ce-form-group">
                  <label>
                    {itemLabel} Name <span>*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder={`Enter ${itemLabel.toLowerCase()} name`}
                    autoFocus
                  />
                </div>

                <div className="ce-form-group">
                  <label>
                    Short Name <span>*</span>
                  </label>
                  <input
                    type="text"
                    name="shortName"
                    value={formData.shortName}
                    onChange={handleInputChange}
                    placeholder="Enter short name"
                  />
                </div>

                <div className="ce-form-group">
                  <label>
                    Order <span>*</span>
                  </label>
                  <input
                    type="number"
                    name="order"
                    value={formData.order}
                    onChange={handleInputChange}
                    placeholder="Enter order number"
                  />
                </div>

                {formError && (
                  <div className="ce-form-error">
                    <AlertTriangle size={15} />
                    {formError}
                  </div>
                )}

              </div>

              <div className="ce-modal-footer">
                <button
                  type="button"
                  className="ce-cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="ce-save-btn"
                >
                  <Check size={16} />
                  {editingId !== null ? "Update" : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION */}
      {deleteItem && (
        <div
          className="ce-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setDeleteItem(null);
          }}
        >
          <div className="ce-delete-modal">
            <div className="ce-delete-icon">
              <Trash2 size={25} />
            </div>

            <h2>Delete {itemLabel}?</h2>

            <p>
              Are you sure you want to delete{" "}
              <strong>{deleteItem.name}</strong>?
              This action cannot be undone.
            </p>

            <div className="ce-delete-actions">
              <button
                type="button"
                className="ce-cancel-btn"
                onClick={() => setDeleteItem(null)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="ce-confirm-delete-btn"
                onClick={confirmDelete}
              >
                <Trash2 size={15} />
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
