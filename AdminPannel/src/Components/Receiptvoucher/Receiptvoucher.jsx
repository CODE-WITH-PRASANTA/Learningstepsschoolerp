
import React, { useEffect, useMemo, useState } from "react";
import {
  Plus, Search, Printer, FileSpreadsheet, Pencil, Trash2, X,
  ReceiptText, Wallet, IndianRupee, ClipboardList, ChevronLeft,
  ChevronRight, CalendarDays, Eye
} from "lucide-react";
import "./Receiptvoucher.css";

const INITIAL_RECEIPTS = [
  { id: 1, voucherNo: "RV-2026-001", refNo: "REF-1001", date: "2026-12-01", ledger: "Rahul Sharma", incomeType: "Tuition Fees", amount: 8500, paymentMode: "Cash", remark: "December tuition fee" },
  { id: 2, voucherNo: "RV-2026-002", refNo: "REF-1002", date: "2026-12-02", ledger: "Priya Das", incomeType: "Admission Fees", amount: 12000, paymentMode: "Online", remark: "New admission payment" },
  { id: 3, voucherNo: "RV-2026-003", refNo: "REF-1003", date: "2026-12-03", ledger: "Amit Kumar", incomeType: "Examination Fees", amount: 2500, paymentMode: "Bank", remark: "Annual examination fee" },
  { id: 4, voucherNo: "RV-2026-004", refNo: "REF-1004", date: "2026-12-04", ledger: "Neha Singh", incomeType: "Transport Fees", amount: 1800, paymentMode: "UPI", remark: "Transport fee collection" },
  { id: 5, voucherNo: "RV-2026-005", refNo: "REF-1005", date: "2026-12-05", ledger: "Mohit Das", incomeType: "Library Fees", amount: 700, paymentMode: "Cash", remark: "Library fee" },
  { id: 6, voucherNo: "RV-2026-006", refNo: "REF-1006", date: "2026-12-06", ledger: "Sakil Khan", incomeType: "Tuition Fees", amount: 8500, paymentMode: "Online", remark: "Monthly tuition fee" },
  { id: 7, voucherNo: "RV-2026-007", refNo: "REF-1007", date: "2026-12-07", ledger: "Anjana Patel", incomeType: "Fine", amount: 300, paymentMode: "Cash", remark: "Late fee collection" },
  { id: 8, voucherNo: "RV-2026-008", refNo: "REF-1008", date: "2026-12-08", ledger: "Rohan Das", incomeType: "Other Income", amount: 1500, paymentMode: "Bank", remark: "Miscellaneous receipt" },
  { id: 9, voucherNo: "RV-2026-009", refNo: "REF-1009", date: "2026-12-09", ledger: "Kavita Mishra", incomeType: "Tuition Fees", amount: 8500, paymentMode: "UPI", remark: "Monthly tuition fee" },
  { id: 10, voucherNo: "RV-2026-010", refNo: "REF-1010", date: "2026-12-10", ledger: "Suman Das", incomeType: "Admission Fees", amount: 10000, paymentMode: "Cash", remark: "Admission payment" }
];

const LEDGER_OPTIONS = [
  "Rahul Sharma", "Priya Das", "Amit Kumar", "Neha Singh",
  "Mohit Das", "Sakil Khan", "Anjana Patel", "Rohan Das",
  "Kavita Mishra", "Suman Das", "Walk-in Customer", "Other Ledger"
];

const INCOME_OPTIONS = [
  "Tuition Fees", "Admission Fees", "Examination Fees",
  "Transport Fees", "Library Fees", "Fine", "Other Income"
];

const EMPTY_FORM = {
  voucherNo: "",
  refNo: "",
  date: new Date().toISOString().slice(0, 10),
  ledger: "",
  incomeType: "",
  amount: "",
  paymentMode: "Cash",
  remark: ""
};

const formatAmount = amount =>
  Number(amount || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2
  });

const formatDate = date => {
  if (!date) return "-";
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
};

export default function Receiptvoucher() {
  const [receipts, setReceipts] = useState(INITIAL_RECEIPTS);
  const [search, setSearch] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [deleteId, setDeleteId] = useState(null);
  const [viewReceipt, setViewReceipt] = useState(null);
  const [page, setPage] = useState(1);

  const pageSize = 10;

  /* BODY SCROLL LOCK */
  useEffect(() => {
    const locked = drawerOpen || deleteId !== null || viewReceipt !== null;
    document.body.style.overflow = locked ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen, deleteId, viewReceipt]);

  /* FILTER */
  const filteredReceipts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return receipts;

    return receipts.filter(item =>
      [
        item.voucherNo,
        item.refNo,
        item.date,
        item.ledger,
        item.incomeType,
        item.paymentMode,
        item.remark,
        String(item.amount)
      ].join(" ").toLowerCase().includes(query)
    );
  }, [receipts, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredReceipts.length / pageSize)
  );

  const paginatedReceipts = filteredReceipts.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  useEffect(() => {
    setPage(1);
  }, [search]);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  /* SUMMARY */
  const totalAmount = receipts.reduce(
    (sum, item) => sum + Number(item.amount || 0), 0
  );

  const cashTotal = receipts
    .filter(item => item.paymentMode === "Cash")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const onlineTotal = receipts
    .filter(item => ["Online", "UPI", "Bank"].includes(item.paymentMode))
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  /* DRAWER HANDLERS */
  const openAddDrawer = () => {
    const nextNumber = Math.max(
      0,
      ...receipts.map(item => Number(item.id) || 0)
    ) + 1;

    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      voucherNo: `RV-2026-${String(nextNumber).padStart(3, "0")}`,
      date: new Date().toISOString().slice(0, 10)
    });
    setErrors({});
    setDrawerOpen(true);
  };

  const openEditDrawer = receipt => {
    setEditingId(receipt.id);
    setForm({
      ...receipt,
      amount: String(receipt.amount)
    });
    setErrors({});
    setViewReceipt(null);
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
    setErrors({});
  };

  const handleChange = event => {
    const { name, value } = event.target;
    setForm(previous => ({ ...previous, [name]: value }));
    setErrors(previous => ({ ...previous, [name]: "" }));
  };

  /* VALIDATION */
  const validateForm = () => {
    const nextErrors = {};

    if (!form.voucherNo.trim()) nextErrors.voucherNo = "Voucher number is required";
    if (!form.date) nextErrors.date = "Please select voucher date";
    if (!form.ledger) nextErrors.ledger = "Please select ledger";
    if (!form.incomeType) nextErrors.incomeType = "Please select income type";
    if (!form.amount || Number(form.amount) <= 0) nextErrors.amount = "Enter a valid amount";
    if (!form.paymentMode) nextErrors.paymentMode = "Please select payment mode";
    if (form.remark.length > 150) nextErrors.remark = "Maximum 150 characters allowed";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  /* SAVE / UPDATE */
  const saveReceipt = event => {
    event.preventDefault();
    if (!validateForm()) return;

    const receiptData = {
      ...form,
      amount: Number(form.amount)
    };

    if (editingId !== null) {
      setReceipts(previous =>
        previous.map(item =>
          item.id === editingId ? { ...item, ...receiptData } : item
        )
      );
    } else {
      setReceipts(previous => [
        { id: Date.now(), ...receiptData },
        ...previous
      ]);
    }

    closeDrawer();
    setSearch("");
    setPage(1);
  };

  /* DELETE */
  const confirmDelete = () => {
    if (deleteId === null) return;

    setReceipts(previous =>
      previous.filter(item => item.id !== deleteId)
    );
    setDeleteId(null);
  };

  /* EXPORT */
  const exportCSV = () => {
    const headers = [
      "Voucher No", "Reference No", "Date", "Ledger",
      "Income Type", "Amount", "Payment Mode", "Remark"
    ];

    const rows = filteredReceipts.map(item => [
      item.voucherNo, item.refNo, item.date, item.ledger,
      item.incomeType, item.amount, item.paymentMode, item.remark
    ]);

    const escapeCSV = value =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csv = [
      headers.map(escapeCSV).join(","),
      ...rows.map(row => row.map(escapeCSV).join(","))
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "receipt-vouchers.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  /* PRINT */
  const handlePrint = () => {
    const rows = filteredReceipts.map(item => `
      <tr>
        <td>${item.voucherNo}</td>
        <td>${formatDate(item.date)}</td>
        <td>${item.ledger}</td>
        <td>${item.incomeType}</td>
        <td>${item.paymentMode}</td>
        <td>₹${formatAmount(item.amount)}</td>
        <td>${item.remark || "-"}</td>
      </tr>
    `).join("");

    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>Receipt Voucher</title>
          <style>
            body{font-family:Arial,sans-serif;padding:25px;color:#252a31}
            h2{margin-bottom:5px}
            table{width:100%;border-collapse:collapse;margin-top:20px}
            th,td{border:1px solid #dce5ed;padding:10px;text-align:left;font-size:12px}
            th{background:#eaf5fd;color:#3188c7}
          </style>
        </head>
        <body>
          <h2>Receipt Voucher Report</h2>
          <p>Printed on ${new Date().toLocaleDateString("en-IN")}</p>
          <table>
            <thead><tr><th>Voucher No.</th><th>Date</th><th>Ledger</th><th>Income Type</th><th>Payment</th><th>Amount</th><th>Remark</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  /* ACTION BUTTONS */
  const ReceiptActions = ({ receipt }) => (
    <div className="rv-row-actions">
      <button
        type="button"
        title="View"
        aria-label="View receipt"
        onClick={() => setViewReceipt(receipt)}
      >
        <Eye size={15} />
      </button>
      <button
        type="button"
        title="Edit"
        aria-label="Edit receipt"
        onClick={() => openEditDrawer(receipt)}
      >
        <Pencil size={15} />
      </button>
      <button
        type="button"
        title="Delete"
        aria-label="Delete receipt"
        className="rv-delete-action"
        onClick={() => setDeleteId(receipt.id)}
      >
        <Trash2 size={15} />
      </button>
    </div>
  );

  return (
    <div className="receipt-voucher-page">
      {/* PAGE HEADER */}
      <div className="rv-page-header">
        <div className="rv-page-title">
          <h2>Receipt Voucher</h2>
          <p>Home&nbsp; › &nbsp;Accounts&nbsp; › &nbsp;Receipt-voucher</p>
        </div>

        <div className="rv-header-actions">
          <button className="rv-btn rv-btn-primary" onClick={openAddDrawer}>
            <Plus size={16} /> Add Receipt
          </button>
          <button className="rv-btn rv-btn-outline" onClick={handlePrint}>
            <Printer size={15} /> Print
          </button>
          <button className="rv-btn rv-btn-outline" onClick={exportCSV}>
            <FileSpreadsheet size={15} /> Excel
          </button>
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="rv-summary-grid">
        <div className="rv-summary-card">
          <div className="rv-summary-icon"><ReceiptText size={21} /></div>
          <div>
            <h4>Total Receipts</h4>
            <strong>{receipts.length}</strong>
          </div>
        </div>

        <div className="rv-summary-card">
          <div className="rv-summary-icon"><IndianRupee size={21} /></div>
          <div>
            <h4>Total Amount</h4>
            <strong>₹{formatAmount(totalAmount)}</strong>
          </div>
        </div>

        <div className="rv-summary-card">
          <div className="rv-summary-icon"><Wallet size={21} /></div>
          <div>
            <h4>Cash Collection</h4>
            <strong>₹{formatAmount(cashTotal)}</strong>
          </div>
        </div>

        <div className="rv-summary-card">
          <div className="rv-summary-icon"><ClipboardList size={21} /></div>
          <div>
            <h4>Online / Bank</h4>
            <strong>₹{formatAmount(onlineTotal)}</strong>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="rv-content-panel">
        <div className="rv-toolbar">
          <div className="rv-search">
            <Search size={17} className="rv-search-icon" />
            <input
              type="text"
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Search Voucher No / Ledger"
            />
          </div>
        </div>

        {/* DESKTOP TABLE */}
        <div className="rv-table-wrapper">
          <table className="rv-table">
            <thead>
              <tr>
                <th>Voucher No.</th>
                <th>Ref No.</th>
                <th>Voucher Date</th>
                <th>Ledger</th>
                <th>Income Type</th>
                <th>Payment Mode</th>
                <th>Amount</th>
                <th>Remark</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {paginatedReceipts.map(item => (
                <tr key={item.id}>
                  <td><span className="rv-voucher-number">{item.voucherNo}</span></td>
                  <td>{item.refNo || "-"}</td>
                  <td>{formatDate(item.date)}</td>
                  <td>{item.ledger}</td>
                  <td>{item.incomeType}</td>
                  <td><span className="rv-payment-tag">{item.paymentMode}</span></td>
                  <td><strong>₹{formatAmount(item.amount)}</strong></td>
                  <td className="rv-remark-cell">{item.remark || "-"}</td>
                  <td><ReceiptActions receipt={item} /></td>
                </tr>
              ))}
            </tbody>
          </table>

          {paginatedReceipts.length === 0 && (
            <div className="rv-empty">
              <ReceiptText size={34} />
              <h3>No Receipt Voucher Found</h3>
              <p>Try another search or add a new receipt voucher.</p>
            </div>
          )}
        </div>

        {/* MOBILE CARDS */}
        <div className="rv-mobile-list">
          {paginatedReceipts.map(item => (
            <div className="rv-mobile-card" key={item.id}>
              <div className="rv-mobile-card-top">
                <div>
                  <h4>{item.voucherNo}</h4>
                  <p>{formatDate(item.date)} · {item.refNo || "No Ref."}</p>
                </div>
                <span className="rv-payment-tag">{item.paymentMode}</span>
              </div>

              <div className="rv-mobile-info">
                <div className="rv-mobile-info-item">
                  <span>Ledger</span>
                  <strong>{item.ledger}</strong>
                </div>
                <div className="rv-mobile-info-item">
                  <span>Income Type</span>
                  <strong>{item.incomeType}</strong>
                </div>
                <div className="rv-mobile-info-item">
                  <span>Reference No.</span>
                  <strong>{item.refNo || "-"}</strong>
                </div>
                <div className="rv-mobile-info-item">
                  <span>Remark</span>
                  <strong>{item.remark || "-"}</strong>
                </div>
              </div>

              <div className="rv-mobile-card-footer">
                <strong>₹{formatAmount(item.amount)}</strong>
                <ReceiptActions receipt={item} />
              </div>
            </div>
          ))}

          {paginatedReceipts.length === 0 && (
            <div className="rv-empty">
              <ReceiptText size={34} />
              <h3>No Receipt Voucher Found</h3>
              <p>Try another search or add a new receipt voucher.</p>
            </div>
          )}
        </div>

        {/* PAGINATION */}
        {filteredReceipts.length > 0 && (
          <div className="rv-pagination">
            <span>
              Showing {(page - 1) * pageSize + 1} to{" "}
              {Math.min(page * pageSize, filteredReceipts.length)} of{" "}
              {filteredReceipts.length} receipts
            </span>

            <div className="rv-pagination-actions">
              <button
                disabled={page <= 1}
                onClick={() => setPage(previous => Math.max(1, previous - 1))}
                aria-label="Previous page"
              >
                <ChevronLeft size={16} />
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1)
                .map(number => (
                  <button
                    key={number}
                    className={page === number ? "active" : ""}
                    onClick={() => setPage(number)}
                  >
                    {number}
                  </button>
                ))}

              <button
                disabled={page >= totalPages}
                onClick={() => setPage(previous => Math.min(totalPages, previous + 1))}
                aria-label="Next page"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ADD / EDIT DRAWER */}
      {drawerOpen && (
        <div
          className="rv-drawer-overlay"
          onMouseDown={event => {
            if (event.target === event.currentTarget) closeDrawer();
          }}
        >
          <div className="rv-drawer" role="dialog" aria-modal="true">
            {/* FIXED HEADER: ADD / UPDATE + X */}
            <div className="rv-drawer-header">
              <div className="rv-drawer-heading">
                <h3>
                  {editingId !== null ? "Edit Receipt Voucher" : "Add Receipt Voucher"}
                </h3>
                <p>Enter receipt details below</p>
              </div>

              <div className="rv-drawer-header-actions">
                <button
                  type="submit"
                  form="rv-receipt-form"
                  className="rv-btn rv-btn-primary"
                >
                  {editingId !== null ? (
                    <><Pencil size={14} /> Update</>
                  ) : (
                    <><Plus size={15} /> Add</>
                  )}
                </button>

                <button
                  type="button"
                  className="rv-icon-btn"
                  onClick={closeDrawer}
                  aria-label="Close drawer"
                >
                  <X size={19} />
                </button>
              </div>
            </div>

            {/* FORM: ONLY THIS MIDDLE AREA SCROLLS */}
            <form
              id="rv-receipt-form"
              className="rv-drawer-form"
              onSubmit={saveReceipt}
              noValidate
            >
              <div className="rv-drawer-body">
                <div className="rv-form-grid">
                  <div className="rv-form-group">
                    <label>Voucher No. <b>*</b></label>
                    <input
                      name="voucherNo"
                      value={form.voucherNo}
                      onChange={handleChange}
                      readOnly
                    />
                    {errors.voucherNo && <small>{errors.voucherNo}</small>}
                  </div>

                  <div className="rv-form-group">
                    <label>Ref No.</label>
                    <input
                      name="refNo"
                      value={form.refNo}
                      onChange={handleChange}
                      placeholder="Enter reference no."
                    />
                  </div>

                  <div className="rv-form-group">
                    <label>Vo. Date <b>*</b></label>
                    <div className="rv-date-input">
                      <input
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                      />
                      <CalendarDays size={16} />
                    </div>
                    {errors.date && <small>{errors.date}</small>}
                  </div>

                  <div className="rv-form-group full-width">
                    <label>Select Ledger <b>*</b></label>
                    <select name="ledger" value={form.ledger} onChange={handleChange}>
                      <option value="">Select Ledger</option>
                      {LEDGER_OPTIONS.map(option => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                    {errors.ledger && <small>{errors.ledger}</small>}
                  </div>

                  <div className="rv-form-group full-width">
                    <label>Select Income Type <b>*</b></label>
                    <select
                      name="incomeType"
                      value={form.incomeType}
                      onChange={handleChange}
                    >
                      <option value="">Select Income Type</option>
                      {INCOME_OPTIONS.map(option => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                    {errors.incomeType && <small>{errors.incomeType}</small>}
                  </div>

                  <div className="rv-form-group full-width">
                    <label>Amount <b>*</b></label>
                    <input
                      type="number"
                      name="amount"
                      min="1"
                      value={form.amount}
                      onChange={handleChange}
                      placeholder="Enter amount"
                    />
                    {errors.amount && <small>{errors.amount}</small>}
                  </div>

                  <div className="rv-form-group full-width">
                    <label>Payment Mode <b>*</b></label>
                    <select
                      name="paymentMode"
                      value={form.paymentMode}
                      onChange={handleChange}
                    >
                      <option value="">Select Payment Mode</option>
                      <option value="Cash">Cash</option>
                      <option value="Online">Online</option>
                      <option value="UPI">UPI</option>
                      <option value="Bank">Bank</option>
                      <option value="Cheque">Cheque</option>
                    </select>
                    {errors.paymentMode && <small>{errors.paymentMode}</small>}
                  </div>

                  <div className="rv-form-group full-width">
                    <label>Remark</label>
                    <textarea
                      name="remark"
                      value={form.remark}
                      onChange={handleChange}
                      maxLength={150}
                      rows={3}
                      placeholder="Remark"
                    />
                    <span className="rv-character-count">
                      {form.remark.length}/150 characters
                    </span>
                    {errors.remark && <small>{errors.remark}</small>}
                  </div>
                </div>
              </div>

              {/* FIXED FOOTER: CANCEL */}
              <div className="rv-drawer-footer">
                <button
                  type="button"
                  className="rv-btn rv-btn-outline"
                  onClick={closeDrawer}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION */}
      {deleteId !== null && (
        <div
          className="rv-confirm-overlay"
          onMouseDown={event => {
            if (event.target === event.currentTarget) setDeleteId(null);
          }}
        >
          <div className="rv-confirm-box" role="dialog" aria-modal="true">
            <div className="rv-confirm-header">
              <div>
                <h3>Delete Receipt Voucher</h3>
                <p>Confirm your action</p>
              </div>

              <div className="rv-confirm-header-actions">
                <button
                  className="rv-btn rv-btn-danger"
                  onClick={confirmDelete}
                >
                  <Trash2 size={14} /> Delete
                </button>
                <button
                  className="rv-icon-btn"
                  onClick={() => setDeleteId(null)}
                  aria-label="Close"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <p>
              Are you sure you want to delete this receipt voucher?
              This action cannot be undone.
            </p>

            <div className="rv-confirm-footer">
              <button
                className="rv-btn rv-btn-outline"
                onClick={() => setDeleteId(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIEW RECEIPT */}
      {viewReceipt && (
        <div
          className="rv-confirm-overlay"
          onMouseDown={event => {
            if (event.target === event.currentTarget) setViewReceipt(null);
          }}
        >
          <div className="rv-confirm-box rv-view-box" role="dialog" aria-modal="true">
            <div className="rv-confirm-header">
              <div>
                <h3>Receipt Details</h3>
                <p>Receipt voucher information</p>
              </div>
              <button
                className="rv-icon-btn"
                onClick={() => setViewReceipt(null)}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="rv-view-details">
              {[
                ["Voucher No.", viewReceipt.voucherNo],
                ["Reference No.", viewReceipt.refNo || "-"],
                ["Voucher Date", formatDate(viewReceipt.date)],
                ["Ledger", viewReceipt.ledger],
                ["Income Type", viewReceipt.incomeType],
                ["Amount", `₹${formatAmount(viewReceipt.amount)}`],
                ["Payment Mode", viewReceipt.paymentMode],
                ["Remark", viewReceipt.remark || "-"]
              ].map(([label, value]) => (
                <div className="rv-view-item" key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>

            <div className="rv-view-footer">
              <button
                className="rv-btn rv-btn-outline"
                onClick={() => setViewReceipt(null)}
              >
                Cancel
              </button>
              <button
                className="rv-btn rv-btn-primary"
                onClick={() => openEditDrawer(viewReceipt)}
              >
                <Pencil size={14} /> Edit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
