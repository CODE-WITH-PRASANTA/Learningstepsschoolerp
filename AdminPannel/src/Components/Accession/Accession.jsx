
import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  RotateCcw,
  Pencil,
  Trash2,
  X,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import "./Accession.css";

const INITIAL_DATA = [
  {
    id: 1,
    book: "English Grammar - Class 5",
    accessionNo: "ACC001",
    shelf: "Shelf A1",
    quantity: 1,
    status: "Available",
  },
  {
    id: 2,
    book: "Mathematics - Class 6",
    accessionNo: "ACC002",
    shelf: "Shelf A2",
    quantity: 1,
    status: "Available",
  },
  {
    id: 3,
    book: "Science - Class 7",
    accessionNo: "ACC003",
    shelf: "Shelf B1",
    quantity: 1,
    status: "Available",
  },
  {
    id: 4,
    book: "History - Class 8",
    accessionNo: "ACC004",
    shelf: "Shelf B2",
    quantity: 1,
    status: "Available",
  },
  {
    id: 5,
    book: "English Literature - Class 9",
    accessionNo: "ACC005",
    shelf: "Shelf C1",
    quantity: 1,
    status: "Available",
  },
];

const BOOK_OPTIONS = [
  "English Grammar - Class 5",
  "Mathematics - Class 6",
  "Science - Class 7",
  "History - Class 8",
  "English Literature - Class 9",
  "Computer Science - Class 10",
  "General Knowledge",
  "Physics - Class 11",
  "Chemistry - Class 11",
];

const SHELF_OPTIONS = [
  "Shelf A1",
  "Shelf A2",
  "Shelf A3",
  "Shelf B1",
  "Shelf B2",
  "Shelf B3",
  "Shelf C1",
  "Shelf C2",
];

const EMPTY_FORM = {
  book: "",
  quantity: "",
  accessionNoFrom: "",
  shelf: "",
};

const Accession = () => {
  const [records, setRecords] = useState(INITIAL_DATA);

  const [searchBook, setSearchBook] = useState("");
  const [appliedBook, setAppliedBook] = useState("");

  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const [popup, setPopup] = useState("");
  const [selectedRecord, setSelectedRecord] = useState(null);

  const [form, setForm] = useState(EMPTY_FORM);
  const [generatedNumbers, setGeneratedNumbers] = useState([]);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Position of delete popup relative to clicked row.
  const [deletePosition, setDeletePosition] = useState({
    top: 100,
    left: 100,
  });

  // Lock background scrolling while popup is open.
  useEffect(() => {
    if (!popup) return;

    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
    };
  }, [popup]);

  // Escape closes popup.
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape" && popup) {
        closePopup();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [popup]);

  // Filter records.
  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      return (
        !appliedBook ||
        record.book.toLowerCase() === appliedBook.toLowerCase()
      );
    });
  }, [records, appliedBook]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredRecords.length / pageSize)
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedRecords = filteredRecords.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const startCount =
    filteredRecords.length === 0
      ? 0
      : (safePage - 1) * pageSize + 1;

  const endCount = Math.min(
    safePage * pageSize,
    filteredRecords.length
  );

  // Open Add popup.
  const openAddPopup = () => {
    setForm(EMPTY_FORM);
    setSelectedRecord(null);
    setGeneratedNumbers([]);
    setError("");
    setSuccess("");
    setPopup("add");
  };

  // Open Edit popup.
  const openEditPopup = (record) => {
    setSelectedRecord(record);

    setForm({
      book: record.book,
      quantity: String(record.quantity || 1),
      accessionNoFrom: record.accessionNo,
      shelf: record.shelf,
    });

    setGeneratedNumbers([]);
    setError("");
    setSuccess("");
    setPopup("edit");
  };

  // Calculate popup position near the clicked Delete button.
  const openDeletePopup = (record, event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    const isMobile = viewportWidth <= 767;

    const modalWidth = isMobile
      ? Math.min(430, viewportWidth - 32)
      : 430;

    const modalEstimate = isMobile ? 340 : 330;

    let left;

    if (isMobile) {
      left = (viewportWidth - modalWidth) / 2;
    } else {
      left = rect.left + rect.width / 2 - modalWidth / 2;
      left = Math.max(
        16,
        Math.min(left, viewportWidth - modalWidth - 16)
      );
    }

    let top = rect.bottom + 12;

    // Open above the clicked row when there is insufficient room below.
    if (viewportHeight - rect.bottom < modalEstimate + 20) {
      top = rect.top - modalEstimate - 12;
    }

    top = Math.max(
      12,
      Math.min(top, viewportHeight - modalEstimate - 12)
    );

    setDeletePosition({ top, left });
    setSelectedRecord(record);
    setError("");
    setPopup("delete");
  };

  // Close all popups.
  const closePopup = () => {
    setPopup("");
    setSelectedRecord(null);
    setForm(EMPTY_FORM);
    setGeneratedNumbers([]);
    setError("");
    setSuccess("");
    setDeletePosition({ top: 100, left: 100 });
  };

  // Update form fields.
  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
    setSuccess("");
    setGeneratedNumbers([]);
  };

  // Generate accession numbers.
  const generateNumbers = () => {
    if (
      !form.book ||
      !form.quantity ||
      !form.accessionNoFrom.trim() ||
      !form.shelf
    ) {
      setError("Please fill all required fields before generating.");
      return;
    }

    const quantity = Number(form.quantity);

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 500) {
      setError("Quantity must be between 1 and 500.");
      return;
    }

    const start = form.accessionNoFrom.trim();
    const match = start.match(/^(.*?)(\d+)$/);

    let numbers = [];

    if (match) {
      const prefix = match[1];
      const digits = match[2];
      const startNumber = Number(digits);

      numbers = Array.from({ length: quantity }, (_, index) => {
        return `${prefix}${String(startNumber + index).padStart(
          digits.length,
          "0"
        )}`;
      });
    } else {
      if (quantity > 1) {
        setError(
          "For multiple books, enter an accession number ending in digits, e.g. ACC001."
        );
        return;
      }

      numbers = [start];
    }

    const existingNumbers = records
      .filter(
        (record) =>
          popup !== "edit" || record.id !== selectedRecord?.id
      )
      .map((record) => record.accessionNo.toLowerCase());

    const duplicate = numbers.find((number) =>
      existingNumbers.includes(number.toLowerCase())
    );

    if (duplicate) {
      setError(`Accession number ${duplicate} already exists.`);
      return;
    }

    setGeneratedNumbers(numbers);
    setError("");
    setSuccess(`${quantity} accession number(s) generated.`);
  };

  // Validate form.
  const validateForm = () => {
    if (
      !form.book ||
      !form.quantity ||
      !form.accessionNoFrom.trim() ||
      !form.shelf
    ) {
      setError("Please fill all required fields.");
      return false;
    }

    const quantity = Number(form.quantity);

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 500) {
      setError("Enter a valid quantity between 1 and 500.");
      return false;
    }

    return true;
  };

  // Add records.
  const handleAdd = () => {
    if (!validateForm()) return;

    if (generatedNumbers.length === 0) {
      setError("Please click Generate before adding the accession.");
      return;
    }

    const newRecords = generatedNumbers.map((number, index) => ({
      id: Date.now() + index,
      book: form.book,
      accessionNo: number,
      shelf: form.shelf,
      quantity: 1,
      status: "Available",
    }));

    setRecords((previous) => [...newRecords, ...previous]);

    setCurrentPage(1);
    setAppliedBook("");
    setSearchBook("");

    closePopup();
  };

  // Update record.
  const handleUpdate = () => {
    if (!validateForm()) return;
    if (!selectedRecord) return;

    const numbers =
      generatedNumbers.length > 0
        ? generatedNumbers
        : [form.accessionNoFrom.trim()];

    const existingNumbers = records
      .filter((record) => record.id !== selectedRecord.id)
      .map((record) => record.accessionNo.toLowerCase());

    const duplicate = numbers.find((number) =>
      existingNumbers.includes(number.toLowerCase())
    );

    if (duplicate) {
      setError(`Accession number ${duplicate} already exists.`);
      return;
    }

    setRecords((previous) => {
      const remaining = previous.filter(
        (record) => record.id !== selectedRecord.id
      );

      const updatedRecords = numbers.map((number, index) => ({
        ...selectedRecord,
        id:
          index === 0
            ? selectedRecord.id
            : Date.now() + index,
        book: form.book,
        accessionNo: number,
        shelf: form.shelf,
        quantity: 1,
      }));

      return [...updatedRecords, ...remaining];
    });

    closePopup();
  };

  // Delete only selected record.
  const handleDelete = () => {
    if (!selectedRecord) return;

    const deletedId = selectedRecord.id;

    setRecords((previous) =>
      previous.filter((record) => record.id !== deletedId)
    );

    setCurrentPage(1);
    closePopup();
  };

  // Get selected book.
  const handleGet = () => {
    setAppliedBook(searchBook);
    setCurrentPage(1);
  };

  // Reset filters.
  const handleReset = () => {
    setSearchBook("");
    setAppliedBook("");
    setCurrentPage(1);
  };

  const handleBookChange = (value) => {
    updateField("book", value);
  };

  // Header action for Add/Edit only.
  const getHeaderAction = () => {
    if (popup === "add") {
      return (
        <button
          type="button"
          className="accession-header-action"
          onClick={handleAdd}
        >
          Add
        </button>
      );
    }

    if (popup === "edit") {
      return (
        <button
          type="button"
          className="accession-header-action"
          onClick={handleUpdate}
        >
          Update
        </button>
      );
    }

    return null;
  };

  // Add/Edit popup.
  const drawerPopup =
    popup === "add" || popup === "edit"
      ? createPortal(
          <div
            className="accession-overlay accession-drawer-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closePopup();
            }}
          >
            <div
              className="accession-drawer"
              role="dialog"
              aria-modal="true"
              aria-labelledby="accession-drawer-title"
            >
              <div className="accession-drawer-header">
                <h2 id="accession-drawer-title">
                  {popup === "add"
                    ? "Add New Accession"
                    : "Update Accession"}
                </h2>

                <div className="accession-drawer-header-actions">
                  {getHeaderAction()}

                  <button
                    type="button"
                    className="accession-close-button"
                    onClick={closePopup}
                    aria-label="Close popup"
                  >
                    <X size={21} />
                  </button>
                </div>
              </div>

              <div className="accession-drawer-body">
                <form
                  className="accession-form"
                  onSubmit={(event) => {
                    event.preventDefault();
                    popup === "add" ? handleAdd() : handleUpdate();
                  }}
                >
                  <div className="accession-form-group">
                    <label>
                      Select Book <span>*</span>
                    </label>

                    <div className="accession-input-select">
                      <select
                        value={form.book}
                        onChange={(event) =>
                          handleBookChange(event.target.value)
                        }
                        required
                      >
                        <option value="">Select Book</option>
                        {BOOK_OPTIONS.map((book) => (
                          <option key={book} value={book}>
                            {book}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={17} />
                    </div>
                  </div>

                  <div className="accession-form-group">
                    <label>
                      Quantity <span>*</span>
                    </label>

                    <input
                      type="number"
                      min="1"
                      max="500"
                      placeholder="Enter Quantity"
                      value={form.quantity}
                      onChange={(event) =>
                        updateField("quantity", event.target.value)
                      }
                      required
                    />
                  </div>

                  <div className="accession-form-group">
                    <label>
                      Accession No From <span>*</span>
                    </label>

                    <input
                      type="text"
                      placeholder="e.g. ACC001"
                      value={form.accessionNoFrom}
                      onChange={(event) =>
                        updateField(
                          "accessionNoFrom",
                          event.target.value
                        )
                      }
                      required
                    />

                    <small>
                      For multiple books, use a number ending, e.g. ACC001.
                    </small>
                  </div>

                  <div className="accession-form-group">
                    <label>
                      Select Shelf <span>*</span>
                    </label>

                    <div className="accession-input-select">
                      <select
                        value={form.shelf}
                        onChange={(event) =>
                          updateField("shelf", event.target.value)
                        }
                        required
                      >
                        <option value="">Select Shelf</option>
                        {SHELF_OPTIONS.map((shelf) => (
                          <option key={shelf} value={shelf}>
                            {shelf}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={17} />
                    </div>
                  </div>

                  {error && (
                    <div className="accession-message accession-error">
                      <AlertTriangle size={16} />
                      <span>{error}</span>
                    </div>
                  )}

                  {success && generatedNumbers.length > 0 && (
                    <div className="accession-message accession-success">
                      <CheckCircle2 size={16} />
                      <span>{success}</span>
                    </div>
                  )}

                  <div className="accession-generate-row">
                    <button
                      type="button"
                      className="accession-generate-button"
                      onClick={generateNumbers}
                    >
                      Generate
                    </button>
                  </div>

                  {generatedNumbers.length > 0 && (
                    <div className="accession-preview">
                      <h3>Generated Accession Numbers</h3>

                      <div className="accession-preview-list">
                        {generatedNumbers.map((number) => (
                          <span key={number}>{number}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </form>
              </div>

              <div className="accession-drawer-footer">
                <button
                  type="button"
                  className="accession-cancel-button"
                  onClick={closePopup}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className="accession-submit-button"
                  onClick={popup === "add" ? handleAdd : handleUpdate}
                >
                  {popup === "add" ? "Add" : "Update"}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  // Delete popup rendered through Portal.
  const deletePopup =
    popup === "delete"
      ? createPortal(
          <div
            className="accession-overlay accession-delete-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closePopup();
            }}
          >
            <div
              className="accession-delete-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="accession-delete-title"
              style={{
                top: `${deletePosition.top}px`,
                left: `${deletePosition.left}px`,
              }}
            >
              <div className="accession-drawer-header">
                <h2 id="accession-delete-title">
                  Delete Accession
                </h2>

                <div className="accession-drawer-header-actions">
                  <button
                    type="button"
                    className="accession-close-button"
                    onClick={closePopup}
                    aria-label="Close popup"
                  >
                    <X size={21} />
                  </button>
                </div>
              </div>

              <div className="accession-delete-content">
                <div className="accession-delete-icon">
                  <Trash2 size={25} />
                </div>

                <h3>Are you sure?</h3>

                <p>
                  Do you really want to delete this accession record?
                </p>

                {selectedRecord && (
                  <div className="accession-delete-record">
                    <strong>{selectedRecord.book}</strong>
                    <span>{selectedRecord.accessionNo}</span>
                    <span>{selectedRecord.shelf}</span>
                  </div>
                )}
              </div>

              <div className="accession-delete-footer">
                <button
                  type="button"
                  className="accession-confirm-delete"
                  onClick={handleDelete}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <div className="accession-page">
        {/* PAGE HEADER */}
        <div className="accession-page-header">
          <div className="accession-heading-left">
            <button
              type="button"
              className="accession-back-button"
              onClick={() => window.history.back()}
              aria-label="Go back"
            >
              <ArrowLeft size={21} />
            </button>

            <div>
              <h1>Accession</h1>

              <div className="accession-breadcrumb">
                <span>Home</span>
                <span>›</span>
                <span>Library</span>
                <span>›</span>
                <strong>Accession</strong>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="accession-primary-button"
            onClick={openAddPopup}
          >
            <Plus size={17} />
            Add Accession
          </button>
        </div>

        {/* MAIN CONTENT */}
        <section className="accession-content">
          {/* FILTER BAR */}
          <div className="accession-filter-bar">
            <div className="accession-filter-left">
              <div className="accession-select-wrap">
                <BookOpen size={17} />

                <select
                  value={searchBook}
                  onChange={(event) =>
                    setSearchBook(event.target.value)
                  }
                >
                  <option value="">Select Book</option>

                  {BOOK_OPTIONS.map((book) => (
                    <option key={book} value={book}>
                      {book}
                    </option>
                  ))}
                </select>

                <ChevronDown size={16} />
              </div>

              <button
                type="button"
                className="accession-get-button"
                onClick={handleGet}
              >
                Get
              </button>

              <button
                type="button"
                className="accession-reset-button"
                onClick={handleReset}
              >
                <RotateCcw size={15} />
                Reset
              </button>
            </div>

            <div className="accession-pagination-top">
              <select
                value={pageSize}
                onChange={(event) => {
                  setPageSize(Number(event.target.value));
                  setCurrentPage(1);
                }}
                aria-label="Rows per page"
              >
                <option value={10}>10 Per Page</option>
                <option value={25}>25 Per Page</option>
                <option value={50}>50 Per Page</option>
                <option value={100}>100 Per Page</option>
              </select>

              <button
                type="button"
                onClick={() =>
                  setCurrentPage((previous) =>
                    Math.max(1, previous - 1)
                  )
                }
                disabled={safePage <= 1}
                aria-label="Previous page"
              >
                <ChevronLeft size={19} />
              </button>

              <span>
                {startCount} - {endCount}
              </span>

              <button
                type="button"
                onClick={() =>
                  setCurrentPage((previous) =>
                    Math.min(totalPages, previous + 1)
                  )
                }
                disabled={safePage >= totalPages}
                aria-label="Next page"
              >
                <ChevronRight size={19} />
              </button>
            </div>
          </div>

          {/* TABLE */}
          {paginatedRecords.length > 0 ? (
            <>
              <div className="accession-table-scroll">
                <table className="accession-table">
                  <thead>
                    <tr>
                      <th>S. NO.</th>
                      <th>BOOK NAME</th>
                      <th>ACCESSION NUMBER</th>
                      <th>SHELF</th>
                      <th>STATUS</th>
                      <th>ACTION</th>
                    </tr>
                  </thead>

                  <tbody>
                    {paginatedRecords.map((record, index) => (
                      <tr key={record.id}>
                        <td>
                          {(safePage - 1) * pageSize + index + 1}
                        </td>

                        <td className="accession-book-name">
                          {record.book}
                        </td>

                        <td>{record.accessionNo}</td>

                        <td>{record.shelf}</td>

                        <td>
                          <span className="accession-status">
                            {record.status}
                          </span>
                        </td>

                        <td>
                          <div className="accession-row-actions">
                            <button
                              type="button"
                              className="accession-edit-button"
                              onClick={() => openEditPopup(record)}
                              title="Edit"
                              aria-label="Edit accession"
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              type="button"
                              className="accession-delete-button"
                              onClick={(event) =>
                                openDeletePopup(record, event)
                              }
                              title="Delete"
                              aria-label="Delete accession"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="accession-table-footer">
                Showing {startCount} to {endCount} of{" "}
                {filteredRecords.length} records
              </div>
            </>
          ) : (
            <div className="accession-empty-state">
              <div className="accession-empty-icon">
                <Search size={29} />
              </div>

              <h3>No Result Found</h3>

              <p>
                No accession records are available for the selected book.
              </p>
            </div>
          )}
        </section>
      </div>

      {drawerPopup}
      {deletePopup}
    </>
  );
};

export default Accession;
