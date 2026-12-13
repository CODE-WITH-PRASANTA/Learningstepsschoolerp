
import React, { useMemo, useState } from "react";
import "./Chequetracking.css";

// Your actual student list
export const DEFAULT_STUDENTS = [
  {
    id: 3,
    sNo: 3,
    scholarNo: "09",
    code: "",
    name: "Nandani Joshi",
    fatherName: "Naveen Chandra Joshi",
    contact: "9694949690",
    classNo: "5",
    section: "A",
    shift: "mmm",
    remark: "",
  },
  {
    id: 2,
    sNo: 2,
    scholarNo: "01",
    code: "",
    name: "SAKIL SK",
    fatherName: "SACHIB SK",
    contact: "123456",
    classNo: "5",
    section: "B",
    shift: "mmm",
    remark: "",
  },
  {
    id: 1,
    sNo: 1,
    scholarNo: "9999",
    code: "23",
    name: "Anjana",
    fatherName: "shiv",
    contact: "9876543210",
    classNo: "5",
    section: "A",
    shift: "m",
    remark: "",
  },
];

// Demo cheque data based on your screenshot.
// Only Anjana has a cheque record.
export const DEFAULT_CHEQUES = [
  {
    id: 1,
    chequeId: "1",
    scholarNo: "9999",
    chequeNumber: "1122",
    chequeDate: "2026-04-01",
    receivedDate: "2026-12-02",
    amount: 10,
    status: "Collected",
  },
];

const STATUS_CARDS = [
  {
    key: "all",
    title: "TOTAL CHEQUES",
    icon: "▤",
    className: "ct-card-blue",
  },
  {
    key: "Collected",
    title: "TOTAL COLLECTED",
    icon: "▣",
    className: "ct-card-teal",
  },
  {
    key: "Deposited",
    title: "TOTAL DEPOSIT INTO BANK",
    icon: "▥",
    className: "ct-card-orange",
  },
  {
    key: "Cleared",
    title: "TOTAL CLEARED",
    icon: "✓",
    className: "ct-card-green",
  },
  {
    key: "Bounced",
    title: "TOTAL BOUNCE",
    icon: "▤",
    className: "ct-card-red",
  },
  {
    key: "Cancelled",
    title: "TOTAL CANCELLED",
    icon: "×",
    className: "ct-card-maroon",
  },
];

const normalizeStatus = (status) => {
  const value = String(status || "")
    .trim()
    .toLowerCase();

  if (["bounce", "bounced", "returned"].includes(value))
    return "Bounced";

  if (["cancel", "cancelled", "canceled"].includes(value))
    return "Cancelled";

  if (["clear", "cleared"].includes(value))
    return "Cleared";

  if (["deposit", "deposited", "bank deposited"].includes(value))
    return "Deposited";

  if (["collect", "collected", "received"].includes(value))
    return "Collected";

  return status || "Collected";
};

const formatDate = (date) => {
  if (!date) return "-";

  const parts = String(date).split("-");

  if (parts.length === 3) {
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }

  return date;
};

const formatMoney = (amount) =>
  `₹ ${Number(amount || 0).toLocaleString("en-IN")}`;

export default function Chequetracking({
  students = DEFAULT_STUDENTS,
  cheques = DEFAULT_CHEQUES,
  defaultDate = "2026-12-02",
  onRefresh,
  onUpdateCheque,
}) {
  const [selectedDate, setSelectedDate] = useState(defaultDate);
  const [activeCard, setActiveCard] = useState("all");
  const [search, setSearch] = useState("");
  const [editingCheque, setEditingCheque] = useState(null);
  const [editStatus, setEditStatus] = useState("");
  const [editAmount, setEditAmount] = useState("");
  const [editNumber, setEditNumber] = useState("");
  const [editDate, setEditDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  // Connect cheque records with your student list.
  const allRecords = useMemo(() => {
    return (cheques || []).map((cheque) => {
      const student = (students || []).find(
        (item) =>
          String(item.scholarNo) === String(cheque.scholarNo)
      );

      return {
        ...cheque,
        status: normalizeStatus(cheque.status),
        studentName: student?.name || cheque.studentName || "Unknown",
        fatherName: student?.fatherName || cheque.fatherName || "-",
        contact: student?.contact || cheque.contact || "-",
        classNo: student?.classNo || cheque.classNo || "-",
        section: student?.section || cheque.section || "",
        sNo: student?.sNo || "-",
      };
    });
  }, [students, cheques]);

  // Date-filtered records.
  const dateRecords = useMemo(() => {
    if (!selectedDate) return allRecords;

    return allRecords.filter(
      (record) => record.receivedDate === selectedDate
    );
  }, [allRecords, selectedDate]);

  // Calculate all dashboard card counts.
  const cardCounts = useMemo(() => {
    return {
      all: dateRecords.length,
      Collected: dateRecords.filter(
        (item) => item.status === "Collected"
      ).length,
      Deposited: dateRecords.filter(
        (item) => item.status === "Deposited"
      ).length,
      Cleared: dateRecords.filter(
        (item) => item.status === "Cleared"
      ).length,
      Bounced: dateRecords.filter(
        (item) => item.status === "Bounced"
      ).length,
      Cancelled: dateRecords.filter(
        (item) => item.status === "Cancelled"
      ).length,
    };
  }, [dateRecords]);

  // Card click + search filter.
  const filteredRecords = useMemo(() => {
    const query = search.trim().toLowerCase();

    return dateRecords.filter((record) => {
      const matchesStatus =
        activeCard === "all" ||
        record.status === activeCard;

      const matchesSearch =
        !query ||
        [
          record.chequeId,
          record.chequeNumber,
          record.scholarNo,
          record.studentName,
          record.fatherName,
          record.contact,
          record.status,
          record.classNo,
        ].some((value) =>
          String(value || "").toLowerCase().includes(query)
        );

      return matchesStatus && matchesSearch;
    });
  }, [dateRecords, activeCard, search]);

  const totalAmount = filteredRecords.reduce(
    (sum, record) => sum + Number(record.amount || 0),
    0
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredRecords.length / perPage)
  );

  const safePage = Math.min(currentPage, totalPages);

  const visibleRecords = filteredRecords.slice(
    (safePage - 1) * perPage,
    safePage * perPage
  );

  const handleCardClick = (key) => {
    setActiveCard(key);
    setCurrentPage(1);
  };

  const handleDateChange = (value) => {
    setSelectedDate(value);
    setActiveCard("all");
    setCurrentPage(1);
  };

  const openEdit = (record) => {
    setEditingCheque(record);
    setEditStatus(record.status);
    setEditAmount(String(record.amount ?? ""));
    setEditNumber(record.chequeNumber || "");
    setEditDate(record.chequeDate || "");
  };

  const saveEdit = () => {
    if (!editingCheque) return;

    if (editAmount === "" || Number(editAmount) < 0) {
      alert("Please enter a valid amount.");
      return;
    }

    const updatedRecord = {
      ...editingCheque,
      chequeNumber: editNumber,
      chequeDate: editDate,
      amount: Number(editAmount),
      status: editStatus,
    };

    onUpdateCheque?.(updatedRecord);

    setEditingCheque(null);
  };

  const handleRefresh = () => {
    onRefresh?.();
    setSearch("");
    setActiveCard("all");
    setCurrentPage(1);
  };

  const printCheque = (record) => {
    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      alert("Please allow pop-ups to print this cheque record.");
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Cheque Record</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 30px;
            color: #222;
          }
          h2 { text-align: center; }
          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 25px;
          }
          td {
            border: 1px solid #ccc;
            padding: 12px;
          }
          td:first-child {
            font-weight: bold;
            width: 35%;
          }
        </style>
      </head>
      <body>
        <h2>School Cheque Record</h2>
        <table>
          <tr><td>Student Name</td><td>${escapeHTML(record.studentName)}</td></tr>
          <tr><td>Father Name</td><td>${escapeHTML(record.fatherName)}</td></tr>
          <tr><td>Scholar No.</td><td>${escapeHTML(record.scholarNo)}</td></tr>
          <tr><td>Cheque ID</td><td>${escapeHTML(record.chequeId)}</td></tr>
          <tr><td>Cheque Number</td><td>${escapeHTML(record.chequeNumber)}</td></tr>
          <tr><td>Cheque Date</td><td>${formatDate(record.chequeDate)}</td></tr>
          <tr><td>Amount</td><td>${formatMoney(record.amount)}</td></tr>
          <tr><td>Status</td><td>${escapeHTML(record.status)}</td></tr>
        </table>
        <script>
          window.onload = () => window.print();
        </script>
      </body>
      </html>
    `);

    printWindow.document.close();
  };

  const printFullReport = () => {
    window.print();
  };

  return (
    <div className="cheque-tracking">

      {/* DASHBOARD CARDS */}
      <div className="ct-cards-grid">
        {STATUS_CARDS.map((card) => (
          <button
            type="button"
            key={card.key}
            className={`ct-summary-card ${card.className} ${
              activeCard === card.key ? "ct-card-active" : ""
            }`}
            onClick={() => handleCardClick(card.key)}
            aria-pressed={activeCard === card.key}
          >
            <span className="ct-card-title">
              {card.title}
            </span>

            <span className="ct-card-bottom">
              <span className="ct-card-icon">
                {card.icon}
              </span>
              <strong>{cardCounts[card.key] || 0}</strong>
            </span>
          </button>
        ))}
      </div>

      {/* DATE FILTER */}
      <div className="ct-filter-row">
        <div className="ct-date-field">
          <label htmlFor="ct-cheque-date">
            Cheque Date <span>*</span>
          </label>

          <input
            id="ct-cheque-date"
            type="date"
            value={selectedDate}
            onChange={(e) => handleDateChange(e.target.value)}
          />
        </div>

        <div className="ct-filter-info">
          {activeCard === "all"
            ? "All cheque records"
            : `Showing: ${activeCard}`}
        </div>
      </div>

      {/* SEARCH AND ACTIONS */}
      <div className="ct-toolbar">
        <div className="ct-search-box">
          <span>⌕</span>
          <input
            type="search"
            placeholder="Search name, scholar no., cheque ID..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <div className="ct-toolbar-actions">
          <button
            type="button"
            className="ct-toolbar-btn"
            onClick={handleRefresh}
          >
            ↻ Refresh
          </button>

          <button
            type="button"
            className="ct-toolbar-btn ct-print-btn"
            onClick={printFullReport}
          >
            ▣ Print Report
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="ct-table-container">
        <table className="ct-table">
          <thead>
            <tr>
              <th>SR. NO.</th>
              <th>CHEQUE ID</th>
              <th>SCHOLAR NO.</th>
              <th>NAME</th>
              <th>FATHER NAME</th>
              <th>CONTACT</th>
              <th>CLASS</th>
              <th>CHEQUE DETAILS</th>
              <th>AMOUNT</th>
              <th>STATUS</th>
              <th>ACTION</th>
            </tr>
          </thead>

          <tbody>
            {visibleRecords.length > 0 ? (
              visibleRecords.map((record, index) => (
                <tr key={record.id ?? record.chequeId}>
                  <td>
                    {(safePage - 1) * perPage + index + 1}
                  </td>

                  <td>{record.chequeId}</td>
                  <td>{record.scholarNo}</td>

                  <td className="ct-student-name">
                    {record.studentName}
                  </td>

                  <td>{record.fatherName}</td>
                  <td>{record.contact}</td>

                  <td>
                    {record.classNo}
                    {record.section
                      ? ` - ${record.section}`
                      : ""}
                  </td>

                  <td>
                    {record.chequeNumber} /{" "}
                    {formatDate(record.chequeDate)}
                  </td>

                  <td className="ct-amount">
                    {formatMoney(record.amount)}
                  </td>

                  <td>
                    <div className="ct-status-cell">
                      <span
                        className={`ct-status-badge ct-status-${record.status.toLowerCase()}`}
                      >
                        {record.status}
                      </span>

                      <button
                        type="button"
                        className="ct-icon-action"
                        title="Refresh record"
                        onClick={() => onRefresh?.(record)}
                      >
                        ↻
                      </button>

                      <button
                        type="button"
                        className="ct-icon-action"
                        title="Edit cheque"
                        onClick={() => openEdit(record)}
                      >
                        <span className="ct-edit-icon">↗</span>
                      </button>
                    </div>
                  </td>

                  <td>
                    <button
                      type="button"
                      className="ct-icon-action ct-print-icon"
                      title="Print cheque record"
                      onClick={() => printCheque(record)}
                    >
                      ▣
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="11" className="ct-no-results">
                  <div className="ct-empty-state">
                    <span className="ct-empty-icon">⌕</span>
                    <strong>No results found</strong>
                    <p>
                      No cheque records available for this
                      category or selected date.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCard("all");
                        setSearch("");
                      }}
                    >
                      Show all records
                    </button>
                  </div>
                </td>
              </tr>
            )}

            {filteredRecords.length > 0 && (
              <tr className="ct-total-row">
                <td colSpan="8">Total</td>
                <td className="ct-amount">
                  {formatMoney(totalAmount)}
                </td>
                <td colSpan="2">
                  {filteredRecords.length} Cheque(s)
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="ct-pagination">
        <span>
          Showing{" "}
          {filteredRecords.length
            ? (safePage - 1) * perPage + 1
            : 0}
          {" - "}
          {Math.min(safePage * perPage, filteredRecords.length)}
          {" of "}
          {filteredRecords.length} records
        </span>

        <div className="ct-pagination-controls">
          <select
            value={perPage}
            onChange={(e) => {
              setPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
          >
            <option value={10}>10 Per Page</option>
            <option value={25}>25 Per Page</option>
            <option value={50}>50 Per Page</option>
            <option value={100}>100 Per Page</option>
          </select>

          <button
            type="button"
            disabled={safePage === 1}
            onClick={() => setCurrentPage(1)}
          >
            «
          </button>

          <button
            type="button"
            disabled={safePage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            ‹
          </button>

          <strong>
            {safePage} / {totalPages}
          </strong>

          <button
            type="button"
            disabled={safePage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            ›
          </button>

          <button
            type="button"
            disabled={safePage === totalPages}
            onClick={() => setCurrentPage(totalPages)}
          >
            »
          </button>
        </div>
      </div>

      {/* EDIT MODAL */}
      {editingCheque && (
        <div
          className="ct-modal-overlay"
          onClick={() => setEditingCheque(null)}
        >
          <div
            className="ct-edit-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ct-modal-heading">
              <div>
                <h3>Edit Cheque Details</h3>
                <p>{editingCheque.studentName}</p>
              </div>

              <button
                type="button"
                onClick={() => setEditingCheque(null)}
              >
                ×
              </button>
            </div>

            <label>Cheque Number</label>
            <input
              value={editNumber}
              onChange={(e) => setEditNumber(e.target.value)}
            />

            <label>Cheque Date</label>
            <input
              type="date"
              value={editDate}
              onChange={(e) => setEditDate(e.target.value)}
            />

            <label>Amount</label>
            <input
              type="number"
              min="0"
              value={editAmount}
              onChange={(e) => setEditAmount(e.target.value)}
            />

            <label>Cheque Status</label>
            <select
              value={editStatus}
              onChange={(e) => setEditStatus(e.target.value)}
            >
              <option value="Collected">Collected</option>
              <option value="Deposited">Deposited</option>
              <option value="Cleared">Cleared</option>
              <option value="Bounced">Bounced</option>
              <option value="Cancelled">Cancelled</option>
            </select>

            <div className="ct-modal-actions">
              <button
                type="button"
                className="ct-cancel-btn"
                onClick={() => setEditingCheque(null)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="ct-save-btn"
                onClick={saveEdit}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

// Prevent HTML injection into the printable document.
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);
}
