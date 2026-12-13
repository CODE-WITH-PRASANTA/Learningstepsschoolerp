
import React, { useMemo, useState } from "react";
import {
  Plus, Search, Printer, FileSpreadsheet, Pencil, Trash2, X,
  ReceiptText, Wallet, IndianRupee, ClipboardList, ChevronLeft,
  ChevronRight, CalendarDays, Eye
} from "lucide-react";
import "./Generalvoucher.css";

const INITIAL_VOUCHERS = [
  { id: 1, voucherNo: "GV-2026-001", date: "2026-12-01", type: "Payment", account: "Office Expenses", party: "ABC Stationery", paymentMode: "Cash", reference: "REF-1001", amount: 4500, narration: "Purchase of office stationery", status: "Paid" },
  { id: 2, voucherNo: "GV-2026-002", date: "2026-12-02", type: "Receipt", account: "Tuition Fees", party: "Rahul Sharma", paymentMode: "Online", reference: "TXN-1002", amount: 8500, narration: "Monthly tuition fee collection", status: "Received" },
  { id: 3, voucherNo: "GV-2026-003", date: "2026-12-03", type: "Payment", account: "Salary Expenses", party: "Staff Salary", paymentMode: "Bank", reference: "REF-1003", amount: 25000, narration: "Monthly staff salary", status: "Paid" },
  { id: 4, voucherNo: "GV-2026-004", date: "2026-12-04", type: "Receipt", account: "Admission Fees", party: "Priya Das", paymentMode: "Cash", reference: "REF-1004", amount: 12000, narration: "New admission fee", status: "Received" },
  { id: 5, voucherNo: "GV-2026-005", date: "2026-12-05", type: "Payment", account: "Transport Expenses", party: "Transport Service", paymentMode: "Bank", reference: "TXN-1005", amount: 6800, narration: "Bus maintenance", status: "Paid" },
  { id: 6, voucherNo: "GV-2026-006", date: "2026-12-06", type: "Payment", account: "Electricity Expenses", party: "Electricity Department", paymentMode: "Online", reference: "TXN-1006", amount: 3800, narration: "Monthly electricity bill", status: "Paid" },
  { id: 7, voucherNo: "GV-2026-007", date: "2026-12-07", type: "Receipt", account: "Examination Fees", party: "Amit Kumar", paymentMode: "Bank", reference: "REF-1007", amount: 2500, narration: "Examination fee received", status: "Received" },
  { id: 8, voucherNo: "GV-2026-008", date: "2026-12-08", type: "Payment", account: "Maintenance Expenses", party: "Building Services", paymentMode: "Cash", reference: "REF-1008", amount: 5600, narration: "Classroom maintenance work", status: "Paid" },
  { id: 9, voucherNo: "GV-2026-009", date: "2026-12-09", type: "Journal", account: "General Account", party: "Internal Adjustment", paymentMode: "Journal", reference: "JV-1009", amount: 7500, narration: "Internal account adjustment", status: "Posted" }
];

const EMPTY_FORM = {
  date: "2026-12-10", type: "Payment", account: "", party: "",
  paymentMode: "Cash", reference: "", amount: "", narration: "", status: "Paid"
};

const money = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN")}`;

const formatDate = (value) => {
  if (!value) return "-";
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit", month: "short", year: "numeric"
  });
};

export default function Generalvoucher() {
  const [vouchers, setVouchers] = useState(INITIAL_VOUCHERS);
  const [searchText, setSearchText] = useState("");
  const [page, setPage] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteId, setDeleteId] = useState(null);
  const [viewVoucher, setViewVoucher] = useState(null);
  const [error, setError] = useState("");
  const pageSize = 6;

  const filtered = useMemo(() => {
    const q = searchText.toLowerCase().trim();
    return vouchers.filter((v) =>
      [v.voucherNo, v.type, v.account, v.party, v.paymentMode, v.reference, v.status]
        .join(" ").toLowerCase().includes(q)
    );
  }, [vouchers, searchText]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);
  const totalAmount = vouchers.reduce((sum, v) => sum + Number(v.amount || 0), 0);
  const receiptTotal = vouchers.filter(v => v.type === "Receipt").reduce((s, v) => s + Number(v.amount || 0), 0);
  const paymentTotal = vouchers.filter(v => v.type === "Payment").reduce((s, v) => s + Number(v.amount || 0), 0);

  const updateForm = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setError("");
  };

  const openAddDrawer = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, date: new Date().toISOString().slice(0, 10) });
    setError("");
    setDrawerOpen(true);
  };

  const openEditDrawer = (voucher) => {
    setEditingId(voucher.id);
    setForm({ ...voucher, amount: String(voucher.amount) });
    setError("");
    setViewVoucher(null);
    setDrawerOpen(true);
  };

  const saveVoucher = (e) => {
    e.preventDefault();
    if (!form.date || !form.account.trim() || !form.party.trim() || Number(form.amount) <= 0) {
      setError("Please fill all required fields and enter a valid amount.");
      return;
    }

    if (editingId) {
      setVouchers(prev => prev.map(v => v.id === editingId
        ? { ...form, id: editingId, amount: Number(form.amount) }
        : v
      ));
    } else {
      const nextId = Math.max(0, ...vouchers.map(v => v.id)) + 1;
      setVouchers(prev => [{
        ...form,
        id: nextId,
        voucherNo: `GV-2026-${String(nextId).padStart(3, "0")}`,
        amount: Number(form.amount)
      }, ...prev]);
      setPage(1);
    }
    setDrawerOpen(false);
  };

  const confirmDelete = () => {
    setVouchers(prev => prev.filter(v => v.id !== deleteId));
    setDeleteId(null);
  };

  const exportCSV = () => {
    const headers = ["Voucher No", "Date", "Type", "Account", "Party", "Payment Mode", "Reference", "Amount", "Status", "Narration"];
    const rows = filtered.map(v => [
      v.voucherNo, v.date, v.type, v.account, v.party,
      v.paymentMode, v.reference, v.amount, v.status, v.narration
    ]);
    const csv = [headers, ...rows].map(row =>
      row.map(cell => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(",")
    ).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "general-vouchers.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const printVouchers = () => window.print();

  const VoucherActions = ({ voucher }) => (
    <div className="gv-row-actions">
      <button type="button" title="View" onClick={() => setViewVoucher(voucher)}><Eye size={15} /></button>
      <button type="button" title="Edit" onClick={() => openEditDrawer(voucher)}><Pencil size={15} /></button>
      <button type="button" title="Delete" className="gv-delete-action" onClick={() => setDeleteId(voucher.id)}><Trash2 size={15} /></button>
    </div>
  );

  return (
    <div className="general-voucher-page">
      <div className="gv-page-header">
        <div className="gv-page-title">
          <h2>General Voucher</h2>
          <p>Manage all your general payment and receipt vouchers.</p>
        </div>
        <div className="gv-header-actions">
          <button className="gv-btn gv-btn-primary" onClick={openAddDrawer}><Plus size={16} /> Add Voucher</button>
        </div>
      </div>

      <div className="gv-summary-grid">
        <div className="gv-summary-card"><div className="gv-summary-icon"><ReceiptText /></div><div><h4>Total Vouchers</h4><strong>{vouchers.length}</strong></div></div>
        <div className="gv-summary-card"><div className="gv-summary-icon"><Wallet /></div><div><h4>Total Amount</h4><strong>{money(totalAmount)}</strong></div></div>
        <div className="gv-summary-card"><div className="gv-summary-icon"><IndianRupee /></div><div><h4>Total Receipts</h4><strong>{money(receiptTotal)}</strong></div></div>
        <div className="gv-summary-card"><div className="gv-summary-icon"><ClipboardList /></div><div><h4>Total Payments</h4><strong>{money(paymentTotal)}</strong></div></div>
      </div>

      <div className="gv-content-panel">
        <div className="gv-toolbar">
          <div className="gv-search">
            <Search className="gv-search-icon" size={17} />
            <input value={searchText} onChange={e => { setSearchText(e.target.value); setPage(1); }} placeholder="Search voucher, party, account..." />
          </div>
          <div className="gv-toolbar-actions">
            <button className="gv-btn gv-btn-outline" onClick={printVouchers}><Printer size={15} /> Print</button>
            <button className="gv-btn gv-btn-outline" onClick={exportCSV}><FileSpreadsheet size={15} /> Export</button>
          </div>
        </div>

        <div className="gv-table-wrapper">
          <table className="gv-table">
            <thead><tr><th>Voucher No.</th><th>Date</th><th>Type</th><th>Account</th><th>Party Name</th><th>Payment Mode</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {visible.map(v => (
                <tr key={v.id}>
                  <td><span className="gv-voucher-number">{v.voucherNo}</span></td>
                  <td>{formatDate(v.date)}</td><td>{v.type}</td><td>{v.account}</td><td>{v.party}</td><td>{v.paymentMode}</td>
                  <td><strong>{money(v.amount)}</strong></td><td><span className="gv-status">{v.status}</span></td>
                  <td><VoucherActions voucher={v} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          {visible.length === 0 && <div className="gv-empty">No vouchers found.</div>}
        </div>

        <div className="gv-mobile-list">
          {visible.map(v => (
            <div className="gv-mobile-card" key={v.id}>
              <div className="gv-mobile-card-top">
                <div><h4>{v.voucherNo}</h4><p>{formatDate(v.date)} · {v.type}</p></div>
                <span className="gv-status">{v.status}</span>
              </div>
              <div className="gv-mobile-info">
                <div className="gv-mobile-info-item"><span>Account</span><strong>{v.account}</strong></div>
                <div className="gv-mobile-info-item"><span>Party Name</span><strong>{v.party}</strong></div>
                <div className="gv-mobile-info-item"><span>Payment Mode</span><strong>{v.paymentMode}</strong></div>
                <div className="gv-mobile-info-item"><span>Reference</span><strong>{v.reference || "-"}</strong></div>
              </div>
              <div className="gv-mobile-card-footer"><strong>{money(v.amount)}</strong><VoucherActions voucher={v} /></div>
            </div>
          ))}
          {visible.length === 0 && <div className="gv-empty">No vouchers found.</div>}
        </div>

        <div className="gv-pagination">
          <span>Showing {filtered.length ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, filtered.length)} of {filtered.length} vouchers</span>
          <div className="gv-pagination-actions">
            <button disabled={page <= 1} onClick={() => setPage(p => Math.max(1, p - 1))}><ChevronLeft size={16} /></button>
            <button className="active">{page}</button>
            <button disabled={page >= totalPages} onClick={() => setPage(p => Math.min(totalPages, p + 1))}><ChevronRight size={16} /></button>
          </div>
        </div>
      </div>

      {drawerOpen && (
        <div className="gv-drawer-overlay" onMouseDown={e => e.target === e.currentTarget && setDrawerOpen(false)}>
          <section className="gv-drawer">
            <div className="gv-drawer-header">
              <div><h3>{editingId ? "Update Voucher" : "Add New Voucher"}</h3><p>Enter voucher details below</p></div>
              <div className="gv-drawer-header-actions">
                <button type="submit" form="gv-voucher-form" className="gv-btn gv-btn-primary">{editingId ? "Update" : "Save Voucher"}</button>
                <button className="gv-icon-btn" onClick={() => setDrawerOpen(false)}><X size={18} /></button>
              </div>
            </div>
            <form id="gv-voucher-form" className="gv-drawer-body gv-form" onSubmit={saveVoucher}>
              <div className="gv-form-grid">
                <label className="gv-form-group"><span>Voucher Date *</span><div className="gv-input-icon"><CalendarDays size={16} /><input type="date" name="date" value={form.date} onChange={updateForm} required /></div></label>
                <label className="gv-form-group"><span>Voucher Type *</span><select name="type" value={form.type} onChange={updateForm}><option>Payment</option><option>Receipt</option><option>Journal</option></select></label>
                <label className="gv-form-group"><span>Account Name *</span><input name="account" value={form.account} onChange={updateForm} placeholder="Enter account name" required /></label>
                <label className="gv-form-group"><span>Party Name *</span><input name="party" value={form.party} onChange={updateForm} placeholder="Enter party name" required /></label>
                <label className="gv-form-group"><span>Payment Mode</span><select name="paymentMode" value={form.paymentMode} onChange={updateForm}><option>Cash</option><option>Online</option><option>Bank</option><option>Cheque</option><option>Journal</option></select></label>
                <label className="gv-form-group"><span>Reference Number</span><input name="reference" value={form.reference} onChange={updateForm} placeholder="Enter reference number" /></label>
                <label className="gv-form-group"><span>Amount (₹) *</span><input type="number" min="1" name="amount" value={form.amount} onChange={updateForm} placeholder="Enter amount" required /></label>
                <label className="gv-form-group"><span>Status</span><select name="status" value={form.status} onChange={updateForm}><option>Paid</option><option>Received</option><option>Pending</option><option>Posted</option></select></label>
                <label className="gv-form-group full-width"><span>Narration</span><textarea name="narration" rows="4" value={form.narration} onChange={updateForm} placeholder="Enter voucher narration..." /></label>
              </div>
              {error && <p className="gv-error">{error}</p>}
              <div className="gv-drawer-footer">
                <button type="button" className="gv-btn gv-btn-outline" onClick={() => setDrawerOpen(false)}>Cancel</button>
                <button type="submit" className="gv-btn gv-btn-primary">{editingId ? "Update Voucher" : "Save Voucher"}</button>
              </div>
            </form>
          </section>
        </div>
      )}

      {deleteId !== null && (
        <div className="gv-confirm-overlay" onMouseDown={e => e.target === e.currentTarget && setDeleteId(null)}>
          <div className="gv-confirm-box gv-delete-box" role="dialog" aria-modal="true">
            <div className="gv-confirm-header">
              <div><h3>Delete Voucher</h3><p className="gv-delete-subtitle">Confirm your action</p></div>
              <button className="gv-icon-btn" onClick={() => setDeleteId(null)} aria-label="Close"><X size={18} /></button>
            </div>
            <p>Are you sure you want to delete this voucher? This action cannot be undone.</p>
            <div className="gv-confirm-actions">
              <button className="gv-btn gv-btn-outline" onClick={() => setDeleteId(null)}>Cancel</button>
              <button className="gv-btn gv-btn-danger" onClick={confirmDelete}><Trash2 size={15} /> Delete</button>
            </div>
          </div>
        </div>
      )}

      {viewVoucher && (
        <div className="gv-confirm-overlay" onMouseDown={e => e.target === e.currentTarget && setViewVoucher(null)}>
          <div className="gv-confirm-box gv-view-box">
            <div className="gv-confirm-header"><h3>Voucher Details</h3><button className="gv-icon-btn" onClick={() => setViewVoucher(null)}><X size={18} /></button></div>
            <div className="gv-view-details">
              <div className="gv-mobile-info">
                {[
                  ["Voucher Number", viewVoucher.voucherNo], ["Date", formatDate(viewVoucher.date)],
                  ["Voucher Type", viewVoucher.type], ["Account", viewVoucher.account],
                  ["Party Name", viewVoucher.party], ["Payment Mode", viewVoucher.paymentMode],
                  ["Reference", viewVoucher.reference || "-"], ["Amount", money(viewVoucher.amount)],
                  ["Status", viewVoucher.status], ["Narration", viewVoucher.narration || "-"]
                ].map(([label, value]) => <div className="gv-mobile-info-item" key={label}><span>{label}</span><strong>{value}</strong></div>)}
              </div>
            </div>
            <div className="gv-confirm-actions">
              <button className="gv-btn gv-btn-outline" onClick={() => setViewVoucher(null)}>Close</button>
              <button className="gv-btn gv-btn-primary" onClick={() => openEditDrawer(viewVoucher)}><Pencil size={14} /> Edit Voucher</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
