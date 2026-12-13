
import React, { useEffect, useMemo, useState } from "react";
import {
  Search,
  Plus,
  BookOpen,
  Pencil,
  Trash2,
  X,
  ChevronRight,
  LibraryBig,
  BookMarked,
  FileText,
  BookCopy,
  CheckCircle2,
  AlertCircle,
  Layers,
} from "lucide-react";
import "./Journeytype.css";

const INITIAL_TYPES = [
  {
    id: 1,
    name: "Textbook",
    description: "Academic and educational books",
    status: "Active",
  },
  {
    id: 2,
    name: "Reference Book",
    description: "Dictionaries, encyclopedias and guides",
    status: "Active",
  },
  {
    id: 3,
    name: "Fiction",
    description: "Novels and fictional literature",
    status: "Active",
  },
  {
    id: 4,
    name: "Non-Fiction",
    description: "Informational and factual books",
    status: "Active",
  },
  {
    id: 5,
    name: "Journal",
    description: "Academic journals and periodicals",
    status: "Active",
  },
];

const TYPE_ICONS = [
  BookOpen,
  BookMarked,
  LibraryBig,
  FileText,
  BookCopy,
];

const Journeytype = () => {
  const [types, setTypes] = useState(INITIAL_TYPES);
  const [searchText, setSearchText] = useState("");

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [typeName, setTypeName] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [deleteId, setDeleteId] = useState(null);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Prevent background scrolling when popup is open
  useEffect(() => {
    const isOverlayOpen = drawerOpen || deleteId !== null;

    if (!isOverlayOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        if (drawerOpen) closeDrawer();
        else setDeleteId(null);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [drawerOpen, deleteId]);

  // Search
  const filteredTypes = useMemo(() => {
    const search = searchText.trim().toLowerCase();

    if (!search) return types;

    return types.filter(
      (item) =>
        item.name.toLowerCase().includes(search) ||
        item.description.toLowerCase().includes(search)
    );
  }, [types, searchText]);

  const activeCount = types.filter(
    (item) => item.status === "Active"
  ).length;

  // Success message
  const showMessage = (message) => {
    setSuccessMessage(message);

    window.clearTimeout(showMessage.timer);

    showMessage.timer = window.setTimeout(() => {
      setSuccessMessage("");
    }, 3000);
  };

  // Close popup
  const closeDrawer = () => {
    setDrawerOpen(false);
    setTypeName("");
    setEditingId(null);
    setError("");
  };

  // Open Add popup
  const openAddDrawer = () => {
    setTypeName("");
    setEditingId(null);
    setError("");
    setDrawerOpen(true);
  };

  // Open Edit popup
  const openEditDrawer = (item) => {
    setTypeName(item.name);
    setEditingId(item.id);
    setError("");
    setDrawerOpen(true);
  };

  // Add / Update type
  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedName = typeName.trim();

    if (!trimmedName) {
      setError("Please enter book/journal type name.");
      return;
    }

    const duplicate = types.some(
      (item) =>
        item.name.toLowerCase() === trimmedName.toLowerCase() &&
        item.id !== editingId
    );

    if (duplicate) {
      setError("This book/journal type already exists.");
      return;
    }

    if (editingId !== null) {
      setTypes((previous) =>
        previous.map((item) =>
          item.id === editingId
            ? { ...item, name: trimmedName }
            : item
        )
      );

      closeDrawer();
      showMessage("Book/Journal Type updated successfully.");
    } else {
      const newType = {
        id: Date.now(),
        name: trimmedName,
        description: "New book/journal category",
        status: "Active",
      };

      setTypes((previous) => [newType, ...previous]);

      closeDrawer();
      showMessage("Book/Journal Type added successfully.");
    }
  };

  // Delete
  const handleDelete = () => {
    setTypes((previous) =>
      previous.filter((item) => item.id !== deleteId)
    );

    setDeleteId(null);
    showMessage("Book/Journal Type deleted successfully.");
  };

  return (
    <div className="journey-page">

      {/* PAGE HEADER */}

      <div className="journey-page-header">

        <div className="journey-heading-left">

          <div className="journey-heading-icon">
            <BookOpen size={23} />
          </div>

          <div className="journey-heading-text">

            <div className="journey-breadcrumb">
              <span>Library</span>
              <ChevronRight size={13} />
              <span className="journey-breadcrumb-active">
                Book/Journal Type
              </span>
            </div>

            <h1>Book/Journal Type</h1>

            <p>
              Manage and organize your book and journal categories.
            </p>

          </div>

        </div>

        <button
          type="button"
          className="journey-add-btn"
          onClick={openAddDrawer}
        >
          <Plus size={18} />
          <span>Add Type</span>
        </button>

      </div>


      {/* SUMMARY CARDS */}

      <div className="journey-summary-grid">

        <div className="journey-summary-card">
          <div className="journey-summary-icon journey-summary-blue">
            <Layers size={21} />
          </div>

          <div>
            <span>Total Types</span>
            <h3>{types.length}</h3>
          </div>
        </div>

        <div className="journey-summary-card">
          <div className="journey-summary-icon journey-summary-green">
            <CheckCircle2 size={21} />
          </div>

          <div>
            <span>Active Types</span>
            <h3>{activeCount}</h3>
          </div>
        </div>

        <div className="journey-summary-card">
          <div className="journey-summary-icon journey-summary-purple">
            <BookMarked size={21} />
          </div>

          <div>
            <span>Book Categories</span>
            <h3>{types.length}</h3>
          </div>
        </div>

      </div>


      {/* MAIN CONTENT */}

      <div className="journey-content-card">

        <div className="journey-content-top">

          <div className="journey-content-title">
            <h2>Book/Journal Type List</h2>
            <p>View and manage all available types.</p>
          </div>

          <div className="journey-search-box">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search book type..."
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
            />

            {searchText && (
              <button
                type="button"
                onClick={() => setSearchText("")}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

        </div>


        {/* TABLE */}

        {filteredTypes.length > 0 ? (

          <div className="journey-table-wrapper">

            <table className="journey-table">

              <thead>
                <tr>
                  <th>SL. NO.</th>
                  <th>BOOK / JOURNAL TYPE</th>
                  <th>DESCRIPTION</th>
                  <th>STATUS</th>
                  <th className="journey-action-heading">ACTION</th>
                </tr>
              </thead>

              <tbody>

                {filteredTypes.map((item, index) => {
                  const Icon =
                    TYPE_ICONS[index % TYPE_ICONS.length];

                  return (
                    <tr key={item.id}>

                      <td>
                        <span className="journey-sl-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </td>

                      <td>
                        <div className="journey-type-cell">

                          <div className="journey-type-icon">
                            <Icon size={19} />
                          </div>

                          <div className="journey-type-info">
                            <strong>{item.name}</strong>
                            <span>Library category</span>
                          </div>

                        </div>
                      </td>

                      <td>
                        <span className="journey-description">
                          {item.description}
                        </span>
                      </td>

                      <td>
                        <span className="journey-status">
                          <i></i>
                          {item.status}
                        </span>
                      </td>

                      <td>
                        <div className="journey-action-buttons">

                          <button
                            type="button"
                            className="journey-edit-btn"
                            onClick={() => openEditDrawer(item)}
                            title="Edit type"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            type="button"
                            className="journey-delete-btn"
                            onClick={() => setDeleteId(item.id)}
                            title="Delete type"
                          >
                            <Trash2 size={16} />
                          </button>

                        </div>
                      </td>

                    </tr>
                  );
                })}

              </tbody>

            </table>

          </div>

        ) : (

          <div className="journey-empty-state">

            <div className="journey-empty-icon">
              <Search size={30} />
            </div>

            <h3>No Book/Journal Type Found</h3>

            <p>
              {searchText
                ? "Try searching with a different keyword."
                : "Start by adding your first book or journal type."}
            </p>

            {!searchText && (
              <button
                type="button"
                onClick={openAddDrawer}
                className="journey-empty-add"
              >
                <Plus size={17} />
                Add Type
              </button>
            )}

          </div>

        )}


        {/* TABLE FOOTER */}

        <div className="journey-table-footer">
          <span>
            Showing <strong>{filteredTypes.length}</strong> of{" "}
            <strong>{types.length}</strong> records
          </span>

          <span className="journey-footer-label">
            Library Management
          </span>
        </div>

      </div>


      {/* SUCCESS TOAST */}

      {successMessage && (
        <div className="journey-toast">
          <CheckCircle2 size={18} />
          <span>{successMessage}</span>
        </div>
      )}


      {/* ADD / EDIT DRAWER */}

      {drawerOpen && (

        <div
          className="journey-drawer-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeDrawer();
            }
          }}
        >

          <aside
            className="journey-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="journey-drawer-title"
          >

            <form
              className="journey-drawer-form"
              onSubmit={handleSubmit}
            >

              {/* HEADER: ADD TYPE + X */}

              <div className="journey-drawer-header">

                <h2 id="journey-drawer-title">
                  {editingId !== null
                    ? "Edit Book/Journal Type"
                    : "Add Book/Journal Type"}
                </h2>

                <div className="journey-drawer-header-actions">

                  {/* ADD / UPDATE BUTTON BESIDE X */}

                  <button
                    type="submit"
                    className="journey-header-submit"
                  >
                    {editingId !== null ? (
                      <>
                        <CheckCircle2 size={15} />
                        <span>Update Type</span>
                      </>
                    ) : (
                      <>
                        <Plus size={16} />
                        <span>Add Type</span>
                      </>
                    )}
                  </button>

                  {/* EXISTING CLOSE X */}

                  <button
                    type="button"
                    className="journey-drawer-close"
                    onClick={closeDrawer}
                    aria-label="Close popup"
                  >
                    <X size={20} />
                  </button>

                </div>

              </div>


              {/* SCROLLABLE FORM BODY */}

              <div className="journey-drawer-body">

                <div className="journey-form-group">

                  <label htmlFor="journey-type-name">
                    Name <span>*</span>
                  </label>

                  <input
                    id="journey-type-name"
                    type="text"
                    placeholder="Enter book/journal type"
                    value={typeName}
                    onChange={(event) => {
                      setTypeName(event.target.value);
                      setError("");
                    }}
                    maxLength={60}
                    required
                  />

                  {error && (
                    <div className="journey-form-error">
                      <AlertCircle size={14} />
                      <span>{error}</span>
                    </div>
                  )}

                </div>

              </div>

            </form>

          </aside>

        </div>

      )}


      {/* DELETE CONFIRMATION */}

      {deleteId !== null && (

        <div
          className="journey-delete-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setDeleteId(null);
            }
          }}
        >

          <div className="journey-delete-modal">

            <button
              type="button"
              className="journey-delete-close"
              onClick={() => setDeleteId(null)}
              aria-label="Close"
            >
              <X size={19} />
            </button>

            <div className="journey-delete-modal-icon">
              <Trash2 size={24} />
            </div>

            <h3>Delete Book/Journal Type?</h3>

            <p>
              Are you sure you want to delete this type?
              This action cannot be undone.
            </p>

            <div className="journey-delete-modal-actions">

              <button
                type="button"
                onClick={() => setDeleteId(null)}
              >
                Cancel
              </button>

              <button
                type="button"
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
};

export default Journeytype;
