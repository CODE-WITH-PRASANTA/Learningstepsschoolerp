
import React, { useEffect, useMemo, useRef, useState } from "react";
import "./Collectionlist.css";
import Nodatadoll from "../../assets/recipt-no-data-doll.png";

/* ================================
   SAMPLE RECEIPT DATA
================================ */

const INITIAL_RECEIPTS = [
  { id: 35, receiptNo: "35", scholarNo: "9999", depositDate: "2026-11-04", name: "Anjana", fatherName: "shiv", className: "5 - Secondary", feesType: "School Fees", deposit: 28, mode: "CASH", status: "Received" },
  { id: 34, receiptNo: "34", scholarNo: "9999", depositDate: "2026-10-22", name: "Anjana", fatherName: "shiv", className: "5 - Secondary", feesType: "School Fees", deposit: 10, mode: "CASH", status: "Received" },
  { id: 33, receiptNo: "33", scholarNo: "9999", depositDate: "2026-10-22", name: "Anjana", fatherName: "shiv", className: "5 - Secondary", feesType: "School Fees", deposit: 10, mode: "CASH", status: "Received" },
  { id: 32, receiptNo: "32", scholarNo: "9999", depositDate: "2026-10-18", name: "Anjana", fatherName: "shiv", className: "5 - Secondary", feesType: "School Fees", deposit: 100, mode: "CASH", status: "Received" },
  { id: 31, receiptNo: "31", scholarNo: "9999", depositDate: "2026-09-08", name: "Anjana", fatherName: "shiv", className: "5 - Secondary", feesType: "School Fees", deposit: 10, mode: "CASH", status: "Received" },
  { id: 30, receiptNo: "30", scholarNo: "9999", depositDate: "2026-09-07", name: "Anjana", fatherName: "shiv", className: "5 - Secondary", feesType: "School Fees", deposit: 10, mode: "CASH", status: "Received" },
  { id: 29, receiptNo: "29", scholarNo: "9999", depositDate: "2026-08-06", name: "Anjana", fatherName: "shiv", className: "5 - Secondary", feesType: "School Fees", deposit: 1500, mode: "CASH", status: "Received" },
  { id: 28, receiptNo: "28", scholarNo: "9999", depositDate: "2026-08-06", name: "Anjana", fatherName: "shiv", className: "5 - Secondary", feesType: "School Fees", deposit: 10, mode: "CASH", status: "Received" },
  { id: 27, receiptNo: "27", scholarNo: "09", depositDate: "2026-07-20", name: "Nandani Joshi", fatherName: "Naveen Chandra Joshi", className: "5 - Secondary", feesType: "School Fees", deposit: 1000, mode: "CASH", status: "Received" },
  { id: 26, receiptNo: "26", scholarNo: "9999", depositDate: "2026-07-14", name: "Anjana", fatherName: "shiv", className: "5 - Secondary", feesType: "School Fees", deposit: 10, mode: "CASH", status: "Received" },
  { id: 25, receiptNo: "25", scholarNo: "09", depositDate: "2026-06-12", name: "Nandani Joshi", fatherName: "Naveen Chandra Joshi", className: "5 - Secondary", feesType: "School Fees", deposit: 500, mode: "ONLINE", status: "Received" },
  { id: 24, receiptNo: "24", scholarNo: "9999", depositDate: "2026-06-05", name: "Anjana", fatherName: "shiv", className: "5 - Secondary", feesType: "Transport Fees", deposit: 250, mode: "CASH", status: "Cancelled" },
  { id: 23, receiptNo: "23", scholarNo: "09", depositDate: "2026-05-18", name: "Nandani Joshi", fatherName: "Naveen Chandra Joshi", className: "5 - Secondary", feesType: "School Fees", deposit: 800, mode: "ONLINE", status: "Received" },
  { id: 22, receiptNo: "22", scholarNo: "9999", depositDate: "2026-05-10", name: "Anjana", fatherName: "shiv", className: "5 - Secondary", feesType: "School Fees", deposit: 200, mode: "CASH", status: "Cancelled" },
  { id: 21, receiptNo: "21", scholarNo: "09", depositDate: "2026-04-10", name: "Nandani Joshi", fatherName: "Naveen Chandra Joshi", className: "5 - Secondary", feesType: "School Fees", deposit: 600, mode: "ONLINE", status: "Received" },
  { id: 20, receiptNo: "20", scholarNo: "9999", depositDate: "2026-03-10", name: "Anjana", fatherName: "shiv", className: "5 - Secondary", feesType: "School Fees", deposit: 350, mode: "CASH", status: "Cancelled" },
  { id: 1, receiptNo: "1", scholarNo: "9999", depositDate: "2026-01-17", name: "Anjana", fatherName: "shiv", className: "5 - Secondary", feesType: "School Fees", deposit: 0, mode: "CASH", status: "Received" },
];

/* ================================
   ICONS
================================ */

const Icon = ({ name, size = 18 }) => {
  const icons = {
    back: <path d="m15 18-6-6 6-6" />,
    left: <path d="m15 18-6-6 6-6" />,
    right: <path d="m9 18 6-6-6-6" />,
    reset: <>
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </>,
    edit: <>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
    </>,
    print: <>
      <path d="M6 9V3h12v6" />
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <path d="M6 14h12v7H6z" />
    </>,
    delete: <>
      <circle cx="12" cy="12" r="9" />
      <path d="m9 9 6 6m0-6-6 6" />
    </>,
    excel: <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="m8 8 4 8m0-8-4 8" />
      <path d="M14 8h3m-3 4h3m-3 4h3" />
    </>,
    close: <path d="m18 6-12 12M6 6l12 12" />,
    alert: <>
      <path d="M10.3 3.9 2.4 17.5A2 2 0 0 0 4.1 20h15.8a2 2 0 0 0 1.7-2.5L13.7 3.9a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4m0 3h.01" />
    </>,
    check: <path d="m5 12 4 4L19 6" />,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
};

/* ================================
   HELPERS
================================ */

const formatDate = (date) => {
  if (!date) return "-";
  const [year, month, day] = date.split("-");
  return `${day}-${month}-${year}`;
};

const formatCurrency = (amount) =>
  `₹ ${Number(amount || 0).toLocaleString("en-IN")}`;

const downloadCSV = (rows) => {
  const headers = [
    "Receipt No.", "Scholar No.", "Deposit Date",
    "Name", "Father Name", "Class", "Fees Type",
    "Deposit", "Mode", "Status",
  ];

  const csvRows = rows.map((row) =>
    [
      row.receiptNo,
      row.scholarNo,
      formatDate(row.depositDate),
      row.name,
      row.fatherName,
      row.className,
      row.feesType,
      row.deposit,
      row.mode,
      row.status,
    ]
      .map((value) => `"${String(value).replace(/"/g, '""')}"`)
      .join(",")
  );

  const blob = new Blob(
    ["\uFEFF" + [headers.join(","), ...csvRows].join("\n")],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "fees-receipts.csv";
  link.click();

  URL.revokeObjectURL(url);
};

/* ================================
   MAIN COMPONENT
================================ */

const Collectionlist = () => {
  const [receipts, setReceipts] = useState(INITIAL_RECEIPTS);

  const [receiptSearch, setReceiptSearch] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [nameSearch, setNameSearch] = useState("");
  const [statusSearch, setStatusSearch] = useState("All Receipts");

  const [appliedFilters, setAppliedFilters] = useState(null);

  /* =====================================
     FIRST INTERACTION + 3 SECOND TIMER
  ===================================== */

  const [initialReceiptsVisible, setInitialReceiptsVisible] = useState(true);

  const hideTimerStarted = useRef(false);
  const interactionTimer = useRef(null);

  useEffect(() => {
    const startHideTimer = () => {
      if (hideTimerStarted.current) return;

      hideTimerStarted.current = true;

      interactionTimer.current = window.setTimeout(() => {
        setInitialReceiptsVisible(false);
      }, 3000);
    };

    const interactionEvents = [
      "click",
      "pointerdown",
      "keydown",
      "input",
      "change",
      "wheel",
      "touchstart",
      "focusin",
    ];

    interactionEvents.forEach((eventName) => {
      document.addEventListener(eventName, startHideTimer, {
        capture: true,
        passive: true,
      });
    });

    return () => {
      interactionEvents.forEach((eventName) => {
        document.removeEventListener(eventName, startHideTimer, true);
      });

      if (interactionTimer.current !== null) {
        window.clearTimeout(interactionTimer.current);
      }
    };
  }, []);

  /* =====================================
     PAGINATION AND MODALS
  ===================================== */

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [editingReceipt, setEditingReceipt] = useState(null);
  const [pendingEdit, setPendingEdit] = useState(null);
  const [cancelReceipt, setCancelReceipt] = useState(null);
  const [layoutOpen, setLayoutOpen] = useState(false);

  /* =====================================
     FILTER RECEIPTS
  ===================================== */

  const filteredReceipts = useMemo(() => {
    if (!appliedFilters) return receipts;

    return receipts.filter((receipt) => {
      const matchesReceipt =
        !appliedFilters.receipt ||
        receipt.receiptNo.trim() === appliedFilters.receipt.trim();

      const searchName = appliedFilters.name.toLowerCase();

      const matchesName =
        !searchName ||
        receipt.name.toLowerCase().includes(searchName) ||
        receipt.fatherName.toLowerCase().includes(searchName);

      const matchesStatus =
        appliedFilters.status === "All Receipts" ||
        receipt.status === appliedFilters.status;

      const matchesStart =
        !appliedFilters.start ||
        receipt.depositDate >= appliedFilters.start;

      const matchesEnd =
        !appliedFilters.end ||
        receipt.depositDate <= appliedFilters.end;

      return (
        matchesReceipt &&
        matchesName &&
        matchesStatus &&
        matchesStart &&
        matchesEnd
      );
    });
  }, [receipts, appliedFilters]);

  /* =====================================
     DISPLAY LOGIC
  ===================================== */

  const isSearchApplied = appliedFilters !== null;

  const shouldShowTable =
    isSearchApplied || initialReceiptsVisible;

  const shouldShowNoData =
    !shouldShowTable || filteredReceipts.length === 0;

  /* =====================================
     PAGINATION
  ===================================== */

  const totalPages = Math.max(
    1,
    Math.ceil(filteredReceipts.length / pageSize)
  );

  const currentPage = Math.min(page, totalPages);

  const paginatedReceipts = filteredReceipts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const totalDeposit = filteredReceipts.reduce(
    (total, receipt) => total + Number(receipt.deposit || 0),
    0
  );

  /* =====================================
     SEARCH AND RESET
  ===================================== */

  const handleGet = () => {
    setAppliedFilters({
      receipt: receiptSearch.trim(),
      start: startDate,
      end: endDate,
      name: nameSearch.trim(),
      status: statusSearch,
    });

    setPage(1);
  };

  const handleReset = () => {
    setReceiptSearch("");
    setStartDate("");
    setEndDate("");
    setNameSearch("");
    setStatusSearch("All Receipts");

    setAppliedFilters(null);
    setPage(1);
  };

  const handleEnterSearch = (event) => {
    if (event.key === "Enter") {
      handleGet();
    }
  };

  /* =====================================
     EDIT RECEIPT
  ===================================== */

  const requestEdit = (receipt) => {
    setPendingEdit(receipt);
  };

  const confirmEdit = () => {
    if (!pendingEdit) return;

    setEditingReceipt({ ...pendingEdit });
    setPendingEdit(null);
  };

  const saveEdit = () => {
    if (!editingReceipt) return;

    setReceipts((previous) =>
      previous.map((item) =>
        item.id === editingReceipt.id ? editingReceipt : item
      )
    );

    setEditingReceipt(null);
  };

  /* =====================================
     CANCEL RECEIPT
  ===================================== */

  const confirmCancel = () => {
    if (!cancelReceipt) return;

    setReceipts((previous) =>
      previous.map((item) =>
        item.id === cancelReceipt.id
          ? { ...item, status: "Cancelled" }
          : item
      )
    );

    setCancelReceipt(null);
  };

  /* =====================================
     PRINT RECEIPT
  ===================================== */

  const handlePrint = (receipt) => {
    const printWindow = window.open("", "_blank", "width=800,height=700");

    if (!printWindow) {
      alert("Please allow pop-ups to print the receipt.");
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Receipt ${receipt.receiptNo}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 30px;
            color: #172b4d;
          }
          .receipt {
            max-width: 650px;
            margin: auto;
            border: 2px solid #3156d9;
            padding: 28px;
            border-radius: 10px;
          }
          h1 {
            text-align: center;
            color: #1d4ed8;
          }
          .row {
            display: flex;
            justify-content: space-between;
            gap: 15px;
            padding: 12px 0;
            border-bottom: 1px solid #dbeafe;
          }
          .amount {
            font-size: 25px;
            font-weight: bold;
            color: #0284c7;
          }
          @media print {
            body { padding: 0; }
          }
        </style>
      </head>
      <body>
        <div class="receipt">
          <h1>Fee Receipt</h1>
          <div class="row"><strong>Receipt No.</strong><span>${receipt.receiptNo}</span></div>
          <div class="row"><strong>Scholar No.</strong><span>${receipt.scholarNo}</span></div>
          <div class="row"><strong>Student Name</strong><span>${receipt.name}</span></div>
          <div class="row"><strong>Father Name</strong><span>${receipt.fatherName}</span></div>
          <div class="row"><strong>Class</strong><span>${receipt.className}</span></div>
          <div class="row"><strong>Fees Type</strong><span>${receipt.feesType}</span></div>
          <div class="row"><strong>Deposit Date</strong><span>${formatDate(receipt.depositDate)}</span></div>
          <div class="row"><strong>Payment Mode</strong><span>${receipt.mode}</span></div>
          <div class="row"><strong>Status</strong><span>${receipt.status}</span></div>
          <div class="row amount"><strong>Amount</strong><span>${formatCurrency(receipt.deposit)}</span></div>
        </div>
        <script>
          window.onload = function() {
            window.print();
          };
        </script>
      </body>
      </html>
    `);

    printWindow.document.close();
  };

  const printAll = () => {
    if (filteredReceipts.length > 0) {
      handlePrint(filteredReceipts[0]);
    }

    setLayoutOpen(false);
  };

  /* =====================================
     JSX
  ===================================== */

  return (
    <div className="collection-list-page">

      {/* HEADER */}

      <header className="cl-header">
        <div className="cl-header-left">
          <button
            className="cl-back-btn"
            type="button"
            onClick={() => window.history.back()}
            aria-label="Go back"
          >
            <Icon name="back" size={25} />
          </button>
        </div>

        <div className="cl-header-actions">
          <button
            type="button"
            className="cl-layout-button"
            onClick={() => setLayoutOpen(true)}
          >
            Receipt Layout
          </button>

          <button
            type="button"
            className="cl-excel-button"
            title="Export receipts"
            onClick={() => downloadCSV(filteredReceipts)}
          >
            <Icon name="excel" size={19} />
          </button>

          <select
            className="cl-page-size"
            value={pageSize}
            onChange={(event) => {
              setPageSize(Number(event.target.value));
              setPage(1);
            }}
          >
            <option value={10}>10 Per Page</option>
            <option value={20}>20 Per Page</option>
            <option value={50}>50 Per Page</option>
            <option value={100}>100 Per Page</option>
          </select>

          <div className="cl-pagination">
            <button
              type="button"
              className="cl-page-arrow"
              disabled={currentPage <= 1}
              onClick={() => setPage((previous) => Math.max(1, previous - 1))}
              aria-label="Previous page"
            >
              <Icon name="left" size={19} />
            </button>

            <span className="cl-page-number">
              {currentPage} - {totalPages}
            </span>

            <button
              type="button"
              className="cl-page-arrow"
              disabled={currentPage >= totalPages}
              onClick={() =>
                setPage((previous) => Math.min(totalPages, previous + 1))
              }
              aria-label="Next page"
            >
              <Icon name="right" size={19} />
            </button>
          </div>
        </div>
      </header>

      {/* CONTENT */}

      <main className="cl-content">

        {/* SEARCH PANEL */}

        <section className="cl-search-panel">
          <div className="cl-search-field">
            <label htmlFor="cl-receipt-search">Search Receipt</label>
            <input
              id="cl-receipt-search"
              type="text"
              placeholder="Enter receipt number"
              value={receiptSearch}
              onChange={(event) => setReceiptSearch(event.target.value)}
              onKeyDown={handleEnterSearch}
            />
          </div>

          <div className="cl-search-field cl-date-field">
            <label htmlFor="cl-start-date">Start Date</label>
            <input
              id="cl-start-date"
              type="date"
              value={startDate}
              onChange={(event) => setStartDate(event.target.value)}
            />
          </div>

          <div className="cl-search-field cl-date-field">
            <label htmlFor="cl-end-date">End Date</label>
            <input
              id="cl-end-date"
              type="date"
              value={endDate}
              onChange={(event) => setEndDate(event.target.value)}
            />
          </div>

          <div className="cl-search-field">
            <label htmlFor="cl-name-search">Search Name</label>
            <input
              id="cl-name-search"
              type="text"
              placeholder="Search student name"
              value={nameSearch}
              onChange={(event) => setNameSearch(event.target.value)}
              onKeyDown={handleEnterSearch}
            />
          </div>

          <div className="cl-status-field">
            <label htmlFor="cl-status">Receipt Status</label>
            <select
              id="cl-status"
              value={statusSearch}
              onChange={(event) => setStatusSearch(event.target.value)}
            >
              <option>All Receipts</option>
              <option>Received</option>
              <option>Cancelled</option>
            </select>
          </div>

          <button
            className="cl-get-button"
            type="button"
            onClick={handleGet}
          >
            Get
          </button>

          <button
            className="cl-reset-button"
            type="button"
            onClick={handleReset}
          >
            <Icon name="reset" size={18} />
            Reset
          </button>
        </section>

        {/* RECEIPT TABLE */}

        <section
          className={`cl-table-section ${
            !shouldShowTable ? "cl-receipts-hidden" : ""
          }`}
        >
          {shouldShowTable && filteredReceipts.length > 0 ? (
            <>
              <div className="cl-table-scroll">
                <table className="cl-table">
                  <thead>
                    <tr>
                      <th>SR. NO.</th>
                      <th>RECEIPT NO.</th>
                      <th>SCHOLAR NO.</th>
                      <th>DEPOSIT DATE</th>
                      <th>NAME</th>
                      <th>FATHER NAME</th>
                      <th>CLASS</th>
                      <th>FEES TYPE</th>
                      <th>DEPOSIT</th>
                      <th>MODE</th>
                      <th>STATUS</th>
                      <th>ACTION</th>
                    </tr>
                  </thead>

                  <tbody>
                    {paginatedReceipts.map((receipt, index) => (
                      <tr
                        key={receipt.id}
                        className={
                          receipt.status === "Cancelled"
                            ? "cl-cancelled-row"
                            : ""
                        }
                      >
                        <td>{(currentPage - 1) * pageSize + index + 1}</td>
                        <td className="cl-receipt-number">{receipt.receiptNo}</td>
                        <td>{receipt.scholarNo}</td>
                        <td>{formatDate(receipt.depositDate)}</td>
                        <td className="cl-name-cell">{receipt.name}</td>
                        <td>{receipt.fatherName}</td>
                        <td>{receipt.className}</td>
                        <td>{receipt.feesType}</td>
                        <td className="cl-deposit-cell">
                          {formatCurrency(receipt.deposit)}
                        </td>
                        <td>{receipt.mode}</td>
                        <td>
                          <span
                            className={`cl-status-badge ${
                              receipt.status === "Received"
                                ? "cl-status-received"
                                : "cl-status-cancelled"
                            }`}
                          >
                            {receipt.status}
                          </span>
                        </td>
                        <td>
                          <div className="cl-row-actions">
                            <button
                              type="button"
                              className="cl-action-edit"
                              title="Edit Receipt"
                              disabled={receipt.status === "Cancelled"}
                              onClick={() => requestEdit(receipt)}
                            >
                              <Icon name="edit" size={20} />
                            </button>

                            <button
                              type="button"
                              className="cl-action-print"
                              title="Print Receipt"
                              onClick={() => handlePrint(receipt)}
                            >
                              <Icon name="print" size={20} />
                            </button>

                            <button
                              type="button"
                              className="cl-action-delete"
                              title="Cancel Receipt"
                              disabled={receipt.status === "Cancelled"}
                              onClick={() => setCancelReceipt(receipt)}
                            >
                              <Icon name="delete" size={20} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="cl-table-footer">
                <div>
                  Showing{" "}
                  <strong>{(currentPage - 1) * pageSize + 1}</strong>
                  {" - "}
                  <strong>
                    {Math.min(currentPage * pageSize, filteredReceipts.length)}
                  </strong>
                  {" of "}
                  <strong>{filteredReceipts.length}</strong> receipts
                </div>

                <div className="cl-total-amount">
                  Total Deposit:{" "}
                  <strong>{formatCurrency(totalDeposit)}</strong>
                </div>
              </div>
            </>
          ) : (
            <div className="cl-empty-state">
              <img
                src={Nodatadoll}
                alt="No receipts found"
                className="cl-empty-doll"
              />

              <h2>
                {!shouldShowTable ? "Receipt List Hidden" : "No Fees Found"}
              </h2>

              <p>
                {!shouldShowTable
                  ? "The receipt list was hidden 3 seconds after your first interaction."
                  : "No receipts match your search. Try changing your search details or resetting the filters."}
              </p>

              <button
                type="button"
                className="cl-empty-reset"
                onClick={handleReset}
              >
                <Icon name="reset" size={17} />
                Clear Filters
              </button>
            </div>
          )}
        </section>
      </main>

      {/* EDIT CONFIRMATION */}

      {pendingEdit && (
        <div
          className="cl-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setPendingEdit(null);
            }
          }}
        >
          <div className="cl-confirm-modal">
            <div className="cl-delete-icon cl-edit-confirm-icon">
              <Icon name="edit" size={29} />
            </div>

            <h2>Edit Receipt?</h2>

            <p>
              Are you sure you want to edit receipt number{" "}
              <strong>{pendingEdit.receiptNo}</strong>?
            </p>

            <div className="cl-confirm-actions">
              <button
                type="button"
                className="cl-modal-cancel"
                onClick={() => setPendingEdit(null)}
              >
                No, Go Back
              </button>

              <button
                type="button"
                className="cl-modal-save"
                onClick={confirmEdit}
              >
                Yes, Edit Receipt
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT FORM */}

      {editingReceipt && (
        <div
          className="cl-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setEditingReceipt(null);
            }
          }}
        >
          <div className="cl-modal">
            <div className="cl-modal-header">
              <div>
                <span className="cl-modal-eyebrow">RECEIPT MANAGEMENT</span>
                <h2>Edit Receipt</h2>
              </div>

              <button
                type="button"
                className="cl-modal-close"
                onClick={() => setEditingReceipt(null)}
              >
                <Icon name="close" size={20} />
              </button>
            </div>

            <div className="cl-modal-body">
              <div className="cl-edit-grid">
                {[
                  ["Receipt No.", "receiptNo"],
                  ["Scholar No.", "scholarNo"],
                  ["Student Name", "name"],
                  ["Father Name", "fatherName"],
                  ["Deposit Date", "depositDate", "date"],
                  ["Deposit Amount", "deposit", "number"],
                  ["Fees Type", "feesType"],
                  ["Class", "className"],
                ].map(([label, key, type]) => (
                  <label key={key}>
                    {label}
                    <input
                      type={type || "text"}
                      value={editingReceipt[key]}
                      onChange={(event) =>
                        setEditingReceipt({
                          ...editingReceipt,
                          [key]:
                            type === "number"
                              ? Number(event.target.value)
                              : event.target.value,
                        })
                      }
                    />
                  </label>
                ))}

                <label>
                  Payment Mode
                  <select
                    value={editingReceipt.mode}
                    onChange={(event) =>
                      setEditingReceipt({
                        ...editingReceipt,
                        mode: event.target.value,
                      })
                    }
                  >
                    <option>CASH</option>
                    <option>ONLINE</option>
                    <option>CHEQUE</option>
                    <option>UPI</option>
                  </select>
                </label>

                <label>
                  Status
                  <select
                    value={editingReceipt.status}
                    onChange={(event) =>
                      setEditingReceipt({
                        ...editingReceipt,
                        status: event.target.value,
                      })
                    }
                  >
                    <option>Received</option>
                    <option>Cancelled</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="cl-modal-footer">
              <button
                type="button"
                className="cl-modal-cancel"
                onClick={() => setEditingReceipt(null)}
              >
                Discard
              </button>

              <button
                type="button"
                className="cl-modal-save"
                onClick={saveEdit}
              >
                <Icon name="check" size={17} />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CANCEL RECEIPT CONFIRMATION */}

      {cancelReceipt && (
        <div
          className="cl-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setCancelReceipt(null);
            }
          }}
        >
          <div className="cl-confirm-modal">
            <div className="cl-delete-icon">
              <Icon name="alert" size={30} />
            </div>

            <h2>Cancel Receipt?</h2>

            <p>
              Are you sure you want to cancel receipt number{" "}
              <strong>{cancelReceipt.receiptNo}</strong>? The receipt will
              remain in the list with Cancelled status.
            </p>

            <div className="cl-confirm-actions">
              <button
                type="button"
                className="cl-modal-cancel"
                onClick={() => setCancelReceipt(null)}
              >
                Keep Receipt
              </button>

              <button
                type="button"
                className="cl-confirm-delete"
                onClick={confirmCancel}
              >
                Yes, Cancel Receipt
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RECEIPT LAYOUT */}

      {layoutOpen && (
        <div
          className="cl-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setLayoutOpen(false);
            }
          }}
        >
          <div className="cl-confirm-modal cl-layout-modal">
            <div className="cl-layout-preview-icon">
              <Icon name="print" size={30} />
            </div>

            <h2>Receipt Layout</h2>

            <p>
              Print the receipt layout for the currently filtered receipts.
            </p>

            <div className="cl-layout-options">
              <div>
                <span>Selected receipts</span>
                <strong>{filteredReceipts.length}</strong>
              </div>

              <div>
                <span>Total deposit</span>
                <strong>{formatCurrency(totalDeposit)}</strong>
              </div>
            </div>

            <div className="cl-confirm-actions">
              <button
                type="button"
                className="cl-modal-cancel"
                onClick={() => setLayoutOpen(false)}
              >
                Close
              </button>

              <button
                type="button"
                className="cl-modal-save"
                onClick={printAll}
              >
                <Icon name="print" size={17} />
                Print Receipt
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Collectionlist;
