
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  Plus,
  X,
  Search,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Trash2,
  Pencil,
  FileSpreadsheet,
  Upload,
  Download,
  BookOpen,
  PlusCircle,
  FileText,
  CalendarDays,
  AlertCircle,
} from "lucide-react";
import * as XLSX from "xlsx";
import "./Stockentry.css";

const BOOK_OPTIONS = [
  "Mathematics - Class 1",
  "English - Class 1",
  "Science - Class 5",
  "English Grammar",
  "Computer Fundamentals",
  "Social Science",
  "Physics - Class 10",
  "Chemistry - Class 10",
  "Biology - Class 10",
  "Hindi - Class 5",
];

const VENDOR_OPTIONS = [
  "Default",
  "ABC Book Suppliers",
  "Odisha Book House",
  "National Publishers",
  "Modern Book Depot",
];

const today = () => new Date().toISOString().split("T")[0];

const createEmptyItem = () => ({
  id: Date.now() + Math.random(),
  book: "",
  quantity: "",
  price: "",
});

const createEmptyForm = () => ({
  vendor: "Default",
  items: [createEmptyItem()],
  invoiceEnabled: false,
  invoiceNumber: "",
  invoiceDate: today(),
  invoiceAmount: "",
});

const formatCurrency = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const getEntryTotal = (items = []) =>
  items.reduce(
    (sum, item) =>
      sum + Number(item.quantity || 0) * Number(item.price || 0),
    0
  );

const getTotalQuantity = (items = []) =>
  items.reduce((sum, item) => sum + Number(item.quantity || 0), 0);

const Stockentry = () => {
  const [entries, setEntries] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);
  const [form, setForm] = useState(createEmptyForm);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [bulkOpen, setBulkOpen] = useState(false);
  const [bulkMessage, setBulkMessage] = useState("");

  const fileInputRef = useRef(null);

  const popupOpen = drawerOpen || Boolean(deleteTarget) || bulkOpen;

  // Prevent background scrolling while a popup is open.
  useEffect(() => {
    if (!popupOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [popupOpen]);

  const filteredEntries = useMemo(() => {
    const query = appliedSearch.trim().toLowerCase();

    if (!query) return entries;

    return entries.filter((entry) => {
      const itemNames = entry.items
        .map((item) => item.book)
        .join(" ")
        .toLowerCase();

      return (
        entry.vendor.toLowerCase().includes(query) ||
        itemNames.includes(query) ||
        String(entry.invoiceNumber || "").toLowerCase().includes(query) ||
        String(entry.id).includes(query)
      );
    });
  }, [entries, appliedSearch]);

  const totalPages = Math.max(1, Math.ceil(filteredEntries.length / pageSize));

  const paginatedEntries = filteredEntries.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  useEffect(() => {
    setCurrentPage((page) => Math.min(page, totalPages));
  }, [totalPages]);

  const openAddDrawer = () => {
    setEditingEntry(null);
    setForm(createEmptyForm());
    setDrawerOpen(true);
  };

  const openEditDrawer = (entry) => {
    setEditingEntry(entry);

    setForm({
      vendor: entry.vendor,
      items: entry.items.map((item) => ({
        ...item,
        id: Date.now() + Math.random(),
      })),
      invoiceEnabled: Boolean(entry.invoiceNumber || entry.invoiceDate),
      invoiceNumber: entry.invoiceNumber || "",
      invoiceDate: entry.invoiceDate || today(),
      invoiceAmount: entry.invoiceAmount || "",
    });

    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setEditingEntry(null);
    setForm(createEmptyForm());
  };

  const updateForm = (key, value) => {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const updateItem = (itemId, key, value) => {
    setForm((previous) => ({
      ...previous,
      items: previous.items.map((item) =>
        item.id === itemId ? { ...item, [key]: value } : item
      ),
    }));
  };

  const addMoreItem = () => {
    setForm((previous) => ({
      ...previous,
      items: [...previous.items, createEmptyItem()],
    }));
  };

  const removeItem = (itemId) => {
    setForm((previous) => ({
      ...previous,
      items:
        previous.items.length > 1
          ? previous.items.filter((item) => item.id !== itemId)
          : previous.items,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validItems = form.items.filter(
      (item) =>
        item.book &&
        Number(item.quantity) > 0 &&
        Number(item.price) >= 0 &&
        item.quantity !== "" &&
        item.price !== ""
    );

    if (!form.vendor) {
      alert("Please select a vendor.");
      return;
    }

    if (!validItems.length) {
      alert("Please add at least one book with valid quantity and price.");
      return;
    }

    const entryData = {
      id: editingEntry ? editingEntry.id : Date.now(),
      vendor: form.vendor,
      items: validItems,
      invoiceNumber: form.invoiceEnabled ? form.invoiceNumber : "",
      invoiceDate: form.invoiceEnabled ? form.invoiceDate : "",
      invoiceAmount: form.invoiceEnabled ? form.invoiceAmount : "",
      date: editingEntry ? editingEntry.date : today(),
    };

    if (editingEntry) {
      setEntries((previous) =>
        previous.map((entry) =>
          entry.id === editingEntry.id ? entryData : entry
        )
      );
    } else {
      setEntries((previous) => [entryData, ...previous]);
    }

    setCurrentPage(1);
    closeDrawer();
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;

    setEntries((previous) =>
      previous.filter((entry) => entry.id !== deleteTarget.id)
    );

    setDeleteTarget(null);
  };

  const handleSearch = (event) => {
    event.preventDefault();
    setAppliedSearch(searchText.trim());
    setCurrentPage(1);
  };

  const handleReset = () => {
    setSearchText("");
    setAppliedSearch("");
    setCurrentPage(1);
  };

  // Excel template download.
  const downloadExcelTemplate = () => {
    const templateData = [
      {
        Vendor: "ABC Book Suppliers",
        Book: "Mathematics - Class 1",
        Quantity: 20,
        Price: 150,
        "Invoice Number": "INV-001",
        "Invoice Date": today(),
      },
      {
        Vendor: "ABC Book Suppliers",
        Book: "English - Class 1",
        Quantity: 15,
        Price: 120,
        "Invoice Number": "INV-001",
        "Invoice Date": today(),
      },
    ];

    const worksheet = XLSX.utils.json_to_sheet(templateData);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Stock Entry");

    XLSX.writeFile(workbook, "Stock_Entry_Template.xlsx");
  };

  // Bulk Excel upload.
  const handleBulkUpload = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    try {
      const buffer = await file.arrayBuffer();
      const workbook = XLSX.read(buffer, { type: "array" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];

      const rows = XLSX.utils.sheet_to_json(sheet, {
        defval: "",
        raw: false,
      });

      if (!rows.length) {
        setBulkMessage("The selected file contains no records.");
        event.target.value = "";
        return;
      }

      const groups = {};

      rows.forEach((row) => {
        const vendor = String(row.Vendor || row.vendor || "Default").trim();
        const book = String(row.Book || row.book || "").trim();

        const quantity = Number(row.Quantity || row.quantity || 0);
        const price = Number(row.Price || row.price || 0);

        if (!book || quantity <= 0 || price < 0) return;

        const invoiceNumber = String(
          row["Invoice Number"] || row.invoiceNumber || ""
        ).trim();

        const invoiceDate = String(
          row["Invoice Date"] || row.invoiceDate || today()
        ).trim();

        const key = `${vendor}_${invoiceNumber}_${invoiceDate}`;

        if (!groups[key]) {
          groups[key] = {
            id: Date.now() + Math.random(),
            vendor,
            items: [],
            invoiceNumber,
            invoiceDate,
            invoiceAmount: "",
            date: today(),
          };
        }

        groups[key].items.push({
          ...createEmptyItem(),
          book,
          quantity: String(quantity),
          price: String(price),
        });
      });

      const importedEntries = Object.values(groups);

      if (!importedEntries.length) {
        setBulkMessage(
          "No valid records found. Please check the Excel template and try again."
        );
        event.target.value = "";
        return;
      }

      setEntries((previous) => [...importedEntries, ...previous]);
      setAppliedSearch("");
      setSearchText("");
      setCurrentPage(1);

      setBulkMessage(
        `${importedEntries.length} stock entr${
          importedEntries.length === 1 ? "y" : "ies"
        } imported successfully.`
      );

      event.target.value = "";
    } catch (error) {
      setBulkMessage(
        "Unable to read this file. Please upload a valid Excel file."
      );
      event.target.value = "";
    }
  };

  const openBulkPopup = () => {
    setBulkMessage("");
    setBulkOpen(true);
  };

  const closeBulkPopup = () => {
    setBulkOpen(false);
    setBulkMessage("");
  };

  const startFileUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="stock-entry-page">
      {/* PAGE HEADER */}

      <div className="stock-entry-page-header">
       

        <div className="stock-entry-header-actions">
          <button
            type="button"
            className="stock-entry-bulk-btn"
            onClick={openBulkPopup}
          >
            <Plus size={17} />
            Bulk Entry
          </button>

          <button
            type="button"
            className="stock-entry-add-btn"
            onClick={openAddDrawer}
          >
            <Plus size={17} />
            Add Stock Entry
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}

      <div className="stock-entry-content">
        {/* SEARCH AND PAGINATION */}

        <div className="stock-entry-toolbar">
          <form
            className="stock-entry-search-form"
            onSubmit={handleSearch}
          >
            <div className="stock-entry-search-field">
              <input
                type="text"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder="Search By Vendor / Book Name"
                aria-label="Search stock entries"
              />
            </div>

            <button type="submit" className="stock-entry-get-btn">
              Get
            </button>

            <button
              type="button"
              className="stock-entry-reset-btn"
              onClick={handleReset}
            >
              <RotateCcw size={14} />
              Reset
            </button>
          </form>

          <div className="stock-entry-pagination">
            <select
              value={pageSize}
              onChange={(event) => {
                setPageSize(Number(event.target.value));
                setCurrentPage(1);
              }}
              aria-label="Records per page"
            >
              <option value={10}>10 Per Page</option>
              <option value={25}>25 Per Page</option>
              <option value={50}>50 Per Page</option>
              <option value={100}>100 Per Page</option>
            </select>

            <button
              type="button"
              aria-label="Previous page"
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
            >
              <ChevronLeft size={19} />
            </button>

            <span className="stock-entry-page-count">
              {filteredEntries.length === 0
                ? "1 - 0"
                : `${(currentPage - 1) * pageSize + 1} - ${Math.min(
                    currentPage * pageSize,
                    filteredEntries.length
                  )}`}
            </span>

            <button
              type="button"
              aria-label="Next page"
              disabled={currentPage >= totalPages}
              onClick={() =>
                setCurrentPage((page) => Math.min(totalPages, page + 1))
              }
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </div>

        {/* TABLE OR EMPTY STATE */}

        {paginatedEntries.length > 0 ? (
          <div className="stock-entry-table-wrapper">
            <table className="stock-entry-table">
              <thead>
                <tr>
                  <th>S. NO.</th>
                  <th>ENTRY DATE</th>
                  <th>VENDOR</th>
                  <th>BOOK DETAILS</th>
                  <th>QUANTITY</th>
                  <th>INVOICE NO.</th>
                  <th>TOTAL AMOUNT</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {paginatedEntries.map((entry, index) => (
                  <tr key={entry.id}>
                    <td>{(currentPage - 1) * pageSize + index + 1}</td>

                    <td>{entry.date}</td>

                    <td className="stock-entry-vendor-name">
                      {entry.vendor}
                    </td>

                    <td>
                      <div className="stock-entry-book-details">
                        {entry.items.map((item, itemIndex) => (
                          <span key={item.id || itemIndex}>
                            {item.book}
                            {itemIndex !== entry.items.length - 1 && ", "}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td>{getTotalQuantity(entry.items)}</td>

                    <td>{entry.invoiceNumber || "—"}</td>

                    <td className="stock-entry-amount">
                      {formatCurrency(getEntryTotal(entry.items))}
                    </td>

                    <td>
                      <div className="stock-entry-row-actions">
                        <button
                          type="button"
                          className="stock-entry-edit-icon"
                          title="Edit"
                          aria-label="Edit stock entry"
                          onClick={() => openEditDrawer(entry)}
                        >
                          <Pencil size={15} />
                        </button>

                        <button
                          type="button"
                          className="stock-entry-delete-icon"
                          title="Delete"
                          aria-label="Delete stock entry"
                          onClick={() => setDeleteTarget(entry)}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="stock-entry-empty">
            <h3>
              {appliedSearch
                ? "No Result Found"
                : "No Purchase Entry Found"}
            </h3>
          </div>
        )}
      </div>

      {/* HIDDEN EXCEL INPUT */}

      <input
        ref={fileInputRef}
        type="file"
        accept=".xlsx,.xls,.csv"
        className="stock-entry-hidden-file"
        onChange={handleBulkUpload}
      />

      {/* ADD / EDIT DRAWER */}

      {drawerOpen && (
        <div
          className="stock-entry-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDrawer();
          }}
        >
          <section
            className="stock-entry-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="stock-entry-drawer-title"
          >
            <div className="stock-entry-drawer-header">
              <h2 id="stock-entry-drawer-title">
                {editingEntry ? "Edit Stock Entry" : "Add Stock Entry"}
              </h2>

              <div className="stock-entry-drawer-header-actions">
                {/* MOBILE ADD / UPDATE BUTTON */}

                <button
                  type="submit"
                  form="stock-entry-form"
                  className="stock-entry-mobile-submit"
                >
                  {editingEntry ? "Update" : "Add"}
                </button>

                <button
                  type="button"
                  className="stock-entry-close-btn"
                  aria-label="Close"
                  onClick={closeDrawer}
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <form
              id="stock-entry-form"
              className="stock-entry-form"
              onSubmit={handleSubmit}
            >
              <div className="stock-entry-drawer-body">
                {/* VENDOR */}

                <div className="stock-entry-vendor-field">
                  <label>
                    Select Book Vendor <span>*</span>
                  </label>

                  <div className="stock-entry-select-wrap">
                    <select
                      value={form.vendor}
                      onChange={(event) =>
                        updateForm("vendor", event.target.value)
                      }
                      required
                    >
                      <option value="">Select Vendor</option>
                      {VENDOR_OPTIONS.map((vendor) => (
                        <option value={vendor} key={vendor}>
                          {vendor}
                        </option>
                      ))}
                    </select>

                    <ChevronDown size={17} />
                  </div>
                </div>

                {/* BOOK ENTRY TABLE */}

                <div className="stock-entry-items-section">
                  <div className="stock-entry-items-heading">
                    <div>BOOK</div>
                    <div>QUANTITY</div>
                    <div>PRICE</div>
                    <div>ACTION</div>
                  </div>

                  {form.items.map((item) => (
                    <div className="stock-entry-item-row" key={item.id}>
                      <div className="stock-entry-book-select">
                        <select
                          value={item.book}
                          onChange={(event) =>
                            updateItem(item.id, "book", event.target.value)
                          }
                          required
                        >
                          <option value="">Select Book</option>

                          {BOOK_OPTIONS.map((book) => (
                            <option value={book} key={book}>
                              {book}
                            </option>
                          ))}
                        </select>

                        <ChevronDown size={15} />
                      </div>

                      <input
                        type="number"
                        min="1"
                        step="1"
                        placeholder="Quantity"
                        value={item.quantity}
                        onChange={(event) =>
                          updateItem(item.id, "quantity", event.target.value)
                        }
                        required
                      />

                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="Price"
                        value={item.price}
                        onChange={(event) =>
                          updateItem(item.id, "price", event.target.value)
                        }
                        required
                      />

                      <button
                        type="button"
                        className="stock-entry-remove-item"
                        aria-label="Remove book"
                        title="Remove book"
                        onClick={() => removeItem(item.id)}
                        disabled={form.items.length === 1}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>

                {/* ADD MORE */}

                <button
                  type="button"
                  className="stock-entry-add-more"
                  onClick={addMoreItem}
                >
                  <Plus size={17} />
                  Add More
                </button>

                {/* INVOICE DETAILS */}

                <div className="stock-entry-invoice-toggle">
                  <label>
                    <input
                      type="checkbox"
                      checked={form.invoiceEnabled}
                      onChange={(event) =>
                        updateForm("invoiceEnabled", event.target.checked)
                      }
                    />
                    <span>Invoice Details (Optional)</span>
                  </label>
                </div>

                {form.invoiceEnabled && (
                  <div className="stock-entry-invoice-fields">
                    <div className="stock-entry-invoice-field">
                      <label>Invoice Number</label>
                      <input
                        type="text"
                        placeholder="Enter Invoice Number"
                        value={form.invoiceNumber}
                        onChange={(event) =>
                          updateForm("invoiceNumber", event.target.value)
                        }
                      />
                    </div>

                    <div className="stock-entry-invoice-field">
                      <label>Invoice Date</label>
                      <input
                        type="date"
                        value={form.invoiceDate}
                        onChange={(event) =>
                          updateForm("invoiceDate", event.target.value)
                        }
                      />
                    </div>

                    <div className="stock-entry-invoice-field stock-entry-invoice-full">
                      <label>Invoice Amount</label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="Enter Invoice Amount"
                        value={form.invoiceAmount}
                        onChange={(event) =>
                          updateForm("invoiceAmount", event.target.value)
                        }
                      />
                    </div>
                  </div>
                )}

                {/* TOTAL */}

                <div className="stock-entry-total-preview">
                  <span>Total Quantity</span>
                  <strong>{getTotalQuantity(form.items)}</strong>

                  <span>Total Amount</span>
                  <strong>{formatCurrency(getEntryTotal(form.items))}</strong>
                </div>
              </div>

              {/* DESKTOP FOOTER */}

              <div className="stock-entry-drawer-footer">
                <button
                  type="button"
                  className="stock-entry-cancel-btn"
                  onClick={closeDrawer}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="stock-entry-submit-btn"
                >
                  {editingEntry ? "Update" : "Add"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {/* BULK ENTRY ALERT */}

      {bulkOpen && (
        <div
          className="stock-entry-overlay stock-entry-bulk-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeBulkPopup();
          }}
        >
          <section
            className="stock-entry-bulk-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="stock-entry-bulk-title"
          >
            <div className="stock-entry-bulk-header">
              <div className="stock-entry-bulk-title">
                <span className="stock-entry-bulk-icon">
                  <FileSpreadsheet size={20} />
                </span>
                <h3 id="stock-entry-bulk-title">Bulk Stock Entry</h3>
              </div>

              <button
                type="button"
                className="stock-entry-close-btn"
                onClick={closeBulkPopup}
                aria-label="Close"
              >
                <X size={19} />
              </button>
            </div>

            <div className="stock-entry-bulk-body">
              <div className="stock-entry-bulk-info-icon">
                <AlertCircle size={24} />
              </div>

              <h4>Import Stock Entries</h4>

              <p>
                Download the Excel template, fill in your stock details and
                upload the completed file.
              </p>

              <div className="stock-entry-bulk-actions">
                <button
                  type="button"
                  className="stock-entry-download-btn"
                  onClick={downloadExcelTemplate}
                >
                  <Download size={17} />
                  Excel
                </button>

                <button
                  type="button"
                  className="stock-entry-upload-btn"
                  onClick={startFileUpload}
                >
                  <Upload size={17} />
                  Upload File
                </button>
              </div>

              {bulkMessage && (
                <div className="stock-entry-bulk-message">
                  {bulkMessage}
                </div>
              )}

              <p className="stock-entry-file-note">
                Supported files: .xlsx, .xls and .csv
              </p>
            </div>

            <div className="stock-entry-bulk-footer">
              <button
                type="button"
                className="stock-entry-cancel-btn"
                onClick={closeBulkPopup}
              >
                Close
              </button>
            </div>
          </section>
        </div>
      )}

      {/* DELETE CONFIRMATION */}

      {deleteTarget && (
        <div
          className="stock-entry-overlay stock-entry-delete-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDeleteTarget(null);
          }}
        >
          <section
            className="stock-entry-delete-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="stock-entry-delete-title"
          >
            <div className="stock-entry-delete-header">
              <h3 id="stock-entry-delete-title">Delete Stock Entry</h3>

              <div className="stock-entry-delete-header-actions">
                <button
                  type="button"
                  className="stock-entry-mobile-delete"
                  onClick={confirmDelete}
                >
                  Delete
                </button>

                <button
                  type="button"
                  className="stock-entry-close-btn"
                  onClick={() => setDeleteTarget(null)}
                  aria-label="Close"
                >
                  <X size={19} />
                </button>
              </div>
            </div>

            <div className="stock-entry-delete-body">
              <div className="stock-entry-delete-icon">
                <Trash2 size={24} />
              </div>

              <h4>Are you sure?</h4>

              <p>
                Do you really want to delete the stock entry for{" "}
                <strong>{deleteTarget.vendor}</strong>? This action cannot be
                undone.
              </p>
            </div>

            <div className="stock-entry-delete-footer">
              <button
                type="button"
                className="stock-entry-cancel-btn"
                onClick={() => setDeleteTarget(null)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="stock-entry-confirm-delete"
                onClick={confirmDelete}
              >
                <Trash2 size={15} />
                Delete
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

export default Stockentry;
