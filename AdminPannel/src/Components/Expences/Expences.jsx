
import React, { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  FileSpreadsheet,
  Printer,
  ReceiptText,
  AlertTriangle,
  CheckCircle2,
  FolderOpen,
} from "lucide-react";
import "./Expences.css";

const INITIAL_EXPENSES = [
  {
    id: 1,
    name: "Electricity Bill",
    description: "Monthly electricity charges",
    createdAt: "19-02-2025",
  },
  {
    id: 2,
    name: "School Maintenance",
    description: "Building and classroom maintenance",
    createdAt: "19-02-2025",
  },
  {
    id: 3,
    name: "Stationery",
    description: "Office and classroom stationery",
    createdAt: "20-02-2025",
  },
  {
    id: 4,
    name: "Transportation",
    description: "School bus fuel and maintenance",
    createdAt: "21-02-2025",
  },
  {
    id: 5,
    name: "Staff Salary",
    description: "Monthly staff salary expenses",
    createdAt: "22-02-2025",
  },
];

const EMPTY_FORM = {
  name: "",
  description: "",
};

const csvEscape = (value) =>
  `"${String(value ?? "").replace(/"/g, '""')}"`;

export default function Expences() {
  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);
  const [searchText, setSearchText] = useState("");
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  const filteredExpenses = useMemo(() => {
    const query = searchText.trim().toLowerCase();

    if (!query) return expenses;

    return expenses.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
    );
  }, [expenses, searchText]);

  const showToast = (message) => setToast(message);

  const openAdd = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM });
    setError("");
    setDrawerOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      description: item.description || "",
    });
    setError("");
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const expenseName = form.name.trim();

    if (!expenseName) {
      setError("Please enter an expense type name.");
      return;
    }

    const duplicate = expenses.some(
      (item) =>
        item.name.toLowerCase() === expenseName.toLowerCase() &&
        item.id !== editingId
    );

    if (duplicate) {
      setError("This expense type already exists.");
      return;
    }

    if (editingId !== null) {
      setExpenses((previous) =>
        previous.map((item) =>
          item.id === editingId
            ? {
                ...item,
                name: expenseName,
                description: form.description.trim(),
              }
            : item
        )
      );

      showToast("Expense type updated successfully.");
    } else {
      const today = new Date();
      const createdAt = [
        String(today.getDate()).padStart(2, "0"),
        String(today.getMonth() + 1).padStart(2, "0"),
        today.getFullYear(),
      ].join("-");

      setExpenses((previous) => [
        ...previous,
        {
          id: Date.now(),
          name: expenseName,
          description: form.description.trim(),
          createdAt,
        },
      ]);

      showToast("Expense type added successfully.");
    }

    setDrawerOpen(false);
    setSearchText("");
    setError("");
  };

  const confirmDelete = () => {
    if (!deleteItem) return;

    setExpenses((previous) =>
      previous.filter((item) => item.id !== deleteItem.id)
    );

    setDeleteItem(null);
    showToast("Expense type deleted successfully.");
  };

  const exportExcel = () => {
    if (filteredExpenses.length === 0) {
      showToast("There are no expense records to export.");
      return;
    }

    const headers = ["S. No.", "Expense Type", "Description", "Created At"];

    const rows = filteredExpenses.map((item, index) => [
      index + 1,
      item.name,
      item.description || "-",
      item.createdAt,
    ]);

    const csv = [
      headers.map(csvEscape).join(","),
      ...rows.map((row) => row.map(csvEscape).join(",")),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "expense-types.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  const printExpenses = () => {
    if (filteredExpenses.length === 0) {
      showToast("There are no expense records to print.");
      return;
    }

    window.print();
  };

  return (
    <div className="exp-page">
      <div className="exp-header">
        <div className="exp-header__title">
          <div className="exp-header__icon">
            <ReceiptText size={23} />
          </div>

          <div>
            <h2>Expense Type</h2>
            <p>Manage and organize your school expense categories</p>
          </div>
        </div>

        <div className="exp-header__actions">
          <button
            type="button"
            className="exp-btn exp-btn--excel"
            onClick={exportExcel}
          >
            <FileSpreadsheet size={17} />
            Excel
          </button>

          <button
            type="button"
            className="exp-btn exp-btn--print"
            onClick={printExpenses}
          >
            <Printer size={17} />
            Print
          </button>

          <button
            type="button"
            className="exp-btn exp-btn--primary"
            onClick={openAdd}
          >
            <Plus size={18} />
            Add Expense
          </button>
        </div>
      </div>

      <section className="exp-content">
        <div className="exp-toolbar">
          <div className="exp-search">
            <Search size={17} />

            <input
              type="text"
              placeholder="Search Expense Type"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              aria-label="Search expense type"
            />

            {searchText && (
              <button
                type="button"
                className="exp-search__clear"
                onClick={() => setSearchText("")}
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <span className="exp-record-count">
            Showing <strong>{filteredExpenses.length}</strong> of{" "}
            <strong>{expenses.length}</strong> records
          </span>
        </div>

        {filteredExpenses.length > 0 ? (
          <>
            <div className="exp-table-wrap">
              <table className="exp-table">
                <thead>
                  <tr>
                    <th>S. NO.</th>
                    <th>EXPENSE TYPE</th>
                    <th>DESCRIPTION</th>
                    <th>CREATED AT</th>
                    <th>ACTION</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredExpenses.map((item, index) => (
                    <tr key={item.id}>
                      <td data-label="S. No.">{index + 1}</td>

                      <td data-label="Expense Type">
                        <span className="exp-name">{item.name}</span>
                      </td>

                      <td data-label="Description">
                        {item.description || "-"}
                      </td>

                      <td data-label="Created At">{item.createdAt}</td>

                      <td data-label="Action">
                        <div className="exp-row-actions">
                          <button
                            type="button"
                            className="exp-icon-btn exp-icon-btn--edit"
                            onClick={() => openEdit(item)}
                            title="Edit expense type"
                            aria-label={`Edit ${item.name}`}
                          >
                            <Pencil size={15} />
                          </button>

                          <button
                            type="button"
                            className="exp-icon-btn exp-icon-btn--delete"
                            onClick={() => setDeleteItem(item)}
                            title="Delete expense type"
                            aria-label={`Delete ${item.name}`}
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

            <div className="exp-mobile-list">
              {filteredExpenses.map((item, index) => (
                <article className="exp-mobile-card" key={item.id}>
                  <div className="exp-mobile-card__top">
                    <div>
                      <span className="exp-mobile-card__number">
                        EXPENSE TYPE {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3>{item.name}</h3>
                    </div>

                    <div className="exp-row-actions">
                      <button
                        type="button"
                        className="exp-icon-btn exp-icon-btn--edit"
                        onClick={() => openEdit(item)}
                        aria-label={`Edit ${item.name}`}
                      >
                        <Pencil size={15} />
                      </button>

                      <button
                        type="button"
                        className="exp-icon-btn exp-icon-btn--delete"
                        onClick={() => setDeleteItem(item)}
                        aria-label={`Delete ${item.name}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>

                  <div className="exp-mobile-card__details">
                    <div>
                      <span>Description</span>
                      <strong>{item.description || "-"}</strong>
                    </div>

                    <div>
                      <span>Created At</span>
                      <strong>{item.createdAt}</strong>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        ) : (
          <div className="exp-empty">
            <div className="exp-empty__icon">
              <FolderOpen size={31} strokeWidth={1.6} />
            </div>

            <h3>
              {searchText
                ? "No Matching Expense Type Found"
                : "No Expense Type Found"}
            </h3>

            <p>
              {searchText
                ? "Try another search or clear your search."
                : "There are no expense types available. Add a new expense type to get started."}
            </p>

            {!searchText && (
              <button
                type="button"
                className="exp-empty__add"
                onClick={openAdd}
              >
                <Plus size={16} />
                Add First Expense
              </button>
            )}
          </div>
        )}

        {expenses.length > 0 && (
          <div className="exp-footer">
            <span>
              Total expense types: <strong>{filteredExpenses.length}</strong>
            </span>
            <span>Expense Management</span>
          </div>
        )}
      </section>

      {drawerOpen && (
        <div className="exp-drawer-layer">
          <button
            type="button"
            className="exp-backdrop"
            onClick={closeDrawer}
            aria-label="Close expense form"
          />

          <aside className="exp-drawer" role="dialog" aria-modal="true">
            <div className="exp-drawer__header">
              <div>
                <span className="exp-drawer__eyebrow">
                  ACCOUNT MANAGEMENT
                </span>

                <h2>{editingId ? "Edit Expense Type" : "Add Expense Type"}</h2>

                <p>
                  {editingId
                    ? "Update the expense category details."
                    : "Create a new expense category for your school."}
                </p>
              </div>

              <button
                type="button"
                className="exp-drawer__close"
                onClick={closeDrawer}
                aria-label="Close"
              >
                <X size={21} />
              </button>
            </div>

            <form className="exp-form" onSubmit={handleSubmit}>
              <div className="exp-form__body">
                <div className="exp-form-section__title">
                  <span className="exp-form-section__icon">
                    <FolderOpen size={18} />
                  </span>

                  <div>
                    <h3>Expense Information</h3>
                    <p>Enter the details of your expense type.</p>
                  </div>
                </div>

                <div className="exp-field">
                  <label htmlFor="expense-name">
                    Expense Type Name <span>*</span>
                  </label>

                  <input
                    id="expense-name"
                    type="text"
                    maxLength={60}
                    placeholder="Enter expense type name"
                    value={form.name}
                    onChange={(event) => {
                      setForm((previous) => ({
                        ...previous,
                        name: event.target.value,
                      }));
                      setError("");
                    }}
                    required
                  />

                  <small className="exp-field__hint">
                    Example: Electricity Bill, School Maintenance, Stationery
                  </small>
                </div>

                <div className="exp-field">
                  <label htmlFor="expense-description">
                    Description <span className="exp-optional">(Optional)</span>
                  </label>

                  <textarea
                    id="expense-description"
                    rows="4"
                    maxLength={150}
                    placeholder="Enter a short description"
                    value={form.description}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        description: event.target.value,
                      }))
                    }
                  />

                  <div className="exp-character-count">
                    {form.description.length}/150 characters
                  </div>
                </div>

                {error && (
                  <div className="exp-form-error">
                    <AlertTriangle size={16} />
                    {error}
                  </div>
                )}
              </div>

              <div className="exp-drawer__footer">
                <button
                  type="button"
                  className="exp-btn exp-btn--cancel"
                  onClick={closeDrawer}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="exp-btn exp-btn--primary exp-submit"
                >
                  <CheckCircle2 size={17} />
                  {editingId ? "Update Expense" : "Add Expense"}
                </button>
              </div>
            </form>
          </aside>
        </div>
      )}

      {deleteItem && (
        <div className="exp-delete-layer">
          <button
            type="button"
            className="exp-delete-backdrop"
            onClick={() => setDeleteItem(null)}
            aria-label="Close delete confirmation"
          />

          <div
            className="exp-delete-modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="exp-delete-title"
          >
            <button
              type="button"
              className="exp-delete-modal__close"
              onClick={() => setDeleteItem(null)}
              aria-label="Close"
            >
              <X size={19} />
            </button>

            <div className="exp-delete-modal__icon">
              <Trash2 size={23} />
            </div>

            <h3 id="exp-delete-title">Delete Expense Type?</h3>

            <p>
              Are you sure you want to delete{" "}
              <strong>{deleteItem.name}</strong>? This action cannot be undone.
            </p>

            <div className="exp-delete-modal__actions">
              <button
                type="button"
                className="exp-btn exp-btn--cancel"
                onClick={() => setDeleteItem(null)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="exp-btn exp-btn--delete"
                onClick={confirmDelete}
              >
                <Trash2 size={16} />
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="exp-toast" role="status">
          <CheckCircle2 size={18} />
          <span>{toast}</span>

          <button
            type="button"
            onClick={() => setToast("")}
            aria-label="Dismiss message"
          >
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
