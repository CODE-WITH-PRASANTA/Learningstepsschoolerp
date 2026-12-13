
import React, { useMemo, useState } from "react";
import {
  Search,
  RotateCcw,
  Plus,
  X,
  ChevronLeft,
  ChevronRight,
  Download,
  BookOpen,
  Pencil,
  Trash2,
  FileSpreadsheet,
} from "lucide-react";
import "./Catalog.css";

const INITIAL_FORM = {
  bookName: "",
  author: "",
  isbn: "",
  catalogType: "",
  bookType: "",
  genre: "",
  publisher: "",
  year: "",
  edition: "",
  language: "",
  damageAmount: "",
  lostAmount: "",
  description: "",
};

const FIELDS = [
  { name: "bookName", label: "Book/Journal Name", required: true },
  { name: "author", label: "Author", required: true },
  { name: "isbn", label: "ISBN", required: true },
  {
    name: "catalogType",
    label: "Select Catalog Type",
    type: "select",
    required: true,
    options: ["Book", "Journal"],
  },
  {
    name: "bookType",
    label: "Select Book/Journal Type",
    type: "select",
    required: true,
    options: ["Reference Book", "Text Book", "Story Book", "Magazine", "Research Journal", "General"],
  },
  {
    name: "genre",
    label: "Select Genre",
    type: "select",
    required: true,
    options: ["Fiction", "Non-Fiction", "Science", "History", "Mathematics", "Literature", "Education", "Technology", "Other"],
  },
  { name: "publisher", label: "Publisher", required: true },
  { name: "year", label: "Year of Publication", required: true, type: "number" },
  { name: "edition", label: "Edition", required: true },
  { name: "language", label: "Language", required: true },
  { name: "damageAmount", label: "Damage Amount", required: true, type: "number" },
  { name: "lostAmount", label: "Lost Amount", required: true, type: "number" },
  { name: "description", label: "Description", type: "textarea" },
];

const Catalog = () => {
  const [catalogs, setCatalogs] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState(null);

  const [deleteId, setDeleteId] = useState(null);

  const filteredCatalogs = useMemo(() => {
    const term = appliedSearch.trim().toLowerCase();

    if (!term) return catalogs;

    return catalogs.filter((item) =>
      [item.bookName, item.author, item.isbn]
        .some((value) => String(value || "").toLowerCase().includes(term))
    );
  }, [catalogs, appliedSearch]);

  const totalPages = Math.max(1, Math.ceil(filteredCatalogs.length / pageSize));

  const paginatedCatalogs = filteredCatalogs.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const startCount = filteredCatalogs.length
    ? (currentPage - 1) * pageSize + 1
    : 0;

  const endCount = Math.min(currentPage * pageSize, filteredCatalogs.length);

  const handleSearch = (e) => {
    e?.preventDefault();
    setAppliedSearch(searchText);
    setCurrentPage(1);
  };

  const handleReset = () => {
    setSearchText("");
    setAppliedSearch("");
    setCurrentPage(1);
  };

  const openAddDrawer = () => {
    setFormData(INITIAL_FORM);
    setEditingId(null);
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setFormData(INITIAL_FORM);
    setEditingId(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newCatalog = {
      ...formData,
      id: editingId || Date.now(),
    };

    if (editingId) {
      setCatalogs((prev) =>
        prev.map((item) => item.id === editingId ? newCatalog : item)
      );
    } else {
      setCatalogs((prev) => [newCatalog, ...prev]);
    }

    closeDrawer();
    setAppliedSearch("");
    setSearchText("");
    setCurrentPage(1);
  };

  const handleEdit = (item) => {
    setFormData({ ...INITIAL_FORM, ...item });
    setEditingId(item.id);
    setDrawerOpen(true);
  };

  const handleDelete = () => {
    setCatalogs((prev) => prev.filter((item) => item.id !== deleteId));
    setDeleteId(null);
    setCurrentPage(1);
  };

  const downloadExcel = () => {
    const headers = [
      "Book/Journal Name",
      "Author",
      "ISBN",
      "Catalog Type",
      "Book/Journal Type",
      "Genre",
      "Publisher",
      "Year of Publication",
      "Edition",
      "Language",
      "Damage Amount",
      "Lost Amount",
      "Description",
    ];

    const keys = [
      "bookName",
      "author",
      "isbn",
      "catalogType",
      "bookType",
      "genre",
      "publisher",
      "year",
      "edition",
      "language",
      "damageAmount",
      "lostAmount",
      "description",
    ];

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const rows = catalogs.map((item) =>
      keys.map((key) => escapeCSV(item[key])).join(",")
    );

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows,
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "application/vnd.ms-excel;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Catalog_List.xls";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="catalog-page">
      {/* TOP SEARCH SECTION */}
      <div className="catalog-topbar">
        <form className="catalog-search-form" onSubmit={handleSearch}>
          <div className="catalog-search-field">
            <label htmlFor="catalog-search">
              Search By Name/Author <span>*</span>
            </label>
            <input
              id="catalog-search"
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder=""
            />
          </div>

          <button className="catalog-get-btn" type="submit">
            Get
          </button>

          <button
            className="catalog-reset-btn"
            type="button"
            onClick={handleReset}
          >
            <RotateCcw size={14} />
            Reset
          </button>
        </form>

        <div className="catalog-pagination-top">
          <select
            className="catalog-page-select"
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setCurrentPage(1);
            }}
            aria-label="Rows per page"
          >
            <option value={10}>10 Per Page</option>
            <option value={25}>25 Per Page</option>
            <option value={50}>50 Per Page</option>
            <option value={100}>100 Per Page</option>
          </select>

          <div className="catalog-pagination-controls">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              aria-label="Previous page"
            >
              <ChevronLeft size={19} />
            </button>

            <span>{startCount} - {endCount}</span>

            <button
              type="button"
              disabled={currentPage >= totalPages || filteredCatalogs.length === 0}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              aria-label="Next page"
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </div>
      </div>

      {/* ACTION BUTTONS */}
      <div className="catalog-actions">
        <button
          type="button"
          className="catalog-add-btn"
          onClick={openAddDrawer}
        >
          <Plus size={17} />
          Add New Catalog
        </button>

        <button
          type="button"
          className="catalog-excel-btn"
          onClick={downloadExcel}
        >
          <FileSpreadsheet size={17} />
          Excel Download
        </button>
      </div>

      {/* CATALOG DATA */}
      {paginatedCatalogs.length > 0 ? (
        <div className="catalog-table-wrapper">
          <table className="catalog-table">
            <thead>
              <tr>
                <th>Sl. No.</th>
                <th>Book/Journal Name</th>
                <th>Author</th>
                <th>ISBN</th>
                <th>Catalog Type</th>
                <th>Publisher</th>
                <th>Year</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {paginatedCatalogs.map((item, index) => (
                <tr key={item.id}>
                  <td>{(currentPage - 1) * pageSize + index + 1}</td>
                  <td className="catalog-book-name">{item.bookName}</td>
                  <td>{item.author}</td>
                  <td>{item.isbn}</td>
                  <td>{item.catalogType}</td>
                  <td>{item.publisher}</td>
                  <td>{item.year}</td>
                  <td>
                    <div className="catalog-row-actions">
                      <button
                        type="button"
                        title="Edit"
                        onClick={() => handleEdit(item)}
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        type="button"
                        title="Delete"
                        onClick={() => setDeleteId(item.id)}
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
      ) : (
        <div className="catalog-empty">
          <div className="catalog-empty-icon">
            <BookOpen size={34} strokeWidth={1.5} />
          </div>

          <h3>
            {appliedSearch.trim() ? "No Result Found" : "No Catalog Found"}
          </h3>

          {appliedSearch.trim() && (
            <p>No catalog matches your search. Try another name or author.</p>
          )}
        </div>
      )}

      {/* ADD / EDIT DRAWER */}
      {drawerOpen && (
        <div
          className="catalog-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeDrawer();
          }}
        >
          <form
            className="catalog-drawer"
            onSubmit={handleSubmit}
          >
            <div className="catalog-drawer-header">
              <h2>{editingId ? "Edit Catalog" : "Add New Catalog"}</h2>

              <div className="catalog-mobile-header-actions">
                <button
                  type="submit"
                  className="catalog-mobile-add"
                >
                  {editingId ? "Update" : "Add"}
                </button>

                <button
                  type="button"
                  className="catalog-close-btn"
                  onClick={closeDrawer}
                  aria-label="Close popup"
                >
                  <X size={23} />
                </button>
              </div>
            </div>

            <div className="catalog-drawer-body">
              <div className="catalog-form-grid">
                {FIELDS.map((field) => (
                  <div
                    className={`catalog-form-group ${
                      field.type === "textarea" ? "catalog-full-width" : ""
                    }`}
                    key={field.name}
                  >
                    {field.type === "textarea" ? (
                      <>
                        <label htmlFor={field.name}>
                          {field.label}
                        </label>
                        <textarea
                          id={field.name}
                          name={field.name}
                          value={formData[field.name]}
                          onChange={handleChange}
                          rows={3}
                          placeholder="Enter description"
                        />
                      </>
                    ) : field.type === "select" ? (
                      <div className="catalog-select-wrap">
                        <select
                          id={field.name}
                          name={field.name}
                          value={formData[field.name]}
                          onChange={handleChange}
                          required={field.required}
                        >
                          <option value="" disabled>
                            {field.label}{field.required ? " *" : ""}
                          </option>

                          {field.options.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        <span className="catalog-select-arrow">
                          <ChevronRight size={16} />
                        </span>
                      </div>
                    ) : (
                      <input
                        id={field.name}
                        name={field.name}
                        type={field.type || "text"}
                        value={formData[field.name]}
                        onChange={handleChange}
                        placeholder={`${field.label}${field.required ? " *" : ""}`}
                        required={field.required}
                        min={field.type === "number" ? "0" : undefined}
                        max={field.name === "year" ? new Date().getFullYear() : undefined}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="catalog-drawer-footer">
              <button
                type="button"
                className="catalog-cancel-btn"
                onClick={closeDrawer}
              >
                Cancel
              </button>

              <button type="submit" className="catalog-submit-btn">
                {editingId ? "Update" : "Add"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* DELETE CONFIRMATION */}
      {deleteId !== null && (
        <div
          className="catalog-delete-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setDeleteId(null);
          }}
        >
          <div className="catalog-delete-modal">
            <button
              className="catalog-delete-close"
              type="button"
              onClick={() => setDeleteId(null)}
              aria-label="Close"
            >
              <X size={20} />
            </button>

            <div className="catalog-delete-icon">
              <Trash2 size={25} />
            </div>

            <h3>Delete Catalog?</h3>
            <p>Are you sure you want to delete this catalog?</p>

            <div className="catalog-delete-actions">
              <button
                type="button"
                onClick={() => setDeleteId(null)}
              >
                Cancel
              </button>

              <button type="button" onClick={handleDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Catalog;
