
import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  CreditCard,
  Plus,
  Search,
  FileSpreadsheet,
  Printer,
  Pencil,
  Trash2,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  CalendarDays,
  Wallet,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import "./Paymentvoucher.css";

const LEDGER_OPTIONS = [
  "Cash",
  "SBI",
  "HDFC Bank",
  "ICICI Bank",
  "School Maintenance",
  "Electricity Account",
  "Staff Salary Account",
];

const EXPENSE_OPTIONS = [
  "jullary",
  "Electricity",
  "Stationery",
  "Staff Salary",
  "Transportation",
  "Maintenance",
  "Other Expenses",
];

const PAYMENT_MODES = [
  "Cash",
  "Cheque",
  "Bank Transfer",
  "UPI",
  "Debit Card",
];

const INITIAL_VOUCHERS = [
  {
    id: 1,
    voucherNo: "1",
    refNo: "REF-2026-001",
    date: "2026-12-01",
    ledger: "Cash",
    expenseType: "Stationery",
    amount: "2500",
    paymentMode: "Cash",
    remark: "School stationery purchase",
  },
  {
    id: 2,
    voucherNo: "2",
    refNo: "REF-2026-002",
    date: "2026-12-02",
    ledger: "SBI",
    expenseType: "Electricity",
    amount: "5800",
    paymentMode: "Bank Transfer",
    remark: "Monthly electricity bill",
  },
  {
    id: 3,
    voucherNo: "3",
    refNo: "REF-2026-003",
    date: "2026-12-03",
    ledger: "HDFC Bank",
    expenseType: "Staff Salary",
    amount: "25000",
    paymentMode: "Cheque",
    remark: "Staff salary payment",
  },
  {
    id: 4,
    voucherNo: "4",
    refNo: "REF-2026-004",
    date: "2026-12-04",
    ledger: "Cash",
    expenseType: "Transportation",
    amount: "4200",
    paymentMode: "Cash",
    remark: "School bus fuel expenses",
  },
  {
    id: 5,
    voucherNo: "5",
    refNo: "REF-2026-005",
    date: "2026-12-05",
    ledger: "SBI",
    expenseType: "Maintenance",
    amount: "3500",
    paymentMode: "UPI",
    remark: "Classroom maintenance",
  },
  {
    id: 6,
    voucherNo: "6",
    refNo: "REF-2026-006",
    date: "2026-12-06",
    ledger: "ICICI Bank",
    expenseType: "Electricity",
    amount: "6100",
    paymentMode: "Bank Transfer",
    remark: "Electricity bill payment",
  },
  {
    id: 7,
    voucherNo: "7",
    refNo: "REF-2026-007",
    date: "2026-12-07",
    ledger: "Cash",
    expenseType: "Stationery",
    amount: "1800",
    paymentMode: "Cash",
    remark: "Office supplies",
  },
  {
    id: 8,
    voucherNo: "8",
    refNo: "REF-2026-008",
    date: "2026-12-08",
    ledger: "SBI",
    expenseType: "Staff Salary",
    amount: "18000",
    paymentMode: "Cheque",
    remark: "Part-time staff payment",
  },
  {
    id: 9,
    voucherNo: "9",
    refNo: "REF-2026-009",
    date: "2026-12-09",
    ledger: "HDFC Bank",
    expenseType: "Transportation",
    amount: "3200",
    paymentMode: "UPI",
    remark: "Vehicle repair expenses",
  },
  {
    id: 10,
    voucherNo: "10",
    refNo: "REF-2026-010",
    date: "2026-12-10",
    ledger: "Cash",
    expenseType: "Maintenance",
    amount: "2700",
    paymentMode: "Cash",
    remark: "School cleaning materials",
  },
  {
    id: 11,
    voucherNo: "11",
    refNo: "REF-2026-011",
    date: "2026-12-11",
    ledger: "SBI",
    expenseType: "Other Expenses",
    amount: "1500",
    paymentMode: "Bank Transfer",
    remark: "Miscellaneous school expenses",
  },
  {
    id: 12,
    voucherNo: "12",
    refNo: "REF-2026-012",
    date: "2026-12-12",
    ledger: "ICICI Bank",
    expenseType: "Stationery",
    amount: "2200",
    paymentMode: "UPI",
    remark: "Additional stationery",
  },
];

const EMPTY_FORM = {
  voucherNo: "",
  refNo: "",
  date: new Date().toISOString().slice(0, 10),
  ledger: "",
  expenseType: "",
  amount: "",
  paymentMode: "",
};

const formatDate = (date) => {
  if (!date) return "-";

  const parsed = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsed.getTime())) return date;

  return parsed.toLocaleDateString("en-GB");
};

const formatAmount = (amount) =>
  Number(amount || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  });

export default function Paymentvoucher() {
  const [vouchers, setVouchers] = useState(INITIAL_VOUCHERS);
  const [searchText, setSearchText] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState("");
  const [deleteId, setDeleteId] = useState(null);
  const [toast, setToast] = useState("");

  const pageSize = 10;

  // Lock background scrolling while a popup is open.
  useEffect(() => {
    const popupOpen = drawerOpen || deleteId !== null;

    if (!popupOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [drawerOpen, deleteId]);

  // Close popups with Escape.
  useEffect(() => {
    if (!drawerOpen && deleteId === null) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        if (deleteId !== null) {
          setDeleteId(null);
        } else {
          closeDrawer();
        }
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [drawerOpen, deleteId]);

  const filteredVouchers = useMemo(() => {
    const query = searchText.trim().toLowerCase();

    if (!query) return vouchers;

    return vouchers.filter((voucher) =>
      [
        voucher.voucherNo,
        voucher.refNo,
        voucher.ledger,
        voucher.expenseType,
        voucher.paymentMode,
        voucher.remark,
        voucher.date,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [vouchers, searchText]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredVouchers.length / pageSize)
  );

  const safePage = Math.min(currentPage, totalPages);

  const visibleVouchers = filteredVouchers.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const totalAmount = filteredVouchers.reduce(
    (total, voucher) => total + Number(voucher.amount || 0),
    0
  );

  const showToast = (message) => {
    setToast(message);

    window.clearTimeout(showToast.timer);

    showToast.timer = window.setTimeout(() => {
      setToast("");
    }, 2800);
  };

  const openAddDrawer = () => {
    const nextNumber =
      Math.max(
        0,
        ...vouchers.map((item) => Number(item.voucherNo) || 0)
      ) + 1;

    setEditingId(null);

    setForm({
      ...EMPTY_FORM,
      voucherNo: String(nextNumber),
    });

    setFormError("");
    setDrawerOpen(true);
  };

  const openEditDrawer = (voucher) => {
    setEditingId(voucher.id);

    // Keep existing remark data unchanged, without showing a Remark field.
    setForm({
      ...voucher,
    });

    setFormError("");
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setEditingId(null);
    setFormError("");
  };

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setFormError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.voucherNo.trim()) {
      setFormError("Please enter a voucher number.");
      return;
    }

    if (!form.ledger) {
      setFormError("Please select a ledger.");
      return;
    }

    if (!form.expenseType) {
      setFormError("Please select an expense type.");
      return;
    }

    if (!form.amount || Number(form.amount) <= 0) {
      setFormError("Please enter a valid amount.");
      return;
    }

    if (!form.paymentMode) {
      setFormError("Please select a payment mode.");
      return;
    }

    if (!form.date) {
      setFormError("Please select a voucher date.");
      return;
    }

    if (editingId !== null) {
      setVouchers((previous) =>
        previous.map((voucher) =>
          voucher.id === editingId
            ? { ...voucher, ...form }
            : voucher
        )
      );

      showToast("Payment voucher updated successfully.");
    } else {
      const newVoucher = {
        ...form,
        id: Date.now(),
        remark: "",
      };

      setVouchers((previous) => [newVoucher, ...previous]);

      setCurrentPage(1);
      setSearchText("");

      showToast("Payment voucher added successfully.");
    }

    closeDrawer();
  };

  const confirmDelete = () => {
    setVouchers((previous) =>
      previous.filter((voucher) => voucher.id !== deleteId)
    );

    setDeleteId(null);

    showToast("Payment voucher deleted successfully.");
  };

  const exportToExcel = () => {
    const headers = [
      "Voucher No",
      "Reference No",
      "Voucher Date",
      "Ledger",
      "Expense Type",
      "Amount",
      "Payment Mode",
      "Remark",
    ];

    const rows = filteredVouchers.map((voucher) => [
      voucher.voucherNo,
      voucher.refNo,
      formatDate(voucher.date),
      voucher.ledger,
      voucher.expenseType,
      voucher.amount,
      voucher.paymentMode,
      voucher.remark,
    ]);

    const escapeCell = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csv = [headers, ...rows]
      .map((row) => row.map(escapeCell).join(","))
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Payment_Vouchers.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);

    showToast("Excel-compatible file exported.");
  };

  const handlePrint = () => {
    window.print();
  };

  const goToPage = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  const startRecord =
    filteredVouchers.length === 0
      ? 0
      : (safePage - 1) * pageSize + 1;

  const endRecord = Math.min(
    safePage * pageSize,
    filteredVouchers.length
  );

  const deleteVoucher = vouchers.find(
    (voucher) => voucher.id === deleteId
  );

  return (
    <div className="pv-page">
      {/* HEADER */}
      <div className="pv-header">
        <div className="pv-header__title">
          <div className="pv-header__icon">
            <CreditCard size={23} />
          </div>

          <div>
            <h2>Payment Voucher</h2>
            <p>Manage and track your school's payment vouchers.</p>
          </div>
        </div>

        <div className="pv-header__actions">
          <button
            type="button"
            className="pv-btn pv-btn--excel"
            onClick={exportToExcel}
          >
            <FileSpreadsheet size={16} />
            <span>Excel</span>
          </button>

          <button
            type="button"
            className="pv-btn pv-btn--print"
            onClick={handlePrint}
          >
            <Printer size={16} />
            <span>Print</span>
          </button>

          <button
            type="button"
            className="pv-btn pv-btn--primary"
            onClick={openAddDrawer}
          >
            <Plus size={17} />
            <span>Add Voucher</span>
          </button>
        </div>
      </div>

      {/* SUMMARY */}
      <div className="pv-summary">
        <div className="pv-summary__card">
          <div className="pv-summary__icon">
            <Wallet size={20} />
          </div>

          <div>
            <span>Total Vouchers</span>
            <strong>{filteredVouchers.length}</strong>
          </div>
        </div>

        <div className="pv-summary__card">
          <div className="pv-summary__icon pv-summary__icon--amount">
            <CreditCard size={20} />
          </div>

          <div>
            <span>Total Payment Amount</span>
            <strong>₹ {formatAmount(totalAmount)}</strong>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="pv-content">
        <div className="pv-toolbar">
          <div className="pv-search">
            <Search size={17} />

            <input
              type="text"
              placeholder="Search Voucher, Ledger, Expense Type..."
              value={searchText}
              onChange={(event) => {
                setSearchText(event.target.value);
                setCurrentPage(1);
              }}
            />

            {searchText && (
              <button
                type="button"
                className="pv-search__clear"
                onClick={() => {
                  setSearchText("");
                  setCurrentPage(1);
                }}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <span className="pv-record-count">
            Showing <strong>{startRecord}-{endRecord}</strong> of{" "}
            <strong>{filteredVouchers.length}</strong> records
          </span>
        </div>

        {visibleVouchers.length > 0 ? (
          <>
            {/* DESKTOP TABLE */}
            <div className="pv-table-wrap">
              <table className="pv-table">
                <thead>
                  <tr>
                    <th>S. NO.</th>
                    <th>VOUCHER NO.</th>
                    <th>REF. NO.</th>
                    <th>VO. DATE</th>
                    <th>LEDGER</th>
                    <th>EXPENSE TYPE</th>
                    <th>AMOUNT</th>
                    <th>PAYMENT MODE</th>
                    <th>REMARK</th>
                    <th>ACTION</th>
                  </tr>
                </thead>

                <tbody>
                  {visibleVouchers.map((voucher, index) => (
                    <tr key={voucher.id}>
                      <td>
                        {(safePage - 1) * pageSize + index + 1}
                      </td>

                      <td className="pv-voucher-number">
                        {voucher.voucherNo}
                      </td>

                      <td>{voucher.refNo || "-"}</td>

                      <td>{formatDate(voucher.date)}</td>

                      <td>{voucher.ledger}</td>

                      <td>{voucher.expenseType}</td>

                      <td className="pv-amount">
                        ₹ {formatAmount(voucher.amount)}
                      </td>

                      <td>
                        <span className="pv-mode">
                          {voucher.paymentMode}
                        </span>
                      </td>

                      <td className="pv-remark">
                        {voucher.remark || "-"}
                      </td>

                      <td>
                        <div className="pv-row-actions">
                          <button
                            type="button"
                            className="pv-icon-btn pv-icon-btn--edit"
                            title="Edit voucher"
                            aria-label="Edit voucher"
                            onClick={() => openEditDrawer(voucher)}
                          >
                            <Pencil size={15} />
                          </button>

                          <button
                            type="button"
                            className="pv-icon-btn pv-icon-btn--delete"
                            title="Delete voucher"
                            aria-label="Delete voucher"
                            onClick={() => setDeleteId(voucher.id)}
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

            {/* MOBILE CARDS */}
            <div className="pv-mobile-list">
              {visibleVouchers.map((voucher, index) => (
                <article className="pv-mobile-card" key={voucher.id}>
                  <div className="pv-mobile-card__top">
                    <div>
                      <span className="pv-mobile-card__number">
                        VOUCHER #{voucher.voucherNo}
                      </span>

                      <h3>{voucher.ledger}</h3>

                      <span className="pv-mobile-card__type">
                        {voucher.expenseType}
                      </span>
                    </div>

                    <div className="pv-row-actions">
                      <button
                        type="button"
                        className="pv-icon-btn pv-icon-btn--edit"
                        aria-label="Edit voucher"
                        onClick={() => openEditDrawer(voucher)}
                      >
                        <Pencil size={15} />
                      </button>

                      <button
                        type="button"
                        className="pv-icon-btn pv-icon-btn--delete"
                        aria-label="Delete voucher"
                        onClick={() => setDeleteId(voucher.id)}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>

                  <div className="pv-mobile-card__amount">
                    ₹ {formatAmount(voucher.amount)}
                  </div>

                  <div className="pv-mobile-card__details">
                    <div>
                      <span>Reference No.</span>
                      <strong>{voucher.refNo || "-"}</strong>
                    </div>

                    <div>
                      <span>Date</span>
                      <strong>{formatDate(voucher.date)}</strong>
                    </div>

                    <div>
                      <span>Payment Mode</span>
                      <strong>{voucher.paymentMode}</strong>
                    </div>

                    <div>
                      <span>Serial No.</span>
                      <strong>
                        {(safePage - 1) * pageSize + index + 1}
                      </strong>
                    </div>

                    <div className="pv-mobile-card__remark">
                      <span>Remark</span>
                      <strong>{voucher.remark || "-"}</strong>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* PAGINATION */}
            <div className="pv-pagination">
              <span className="pv-pagination__info">
                Showing {startRecord} to {endRecord} of{" "}
                {filteredVouchers.length} entries
              </span>

              <div className="pv-pagination__controls">
                <button
                  type="button"
                  className="pv-page-btn pv-page-btn--arrow"
                  disabled={safePage === 1}
                  onClick={() => goToPage(safePage - 1)}
                  aria-label="Previous page"
                >
                  <ChevronLeft size={16} />
                </button>

                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1
                )
                  .filter(
                    (page) =>
                      page === 1 ||
                      page === totalPages ||
                      Math.abs(page - safePage) <= 1
                  )
                  .map((page, index, pages) => (
                    <React.Fragment key={page}>
                      {index > 0 &&
                        page - pages[index - 1] > 1 && (
                          <span className="pv-page-dots">...</span>
                        )}

                      <button
                        type="button"
                        className={`pv-page-btn ${
                          safePage === page ? "active" : ""
                        }`}
                        onClick={() => goToPage(page)}
                      >
                        {page}
                      </button>
                    </React.Fragment>
                  ))}

                <button
                  type="button"
                  className="pv-page-btn pv-page-btn--arrow"
                  disabled={safePage === totalPages}
                  onClick={() => goToPage(safePage + 1)}
                  aria-label="Next page"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </>
        ) : (
          /* EMPTY STATE */
          <div className="pv-empty">
            <div className="pv-empty__icon">
              <CreditCard size={29} />
            </div>

            <h3>
              {searchText
                ? "No Payment Voucher Found"
                : "No Payment Vouchers Yet"}
            </h3>

            <p>
              {searchText
                ? "No records match your search. Try another voucher number, ledger or expense type."
                : "There are no payment voucher records available. Add a voucher to get started."}
            </p>

            {!searchText && (
              <button
                type="button"
                className="pv-empty__add"
                onClick={openAddDrawer}
              >
                <Plus size={16} />
                Add Voucher
              </button>
            )}
          </div>
        )}
      </div>

      {/* ADD / EDIT POPUP */}
      {drawerOpen &&
        createPortal(
          <div className="pv-drawer-layer">
            <button
              type="button"
              className="pv-backdrop"
              aria-label="Close voucher form"
              onClick={closeDrawer}
            />

            <form
              className="pv-drawer"
              role="dialog"
              aria-modal="true"
              aria-labelledby="pv-drawer-title"
              onSubmit={handleSubmit}
            >
              {/* POPUP HEADER */}
              <div className="pv-drawer__header">
                <div>
                  <span className="pv-drawer__eyebrow">
                    ACCOUNTS MANAGEMENT
                  </span>

                  <h2 id="pv-drawer-title">
                    {editingId !== null
                      ? "Edit Payment Voucher"
                      : "Payment Voucher"}
                  </h2>

                  <p>
                    {editingId !== null
                      ? "Update the payment voucher details."
                      : "Enter the details to create a new payment voucher."}
                  </p>
                </div>

                <button
                  type="button"
                  className="pv-drawer__close"
                  onClick={closeDrawer}
                  aria-label="Close"
                >
                  <X size={19} />
                </button>
              </div>

              {/* POPUP ACTION BUTTONS */}
              <div className="pv-drawer__footer">
                <button
                  type="button"
                  className="pv-btn pv-btn--cancel"
                  onClick={closeDrawer}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="pv-btn pv-btn--primary pv-submit"
                >
                  <CheckCircle2 size={16} />
                  {editingId !== null ? "Update" : "Add"}
                </button>
              </div>

              {/* POPUP FORM CONTENT - REMARK REMOVED */}
              <div className="pv-form__body">
                <div className="pv-form-section">
                  <div className="pv-form-section__title">
                    <div className="pv-form-section__icon">
                      <CreditCard size={18} />
                    </div>

                    <div>
                      <h3>Voucher Information</h3>
                      <p>
                        Enter voucher and payment details below.
                      </p>
                    </div>
                  </div>

                  <div className="pv-form-grid pv-form-grid--three">
                    <div className="pv-field">
                      <label htmlFor="pv-voucher-no">
                        Voucher No <span>*</span>
                      </label>

                      <input
                        id="pv-voucher-no"
                        type="text"
                        value={form.voucherNo}
                        onChange={(event) =>
                          updateField("voucherNo", event.target.value)
                        }
                        placeholder="Voucher No."
                        required
                      />
                    </div>

                    <div className="pv-field">
                      <label htmlFor="pv-ref-no">Ref No.</label>

                      <input
                        id="pv-ref-no"
                        type="text"
                        value={form.refNo}
                        onChange={(event) =>
                          updateField("refNo", event.target.value)
                        }
                        placeholder="Reference No."
                      />
                    </div>

                    <div className="pv-field">
                      <label htmlFor="pv-date">
                        Vo. Date <span>*</span>
                      </label>

                      <div className="pv-date-input">
                        <input
                          id="pv-date"
                          type="date"
                          value={form.date}
                          onChange={(event) =>
                            updateField("date", event.target.value)
                          }
                          required
                        />

                        <CalendarDays size={15} />
                      </div>
                    </div>
                  </div>

                  <div className="pv-field">
                    <label htmlFor="pv-ledger">
                      Select Ledger <span>*</span>
                    </label>

                    <div className="pv-select-wrap">
                      <select
                        id="pv-ledger"
                        value={form.ledger}
                        onChange={(event) =>
                          updateField("ledger", event.target.value)
                        }
                        required
                      >
                        <option value="">Select Ledger</option>

                        {LEDGER_OPTIONS.map((ledger) => (
                          <option key={ledger} value={ledger}>
                            {ledger}
                          </option>
                        ))}
                      </select>

                      <ChevronDown size={17} />
                    </div>
                  </div>

                  <div className="pv-field">
                    <label htmlFor="pv-expense-type">
                      Select Expense Type <span>*</span>
                    </label>

                    <div className="pv-select-wrap">
                      <select
                        id="pv-expense-type"
                        value={form.expenseType}
                        onChange={(event) =>
                          updateField("expenseType", event.target.value)
                        }
                        required
                      >
                        <option value="">Select Expense Type</option>

                        {EXPENSE_OPTIONS.map((expense) => (
                          <option key={expense} value={expense}>
                            {expense}
                          </option>
                        ))}
                      </select>

                      <ChevronDown size={17} />
                    </div>
                  </div>

                  <div className="pv-field">
                    <label htmlFor="pv-amount">
                      Amount <span>*</span>
                    </label>

                    <div className="pv-amount-input">
                      <span>₹</span>

                      <input
                        id="pv-amount"
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={form.amount}
                        onChange={(event) =>
                          updateField("amount", event.target.value)
                        }
                        placeholder="Enter Amount"
                        required
                      />
                    </div>
                  </div>

                  <div className="pv-field">
                    <label htmlFor="pv-payment-mode">
                      Payment Mode <span>*</span>
                    </label>

                    <div className="pv-select-wrap">
                      <select
                        id="pv-payment-mode"
                        value={form.paymentMode}
                        onChange={(event) =>
                          updateField("paymentMode", event.target.value)
                        }
                        required
                      >
                        <option value="">Select Payment Mode</option>

                        {PAYMENT_MODES.map((mode) => (
                          <option key={mode} value={mode}>
                            {mode}
                          </option>
                        ))}
                      </select>

                      <ChevronDown size={17} />
                    </div>
                  </div>

                  {/* VALIDATION MESSAGE */}
                  {formError && (
                    <div className="pv-form-error" role="alert">
                      <AlertCircle size={16} />
                      {formError}
                    </div>
                  )}
                </div>
              </div>
            </form>
          </div>,
          document.body
        )}

      {/* DELETE CONFIRMATION POPUP */}
      {deleteId !== null &&
        createPortal(
          <div className="pv-delete-layer">
            <button
              type="button"
              className="pv-delete-backdrop"
              aria-label="Close delete confirmation"
              onClick={() => setDeleteId(null)}
            />

            <div
              className="pv-delete-modal"
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="pv-delete-title"
            >
              <button
                type="button"
                className="pv-delete-modal__close"
                onClick={() => setDeleteId(null)}
                aria-label="Close"
              >
                <X size={17} />
              </button>

              <div className="pv-delete-modal__icon">
                <Trash2 size={23} />
              </div>

              <h3 id="pv-delete-title">
                Delete Payment Voucher?
              </h3>

              <p>
                Are you sure you want to delete voucher{" "}
                <strong>#{deleteVoucher?.voucherNo}</strong>? This action
                cannot be undone.
              </p>

              <div className="pv-delete-modal__actions">
                <button
                  type="button"
                  className="pv-btn pv-btn--cancel"
                  onClick={() => setDeleteId(null)}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className="pv-btn pv-btn--delete"
                  onClick={confirmDelete}
                >
                  <Trash2 size={15} />
                  Delete
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="pv-toast">
          <CheckCircle2 size={17} />

          <span>{toast}</span>

          <button
            type="button"
            onClick={() => setToast("")}
            aria-label="Dismiss notification"
          >
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
