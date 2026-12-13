
import React, { useMemo, useState } from "react";
import {
  Pencil,
  Trash2,
  X,
  BookOpen,
  AlertTriangle,
  Check,
} from "lucide-react";
import "./Assignmark.css";

const CLASS_OPTIONS = [
  "1", "2", "3", "4", "5", "6",
  "7", "8", "9", "10", "11", "12",
];

const STREAM_OPTIONS = ["Primary", "Secondary"];

const INITIAL_ASSIGNMENTS = [
  {
    id: 1,
    classNo: "5",
    stream: "Primary",
    examName: "first test",
    markStructure: "Mark Structure",
    subjects: [
      { id: 1, name: "English", maxMarks: 100, passingMarks: 35 },
      { id: 2, name: "Mathematics", maxMarks: 100, passingMarks: 35 },
      { id: 3, name: "Science", maxMarks: 100, passingMarks: 35 },
      { id: 4, name: "Social Studies", maxMarks: 100, passingMarks: 35 },
    ],
  },
  {
    id: 2,
    classNo: "5",
    stream: "Secondary",
    examName: "first test",
    markStructure: "Mark Structure",
    subjects: [
      { id: 1, name: "English", maxMarks: 100, passingMarks: 35 },
      { id: 2, name: "Mathematics", maxMarks: 100, passingMarks: 35 },
      { id: 3, name: "Science", maxMarks: 100, passingMarks: 35 },
      { id: 4, name: "Social Studies", maxMarks: 100, passingMarks: 35 },
    ],
  },
];

export default function Assignmark() {
  const [assignments, setAssignments] = useState(INITIAL_ASSIGNMENTS);

  const [filters, setFilters] = useState({
    classNo: "5",
    stream: "Primary",
  });

  const [appliedFilters, setAppliedFilters] = useState({
    classNo: "5",
    stream: "Primary",
  });

  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    classNo: "",
    stream: "",
    examName: "",
  });

  const [formError, setFormError] = useState("");
  const [selectedStructure, setSelectedStructure] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);

  const filteredAssignments = useMemo(() => {
    return assignments.filter((item) => {
      const matchesClass =
        !appliedFilters.classNo ||
        item.classNo === appliedFilters.classNo;

      const matchesStream =
        !appliedFilters.stream ||
        item.stream === appliedFilters.stream;

      return matchesClass && matchesStream;
    });
  }, [assignments, appliedFilters]);

  const handleFilterChange = (key, value) => {
    setFilters((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const handleGet = () => {
    setAppliedFilters({ ...filters });
  };

  const openEditModal = (item) => {
    setEditingItem(item);

    setFormData({
      classNo: item.classNo,
      stream: item.stream,
      examName: item.examName,
    });

    setFormError("");
  };

  const closeEditModal = () => {
    setEditingItem(null);

    setFormData({
      classNo: "",
      stream: "",
      examName: "",
    });

    setFormError("");
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormError("");
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    if (!formData.examName.trim()) {
      setFormError("Please enter the exam name.");
      return;
    }

    setAssignments((previous) =>
      previous.map((item) =>
        item.id === editingItem.id
          ? {
              ...item,
              classNo: formData.classNo,
              stream: formData.stream,
              examName: formData.examName.trim(),
            }
          : item
      )
    );

    closeEditModal();
  };

  const handleDelete = () => {
    if (!deleteItem) return;

    setAssignments((previous) =>
      previous.filter((item) => item.id !== deleteItem.id)
    );

    setDeleteItem(null);
  };

  const renderActions = (item) => (
    <div className="am-action-buttons">
      <button
        type="button"
        className="am-edit-btn"
        title="Edit"
        aria-label="Edit assignment"
        onClick={() => openEditModal(item)}
      >
        <Pencil size={15} />
      </button>

      <button
        type="button"
        className="am-delete-btn"
        title="Delete"
        aria-label="Delete assignment"
        onClick={() => setDeleteItem(item)}
      >
        <Trash2 size={15} />
      </button>
    </div>
  );

  return (
    <div className="am-page">

      {/* FILTER SECTION */}
      <div className="am-filter-section">
        <div className="am-filter-group">

          <div className="am-filter-field">
            <select
              value={filters.classNo}
              onChange={(e) =>
                handleFilterChange("classNo", e.target.value)
              }
              aria-label="Select class"
            >
              <option value="">Select Class</option>

              {CLASS_OPTIONS.map((classNo) => (
                <option key={classNo} value={classNo}>
                  {classNo}
                </option>
              ))}
            </select>
          </div>

          <div className="am-filter-field">
            <select
              value={filters.stream}
              onChange={(e) =>
                handleFilterChange("stream", e.target.value)
              }
              aria-label="Select stream"
            >
              <option value="">Select Stream</option>

              {STREAM_OPTIONS.map((stream) => (
                <option key={stream} value={stream}>
                  {stream}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="am-get-btn"
            onClick={handleGet}
          >
            Get
          </button>

        </div>
      </div>

      {/* DESKTOP TABLE */}
      <div className="am-table-wrapper">
        <table className="am-table">
          <thead>
            <tr>
              <th>S. NO.</th>
              <th>CLASS</th>
              <th>STREAM</th>
              <th>EXAM NAME</th>
              <th>MARK STRUCTURE</th>
              <th>ACTION</th>
            </tr>
          </thead>

          <tbody>
            {filteredAssignments.length > 0 ? (
              filteredAssignments.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.classNo}</td>
                  <td>{item.stream}</td>
                  <td>{item.examName}</td>

                  <td>
                    <button
                      type="button"
                      className="am-structure-link"
                      onClick={() => setSelectedStructure(item)}
                    >
                      {item.markStructure}
                    </button>
                  </td>

                  <td>{renderActions(item)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="am-empty-cell">
                  <div className="am-empty-state">
                    <BookOpen size={34} />
                    <h3>No Assigned Exams Found</h3>
                    <p>
                      No assignments match the selected class and stream.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* MOBILE RESPONSIVE CARDS */}
      <div className="am-mobile-list">
        {filteredAssignments.length > 0 ? (
          filteredAssignments.map((item, index) => (
            <div className="am-mobile-card" key={item.id}>

              <div className="am-mobile-card-top">
                <span className="am-mobile-number">
                  S. No. {index + 1}
                </span>

                {renderActions(item)}
              </div>

              <div className="am-mobile-info">

                <div>
                  <span>Class</span>
                  <strong>{item.classNo}</strong>
                </div>

                <div>
                  <span>Stream</span>
                  <strong>{item.stream}</strong>
                </div>

                <div>
                  <span>Exam Name</span>
                  <strong>{item.examName}</strong>
                </div>

                <div className="am-mobile-structure">
                  <span>Mark Structure</span>

                  <button
                    type="button"
                    className="am-structure-link"
                    onClick={() => setSelectedStructure(item)}
                  >
                    {item.markStructure}
                  </button>
                </div>

              </div>
            </div>
          ))
        ) : (
          <div className="am-mobile-empty">
            <BookOpen size={34} />
            <h3>No Assigned Exams Found</h3>
            <p>Try selecting another class or stream.</p>
          </div>
        )}
      </div>

      {/* EDIT MODAL */}
      {editingItem && (
        <div
          className="am-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeEditModal();
          }}
        >
          <div className="am-modal">

            <div className="am-modal-header">
              <div>
                <h2>Edit Assignment</h2>
                <p>Update the assigned exam details.</p>
              </div>

              <button
                type="button"
                className="am-close-btn"
                onClick={closeEditModal}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleUpdate}>
              <div className="am-modal-body">

                <div className="am-form-group">
                  <label>Class</label>

                  <select
                    name="classNo"
                    value={formData.classNo}
                    onChange={handleFormChange}
                  >
                    {CLASS_OPTIONS.map((classNo) => (
                      <option key={classNo} value={classNo}>
                        {classNo}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="am-form-group">
                  <label>Stream</label>

                  <select
                    name="stream"
                    value={formData.stream}
                    onChange={handleFormChange}
                  >
                    {STREAM_OPTIONS.map((stream) => (
                      <option key={stream} value={stream}>
                        {stream}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="am-form-group">
                  <label>Exam Name</label>

                  <input
                    type="text"
                    name="examName"
                    value={formData.examName}
                    onChange={handleFormChange}
                    placeholder="Enter exam name"
                  />
                </div>

                {formError && (
                  <div className="am-form-error">
                    <AlertTriangle size={15} />
                    {formError}
                  </div>
                )}

              </div>

              <div className="am-modal-footer">
                <button
                  type="button"
                  className="am-cancel-btn"
                  onClick={closeEditModal}
                >
                  Cancel
                </button>

                <button type="submit" className="am-save-btn">
                  <Check size={16} />
                  Update
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* MARK STRUCTURE MODAL */}
      {selectedStructure && (
        <div
          className="am-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedStructure(null);
            }
          }}
        >
          <div className="am-structure-modal">

            <div className="am-modal-header">
              <div>
                <h2>Mark Structure</h2>
                <p>
                  Class {selectedStructure.classNo} ·{" "}
                  {selectedStructure.stream} ·{" "}
                  {selectedStructure.examName}
                </p>
              </div>

              <button
                type="button"
                className="am-close-btn"
                onClick={() => setSelectedStructure(null)}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <div className="am-structure-body">
              <div className="am-structure-table-wrap">
                <table className="am-structure-table">
                  <thead>
                    <tr>
                      <th>S. No.</th>
                      <th>Subject</th>
                      <th>Maximum Marks</th>
                      <th>Passing Marks</th>
                    </tr>
                  </thead>

                  <tbody>
                    {selectedStructure.subjects.map((subject, index) => (
                      <tr key={subject.id}>
                        <td>{index + 1}</td>
                        <td>{subject.name}</td>
                        <td>{subject.maxMarks}</td>
                        <td>{subject.passingMarks}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="am-structure-note">
                Subject-wise mark details for this examination.
              </p>
            </div>

            <div className="am-modal-footer">
              <button
                type="button"
                className="am-save-btn"
                onClick={() => setSelectedStructure(null)}
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteItem && (
        <div
          className="am-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setDeleteItem(null);
          }}
        >
          <div className="am-delete-modal">

            <div className="am-delete-icon">
              <Trash2 size={25} />
            </div>

            <h2>Delete Assignment?</h2>

            <p>
              Are you sure you want to delete the exam{" "}
              <strong>{deleteItem.examName}</strong> for{" "}
              <strong>{deleteItem.stream}</strong>?
            </p>

            <div className="am-delete-actions">
              <button
                type="button"
                className="am-cancel-btn"
                onClick={() => setDeleteItem(null)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="am-confirm-delete-btn"
                onClick={handleDelete}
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
