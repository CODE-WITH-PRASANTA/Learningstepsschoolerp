
import React, { useMemo, useState } from "react";
import "./Discountrequest.css";

const DEFAULT_STUDENTS = [
  {
    id: 3, sNo: 3, scholarNo: "09", code: "",
    name: "Nandani Joshi",
    fatherName: "Naveen Chandra Joshi",
    contact: "9694949690",
    classNo: "5", section: "A", shift: "mmm", remark: "",
  },
  {
    id: 2, sNo: 2, scholarNo: "01", code: "",
    name: "SAKIL SK",
    fatherName: "SACHIB SK",
    contact: "123456",
    classNo: "5", section: "B", shift: "mmm", remark: "",
  },
  {
    id: 1, sNo: 1, scholarNo: "9999", code: "23",
    name: "Anjana",
    fatherName: "shiv",
    contact: "9876543210",
    classNo: "5", section: "A", shift: "m", remark: "",
  },
];

// Sample requests for preview.
// Replace these with actual API discount request records.
const createSampleRequests = (students) => {
  if (!students.length) return [];

  const sample = [
    {
      studentIndex: 0,
      discount: 200,
      status: "Pending",
      remark: "",
      requestedDate: "December 02, 12:05 PM",
      approvedDate: "-",
      approvedBy: "-",
    },
    {
      studentIndex: 2,
      discount: 12,
      status: "Pending",
      remark: "",
      requestedDate: "November 04, 08:01 PM",
      approvedDate: "-",
      approvedBy: "-",
    },
    {
      studentIndex: 1,
      discount: 100,
      status: "Approved",
      remark: "Demo request",
      requestedDate: "February 16, 04:21 PM",
      approvedDate: "July 23, 11:04 AM",
      approvedBy: "School Admin",
    },
  ];

  return sample.map((item, index) => {
    const student = students[item.studentIndex % students.length];

    return {
      id: index + 1,
      requestId: `DR-${1001 + index}`,
      studentId: student.id,
      sNo: student.sNo,
      scholarNo: student.scholarNo,
      name: student.name,
      fatherName: student.fatherName,
      contact: student.contact,
      classNo: student.classNo,
      section: student.section,
      stream: student.stream || "Secondary",
      discount: item.discount,
      remark: item.remark,
      requestedDate: item.requestedDate,
      approvedDate: item.approvedDate,
      approvedBy: item.approvedBy,
      status: item.status,
    };
  });
};

const formatMoney = (amount) =>
  `₹ ${Number(amount || 0).toLocaleString("en-IN")}`;

const escapeCSV = (value) =>
  `"${String(value ?? "").replace(/"/g, '""')}"`;

export default function Discountrequest({
  students = DEFAULT_STUDENTS,
  discountRequests,
}) {
  const studentList = Array.isArray(students) ? students : [];

  const [activeCard, setActiveCard] = useState("All");
  const [selectedClass, setSelectedClass] = useState("All");
  const [selectedStream, setSelectedStream] = useState("All");
  const [search, setSearch] = useState("");
  const [searchApplied, setSearchApplied] = useState("");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const [requests, setRequests] = useState(() => {
    if (Array.isArray(discountRequests)) return discountRequests;
    return createSampleRequests(studentList);
  });

  const statusCounts = useMemo(() => ({
    All: requests.length,
    Approved: requests.filter((r) => r.status === "Approved").length,
    Rejected: requests.filter((r) => r.status === "Rejected").length,
    Pending: requests.filter((r) => r.status === "Pending").length,
  }), [requests]);

  const totalDiscount = requests.reduce(
    (sum, r) => sum + Number(r.discount || 0), 0
  );

  const classes = [...new Set(requests.map((r) => String(r.classNo)))];
  const streams = [...new Set(requests.map((r) => r.stream).filter(Boolean))];

  const filteredRequests = useMemo(() => {
    return requests.filter((r) => {
      const matchesStatus =
        activeCard === "All" || r.status === activeCard;

      const matchesClass =
        selectedClass === "All" ||
        String(r.classNo) === selectedClass;

      const matchesStream =
        selectedStream === "All" ||
        r.stream === selectedStream;

      const query = searchApplied.toLowerCase().trim();

      const matchesSearch =
        !query ||
        [
          r.name,
          r.scholarNo,
          r.fatherName,
          r.contact,
          r.requestId,
        ].some((value) =>
          String(value || "").toLowerCase().includes(query)
        );

      return (
        matchesStatus &&
        matchesClass &&
        matchesStream &&
        matchesSearch
      );
    });
  }, [
    requests,
    activeCard,
    selectedClass,
    selectedStream,
    searchApplied,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredRequests.length / perPage)
  );

  const currentPage = Math.min(page, totalPages);

  const visibleRequests = filteredRequests.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  const visibleTotal = filteredRequests.reduce(
    (sum, r) => sum + Number(r.discount || 0), 0
  );

  const selectCard = (status) => {
    setActiveCard(status);
    setPage(1);
  };

  const handleGet = () => {
    setSearchApplied(search);
    setPage(1);
  };

  const handleReset = () => {
    setActiveCard("All");
    setSelectedClass("All");
    setSelectedStream("All");
    setSearch("");
    setSearchApplied("");
    setPage(1);
  };

  const handleExcel = () => {
    if (!filteredRequests.length) {
      alert("No discount request data to export.");
      return;
    }

    const headers = [
      "SR NO.",
      "SCHOLAR NO.",
      "NAME",
      "FATHER NAME",
      "CONTACT",
      "CLASS",
      "STREAM",
      "DISCOUNT",
      "REMARK",
      "REQUESTED DATE",
      "APPROVED DATE",
      "APPROVED BY",
      "STATUS",
    ];

    const data = filteredRequests.map((r, index) => [
      index + 1,
      r.scholarNo,
      r.name,
      r.fatherName,
      r.contact,
      r.classNo,
      r.stream,
      r.discount,
      r.remark,
      r.requestedDate,
      r.approvedDate,
      r.approvedBy,
      r.status,
    ]);

    const csv = [
      headers.map(escapeCSV).join(","),
      ...data.map((row) => row.map(escapeCSV).join(",")),
      [
        "", "", "", "", "", "", "Total",
        visibleTotal, "", "", "", "", "",
      ].map(escapeCSV).join(","),
    ].join("\n");

    const blob = new Blob(
      ["\uFEFF" + csv],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Discount_Request_Report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => window.print();

  // Approve/reject actions update the current request.
  const updateStatus = (id, status) => {
    setRequests((previous) =>
      previous.map((r) =>
        r.id === id
          ? {
              ...r,
              status,
              approvedDate:
                status === "Pending"
                  ? "-"
                  : new Date().toLocaleString("en-IN"),
              approvedBy:
                status === "Pending" ? "-" : "School Admin",
            }
          : r
      )
    );
  };

  const cards = [
    {
      key: "All",
      title: "TOTAL DISCOUNT REQ.",
      value: statusCounts.All,
      icon: "◇",
      color: "blue",
    },
    {
      key: "Approved",
      title: "TOTAL APPROVED",
      value: statusCounts.Approved,
      icon: "✓",
      color: "green",
    },
    {
      key: "Rejected",
      title: "TOTAL REJECTED",
      value: statusCounts.Rejected,
      icon: "×",
      color: "red",
    },
    {
      key: "Pending",
      title: "TOTAL PENDING",
      value: statusCounts.Pending,
      icon: "◷",
      color: "orange",
    },
  ];

  return (
    <div className="discount-page">

      {/* SUMMARY CARDS */}
      <div className="discount-cards">
        {cards.map((card) => (
          <button
            key={card.key}
            type="button"
            className={`discount-card ${card.color} ${
              activeCard === card.key ? "active" : ""
            }`}
            onClick={() => selectCard(card.key)}
            aria-pressed={activeCard === card.key}
          >
            <span className="discount-card-title">
              {card.title}
            </span>

            <span className="discount-card-bottom">
              <span className="discount-card-icon">
                {card.icon}
              </span>
              <strong>{card.value}</strong>
            </span>
          </button>
        ))}
      </div>

      {/* FILTER TOOLBAR */}
      <div className="discount-filters">

        <select
          value={selectedClass}
          onChange={(e) => {
            setSelectedClass(e.target.value);
            setPage(1);
          }}
          aria-label="Select class"
        >
          <option value="All">All Classes</option>
          {classes.map((classNo) => (
            <option key={classNo} value={classNo}>
              {classNo}
            </option>
          ))}
        </select>

        <select
          value={selectedStream}
          onChange={(e) => {
            setSelectedStream(e.target.value);
            setPage(1);
          }}
          aria-label="Select stream"
        >
          <option value="All">Select Stream</option>
          {streams.map((stream) => (
            <option key={stream} value={stream}>
              {stream}
            </option>
          ))}
        </select>

        <input
          type="search"
          placeholder="Search by name, scholar no..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleGet();
          }}
        />

        <button
          type="button"
          className="discount-get-btn"
          onClick={handleGet}
        >
          Get
        </button>

        <select
          className="discount-per-page"
          value={perPage}
          onChange={(e) => {
            setPerPage(Number(e.target.value));
            setPage(1);
          }}
          aria-label="Rows per page"
        >
          <option value={10}>10 Per Page</option>
          <option value={25}>25 Per Page</option>
          <option value={50}>50 Per Page</option>
          <option value={100}>100 Per Page</option>
        </select>

        <div className="discount-pagination">
          <button
            type="button"
            onClick={() => setPage(1)}
            disabled={currentPage === 1}
            aria-label="First page"
          >
            «
          </button>

          <span>
            {filteredRequests.length
              ? `${(currentPage - 1) * perPage + 1} - ${Math.min(
                  currentPage * perPage,
                  filteredRequests.length
                )}`
              : "0 - 0"}
          </span>

          <button
            type="button"
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage >= totalPages}
            aria-label="Next page"
          >
            »
          </button>
        </div>

        <div className="discount-export-actions">
          <button
            type="button"
            onClick={handlePrint}
            title="Print report"
          >
            ▣
          </button>
          <button
            type="button"
            onClick={handleExcel}
            title="Export Excel-compatible CSV"
          >
            ▦
          </button>
          <button
            type="button"
            onClick={handleReset}
            title="Reset filters"
          >
            ↻
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="discount-table-box">
        <div className="discount-table-scroll">
          <table className="discount-table">
            <thead>
              <tr>
                <th>SR. NO.</th>
                <th>SCHOLAR NO.</th>
                <th>NAME</th>
                <th>FATHER NAME</th>
                <th>CONTACT</th>
                <th>CLASS</th>
                <th>STREAM</th>
                <th>DISCOUNT</th>
                <th>REMARK</th>
                <th>REQUESTED DATE</th>
                <th>APPROVED DATE</th>
                <th>APPROVED BY</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {visibleRequests.length > 0 ? (
                <>
                  {visibleRequests.map((r, index) => (
                    <tr key={r.id}>
                      <td>
                        {(currentPage - 1) * perPage + index + 1}
                      </td>
                      <td>{r.scholarNo || "-"}</td>
                      <td className="discount-student-name">
                        {r.name || "-"}
                      </td>
                      <td>{r.fatherName || "-"}</td>
                      <td>{r.contact || "-"}</td>
                      <td>{r.classNo || "-"}</td>
                      <td>{r.stream || "-"}</td>
                      <td className="discount-amount">
                        {formatMoney(r.discount)}
                      </td>
                      <td>{r.remark || "-"}</td>
                      <td>{r.requestedDate || "-"}</td>
                      <td>{r.approvedDate || "-"}</td>
                      <td>{r.approvedBy || "-"}</td>
                      <td>
                        <span
                          className={`discount-status ${r.status.toLowerCase()}`}
                        >
                          {r.status}
                        </span>
                      </td>
                      <td>
                        {r.status === "Pending" ? (
                          <div className="discount-row-actions">
                            <button
                              type="button"
                              className="approve-action"
                              title="Approve request"
                              onClick={() => updateStatus(r.id, "Approved")}
                            >
                              ✓
                            </button>
                            <button
                              type="button"
                              className="reject-action"
                              title="Reject request"
                              onClick={() => updateStatus(r.id, "Rejected")}
                            >
                              ×
                            </button>
                          </div>
                        ) : (
                          <span className="discount-no-action">—</span>
                        )}
                      </td>
                    </tr>
                  ))}

                  <tr className="discount-total-row">
                    <td colSpan={7} className="total-label">
                      Total
                    </td>
                    <td className="discount-amount">
                      {formatMoney(visibleTotal)}
                    </td>
                    <td colSpan={6}></td>
                  </tr>
                </>
              ) : (
                <tr>
                  <td colSpan={14}>
                    <div className="discount-no-results">
                      <span>▤</span>
                      <strong>No results found</strong>
                      <p>
                        No discount requests match your selected filters.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="discount-bottom-info">
        Showing {visibleRequests.length} of {filteredRequests.length} requests
        <span>
          Total Discount: <strong>{formatMoney(visibleTotal)}</strong>
        </span>
      </div>

    </div>
  );
}
