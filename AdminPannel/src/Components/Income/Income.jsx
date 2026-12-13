
import React, { useMemo, useState } from "react";
import {
  FiPlus,
  FiSearch,
  FiPrinter,
  FiDownload,
  FiEdit2,
  FiTrash2,
  FiX,
  FiSave,
  FiDollarSign,
  FiFileText,
} from "react-icons/fi";

import "./Income.css";

/* =====================================================
   INITIAL INCOME DATA
===================================================== */

const INITIAL_INCOMES = [
  { id: 1, incomeType: "Tuition Fees" },
  { id: 2, incomeType: "Hostel Fees" },
  { id: 3, incomeType: "Transport Fees" },
  { id: 4, incomeType: "Admission Fees" },
  { id: 5, incomeType: "Examination Fees" },
  { id: 6, incomeType: "Library Fees" },
];

const Income = () => {
  const [incomes, setIncomes] = useState(INITIAL_INCOMES);
  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [incomeName, setIncomeName] = useState("");

  const [deleteId, setDeleteId] = useState(null);

  /* =====================================================
     SEARCH
  ===================================================== */

  const filteredIncomes = useMemo(() => {
    return incomes.filter((item) =>
      item.incomeType.toLowerCase().includes(search.toLowerCase().trim())
    );
  }, [incomes, search]);

  /* =====================================================
     OPEN ADD FORM
  ===================================================== */

  const openAddForm = () => {
    setEditingId(null);
    setIncomeName("");
    setShowForm(true);
  };

  /* =====================================================
     OPEN EDIT FORM
  ===================================================== */

  const openEditForm = (item) => {
    setEditingId(item.id);
    setIncomeName(item.incomeType);
    setShowForm(true);
  };

  /* =====================================================
     CLOSE FORM
  ===================================================== */

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setIncomeName("");
  };

  /* =====================================================
     SAVE INCOME TYPE
  ===================================================== */

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = incomeName.trim();

    if (!name) return;

    const duplicate = incomes.some(
      (item) =>
        item.incomeType.toLowerCase() === name.toLowerCase() &&
        item.id !== editingId
    );

    if (duplicate) {
      alert("This income type already exists.");
      return;
    }

    if (editingId !== null) {
      setIncomes((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? { ...item, incomeType: name }
            : item
        )
      );
    } else {
      setIncomes((prev) => [
        ...prev,
        {
          id: Date.now(),
          incomeType: name,
        },
      ]);
    }

    closeForm();
  };

  /* =====================================================
     DELETE INCOME
  ===================================================== */

  const handleDelete = () => {
    setIncomes((prev) =>
      prev.filter((item) => item.id !== deleteId)
    );

    setDeleteId(null);
  };

  /* =====================================================
     EXCEL EXPORT (CSV)
  ===================================================== */

  const handleExcelExport = () => {
    const headers = ["S. NO.", "INCOME TYPE"];

    const rows = filteredIncomes.map((item, index) => [
      index + 1,
      `"${item.incomeType.replace(/"/g, '""')}"`,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob(
      ["\uFEFF" + csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Income-Type-List.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  /* =====================================================
     PRINT
  ===================================================== */

  const handlePrint = () => {
    window.print();
  };

  /* =====================================================
     ACTION BUTTONS
  ===================================================== */

  const renderActions = (item) => (
    <div className="Income-actions">

      <button
        type="button"
        className="Income-editBtn"
        onClick={() => openEditForm(item)}
        title="Edit Income Type"
        aria-label={`Edit ${item.incomeType}`}
      >
        <FiEdit2 />
      </button>

      <button
        type="button"
        className="Income-deleteBtn"
        onClick={() => setDeleteId(item.id)}
        title="Delete Income Type"
        aria-label={`Delete ${item.incomeType}`}
      >
        <FiTrash2 />
      </button>

    </div>
  );

  /* =====================================================
     MAIN UI
  ===================================================== */

  return (
    <div className="Income">

      {/* PAGE HEADER */}

      <div className="Income-header">

        <div className="Income-heading">
          

          
        </div>

        {/* THREE BUTTONS */}

        <div className="Income-headerActions">

          <button
            type="button"
            className="Income-addBtn"
            onClick={openAddForm}
          >
            <FiPlus />
            <span>Income Type</span>
          </button>

          <button
            type="button"
            className="Income-printBtn"
            onClick={handlePrint}
          >
            <FiPrinter />
            <span>Print</span>
          </button>

          <button
            type="button"
            className="Income-excelBtn"
            onClick={handleExcelExport}
          >
            <FiDownload />
            <span>Excel</span>
          </button>

        </div>

      </div>

      {/* MAIN CONTENT */}

      <div className="Income-content">

        {/* SEARCH */}

        <div className="Income-toolbar">

          <div className="Income-search">

            <FiSearch />

            <input
              type="text"
              placeholder="Search Income Type"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search income type"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <FiX />
              </button>
            )}

          </div>

          <span className="Income-recordCount">
            Total Records: <strong>{filteredIncomes.length}</strong>
          </span>

        </div>

        {/* DESKTOP TABLE */}

        <div className="Income-tableWrapper">

          <table className="Income-table">

            <thead>
              <tr>
                <th>S. NO.</th>
                <th>INCOME TYPE</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>

              {filteredIncomes.length > 0 ? (
                filteredIncomes.map((item, index) => (
                  <tr key={item.id}>

                    <td>{index + 1}</td>

                    <td>
                      <span className="Income-typeName">
                        {item.incomeType}
                      </span>
                    </td>

                    <td>{renderActions(item)}</td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="Income-emptyCell">
                    <FiFileText />
                    <strong>No Income Type Found</strong>
                    <span>Try another search or add a new income type.</span>
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        {/* MOBILE CARDS */}

        <div className="Income-mobileList">

          {filteredIncomes.length > 0 ? (
            filteredIncomes.map((item, index) => (
              <div className="Income-mobileCard" key={item.id}>

                <div className="Income-mobileInfo">

                  <div className="Income-mobileIcon">
                    <FiDollarSign />
                  </div>

                  <div>
                    <span>INCOME TYPE #{index + 1}</span>
                    <h3>{item.incomeType}</h3>
                  </div>

                </div>

                <div className="Income-mobileActions">
                  {renderActions(item)}
                </div>

              </div>
            ))
          ) : (
            <div className="Income-mobileEmpty">
              <FiFileText />
              <strong>No Income Type Found</strong>
              <span>Try another search.</span>
            </div>
          )}

        </div>

        {/* FOOTER */}

        <div className="Income-footer">
          Showing {filteredIncomes.length} of {incomes.length} records
        </div>

      </div>

      {/* =================================================
          ADD / EDIT FORM MODAL
      ================================================= */}

      {showForm && (

        <div
          className="Income-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeForm();
          }}
        >

          <div className="Income-modal">

            <div className="Income-modalHeader">

              <div>
                <span>INCOME MANAGEMENT</span>

                <h3>
                  {editingId !== null
                    ? "Edit Income Type"
                    : "Add Income Type"}
                </h3>
              </div>

              <button
                type="button"
                className="Income-closeBtn"
                onClick={closeForm}
                aria-label="Close form"
              >
                <FiX />
              </button>

            </div>

            <form onSubmit={handleSubmit}>

              <div className="Income-formBody">

                <label htmlFor="incomeType">
                  Income Type <span>*</span>
                </label>

                <input
                  id="incomeType"
                  type="text"
                  placeholder="Enter Income Type"
                  value={incomeName}
                  onChange={(e) => setIncomeName(e.target.value)}
                  maxLength={60}
                  autoFocus
                  required
                />

                <small>
                  Enter a unique income category name.
                </small>

              </div>

              <div className="Income-modalFooter">

                <button
                  type="button"
                  className="Income-cancelBtn"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="Income-saveBtn"
                >
                  <FiSave />
                  {editingId !== null ? "Update" : "Save"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* =================================================
          DELETE CONFIRMATION
      ================================================= */}

      {deleteId !== null && (

        <div
          className="Income-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setDeleteId(null);
          }}
        >

          <div className="Income-deleteModal">

            <div className="Income-deleteIcon">
              <FiTrash2 />
            </div>

            <h3>Delete Income Type?</h3>

            <p>
              Are you sure you want to delete{" "}
              <strong>
                {incomes.find((item) => item.id === deleteId)?.incomeType}
              </strong>
              ?
            </p>

            <div className="Income-modalFooter">

              <button
                type="button"
                className="Income-cancelBtn"
                onClick={() => setDeleteId(null)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="Income-confirmDeleteBtn"
                onClick={handleDelete}
              >
                <FiTrash2 />
                Delete
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default Income;
