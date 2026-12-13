
import React, { useMemo, useState } from "react";
import {
  ClipboardList,
  FileText,
  Clock3,
  ArrowLeft,
  Search,
  Printer,
  Download,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Bell,
  Phone,
  X,
  Filter,
  IndianRupee,
  Users,
  Wallet,
  CheckCircle2,
  FileSpreadsheet,
  RefreshCw,
  Eye,
  CalendarDays,
} from "lucide-react";

import "./Duefeesreport.css";

// ============================================
// DEMO STUDENT DATA
// Replace this array with your actual students
// ============================================

const initialStudents = [
  { id: 1, name: "Aarav Sharma", admission: "ADM001", class: "5", stream: "Primary", section: "A", assigned: 8000, received: 1300, discount: 0, lateCalculated: 4, lateCollected: 0 },
  { id: 2, name: "Ananya Das", admission: "ADM002", class: "5", stream: "Primary", section: "A", assigned: 8000, received: 2500, discount: 200, lateCalculated: 2, lateCollected: 0 },
  { id: 3, name: "Rohan Patel", admission: "ADM003", class: "5", stream: "Primary", section: "B", assigned: 8000, received: 4000, discount: 0, lateCalculated: 0, lateCollected: 0 },
  { id: 4, name: "Priya Singh", admission: "ADM004", class: "5", stream: "Secondary", section: "A", assigned: 5900, received: 2888, discount: 100, lateCalculated: 33, lateCollected: 0 },
  { id: 5, name: "Aditya Mohanty", admission: "ADM005", class: "5", stream: "Secondary", section: "A", assigned: 5900, received: 1500, discount: 0, lateCalculated: 15, lateCollected: 0 },
  { id: 6, name: "Sneha Rout", admission: "ADM006", class: "5", stream: "Secondary", section: "B", assigned: 0, received: 0, discount: 0, lateCalculated: 0, lateCollected: 0 },
  { id: 7, name: "Rahul Kumar", admission: "ADM007", class: "6", stream: "Primary", section: "A", assigned: 9000, received: 3000, discount: 0, lateCalculated: 10, lateCollected: 0 },
  { id: 8, name: "Sanjana Sahoo", admission: "ADM008", class: "6", stream: "Primary", section: "B", assigned: 9000, received: 5000, discount: 500, lateCalculated: 5, lateCollected: 0 },
  { id: 9, name: "Kunal Mishra", admission: "ADM009", class: "6", stream: "Secondary", section: "A", assigned: 7500, received: 2000, discount: 0, lateCalculated: 20, lateCollected: 0 },
  { id: 10, name: "Isha Nayak", admission: "ADM010", class: "6", stream: "Secondary", section: "B", assigned: 7500, received: 1000, discount: 200, lateCalculated: 12, lateCollected: 0 },
  { id: 11, name: "Arjun Behera", admission: "ADM011", class: "7", stream: "Primary", section: "A", assigned: 10000, received: 6000, discount: 0, lateCalculated: 0, lateCollected: 0 },
  { id: 12, name: "Diya Panda", admission: "ADM012", class: "7", stream: "Secondary", section: "B", assigned: 8500, received: 3500, discount: 300, lateCalculated: 8, lateCollected: 0 },
  { id: 13, name: "Kabir Das", admission: "ADM013", class: "7", stream: "Secondary", section: "A", assigned: 8500, received: 0, discount: 0, lateCalculated: 15, lateCollected: 0 },
  { id: 14, name: "Meera Jena", admission: "ADM014", class: "8", stream: "Primary", section: "A", assigned: 11000, received: 7000, discount: 500, lateCalculated: 0, lateCollected: 0 },
  { id: 15, name: "Vivaan Das", admission: "ADM015", class: "8", stream: "Secondary", section: "B", assigned: 9500, received: 2500, discount: 0, lateCalculated: 18, lateCollected: 0 },
  { id: 16, name: "Tanishka Roy", admission: "ADM016", class: "8", stream: "Secondary", section: "A", assigned: 9500, received: 4500, discount: 200, lateCalculated: 10, lateCollected: 0 },
];

const formatMoney = (value) =>
  Number(value || 0).toLocaleString("en-IN");

const getDue = (student) =>
  Math.max(
    0,
    student.assigned -
    student.received -
    student.discount +
    student.lateCalculated -
    student.lateCollected
  );

const PAGE_OPTIONS = [10, 25, 50, 100];

const EMPTY_FILTERS = {
  class: "",
  stream: "",
  section: "",
};

export default function Duefeesreport() {
  const [students] = useState(initialStudents);

  const [activeReport, setActiveReport] = useState(null);

  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [appliedFilters, setAppliedFilters] = useState(null);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");

  const [messageModal, setMessageModal] = useState(false);
  const [messageType, setMessageType] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [messageText, setMessageText] = useState("");

  const [notification, setNotification] = useState("");

  // ============================================
  // DROPDOWN OPTIONS
  // ============================================

  const classes = useMemo(
    () =>
      [...new Set(students.map((s) => s.class))].sort(
        (a, b) => Number(a) - Number(b)
      ),
    [students]
  );

  const streams = useMemo(
    () => [
      ...new Set(
        students
          .filter((s) => !filters.class || s.class === filters.class)
          .map((s) => s.stream)
      ),
    ],
    [students, filters.class]
  );

  const sections = useMemo(
    () => [
      ...new Set(
        students
          .filter((s) => !filters.class || s.class === filters.class)
          .filter((s) => !filters.stream || s.stream === filters.stream)
          .map((s) => s.section)
      ),
    ].sort(),
    [students, filters.class, filters.stream]
  );

  // ============================================
  // FILTERED STUDENTS
  // ============================================

  const filteredStudents = useMemo(() => {
    if (!appliedFilters) return [];

    return students.filter((student) => {
      const due = getDue(student);

      const matchesFilters =
        (!appliedFilters.class ||
          student.class === appliedFilters.class) &&
        (!appliedFilters.stream ||
          student.stream === appliedFilters.stream) &&
        (!appliedFilters.section ||
          student.section === appliedFilters.section);

      const matchesSearch =
        !search ||
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.admission.toLowerCase().includes(search.toLowerCase());

      return matchesFilters && matchesSearch && due > 0;
    });
  }, [students, appliedFilters, search]);

  const quickFilteredStudents = useMemo(
    () =>
      filteredStudents.filter(
        (student) =>
          category === "All Categories" ||
          student.stream === category
      ),
    [filteredStudents, category]
  );

  const visibleStudents =
    activeReport === "quick"
      ? quickFilteredStudents
      : filteredStudents;

  const totalPages = Math.max(
    1,
    Math.ceil(visibleStudents.length / pageSize)
  );

  const paginatedStudents = visibleStudents.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  // ============================================
  // TOTALS
  // ============================================

  const calculateTotals = (data) =>
    data.reduce(
      (acc, student) => ({
        assigned: acc.assigned + student.assigned,
        received: acc.received + student.received,
        discount: acc.discount + student.discount,
        lateCalculated:
          acc.lateCalculated + student.lateCalculated,
        lateCollected:
          acc.lateCollected + student.lateCollected,
        due: acc.due + getDue(student),
      }),
      {
        assigned: 0,
        received: 0,
        discount: 0,
        lateCalculated: 0,
        lateCollected: 0,
        due: 0,
      }
    );

  const totals = calculateTotals(visibleStudents);

  // ============================================
  // COMBINED SUMMARY
  // ============================================

  const groupedSummary = useMemo(() => {
    const groups = {};

    students
      .filter((student) => getDue(student) > 0)
      .forEach((student) => {
        const key = `${student.class}-${student.stream}-${student.section}`;

        if (!groups[key]) {
          groups[key] = {
            class: student.class,
            stream: student.stream,
            section: student.section,
            count: 0,
            assigned: 0,
            received: 0,
            discount: 0,
            lateCalculated: 0,
            lateCollected: 0,
            due: 0,
          };
        }

        const group = groups[key];

        group.count++;
        group.assigned += student.assigned;
        group.received += student.received;
        group.discount += student.discount;
        group.lateCalculated += student.lateCalculated;
        group.lateCollected += student.lateCollected;
        group.due += getDue(student);
      });

    return Object.values(groups).sort(
      (a, b) =>
        Number(a.class) - Number(b.class) ||
        a.stream.localeCompare(b.stream) ||
        a.section.localeCompare(b.section)
    );
  }, [students]);

  // ============================================
  // NOTIFICATIONS
  // ============================================

  const notify = (text) => {
    setNotification(text);

    window.setTimeout(() => {
      setNotification("");
    }, 3000);
  };

  // ============================================
  // REPORT NAVIGATION
  // ============================================

  const openReport = (type) => {
    setActiveReport(type);
    setFilters(EMPTY_FILTERS);
    setAppliedFilters(null);
    setSearch("");
    setCategory("All Categories");
    setPage(1);
  };

  const goBack = () => {
    setActiveReport(null);
    setAppliedFilters(null);
    setFilters(EMPTY_FILTERS);
    setSearch("");
    setPage(1);
  };

  // ============================================
  // FILTER HANDLERS
  // ============================================

  const changeFilter = (key, value) => {
    setFilters((prev) => {
      const next = { ...prev, [key]: value };

      if (key === "class") {
        next.stream = "";
        next.section = "";
      }

      if (key === "stream") {
        next.section = "";
      }

      return next;
    });
  };

  const handleFilter = () => {
    if (!filters.class) {
      notify("Please select a class first.");
      return;
    }

    if (!filters.stream) {
      notify("Please select a stream first.");
      return;
    }

    if (!filters.section) {
      notify("Please select a section first.");
      return;
    }

    setAppliedFilters({ ...filters });
    setSearch("");
    setCategory("All Categories");
    setPage(1);
  };

  const handleReset = () => {
    setFilters(EMPTY_FILTERS);
    setAppliedFilters(null);
    setSearch("");
    setCategory("All Categories");
    setPage(1);
  };

  // ============================================
  // CSV EXPORT
  // ============================================

  const exportCSV = (data, filename) => {
    if (!data.length) {
      notify("No data available to export.");
      return;
    }

    const headers = [
      "Class",
      "Stream",
      "Section",
      "Student Name",
      "Admission No",
      "Assigned",
      "Received",
      "Discount",
      "Late Calculated",
      "Late Collected",
      "Due",
    ];

    const rows = data.map((s) => [
      s.class,
      s.stream,
      s.section,
      s.name,
      s.admission,
      s.assigned,
      s.received,
      s.discount,
      s.lateCalculated,
      s.lateCollected,
      getDue(s),
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    link.click();

    URL.revokeObjectURL(url);

    notify("Report downloaded successfully.");
  };

  const handlePrint = () => {
    window.print();
  };

  // ============================================
  // MESSAGE MODAL
  // ============================================

  const openMessage = (type, student = null) => {
    setMessageType(type);
    setSelectedStudent(student);

    setMessageText(
      `Dear Parent, this is a reminder regarding the pending school fee${
        student ? ` of ${student.name}` : ""
      }. Please clear the outstanding amount at your earliest convenience. Thank you.`
    );

    setMessageModal(true);
  };

  const handleMessageAction = () => {
    setMessageModal(false);
    notify(`${messageType} action prepared successfully.`);
  };

  // ============================================
  // EMPTY STATE - NO DOLL / NO CHARACTER
  // ============================================

  const EmptyState = () => (
    <div className="dfr-empty-state">
      <div className="dfr-empty-icon">
        <Search size={38} strokeWidth={1.7} />
        <span className="dfr-empty-icon-dot" />
      </div>

      <h3>No Pending Fees Found</h3>

      <p>
        We couldn't find any student records matching your selected
        filters. Please check your filters and try again.
      </p>

      <button
        className="dfr-empty-reset"
        onClick={handleReset}
      >
        <RefreshCw size={15} />
        Reset Filters
      </button>
    </div>
  );

  // ============================================
  // REPORT HEADER
  // ============================================

  const ReportHeader = () => (
    <div className="dfr-report-header">
      <button className="dfr-back-btn" onClick={goBack}>
        <ArrowLeft size={17} />
        Back to Reports
      </button>

      <div className="dfr-header-title">
        <span className="dfr-header-icon">
          {activeReport === "details" && <ClipboardList size={25} />}
          {activeReport === "combined" && <FileText size={25} />}
          {activeReport === "quick" && <Clock3 size={25} />}
        </span>

        <div>
          <h2>
            {activeReport === "details" && "Pending Fees Details"}
            {activeReport === "combined" && "Combined Pending Fees"}
            {activeReport === "quick" && "Pending Fees Summary"}
          </h2>

          <p>
            Manage and view outstanding student fee records
          </p>
        </div>
      </div>
    </div>
  );

  // ============================================
  // FILTER PANEL
  // ============================================

  const FilterPanel = ({ showActions = false }) => (
    <div className="dfr-filter-panel">
      <div className="dfr-filter-fields">
        <div className="dfr-field">
          <label>
            Select Class <span>*</span>
          </label>

          <select
            value={filters.class}
            onChange={(e) =>
              changeFilter("class", e.target.value)
            }
          >
            <option value="">Select Class</option>

            {classes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="dfr-field">
          <label>
            Select Stream <span>*</span>
          </label>

          <select
            value={filters.stream}
            onChange={(e) =>
              changeFilter("stream", e.target.value)
            }
            disabled={!filters.class}
          >
            <option value="">Select Stream</option>

            {streams.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="dfr-field">
          <label>
            Select Section <span>*</span>
          </label>

          <select
            value={filters.section}
            onChange={(e) =>
              changeFilter("section", e.target.value)
            }
            disabled={!filters.stream}
          >
            <option value="">Select Section</option>

            {sections.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <button
          className="dfr-outline-btn"
          onClick={handleReset}
        >
          <X size={15} />
          Reset
        </button>

        <button
          className="dfr-primary-btn"
          onClick={handleFilter}
        >
          <Filter size={15} />
          Get
        </button>

        {showActions && (
          <>
            <button
              className="dfr-action-btn"
              onClick={() => openMessage("Send Message")}
            >
              <MessageSquare size={15} />
              Send Message
            </button>

            <button
              className="dfr-action-btn dfr-follow-btn"
              onClick={() => openMessage("Follow-up")}
            >
              <Bell size={15} />
              Follow-up
            </button>

            <button
              className="dfr-action-btn dfr-notice-btn"
              onClick={() => openMessage("Fee Notice")}
            >
              <FileText size={15} />
              Fee Notice
            </button>
          </>
        )}
      </div>

      <div className="dfr-pagination-top">
        <select
          value={pageSize}
          onChange={(e) => {
            setPageSize(Number(e.target.value));
            setPage(1);
          }}
        >
          {PAGE_OPTIONS.map((size) => (
            <option key={size} value={size}>
              {size} Per Page
            </option>
          ))}
        </select>

        <div className="dfr-pagination-buttons">
          <button
            disabled={page <= 1}
            onClick={() =>
              setPage((p) => Math.max(1, p - 1))
            }
          >
            <ChevronLeft size={17} />
          </button>

          <span>
            {visibleStudents.length === 0
              ? "1 - 0"
              : `${page} - ${totalPages}`}
          </span>

          <button
            disabled={page >= totalPages}
            onClick={() =>
              setPage((p) => Math.min(totalPages, p + 1))
            }
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </div>
    </div>
  );

  // ============================================
  // COMMON SUMMARY CARDS
  // ============================================

  const SummaryCards = ({ data }) => {
    const dataTotals = calculateTotals(data);

    const cards = [
      {
        label: "Students With Due",
        value: data.length,
        icon: <Users size={20} />,
        color: "blue",
      },
      {
        label: "Total Assigned",
        value: `₹${formatMoney(dataTotals.assigned)}`,
        icon: <Wallet size={20} />,
        color: "orange",
      },
      {
        label: "Total Received",
        value: `₹${formatMoney(dataTotals.received)}`,
        icon: <CheckCircle2 size={20} />,
        color: "green",
      },
      {
        label: "Total Outstanding",
        value: `₹${formatMoney(dataTotals.due)}`,
        icon: <IndianRupee size={20} />,
        color: "red",
      },
    ];

    return (
      <div className="dfr-summary-cards">
        {cards.map((card) => (
          <div className="dfr-summary-card" key={card.label}>
            <span className={`dfr-summary-icon ${card.color}`}>
              {card.icon}
            </span>

            <div>
              <p>{card.label}</p>
              <h3>{card.value}</h3>
            </div>
          </div>
        ))}
      </div>
    );
  };

  // ============================================
  // STUDENT TABLE
  // ============================================

  const StudentTable = ({ data, quick = false }) => {
    const tableTotals = calculateTotals(data);

    return (
      <div className="dfr-table-container">
        <table className="dfr-table">
          <thead>
            <tr>
              <th>SL.</th>
              <th>STUDENT NAME</th>
              <th>ADMISSION NO.</th>
              <th>CLASS</th>
              <th>STREAM</th>
              <th>SECTION</th>
              <th>ASSIGNED</th>
              <th>RECEIVED</th>

              {!quick && <th>DISCOUNT</th>}
              {!quick && <th>LATE CALCULATED</th>}
              {!quick && <th>LATE COLLECTED</th>}

              <th>DUE AMOUNT</th>
              <th>ACTION</th>
            </tr>
          </thead>

          <tbody>
            {data.map((student, index) => (
              <tr key={student.id}>
                <td>{(page - 1) * pageSize + index + 1}</td>

                <td className="dfr-student-name">
                  {student.name}
                </td>

                <td>{student.admission}</td>
                <td>{student.class}</td>
                <td>{student.stream}</td>
                <td>
                  <span className="dfr-section-pill">
                    {student.section}
                  </span>
                </td>

                <td>₹{formatMoney(student.assigned)}</td>
                <td>₹{formatMoney(student.received)}</td>

                {!quick && (
                  <>
                    <td>₹{formatMoney(student.discount)}</td>
                    <td>₹{formatMoney(student.lateCalculated)}</td>
                    <td>₹{formatMoney(student.lateCollected)}</td>
                  </>
                )}

                <td className="dfr-due-amount">
                  ₹{formatMoney(getDue(student))}
                </td>

                <td>
                  <button
                    className="dfr-row-action"
                    title="Follow-up"
                    onClick={() =>
                      openMessage("Follow-up", student)
                    }
                  >
                    <Phone size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

          <tfoot>
            <tr>
              <td colSpan="6">TOTAL</td>

              <td>₹{formatMoney(tableTotals.assigned)}</td>
              <td>₹{formatMoney(tableTotals.received)}</td>

              {!quick && (
                <>
                  <td>₹{formatMoney(tableTotals.discount)}</td>
                  <td>₹{formatMoney(tableTotals.lateCalculated)}</td>
                  <td>₹{formatMoney(tableTotals.lateCollected)}</td>
                </>
              )}

              <td className="dfr-due-amount">
                ₹{formatMoney(tableTotals.due)}
              </td>

              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>
    );
  };

  // ============================================
  // LANDING PAGE
  // ============================================

  if (!activeReport) {
    return (
      <div className="dfr-page">
        {notification && (
          <div className="dfr-toast">
            <CheckCircle2 size={18} />
            {notification}
          </div>
        )}

        <section className="dfr-hero">
          <div className="dfr-section-badge">
            <FileSpreadsheet size={17} />
            REPORTS SECTION
          </div>

          <h1>Pending Fees Reports</h1>

          <p className="dfr-hero-description">
            <span>⚡</span> यहां से आप विभिन्न पेंडिंग फीस रिपोर्ट निकाल सकते हैं।
            <strong> Click any report card below </strong>
            to generate &amp; view detailed data.
          </p>

          <div className="dfr-report-cards">
            <button
              className="dfr-report-card dfr-card-blue"
              onClick={() => openReport("details")}
            >
              <span className="dfr-card-tag">DETAIL</span>

              <span className="dfr-card-icon">
                <ClipboardList size={46} />
              </span>

              <h2>
                Pending Fees
                <br />
                Details
              </h2>

              <p>
                View detailed breakdown of pending fees student-wise,
                class-wise etc.
              </p>

              <span className="dfr-card-action">
                View Details <ChevronRight size={17} />
              </span>
            </button>

            <button
              className="dfr-report-card dfr-card-orange"
              onClick={() => openReport("combined")}
            >
              <span className="dfr-card-tag">SUMMARY</span>

              <span className="dfr-card-icon">
                <FileText size={46} />
              </span>

              <h2>
                Combined
                <br />
                Pending Fees
              </h2>

              <p>
                See consolidated summary of all outstanding amounts
                at a glance.
              </p>

              <span className="dfr-card-action">
                View Summary <ChevronRight size={17} />
              </span>
            </button>

            <button
              className="dfr-report-card dfr-card-green"
              onClick={() => openReport("quick")}
            >
              <span className="dfr-card-tag">QUICK</span>

              <span className="dfr-card-icon">
                <Clock3 size={46} />
              </span>

              <h2>
                Pending Fees
                <br />
                Summary
              </h2>

              <p>
                Quick summary report by category/term for pending
                balances.
              </p>

              <span className="dfr-card-action">
                Quick Report <ChevronRight size={17} />
              </span>
            </button>
          </div>
        </section>
      </div>
    );
  }

  // ============================================
  // MAIN REPORT PAGE
  // ============================================

  return (
    <div className="dfr-page dfr-report-page">

      {notification && (
        <div className="dfr-toast">
          <CheckCircle2 size={18} />
          {notification}
        </div>
      )}

      <ReportHeader />

      {/* ======================================
          1. PENDING FEES DETAILS
      ====================================== */}

      {activeReport === "details" && (
        <>
          <FilterPanel />

          {appliedFilters && (
            <>
              <div className="dfr-result-toolbar">
                <div>
                  <h3>Student Fee Details</h3>
                  <p>
                    {filteredStudents.length} students found
                  </p>
                </div>

                <div className="dfr-toolbar-actions">
                  <div className="dfr-search">
                    <Search size={17} />

                    <input
                      value={search}
                      onChange={(e) => {
                        setSearch(e.target.value);
                        setPage(1);
                      }}
                      placeholder="Search student..."
                    />
                  </div>

                  <button
                    className="dfr-icon-btn"
                    onClick={handlePrint}
                    title="Print"
                  >
                    <Printer size={18} />
                  </button>

                  <button
                    className="dfr-icon-btn"
                    onClick={() =>
                      exportCSV(
                        filteredStudents,
                        "pending-fees-details.csv"
                      )
                    }
                    title="Export CSV"
                  >
                    <Download size={18} />
                  </button>
                </div>
              </div>

              {filteredStudents.length > 0 ? (
                <>
                  <StudentTable data={paginatedStudents} />

                  <div className="dfr-bottom-pagination">
                    <span>
                      Showing{" "}
                      {(page - 1) * pageSize + 1}
                      {" - "}
                      {Math.min(
                        page * pageSize,
                        filteredStudents.length
                      )}
                      {" of "}
                      {filteredStudents.length} records
                    </span>

                    <div>
                      <button
                        disabled={page === 1}
                        onClick={() =>
                          setPage((p) => p - 1)
                        }
                      >
                        <ChevronLeft size={17} />
                      </button>

                      <strong>{page}</strong>

                      <button
                        disabled={page === totalPages}
                        onClick={() =>
                          setPage((p) => p + 1)
                        }
                      >
                        <ChevronRight size={17} />
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <EmptyState />
              )}
            </>
          )}

          {!appliedFilters && <EmptyState />}
        </>
      )}

      {/* ======================================
          2. COMBINED PENDING FEES
      ====================================== */}

      {activeReport === "combined" && (
        <>
          <div className="dfr-combined-toolbar">
            <div>
              <span className="dfr-toolbar-label">
                CONSOLIDATED REPORT
              </span>

              <h3>Class Wise Pending Fees Summary</h3>

              <p>
                Combined outstanding fee collection overview
              </p>
            </div>

            <div className="dfr-toolbar-actions">
              <button
                className="dfr-icon-btn"
                onClick={handlePrint}
                title="Print"
              >
                <Printer size={18} />
              </button>

              <button
                className="dfr-icon-btn"
                onClick={() =>
                  exportCSV(
                    students.filter((s) => getDue(s) > 0),
                    "combined-pending-fees.csv"
                  )
                }
                title="Export CSV"
              >
                <FileSpreadsheet size={18} />
              </button>
            </div>
          </div>

          <SummaryCards
            data={students.filter((s) => getDue(s) > 0)}
          />

          <div className="dfr-combined-table-heading">
            <div>
              <h3>Pending Fees Report</h3>
              <p>
                Class, stream and section wise breakdown
              </p>
            </div>
          </div>

          <div className="dfr-table-container">
            <table className="dfr-table dfr-combined-table">
              <thead>
                <tr>
                  <th>CLASS</th>
                  <th>STREAM</th>
                  <th>SECTION</th>
                  <th>NO. OF STUDENTS</th>
                  <th>TOTAL ASSIGNED</th>
                  <th>TOTAL RECEIVED</th>
                  <th>TOTAL DISCOUNT</th>
                  <th>LATE CALCULATED</th>
                  <th>LATE COLLECTED</th>
                  <th>DUE AMOUNT</th>
                </tr>
              </thead>

              <tbody>
                {groupedSummary.map((item, index) => (
                  <tr key={index}>
                    <td>{item.class}</td>
                    <td>{item.stream}</td>
                    <td>{item.section}</td>
                    <td>{item.count}</td>
                    <td>₹{formatMoney(item.assigned)}</td>
                    <td>₹{formatMoney(item.received)}</td>
                    <td>₹{formatMoney(item.discount)}</td>
                    <td>₹{formatMoney(item.lateCalculated)}</td>
                    <td>₹{formatMoney(item.lateCollected)}</td>
                    <td className="dfr-due-amount">
                      ₹{formatMoney(item.due)}
                    </td>
                  </tr>
                ))}

                {groupedSummary.length > 0 && (
                  <tr className="dfr-total-row">
                    <td colSpan="3">Total</td>

                    <td>
                      {groupedSummary.reduce(
                        (a, b) => a + b.count,
                        0
                      )}
                    </td>

                    <td>
                      ₹{formatMoney(
                        groupedSummary.reduce(
                          (a, b) => a + b.assigned,
                          0
                        )
                      )}
                    </td>

                    <td>
                      ₹{formatMoney(
                        groupedSummary.reduce(
                          (a, b) => a + b.received,
                          0
                        )
                      )}
                    </td>

                    <td>
                      ₹{formatMoney(
                        groupedSummary.reduce(
                          (a, b) => a + b.discount,
                          0
                        )
                      )}
                    </td>

                    <td>
                      ₹{formatMoney(
                        groupedSummary.reduce(
                          (a, b) => a + b.lateCalculated,
                          0
                        )
                      )}
                    </td>

                    <td>
                      ₹{formatMoney(
                        groupedSummary.reduce(
                          (a, b) => a + b.lateCollected,
                          0
                        )
                      )}
                    </td>

                    <td>
                      ₹{formatMoney(
                        groupedSummary.reduce(
                          (a, b) => a + b.due,
                          0
                        )
                      )}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {groupedSummary.length === 0 && <EmptyState />}
        </>
      )}

      {/* ======================================
          3. PENDING FEES SUMMARY
      ====================================== */}

      {activeReport === "quick" && (
        <>
          <FilterPanel showActions />

          {appliedFilters && (
            <>
              <div className="dfr-result-toolbar">
                <div>
                  <h3>Pending Fees Summary</h3>
                  <p>
                    Filtered student collection summary
                  </p>
                </div>

                <div className="dfr-toolbar-actions">
                  <select
                    className="dfr-category-select"
                    value={category}
                    onChange={(e) => {
                      setCategory(e.target.value);
                      setPage(1);
                    }}
                  >
                    <option value="All Categories">
                      All Categories
                    </option>

                    <option value="Primary">Primary</option>
                    <option value="Secondary">Secondary</option>
                  </select>

                  <button
                    className="dfr-icon-btn"
                    onClick={() =>
                      exportCSV(
                        quickFilteredStudents,
                        "pending-fees-summary.csv"
                      )
                    }
                  >
                    <Download size={18} />
                  </button>
                </div>
              </div>

              {quickFilteredStudents.length > 0 ? (
                <>
                  <SummaryCards data={quickFilteredStudents} />

                  <StudentTable
                    data={paginatedStudents}
                    quick
                  />

                  <div className="dfr-bottom-pagination">
                    <span>
                      Showing{" "}
                      {(page - 1) * pageSize + 1}
                      {" - "}
                      {Math.min(
                        page * pageSize,
                        quickFilteredStudents.length
                      )}
                      {" of "}
                      {quickFilteredStudents.length} records
                    </span>

                    <div>
                      <button
                        disabled={page === 1}
                        onClick={() => setPage((p) => p - 1)}
                      >
                        <ChevronLeft size={17} />
                      </button>

                      <strong>{page}</strong>

                      <button
                        disabled={page === totalPages}
                        onClick={() => setPage((p) => p + 1)}
                      >
                        <ChevronRight size={17} />
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <EmptyState />
              )}
            </>
          )}

          {!appliedFilters && <EmptyState />}
        </>
      )}

      {/* ======================================
          MESSAGE / FOLLOW-UP MODAL
      ====================================== */}

      {messageModal && (
        <div
          className="dfr-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setMessageModal(false);
            }
          }}
        >
          <div className="dfr-modal">
            <div className="dfr-modal-header">
              <div>
                <span className="dfr-modal-icon">
                  <MessageSquare size={21} />
                </span>

                <div>
                  <h3>{messageType}</h3>
                  <p>Student fee communication</p>
                </div>
              </div>

              <button
                onClick={() => setMessageModal(false)}
              >
                <X size={21} />
              </button>
            </div>

            <div className="dfr-modal-body">
              {selectedStudent && (
                <div className="dfr-selected-student">
                  <strong>{selectedStudent.name}</strong>

                  <span>{selectedStudent.admission}</span>

                  <span>
                    Outstanding: ₹
                    {formatMoney(getDue(selectedStudent))}
                  </span>
                </div>
              )}

              <label>Message Type</label>

              <select
                value={messageType}
                onChange={(e) =>
                  setMessageType(e.target.value)
                }
              >
                <option>Send Message</option>
                <option>Follow-up</option>
                <option>Fee Notice</option>
              </select>

              <label>Message</label>

              <textarea
                value={messageText}
                onChange={(e) =>
                  setMessageText(e.target.value)
                }
                rows={5}
              />

              <p className="dfr-modal-note">
                Connect your SMS or WhatsApp API to send
                actual notifications.
              </p>
            </div>

            <div className="dfr-modal-footer">
              <button
                className="dfr-cancel-btn"
                onClick={() => setMessageModal(false)}
              >
                Cancel
              </button>

              <button
                className="dfr-primary-btn"
                onClick={handleMessageAction}
                disabled={!messageText.trim()}
              >
                <MessageSquare size={16} />
                Confirm Action
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
