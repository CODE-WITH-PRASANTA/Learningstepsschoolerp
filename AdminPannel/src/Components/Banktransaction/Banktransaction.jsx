
import React, { useMemo, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  Plus,
  Search,
  Printer,
  FileSpreadsheet,
  Pencil,
  Trash2,
  X,
  Landmark,
  Wallet,
  ArrowLeftRight,
  CalendarDays,
  FileText,
  ChevronDown,
  RotateCcw,
} from "lucide-react";
import "./Banktransaction.css";

const today = new Date().toISOString().slice(0, 10);

const INITIAL_TRANSACTIONS = [
  { id: 1, voucherNo: "CV-001", refNo: "REF-1001", date: "2026-12-01", type: "Cash To Bank", bank: "SBI - 1245698712525", amount: 15000, remark: "School fee deposit" },
  { id: 2, voucherNo: "CV-002", refNo: "REF-1002", date: "2026-12-02", type: "Bank To Cash", bank: "SBI - 1245698712525", amount: 5000, remark: "Office cash requirement" },
  { id: 3, voucherNo: "CV-003", refNo: "REF-1003", date: "2026-12-03", type: "Cash To Bank", bank: "HDFC - 50200145896321", amount: 22000, remark: "Admission collection deposit" },
  { id: 4, voucherNo: "CV-004", refNo: "REF-1004", date: "2026-12-04", type: "Bank To Cash", bank: "HDFC - 50200145896321", amount: 7500, remark: "Petty cash withdrawal" },
  { id: 5, voucherNo: "CV-005", refNo: "REF-1005", date: "2026-12-05", type: "Cash To Bank", bank: "SBI - 1245698712525", amount: 12000, remark: "Monthly fee collection" },
  { id: 6, voucherNo: "CV-006", refNo: "REF-1006", date: "2026-12-06", type: "Cash To Bank", bank: "ICICI - 008765432109", amount: 18000, remark: "Transport fee deposit" },
  { id: 7, voucherNo: "CV-007", refNo: "REF-1007", date: "2026-12-07", type: "Bank To Cash", bank: "SBI - 1245698712525", amount: 4000, remark: "Daily expenses cash" },
  { id: 8, voucherNo: "CV-008", refNo: "REF-1008", date: "2026-12-08", type: "Cash To Bank", bank: "HDFC - 50200145896321", amount: 9500, remark: "Examination fee deposit" },
  { id: 9, voucherNo: "CV-009", refNo: "REF-1009", date: "2026-12-09", type: "Bank To Cash", bank: "ICICI - 008765432109", amount: 6000, remark: "Cash for school office" },
  { id: 10, voucherNo: "CV-010", refNo: "REF-1010", date: "2026-12-10", type: "Cash To Bank", bank: "SBI - 1245698712525", amount: 14000, remark: "Fee counter deposit" },
];

const BANK_OPTIONS = [
  "SBI - 1245698712525",
  "HDFC - 50200145896321",
  "ICICI - 008765432109",
];

const INITIAL_FORM = {
  voucherNo: "",
  refNo: "",
  date: today,
  type: "Cash To Bank",
  bank: BANK_OPTIONS[0],
  amount: "",
  remark: "",
};

const formatCurrency = (amount) =>
  `₹ ${Number(amount || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

const formatDate = (date) => {
  if (!date) return "-";
  const [year, month, day] = date.split("-");
  return `${day}-${month}-${year}`;
};

const Banktransaction = () => {
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [search, setSearch] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [deleteId, setDeleteId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const [cashBalance, setCashBalance] = useState(85000);
  const [bankBalance, setBankBalance] = useState(240000);

  // Lock background scrolling while a popup is open.
  useEffect(() => {
    if (!drawerOpen && deleteId === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [drawerOpen, deleteId]);

  // Escape closes whichever popup is currently open.
  useEffect(() => {
    if (!drawerOpen && deleteId === null) return;

    const handleEscape = (event) => {
      if (event.key !== "Escape") return;

      setDrawerOpen(false);
      setEditingId(null);
      setErrors({});
      setDeleteId(null);
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [drawerOpen, deleteId]);

  const filteredTransactions = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return transactions;

    return transactions.filter((item) =>
      [
        item.voucherNo,
        item.refNo,
        item.type,
        item.bank,
        item.remark,
        formatDate(item.date),
      ]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [transactions, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTransactions.length / pageSize)
  );

  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const totalTransferred = transactions.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );

  const openAddDrawer = () => {
    setEditingId(null);
    setForm({
      ...INITIAL_FORM,
      voucherNo: `CV-${String(
        Math.max(0, ...transactions.map((item) => item.id)) + 1
      ).padStart(3, "0")}`,
    });
    setErrors({});
    setDrawerOpen(true);
  };

  const openEditDrawer = (item) => {
    setEditingId(item.id);
    setForm({
      voucherNo: item.voucherNo,
      refNo: item.refNo,
      date: item.date,
      type: item.type,
      bank: item.bank,
      amount: String(item.amount),
      remark: item.remark,
    });
    setErrors({});
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setEditingId(null);
    setErrors({});
  };

  const updateForm = (field, value) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: "" }));
  };

  const applyBalanceChange = (transaction, direction = 1) => {
    const amount = Number(transaction.amount || 0) * direction;

    if (transaction.type === "Cash To Bank") {
      setCashBalance((previous) => previous - amount);
      setBankBalance((previous) => previous + amount);
    } else {
      setCashBalance((previous) => previous + amount);
      setBankBalance((previous) => previous - amount);
    }
  };

  const getAvailableBalances = () => {
    let availableCash = cashBalance;
    let availableBank = bankBalance;

    if (editingId) {
      const oldTransaction = transactions.find(
        (item) => item.id === editingId
      );

      if (oldTransaction) {
        if (oldTransaction.type === "Cash To Bank") {
          availableCash += Number(oldTransaction.amount || 0);
          availableBank -= Number(oldTransaction.amount || 0);
        } else {
          availableCash -= Number(oldTransaction.amount || 0);
          availableBank += Number(oldTransaction.amount || 0);
        }
      }
    }

    return { availableCash, availableBank };
  };

  const validateForm = () => {
    const nextErrors = {};
    const amount = Number(form.amount);
    const { availableCash, availableBank } = getAvailableBalances();

    if (!form.voucherNo.trim()) {
      nextErrors.voucherNo = "Voucher number is required";
    }

    if (!form.date) {
      nextErrors.date = "Please select a date";
    }

    if (!form.type) {
      nextErrors.type = "Please select transaction type";
    }

    if (!form.bank) {
      nextErrors.bank = "Please select a bank account";
    }

    if (!form.amount || !Number.isFinite(amount) || amount <= 0) {
      nextErrors.amount = "Enter a valid amount";
    } else if (form.type === "Cash To Bank" && amount > availableCash) {
      nextErrors.amount = "Insufficient cash balance";
    } else if (form.type === "Bank To Cash" && amount > availableBank) {
      nextErrors.amount = "Insufficient bank balance";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    const savedTransaction = {
      ...form,
      id: editingId || Date.now(),
      amount: Number(form.amount),
      remark: form.remark.trim(),
      refNo: form.refNo.trim(),
    };

    if (editingId) {
      const oldTransaction = transactions.find(
        (item) => item.id === editingId
      );

      if (oldTransaction) applyBalanceChange(oldTransaction, -1);
      applyBalanceChange(savedTransaction, 1);

      setTransactions((previous) =>
        previous.map((item) =>
          item.id === editingId ? savedTransaction : item
        )
      );
    } else {
      applyBalanceChange(savedTransaction, 1);
      setTransactions((previous) => [savedTransaction, ...previous]);
    }

    setCurrentPage(1);
    closeDrawer();
  };

  const handleDelete = () => {
    const transaction = transactions.find((item) => item.id === deleteId);

    if (transaction) {
      applyBalanceChange(transaction, -1);
    }

    setTransactions((previous) =>
      previous.filter((item) => item.id !== deleteId)
    );

    setDeleteId(null);
    setCurrentPage(1);
  };

  const exportExcel = () => {
    const headers = [
      "S.No",
      "Voucher No",
      "Ref No",
      "Date",
      "Transaction Type",
      "Receiver Bank Account",
      "Amount",
      "Remark",
    ];

    const rows = filteredTransactions.map((item, index) => [
      index + 1,
      item.voucherNo,
      item.refNo,
      formatDate(item.date),
      item.type,
      item.bank,
      item.amount,
      item.remark,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "bank-transactions.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => window.print();

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const startRecord =
    filteredTransactions.length === 0
      ? 0
      : (currentPage - 1) * pageSize + 1;

  const endRecord = Math.min(
    currentPage * pageSize,
    filteredTransactions.length
  );

  const selectedTransaction = transactions.find(
    (item) => item.id === deleteId
  );

  return (
    <div className="bank-transaction-page">
      <header className="bt-header">
        <div className="bt-header-actions">
          <button
            type="button"
            className="bt-button bt-primary"
            onClick={openAddDrawer}
          >
            <Plus size={17} />
            Contra Voucher
          </button>

          <button
            type="button"
            className="bt-button bt-print"
            onClick={handlePrint}
          >
            <Printer size={15} />
            Print
          </button>

          <button
            type="button"
            className="bt-button bt-excel"
            onClick={exportExcel}
          >
            <FileSpreadsheet size={15} />
            Excel
          </button>
        </div>
      </header>

      <section className="bt-balance-grid">
        <div className="bt-balance-card">
          <div className="bt-balance-icon bt-cash-icon">
            <Wallet size={21} />
          </div>
          <div>
            <span>Cash Closing Balance</span>
            <strong>{formatCurrency(cashBalance)}</strong>
          </div>
        </div>

        <div className="bt-balance-card">
          <div className="bt-balance-icon bt-bank-icon">
            <Landmark size={21} />
          </div>
          <div>
            <span>Bank Closing Balance</span>
            <strong>{formatCurrency(bankBalance)}</strong>
          </div>
        </div>

        <div className="bt-balance-card">
          <div className="bt-balance-icon bt-transfer-icon">
            <ArrowLeftRight size={21} />
          </div>
          <div>
            <span>Total Transferred</span>
            <strong>{formatCurrency(totalTransferred)}</strong>
          </div>
        </div>
      </section>

      <main className="bt-content">
        <div className="bt-toolbar">
          <div className="bt-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search Voucher No / Ledger"
              value={search}
              onChange={(event) => handleSearch(event.target.value)}
            />
            {search && (
              <button
                type="button"
                className="bt-clear-search"
                onClick={() => handleSearch("")}
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <span className="bt-record-count">
            Showing <strong>{filteredTransactions.length}</strong> transactions
          </span>
        </div>

        {paginatedTransactions.length > 0 ? (
          <>
            <div className="bt-table-wrap">
              <table className="bt-table">
                <thead>
                  <tr>
                    <th>S. NO.</th>
                    <th>VOUCHER NO.</th>
                    <th>REF. NO.</th>
                    <th>DATE</th>
                    <th>TRANSACTION TYPE</th>
                    <th>RECEIVER BANK ACCOUNT</th>
                    <th>AMOUNT</th>
                    <th>REMARK</th>
                    <th>ACTION</th>
                  </tr>
                </thead>

                <tbody>
                  {paginatedTransactions.map((item, index) => (
                    <tr key={item.id}>
                      <td>{startRecord + index}</td>
                      <td className="bt-voucher-number">{item.voucherNo}</td>
                      <td>{item.refNo || "-"}</td>
                      <td>{formatDate(item.date)}</td>
                      <td>
                        <span
                          className={`bt-type-pill ${
                            item.type === "Cash To Bank"
                              ? "bt-cash-to-bank"
                              : "bt-bank-to-cash"
                          }`}
                        >
                          {item.type}
                        </span>
                      </td>
                      <td>{item.bank}</td>
                      <td className="bt-amount">
                        {formatCurrency(item.amount)}
                      </td>
                      <td className="bt-remark-cell" title={item.remark}>
                        {item.remark || "-"}
                      </td>
                      <td>
                        <div className="bt-row-actions">
                          <button
                            type="button"
                            className="bt-edit-action"
                            title="Edit"
                            aria-label={`Edit ${item.voucherNo}`}
                            onClick={() => openEditDrawer(item)}
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            type="button"
                            className="bt-delete-action"
                            title="Delete"
                            aria-label={`Delete ${item.voucherNo}`}
                            onClick={() => setDeleteId(item.id)}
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

            <div className="bt-mobile-list">
              {paginatedTransactions.map((item) => (
                <article className="bt-mobile-card" key={item.id}>
                  <div className="bt-mobile-card-head">
                    <div>
                      <span className="bt-mobile-overline">
                        VOUCHER {item.voucherNo}
                      </span>
                      <h3>{item.type}</h3>
                      <span className="bt-mobile-date">
                        <CalendarDays size={13} />
                        {formatDate(item.date)}
                      </span>
                    </div>

                    <strong className="bt-mobile-amount">
                      {formatCurrency(item.amount)}
                    </strong>
                  </div>

                  <div className="bt-mobile-details">
                    <div>
                      <span>Ref. No.</span>
                      <strong>{item.refNo || "-"}</strong>
                    </div>
                    <div>
                      <span>Bank Account</span>
                      <strong>{item.bank}</strong>
                    </div>
                    <div className="bt-mobile-remark">
                      <span>Remark</span>
                      <strong>{item.remark || "-"}</strong>
                    </div>
                  </div>

                  <div className="bt-mobile-actions">
                    <button
                      type="button"
                      onClick={() => openEditDrawer(item)}
                    >
                      <Pencil size={14} /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteId(item.id)}
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="bt-pagination">
              <span>
                Showing {startRecord}–{endRecord} of{" "}
                {filteredTransactions.length}
              </span>

              <div className="bt-pagination-controls">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((page) => page - 1)}
                >
                  Previous
                </button>
                <span>
                  {currentPage} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((page) => page + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="bt-empty-state">
            <div className="bt-empty-icon">
              <FileText size={29} />
            </div>
            <h3>No Bank Transaction Found</h3>
            <p>
              {search
                ? "No transactions match your search. Try another voucher number or ledger name."
                : "There are no bank transactions available. Click Contra Voucher to add your first transaction."}
            </p>
            {search && (
              <button
                type="button"
                className="bt-button bt-reset-button"
                onClick={() => handleSearch("")}
              >
                <RotateCcw size={14} /> Clear Search
              </button>
            )}
          </div>
        )}
      </main>

      {/* PORTAL: DRAWER IS ATTACHED DIRECTLY TO BODY */}
      {drawerOpen &&
        createPortal(
          <div
            className="bt-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeDrawer();
            }}
          >
            <aside
              className="bt-drawer"
              onMouseDown={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="bt-drawer-title"
            >
              <div className="bt-drawer-header">
                <div className="bt-drawer-heading">
                  <h2 id="bt-drawer-title">
                    {editingId ? "Edit Contra Voucher" : "Contra Voucher"}
                  </h2>
                  <p>Enter the bank transaction details below.</p>
                </div>

                <div className="bt-drawer-header-actions">
                  <button
                    type="submit"
                    form="bt-transaction-form"
                    className="bt-button bt-primary bt-header-submit"
                  >
                    {editingId ? "Update" : "Add"}
                  </button>

                  <button
                    type="button"
                    className="bt-drawer-close"
                    onClick={closeDrawer}
                    aria-label="Close"
                  >
                    <X size={21} />
                  </button>
                </div>
              </div>

              <form
                id="bt-transaction-form"
                className="bt-drawer-form"
                onSubmit={handleSubmit}
                noValidate
              >
                <div className="bt-form-fields">
                  <div className="bt-form-top-grid">
                    <div className="bt-field">
                      <label>
                        Voucher No <span>*</span>
                      </label>
                      <input
                        value={form.voucherNo}
                        onChange={(event) =>
                          updateForm("voucherNo", event.target.value)
                        }
                        placeholder="Voucher number"
                        readOnly={!editingId}
                      />
                      {errors.voucherNo && (
                        <small className="bt-error">{errors.voucherNo}</small>
                      )}
                    </div>

                    <div className="bt-field">
                      <label>Ref No.</label>
                      <input
                        value={form.refNo}
                        onChange={(event) =>
                          updateForm("refNo", event.target.value)
                        }
                        placeholder="Ref No."
                      />
                    </div>

                    <div className="bt-field">
                      <label>
                        Vo. Date <span>*</span>
                      </label>
                      <input
                        type="date"
                        value={form.date}
                        onChange={(event) =>
                          updateForm("date", event.target.value)
                        }
                      />
                      {errors.date && (
                        <small className="bt-error">{errors.date}</small>
                      )}
                    </div>
                  </div>

                  <div className="bt-field">
                    <label>
                      Transaction Type <span>*</span>
                    </label>
                    <div className="bt-select-wrap">
                      <select
                        value={form.type}
                        onChange={(event) =>
                          updateForm("type", event.target.value)
                        }
                      >
                        <option value="Cash To Bank">Cash To Bank</option>
                        <option value="Bank To Cash">Bank To Cash</option>
                      </select>
                      <ChevronDown size={17} />
                    </div>
                    {errors.type && (
                      <small className="bt-error">{errors.type}</small>
                    )}
                  </div>

                  <div className="bt-balance-info">
                    <span>
                      {form.type === "Cash To Bank"
                        ? "Cash Closing Balance:"
                        : "Cash Available Balance:"}
                    </span>
                    <strong>
                      {formatCurrency(getAvailableBalances().availableCash)}
                    </strong>
                  </div>

                  <div className="bt-field">
                    <label>
                      Receiver Bank Account <span>*</span>
                    </label>
                    <div className="bt-select-wrap">
                      <select
                        value={form.bank}
                        onChange={(event) =>
                          updateForm("bank", event.target.value)
                        }
                      >
                        {BANK_OPTIONS.map((bank) => (
                          <option value={bank} key={bank}>
                            {bank}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={17} />
                    </div>
                    {errors.bank && (
                      <small className="bt-error">{errors.bank}</small>
                    )}
                  </div>

                  <div className="bt-balance-info bt-bank-balance-info">
                    <span>Bank Closing Balance:</span>
                    <strong>
                      {formatCurrency(getAvailableBalances().availableBank)}
                    </strong>
                  </div>

                  <div className="bt-field">
                    <label>
                      Amount <span>*</span>
                    </label>
                    <div className="bt-amount-input">
                      <span>₹</span>
                      <input
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={form.amount}
                        onChange={(event) =>
                          updateForm("amount", event.target.value)
                        }
                        placeholder="Enter amount"
                      />
                    </div>
                    {errors.amount && (
                      <small className="bt-error">{errors.amount}</small>
                    )}
                  </div>

                  <div className="bt-field">
                    <label>Remark</label>
                    <textarea
                      rows="3"
                      maxLength="150"
                      value={form.remark}
                      onChange={(event) =>
                        updateForm("remark", event.target.value)
                      }
                      placeholder="Enter remark"
                    />
                    <div className="bt-character-count">
                      {form.remark.length}/150 characters
                    </div>
                  </div>
                </div>

                <div className="bt-drawer-footer">
                  <button
                    type="button"
                    className="bt-button bt-cancel"
                    onClick={closeDrawer}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </aside>
          </div>,
          document.body
        )}

      {/* PORTAL: DELETE MODAL IS ALSO ATTACHED DIRECTLY TO BODY */}
      {deleteId !== null &&
        createPortal(
          <div
            className="bt-overlay bt-delete-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setDeleteId(null);
            }}
          >
            <div
              className="bt-delete-modal"
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="bt-delete-title"
              onMouseDown={(event) => event.stopPropagation()}
            >
              <div className="bt-delete-header">
                <h3 id="bt-delete-title">Delete Transaction?</h3>

                <div className="bt-delete-header-actions">
                  <button
                    type="button"
                    className="bt-button bt-confirm-delete bt-header-delete"
                    onClick={handleDelete}
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>

                  <button
                    type="button"
                    className="bt-delete-close"
                    onClick={() => setDeleteId(null)}
                    aria-label="Close"
                  >
                    <X size={19} />
                  </button>
                </div>
              </div>

              <div className="bt-delete-icon">
                <Trash2 size={23} />
              </div>

              <p>
                Are you sure you want to delete{" "}
                <strong>
                  {selectedTransaction?.voucherNo || "this transaction"}
                </strong>
                ? This action cannot be undone.
              </p>

              <div className="bt-delete-actions">
                <button
                  type="button"
                  className="bt-button bt-cancel"
                  onClick={() => setDeleteId(null)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default Banktransaction;
