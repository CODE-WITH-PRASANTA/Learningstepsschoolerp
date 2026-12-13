
import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import {
  FiSearch,
  FiRefreshCw,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiPrinter,
  FiDownload,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiBookOpen,
  FiAlertTriangle,
} from "react-icons/fi";
import "./Searchbook.css";

const initialBooks = [
  {
    id: 1,
    title: "The Great Gatsby",
    bookNo: "BK001",
    isbn: "9780743273565",
    publisher: "Scribner",
    author: "F. Scott Fitzgerald",
    subject: "English",
    rackNo: "R-01",
    quantity: 12,
    available: 8,
  },
  {
    id: 2,
    title: "Wings of Fire",
    bookNo: "BK002",
    isbn: "9788173711466",
    publisher: "Universities Press",
    author: "A.P.J. Abdul Kalam",
    subject: "Biography",
    rackNo: "R-02",
    quantity: 15,
    available: 10,
  },
  {
    id: 3,
    title: "The Discovery of India",
    bookNo: "BK003",
    isbn: "9780143031031",
    publisher: "Penguin Books",
    author: "Jawaharlal Nehru",
    subject: "History",
    rackNo: "R-03",
    quantity: 10,
    available: 6,
  },
  {
    id: 4,
    title: "A Brief History of Time",
    bookNo: "BK004",
    isbn: "9780553380163",
    publisher: "Bantam",
    author: "Stephen Hawking",
    subject: "Science",
    rackNo: "R-04",
    quantity: 9,
    available: 4,
  },
  {
    id: 5,
    title: "Rich Dad Poor Dad",
    bookNo: "BK005",
    isbn: "9781612680194",
    publisher: "Plata Publishing",
    author: "Robert Kiyosaki",
    subject: "Economics",
    rackNo: "R-05",
    quantity: 14,
    available: 11,
  },
  {
    id: 6,
    title: "The Alchemist",
    bookNo: "BK006",
    isbn: "9780061122415",
    publisher: "HarperOne",
    author: "Paulo Coelho",
    subject: "Literature",
    rackNo: "R-06",
    quantity: 8,
    available: 3,
  },
  {
    id: 7,
    title: "Wuthering Heights",
    bookNo: "BK007",
    isbn: "9780141439556",
    publisher: "Penguin Classics",
    author: "Emily Bronte",
    subject: "English",
    rackNo: "R-07",
    quantity: 7,
    available: 5,
  },
  {
    id: 8,
    title: "India After Gandhi",
    bookNo: "BK008",
    isbn: "9780330505543",
    publisher: "Picador India",
    author: "Ramachandra Guha",
    subject: "History",
    rackNo: "R-08",
    quantity: 11,
    available: 7,
  },
  {
    id: 9,
    title: "Introduction to Algorithms",
    bookNo: "BK009",
    isbn: "9780262046305",
    publisher: "MIT Press",
    author: "Thomas H. Cormen",
    subject: "Computer Science",
    rackNo: "R-09",
    quantity: 6,
    available: 2,
  },
  {
    id: 10,
    title: "The Power of Habit",
    bookNo: "BK010",
    isbn: "9780812981605",
    publisher: "Random House",
    author: "Charles Duhigg",
    subject: "Psychology",
    rackNo: "R-10",
    quantity: 13,
    available: 9,
  },
];

const emptyForm = {
  title: "",
  bookNo: "",
  isbn: "",
  publisher: "",
  author: "",
  subject: "",
  rackNo: "",
  quantity: "",
  available: "",
};

const Searchbook = () => {
  const [books, setBooks] = useState(initialBooks);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deletePosition, setDeletePosition] = useState({
    top: 100,
    left: 100,
  });

  const deleteModalRef = useRef(null);
  const deleteAnchorRef = useRef(null);
  const formRef = useRef(null);

  // Prevent background scrolling while popup is open.
  useEffect(() => {
    if (!showModal && !deleteTarget) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [showModal, deleteTarget]);

  // Search filtering.
  const filteredBooks = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return books;

    return books.filter((book) =>
      [
        book.title,
        book.bookNo,
        book.isbn,
        book.publisher,
        book.author,
        book.subject,
        book.rackNo,
      ].some((value) =>
        String(value ?? "").toLowerCase().includes(query)
      )
    );
  }, [books, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredBooks.length / rowsPerPage)
  );

  const paginatedBooks = filteredBooks.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const openAddModal = () => {
    setModalMode("add");
    setFormData(emptyForm);
    setEditingId(null);
    setShowModal(true);
  };

  const openEditModal = (book) => {
    setModalMode("edit");
    setFormData({
      ...book,
      quantity: String(book.quantity),
      available: String(book.available),
    });
    setEditingId(book.id);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const quantity = Number(formData.quantity);
    const available = Number(formData.available);

    if (available > quantity) {
      alert("Available books cannot exceed total quantity.");
      return;
    }

    const bookData = {
      ...formData,
      quantity,
      available,
    };

    if (modalMode === "add") {
      const newBook = {
        ...bookData,
        id: Date.now(),
      };

      setBooks((previous) => [newBook, ...previous]);
      setCurrentPage(1);
    } else {
      setBooks((previous) =>
        previous.map((book) =>
          book.id === editingId
            ? { ...bookData, id: editingId }
            : book
        )
      );
    }

    closeModal();
  };

  // Position delete popup near the exact clicked delete button.
  const openDeletePopup = (book, event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    deleteAnchorRef.current = {
      top: rect.top,
      bottom: rect.bottom,
      left: rect.left,
      right: rect.right,
    };

    setDeleteTarget(book);
  };

  useLayoutEffect(() => {
    if (!deleteTarget || !deleteModalRef.current || !deleteAnchorRef.current) {
      return;
    }

    const popup = deleteModalRef.current;
    const anchor = deleteAnchorRef.current;

    const popupRect = popup.getBoundingClientRect();
    const margin = 12;
    const gap = 8;

    let left = anchor.right - popupRect.width;
    let top = anchor.bottom + gap;

    // Keep popup within horizontal viewport.
    left = Math.max(
      margin,
      Math.min(left, window.innerWidth - popupRect.width - margin)
    );

    // Open above the clicked button if there isn't enough space below.
    if (top + popupRect.height > window.innerHeight - margin) {
      top = anchor.top - popupRect.height - gap;
    }

    // Keep popup within vertical viewport.
    top = Math.max(
      margin,
      Math.min(top, window.innerHeight - popupRect.height - margin)
    );

    setDeletePosition({ top, left });
  }, [deleteTarget]);

  useEffect(() => {
    if (!deleteTarget) return;

    const reposition = () => {
      const popup = deleteModalRef.current;
      const anchor = deleteAnchorRef.current;

      if (!popup || !anchor) return;

      const rect = popup.getBoundingClientRect();
      const margin = 12;
      const gap = 8;

      let left = anchor.right - rect.width;
      let top = anchor.bottom + gap;

      left = Math.max(
        margin,
        Math.min(left, window.innerWidth - rect.width - margin)
      );

      if (top + rect.height > window.innerHeight - margin) {
        top = anchor.top - rect.height - gap;
      }

      top = Math.max(
        margin,
        Math.min(top, window.innerHeight - rect.height - margin)
      );

      setDeletePosition({ top, left });
    };

    window.addEventListener("resize", reposition);
    window.addEventListener("scroll", reposition, true);

    return () => {
      window.removeEventListener("resize", reposition);
      window.removeEventListener("scroll", reposition, true);
    };
  }, [deleteTarget]);

  const closeDeletePopup = () => {
    setDeleteTarget(null);
    deleteAnchorRef.current = null;
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;

    setBooks((previous) =>
      previous.filter((book) => book.id !== deleteTarget.id)
    );

    closeDeletePopup();
  };

  const resetSearch = () => {
    setSearch("");
    setCurrentPage(1);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExcel = () => {
    const headers = [
      "Book Title",
      "Book Number",
      "ISBN",
      "Publisher",
      "Author",
      "Subject",
      "Rack Number",
      "Quantity",
      "Available",
    ];

    const rows = filteredBooks.map((book) => [
      book.title,
      book.bookNo,
      book.isbn,
      book.publisher,
      book.author,
      book.subject,
      book.rackNo,
      book.quantity,
      book.available,
    ]);

    const csvContent = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "search-book-records.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const firstEntry =
    filteredBooks.length === 0
      ? 0
      : (currentPage - 1) * rowsPerPage + 1;

  const lastEntry = Math.min(
    currentPage * rowsPerPage,
    filteredBooks.length
  );

  return (
    <div className="searchbook-page">

      {/* PAGE HEADER */}
      <div className="searchbook-page-header">
        <div className="searchbook-page-title">
          <div className="searchbook-title-icon">
            <FiBookOpen />
          </div>

          <div>
            <h2>Search Book</h2>
            <p>Manage and search your library book records</p>
          </div>
        </div>

        <button
          type="button"
          className="searchbook-add-btn"
          onClick={openAddModal}
        >
          <FiPlus />
          <span>Add Book</span>
        </button>
      </div>

      {/* SEARCH AND ACTIONS */}
      <div className="searchbook-toolbar">
        <div className="searchbook-search-box">
          <FiSearch />

          <input
            type="text"
            placeholder="Search by book name, author, ISBN..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />

          {search && (
            <button
              type="button"
              className="searchbook-search-clear"
              onClick={resetSearch}
              aria-label="Clear search"
            >
              <FiX />
            </button>
          )}
        </div>

        <div className="searchbook-toolbar-actions">
          <button
            type="button"
            className="searchbook-reset-btn"
            onClick={resetSearch}
          >
            <FiRefreshCw />
            <span>Reset</span>
          </button>

          <button
            type="button"
            className="searchbook-print-btn"
            onClick={handlePrint}
          >
            <FiPrinter />
            <span>Print</span>
          </button>

          <button
            type="button"
            className="searchbook-excel-btn"
            onClick={handleExcel}
          >
            <FiDownload />
            <span>Excel</span>
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="searchbook-table-card">
        <div className="searchbook-table-top">
          <div>
            <h3>Book List</h3>
            <p>All registered library books</p>
          </div>

          <span className="searchbook-total-count">
            {filteredBooks.length} Books
          </span>
        </div>

        <div className="searchbook-table-wrapper">
          <table className="searchbook-table">
            <thead>
              <tr>
                <th>SL</th>
                <th>Book Details</th>
                <th>Book No.</th>
                <th>ISBN</th>
                <th>Author</th>
                <th>Subject</th>
                <th>Rack No.</th>
                <th>Quantity</th>
                <th>Available</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {paginatedBooks.length > 0 ? (
                paginatedBooks.map((book, index) => (
                  <tr key={book.id}>
                    <td>
                      {(currentPage - 1) * rowsPerPage + index + 1}
                    </td>

                    <td>
                      <div className="searchbook-book-info">
                        <div className="searchbook-book-icon">
                          <FiBookOpen />
                        </div>

                        <div>
                          <strong>{book.title}</strong>
                          <span>{book.publisher}</span>
                        </div>
                      </div>
                    </td>

                    <td>{book.bookNo}</td>
                    <td>{book.isbn}</td>
                    <td>{book.author}</td>
                    <td>
                      <span className="searchbook-subject">
                        {book.subject}
                      </span>
                    </td>
                    <td>{book.rackNo}</td>
                    <td>{book.quantity}</td>

                    <td>
                      <span className="searchbook-available">
                        {book.available}
                      </span>
                    </td>

                    <td>
                      <div className="searchbook-row-actions">
                        <button
                          type="button"
                          className="searchbook-edit-action"
                          title="Edit Book"
                          onClick={() => openEditModal(book)}
                        >
                          <FiEdit2 />
                        </button>

                        <button
                          type="button"
                          className="searchbook-delete-action"
                          title="Delete Book"
                          onClick={(event) =>
                            openDeletePopup(book, event)
                          }
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="10">
                    <div className="searchbook-empty-state">
                      <FiBookOpen />
                      <h4>No Books Found</h4>
                      <p>Try changing your search keyword.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="searchbook-pagination">
          <div className="searchbook-pagination-info">
            Showing <strong>{firstEntry}</strong> to{" "}
            <strong>{lastEntry}</strong> of{" "}
            <strong>{filteredBooks.length}</strong> entries
          </div>

          <div className="searchbook-pagination-controls">
            <select
              value={rowsPerPage}
              onChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              aria-label="Rows per page"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={15}>15</option>
              <option value={20}>20</option>
            </select>

            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              aria-label="Previous page"
            >
              <FiChevronLeft />
            </button>

            <span className="searchbook-page-number">
              {currentPage} / {totalPages}
            </span>

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              aria-label="Next page"
            >
              <FiChevronRight />
            </button>
          </div>
        </div>
      </div>

      {/* ADD / EDIT MODAL */}
      {showModal &&
        createPortal(
          <div
            className="searchbook-overlay"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) closeModal();
            }}
          >
            <div
              className="searchbook-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="searchbook-modal-title"
            >
              {/* MODAL HEADER */}
              <div className="searchbook-modal-header">
                <div className="searchbook-modal-heading">
                  <div className="searchbook-modal-icon">
                    {modalMode === "add" ? <FiPlus /> : <FiEdit2 />}
                  </div>

                  <div>
                    <h3 id="searchbook-modal-title">
                      {modalMode === "add" ? "Add New Book" : "Edit Book"}
                    </h3>

                    <p>
                      {modalMode === "add"
                        ? "Enter the book details below"
                        : "Update the selected book details"}
                    </p>
                  </div>
                </div>

                {/* IMPORTANT: X FIRST, ACTION BUTTON AFTER X */}
                <div className="searchbook-modal-header-actions">
                  <button
                    type="button"
                    className="searchbook-modal-close"
                    onClick={closeModal}
                    aria-label="Close popup"
                  >
                    <FiX />
                  </button>

                  <button
                    type="submit"
                    form="searchbook-book-form"
                    className="searchbook-modal-mobile-submit"
                  >
                    {modalMode === "add" ? <FiPlus /> : <FiEdit2 />}
                    {modalMode === "add" ? "ADD" : "EDIT"}
                  </button>
                </div>
              </div>

              {/* FORM */}
              <form
                id="searchbook-book-form"
                ref={formRef}
                className="searchbook-form"
                onSubmit={handleSubmit}
              >
                <div className="searchbook-modal-body">
                  <div className="searchbook-form-grid">

                    <div className="searchbook-form-group searchbook-full-width">
                      <label>
                        Book Title <span>*</span>
                      </label>

                      <input
                        type="text"
                        name="title"
                        placeholder="Enter book title"
                        value={formData.title}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="searchbook-form-group">
                      <label>
                        Book Number <span>*</span>
                      </label>

                      <input
                        type="text"
                        name="bookNo"
                        placeholder="Enter book number"
                        value={formData.bookNo}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="searchbook-form-group">
                      <label>ISBN Number</label>

                      <input
                        type="text"
                        name="isbn"
                        placeholder="Enter ISBN"
                        value={formData.isbn}
                        onChange={handleInputChange}
                      />
                    </div>

                    <div className="searchbook-form-group">
                      <label>
                        Author <span>*</span>
                      </label>

                      <input
                        type="text"
                        name="author"
                        placeholder="Enter author name"
                        value={formData.author}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="searchbook-form-group">
                      <label>Publisher</label>

                      <input
                        type="text"
                        name="publisher"
                        placeholder="Enter publisher"
                        value={formData.publisher}
                        onChange={handleInputChange}
                      />
                    </div>

                    <div className="searchbook-form-group">
                      <label>
                        Subject <span>*</span>
                      </label>

                      <input
                        type="text"
                        name="subject"
                        placeholder="Enter subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="searchbook-form-group">
                      <label>Rack Number</label>

                      <input
                        type="text"
                        name="rackNo"
                        placeholder="Enter rack number"
                        value={formData.rackNo}
                        onChange={handleInputChange}
                      />
                    </div>

                    <div className="searchbook-form-group">
                      <label>
                        Total Quantity <span>*</span>
                      </label>

                      <input
                        type="number"
                        name="quantity"
                        min="0"
                        placeholder="Enter total quantity"
                        value={formData.quantity}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="searchbook-form-group">
                      <label>
                        Available Books <span>*</span>
                      </label>

                      <input
                        type="number"
                        name="available"
                        min="0"
                        max={formData.quantity || undefined}
                        placeholder="Enter available books"
                        value={formData.available}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                  </div>
                </div>

                {/* DESKTOP FOOTER */}
                <div className="searchbook-modal-footer">
                  <button
                    type="button"
                    className="searchbook-cancel-btn"
                    onClick={closeModal}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="searchbook-submit-btn"
                  >
                    {modalMode === "add" ? <FiPlus /> : <FiEdit2 />}
                    {modalMode === "add" ? "Add Book" : "Update Book"}
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}

      {/* DELETE POPUP */}
      {deleteTarget &&
        createPortal(
          <div
            className="searchbook-delete-overlay"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) closeDeletePopup();
            }}
          >
            <div
              ref={deleteModalRef}
              className="searchbook-delete-modal"
              style={{
                top: `${deletePosition.top}px`,
                left: `${deletePosition.left}px`,
              }}
              role="dialog"
              aria-modal="true"
            >
              <div className="searchbook-delete-header">
                <div className="searchbook-delete-heading">
                  <div className="searchbook-delete-icon">
                    <FiAlertTriangle />
                  </div>

                  <div>
                    <h3>Delete Book</h3>
                    <p>Confirm your action</p>
                  </div>
                </div>

                <button
                  type="button"
                  className="searchbook-delete-close"
                  onClick={closeDeletePopup}
                  aria-label="Close delete popup"
                >
                  <FiX />
                </button>
              </div>

              <div className="searchbook-delete-body">
                <p>
                  Are you sure you want to delete{" "}
                  <strong>{deleteTarget.title}</strong>?
                </p>

                <span>This action cannot be undone.</span>
              </div>

              <div className="searchbook-delete-footer">
                <button
                  type="button"
                  className="searchbook-delete-cancel"
                  onClick={closeDeletePopup}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className="searchbook-delete-confirm"
                  onClick={confirmDelete}
                >
                  <FiTrash2 />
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

export default Searchbook;
