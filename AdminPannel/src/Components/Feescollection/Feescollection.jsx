import React, { useMemo, useState } from "react";
import Bus from "../../assets/Bus.avif";
import studentOne from "../../assets/09.jpeg";
import studentTwo from "../../assets/9999.jpeg";
import studentThree from "../../assets/1783249344273.jpg";

import "./Feescollection.css";

const STUDENTS = [
  {
    id: 1,
    sr: "09",
    name: "Nandani Joshi",
    father: "Naveen Chandra Joshi",
    mother: "Sunita Joshi",
    className: "5",
    stream: "Secondary",
    section: "A",
    contact: "9694949690",
    photo: studentOne,
    fees: [
      {
        id: 1,
        name: "1ST INSTALLMENT",
        date: "04 November 2026",
        amount: 2000,
        lateFee: 260,
        deposit: 0,
        lateDeposit: 0,
      },
      {
        id: 2,
        name: "admission",
        date: "31 March 2027",
        amount: 1500,
        lateFee: 0,
        deposit: 1000,
        lateDeposit: 0,
      },
    ],
    transport: {
      route: "Route 01",
      vehicle: "School Bus",
      amount: 1800,
      deposit: 500,
      due: 1300,
    },
    siblings: [],
  },
  {
    id: 2,
    sr: "01",
    name: "Sakil SK",
    father: "Sachib SK",
    mother: "Fatima SK",
    className: "5",
    stream: "Secondary",
    section: "B",
    contact: "123456",
    photo: studentTwo,
    fees: [
      {
        id: 1,
        name: "ADMISSION",
        date: "15 April 2026",
        amount: 1500,
        lateFee: 0,
        deposit: 500,
        lateDeposit: 0,
      },
      {
        id: 2,
        name: "TUITION FEE",
        date: "10 November 2026",
        amount: 2000,
        lateFee: 100,
        deposit: 0,
        lateDeposit: 0,
      },
    ],
    transport: {
      route: "Route 02",
      vehicle: "School Bus",
      amount: 1200,
      deposit: 0,
      due: 1200,
    },
    siblings: [],
  },
  {
    id: 3,
    sr: "9999",
    name: "Anjana",
    father: "Shiv",
    mother: "Rita",
    className: "5",
    stream: "Secondary",
    section: "A",
    contact: "9876543210",
    photo: studentThree,
    fees: [
      {
        id: 1,
        name: "ADMISSION",
        date: "01 April 2026",
        amount: 1500,
        lateFee: 0,
        deposit: 1000,
        lateDeposit: 0,
      },
    ],
    transport: {
      route: "Route 03",
      vehicle: "School Bus",
      amount: 1500,
      deposit: 0,
      due: 1500,
    },
    siblings: [],
  },
];

const money = (amount) =>
  Number(amount || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  });

const Icon = ({ name, size = 18 }) => {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const paths = {
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),

    user: (
      <>
        <circle cx="12" cy="8" r="3.4" />
        <path d="M5 20c.5-3.5 3-5.5 7-5.5s6.5 2 7 5.5" />
      </>
    ),

    users: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 19c.5-3 2.3-4.5 5.5-4.5s5 1.5 5.5 4.5" />
        <path d="M16 5.5a3 3 0 0 1 0 5.5M17 15c2.3.3 3.5 1.8 4 4" />
      </>
    ),

    phone: (
      <path d="M6 3h3l1.5 4-2 1.5a13 13 0 0 0 7 7l1.5-2 4 1.5v3a2 2 0 0 1-2 2C10 19 5 14 4 5a2 2 0 0 1 2-2Z" />
    ),

    school: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M9 7h6M9 11h6M9 15h2" />
      </>
    ),

    grid: (
      <>
        <rect x="4" y="4" width="6" height="6" rx="1" />
        <rect x="14" y="4" width="6" height="6" rx="1" />
        <rect x="4" y="14" width="6" height="6" rx="1" />
        <rect x="14" y="14" width="6" height="6" rx="1" />
      </>
    ),

    trend: (
      <>
        <path d="m3 17 6-6 4 4 8-9" />
        <path d="M15 6h6v6" />
      </>
    ),

    eye: (
      <>
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),

    close: <path d="m6 6 12 12M18 6 6 18" />,

    chevron: <path d="m7 10 5 5 5-5" />,

    check: <path d="m5 12 4 4L19 6" />,

    bus: (
      <>
        <rect x="3" y="5" width="18" height="13" rx="2" />
        <path d="M7 5V3h10v2M3 11h18M7 18v3M17 18v3" />
        <circle cx="7" cy="15" r="1" />
        <circle cx="17" cy="15" r="1" />
      </>
    ),

    wallet: (
      <>
        <rect x="3" y="5" width="18" height="15" rx="2" />
        <path d="M3 9h18M16 14h2" />
      </>
    ),
  };

  return <svg {...common}>{paths[name] || paths.user}</svg>;
};

/* Empty search illustration */
const EmptySearchIllustration = () => (
  <svg
    className="fc-empty-illustration"
    viewBox="0 0 380 300"
    role="img"
    aria-label="Search student illustration"
  >
    <ellipse cx="194" cy="276" rx="155" ry="7" fill="#dbeafe" />

    <path
      d="M78 266c-22-17-20-38-7-52-12-19 4-45 28-50-9-20 9-45 34-39 6-35 37-49 61-24 24-22 59-6 61 24 25-4 44 19 33 41 26 18 23 47 1 58 12 19-7 40-27 46Z"
      fill="#bfdbfe"
    />

    <path d="M112 264V154l79-60 80 60v110" fill="#93c5fd" />
    <path d="M191 94 271 154H112Z" fill="#60a5fa" />

    <rect x="140" y="161" width="100" height="103" rx="5" fill="#3b82f6" />
    <rect x="154" y="178" width="72" height="12" rx="3" fill="#eff6ff" />

    <path
      d="M154 205h61M154 221h51M154 237h37"
      stroke="#bfdbfe"
      strokeWidth="5"
      strokeLinecap="round"
    />

    <rect x="251" y="174" width="28" height="89" rx="4" fill="#dbeafe" />
    <circle cx="265" cy="190" r="4" fill="#60a5fa" />
    <path
      d="M265 204v39"
      stroke="#93c5fd"
      strokeWidth="4"
      strokeLinecap="round"
    />

    <circle cx="98" cy="231" r="26" fill="#60a5fa" />
    <circle cx="122" cy="245" r="21" fill="#3b82f6" />
    <path
      d="M89 264c-7-18-6-34 10-42 16 4 21 21 17 42"
      fill="#2563eb"
    />

    <circle cx="204" cy="82" r="51" fill="#bfdbfe" />
    <circle
      cx="204"
      cy="82"
      r="41"
      fill="#eff6ff"
      stroke="#3b82f6"
      strokeWidth="12"
    />

    <path
      d="M234 115 279 161"
      stroke="#1d4ed8"
      strokeWidth="15"
      strokeLinecap="round"
    />

    <path
      d="M180 56c17-10 37 2 45 22"
      stroke="#fff"
      strokeWidth="8"
      strokeLinecap="round"
      opacity=".75"
    />

    <circle cx="295" cy="110" r="17" fill="#f2b39a" />
    <path d="M278 104c1-24 37-23 37 0v9h-37Z" fill="#1e3a8a" />
    <path d="M282 126 269 163l42 5 10-36Z" fill="#60a5fa" />

    <path
      d="M282 142 260 119M313 145 282 115"
      stroke="#f2b39a"
      strokeWidth="11"
      strokeLinecap="round"
    />

    <path d="M275 165 266 217l31 6 18-54Z" fill="#1e40af" />

    <path
      d="M278 215 278 265M302 218 310 264"
      stroke="#1e3a8a"
      strokeWidth="12"
      strokeLinecap="round"
    />

    <path
      d="M270 266h18M302 266h18"
      stroke="#172554"
      strokeWidth="9"
      strokeLinecap="round"
    />
  </svg>
);

/* Empty sibling illustration */
const SiblingIllustration = () => (
  <svg
    className="fc-sibling-illustration"
    viewBox="0 0 220 270"
    role="img"
    aria-label="No sibling found"
  >
    <ellipse cx="110" cy="251" rx="55" ry="9" fill="#e8edf5" />

    <circle cx="109" cy="48" r="25" fill="#f3b9a0" />
    <path d="M84 50c-5-32 48-42 53 1l-6 39H88Z" fill="#172554" />

    <path d="M90 77h38l22 53-19 28H82l-19-28Z" fill="#3b82f6" />

    <path
      d="M92 79 77 114l-18 35M127 83 150 119l21 7"
      stroke="#f3b9a0"
      strokeWidth="13"
      strokeLinecap="round"
    />

    <path
      d="M88 154 77 225M119 154 128 225"
      stroke="#1d4ed8"
      strokeWidth="18"
      strokeLinecap="round"
    />

    <path
      d="M70 226h22M120 226h21"
      stroke="#172554"
      strokeWidth="11"
      strokeLinecap="round"
    />

    <rect x="145" y="123" width="26" height="45" rx="3" fill="#bfdbfe" />
    <path d="M149 130h18M149 139h18" stroke="#60a5fa" strokeWidth="3" />
  </svg>
);

/* Imported bus image */
const BusIllustration = () => (
  <img
    src={Bus}
    alt="School transport bus"
    className="fc-bus-illustration"
  />
);

/* Student photo */
const StudentAvatar = ({ student }) => (
  <div className="fc-student-avatar">
    {student.photo ? (
      <img src={student.photo} alt={student.name} />
    ) : (
      <div className="fc-avatar-placeholder">
        <Icon name="user" size={24} />
      </div>
    )}
  </div>
);

const Feescollection = ({
  students = STUDENTS,
  onPayment,
  onStudentSelect,
}) => {
  const [searchText, setSearchText] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [activeTab, setActiveTab] = useState("academic");

  /* SINGLE SELECT FEE HEAD */
  const [selectedFeeHead, setSelectedFeeHead] = useState("");
  const [feeDropdownOpen, setFeeDropdownOpen] = useState(false);

  const [amounts, setAmounts] = useState({});
  const [lateAmounts, setLateAmounts] = useState({});
  const [siblingsOpen, setSiblingsOpen] = useState(false);
  const [paymentMessage, setPaymentMessage] = useState("");

  const filteredStudents = useMemo(() => {
    const q = searchText.trim().toLowerCase();

    if (!q) return [];

    return students.filter((student) => {
      const searchable = [
        student.name,
        student.sr,
        student.scholarNo,
        student.father,
        student.fatherName,
        student.className,
        student.contact,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchable.includes(q);
    });
  }, [searchText, students]);

  const currentStudent = selectedStudent;
  const academicFees = currentStudent?.fees || [];

  /* Selected fee head = only that row. Empty = all fees. */
  const selectedFees = selectedFeeHead
    ? academicFees.filter(
        (fee) => String(fee.id) === selectedFeeHead
      )
    : academicFees;

  const totalFees = academicFees.reduce(
    (sum, fee) => sum + Number(fee.amount || 0),
    0
  );

  const totalDeposit = academicFees.reduce(
    (sum, fee) => sum + Number(fee.deposit || 0),
    0
  );

  const totalLateFees = academicFees.reduce(
    (sum, fee) => sum + Number(fee.lateFee || 0),
    0
  );

  const lateDepositTotal = academicFees.reduce(
    (sum, fee) => sum + Number(fee.lateDeposit || 0),
    0
  );

  const totalDue = academicFees.reduce(
    (sum, fee) =>
      sum +
      Number(fee.amount || 0) +
      Number(fee.lateFee || 0) -
      Number(fee.deposit || 0) -
      Number(fee.lateDeposit || 0),
    0
  );

  const totalDueLate = academicFees.reduce(
    (sum, fee) =>
      sum + Number(fee.lateFee || 0) - Number(fee.lateDeposit || 0),
    0
  );

  const selectedDue = selectedFees.reduce(
    (sum, fee) =>
      sum +
      Number(fee.amount || 0) +
      Number(fee.lateFee || 0) -
      Number(fee.deposit || 0) -
      Number(fee.lateDeposit || 0),
    0
  );

  const transport = currentStudent?.transport || {
    route: "-",
    vehicle: "School Bus",
    amount: 0,
    deposit: 0,
    due: 0,
  };

  const totalTransportDue = Number(transport.due || 0);

  const currentTotalDue =
    activeTab === "academic" ? selectedDue : totalTransportDue;

  const enteredAmount = selectedFees.reduce(
    (sum, fee) => sum + Number(amounts[fee.id] || 0),
    0
  );

  const enteredLateAmount = selectedFees.reduce(
    (sum, fee) => sum + Number(lateAmounts[fee.id] || 0),
    0
  );

  const totalToPay = enteredAmount + enteredLateAmount;

  const updateAmount = (feeId, value) => {
    setAmounts((prev) => ({
      ...prev,
      [feeId]: value,
    }));
  };

  const updateLateAmount = (feeId, value) => {
    setLateAmounts((prev) => ({
      ...prev,
      [feeId]: value,
    }));
  };

  /* Select one option and close dropdown immediately */
  const handleFeeHeadSelect = (feeId) => {
    setSelectedFeeHead(String(feeId));
    setFeeDropdownOpen(false);
  };

  /* Reset and show every fee */
  const clearFeeHeadSelection = () => {
    setSelectedFeeHead("");
    setFeeDropdownOpen(false);
  };

  const selectStudent = (student) => {
    setSelectedStudent(student);
    setSearchText(student.name);
    setSelectedFeeHead("");
    setAmounts({});
    setLateAmounts({});
    setActiveTab("academic");
    setFeeDropdownOpen(false);
    setPaymentMessage("");
    onStudentSelect?.(student);
  };

  const handlePayment = () => {
    if (!currentStudent) return;

    if (totalToPay <= 0) {
      setPaymentMessage("Please enter a fee amount before proceeding.");
      return;
    }

    const paymentData = {
      student: currentStudent,
      type: activeTab,
      amount: enteredAmount,
      lateAmount: enteredLateAmount,
      total: totalToPay,
      feeAmounts: amounts,
      lateAmounts,
    };

    if (onPayment) {
      onPayment(paymentData);
    } else {
      setPaymentMessage("Payment details are ready.");
    }
  };

  const feeHeads = academicFees.map((fee) => ({
    value: String(fee.id),
    label: fee.name,
  }));

  const selectedFee = academicFees.find(
    (fee) => String(fee.id) === selectedFeeHead
  );

  return (
    <div className="fc-page">
      {/* Search */}
      <div className="fc-search-section">
        <div className="fc-search-field">
          <label>
            Search Student <span>*</span>
          </label>

          <div className="fc-search-control">
            <input
              type="text"
              value={searchText}
              onChange={(e) => {
                setSearchText(e.target.value);
                setSelectedStudent(null);
                setPaymentMessage("");
              }}
              placeholder=""
              autoComplete="off"
            />

            {searchText && (
              <button
                type="button"
                className="fc-search-clear"
                onClick={() => {
                  setSearchText("");
                  setSelectedStudent(null);
                  setPaymentMessage("");
                }}
                aria-label="Clear search"
              >
                <Icon name="close" size={17} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Search results */}
      {!currentStudent && (
        <div className="fc-results">
          {filteredStudents.length > 0 ? (
            <div className="fc-results-table-wrap">
              <table className="fc-results-table">
                <thead>
                  <tr>
                    <th>SR NO.</th>
                    <th>NAME</th>
                    <th>FATHER'S NAME</th>
                    <th>MOTHER'S NAME</th>
                    <th>SR NUMBER</th>
                    <th>CLASS</th>
                    <th>DEVICE ID</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td>{student.sr}</td>

                      <td>
                        <button
                          type="button"
                          className="fc-student-link"
                          onClick={() => selectStudent(student)}
                        >
                          <StudentAvatar student={student} />
                          <span>{student.name}</span>
                        </button>
                      </td>

                      <td>{student.father}</td>
                      <td>{student.mother || "-"}</td>
                      <td>{student.sr}</td>

                      <td>
                        {student.className} - {student.stream}
                      </td>

                      <td>{student.deviceId || ""}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="fc-empty-state">
              <EmptySearchIllustration />
              <h3>Search Student</h3>

              {searchText.trim() && (
                <p>No student found matching "{searchText}".</p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Student details */}
      {currentStudent && (
        <div className="fc-details">
          <div className="fc-details-top">
            {/* Profile card */}
            <div className="fc-info-card fc-profile-card">
              <div className="fc-info-row">
                <Icon name="user" />
                <span className="fc-info-label">Name</span>
                <strong>{currentStudent.name}</strong>
              </div>

              <div className="fc-info-row">
                <Icon name="users" />
                <span className="fc-info-label">Father's Name</span>
                <strong>{currentStudent.father}</strong>
              </div>

              <div className="fc-info-row">
                <Icon name="phone" />
                <span className="fc-info-label">SR. Number</span>
                <strong>{currentStudent.sr}</strong>
              </div>

              <StudentAvatar student={currentStudent} />
            </div>

            {/* Class card */}
            <div className="fc-info-card fc-class-card">
              <div className="fc-info-row">
                <Icon name="school" />
                <span className="fc-info-label">Class</span>
                <strong>{currentStudent.className}</strong>
              </div>

              <div className="fc-info-row">
                <Icon name="trend" />
                <span className="fc-info-label">Stream</span>
                <strong>{currentStudent.stream}</strong>
              </div>

              <div className="fc-info-row">
                <Icon name="grid" />
                <span className="fc-info-label">Section</span>
                <strong>{currentStudent.section}</strong>
              </div>
            </div>

            {/* Summary */}
            <div className="fc-info-card fc-summary-card">
              <div className="fc-summary-grid">
                <div className="fc-summary-column">
                  <div className="fc-summary-item">
                    <span>Total Fees</span>
                    <strong className="fc-blue">{money(totalFees)}</strong>
                  </div>

                  <div className="fc-summary-item">
                    <span>Total Late Fees</span>
                    <strong className="fc-blue">{money(totalLateFees)}</strong>
                  </div>
                </div>

                <div className="fc-summary-column">
                  <div className="fc-summary-item">
                    <span>Total Deposit</span>
                    <strong className="fc-green">{money(totalDeposit)}</strong>
                  </div>

                  <div className="fc-summary-item">
                    <span>Late Fees Deposit</span>
                    <strong className="fc-green">
                      {money(lateDepositTotal)}
                    </strong>
                  </div>

                  <div className="fc-summary-item">
                    <span>Discount</span>
                    <strong className="fc-purple">0</strong>
                  </div>
                </div>

                <div className="fc-summary-column fc-summary-due">
                  <div className="fc-summary-item">
                    <span>Total Due Fees</span>
                    <strong className="fc-due-badge">{money(totalDue)}</strong>
                  </div>

                  <div className="fc-summary-item">
                    <span>Total Due Late Fees</span>
                    <strong className="fc-red">{money(totalDueLate)}</strong>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="fc-sibling-button"
                onClick={() => setSiblingsOpen(true)}
              >
                View Siblings
                <Icon name="eye" size={18} />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="fc-tabs">
            <button
              type="button"
              className={`fc-tab ${
                activeTab === "academic" ? "fc-tab-active" : ""
              }`}
              onClick={() => {
                setActiveTab("academic");
                setPaymentMessage("");
                setFeeDropdownOpen(false);
              }}
            >
              Academic Fees
            </button>

            <button
              type="button"
              className={`fc-tab ${
                activeTab === "transport" ? "fc-tab-active" : ""
              }`}
              onClick={() => {
                setActiveTab("transport");
                setPaymentMessage("");
                setFeeDropdownOpen(false);
              }}
            >
              Transport Fees
            </button>
          </div>

          {/* Academic Fees */}
          {activeTab === "academic" && (
            <div className="fc-academic-section">
              <div className="fc-academic-toolbar">
                <span className="fc-toolbar-title">
                  Academic Fees Details
                </span>

                <span className="fc-toolbar-total">
                  Academic Total Due Fees:
                  <strong>{money(totalDue)}</strong>
                </span>

                {/* SINGLE SELECT DROPDOWN */}
                <div className="fc-fee-dropdown">
                  <button
                    type="button"
                    className="fc-fee-dropdown-trigger"
                    onClick={() =>
                      setFeeDropdownOpen((prev) => !prev)
                    }
                    aria-expanded={feeDropdownOpen}
                  >
                    <div className="fc-selected-heads">
                      {selectedFee ? (
                        <span className="fc-selected-chip">
                          {selectedFee.name}
                        </span>
                      ) : (
                        <span className="fc-dropdown-placeholder">
                          Select Fees Head
                        </span>
                      )}
                    </div>

                    <span className="fc-dropdown-arrow">
                      <Icon name="chevron" size={18} />
                    </span>
                  </button>

                  {feeDropdownOpen && (
                    <div className="fc-fee-dropdown-menu">
                      {feeHeads.map((head) => {
                        const isSelected =
                          selectedFeeHead === head.value;

                        return (
                          <button
                            type="button"
                            className={`fc-fee-option ${
                              isSelected
                                ? "fc-fee-option-selected"
                                : ""
                            }`}
                            key={head.value}
                            onClick={() =>
                              handleFeeHeadSelect(head.value)
                            }
                          >
                            <span className="fc-option-label">
                              {head.label}
                            </span>

                            {isSelected && (
                              <span className="fc-option-selected-icon">
                                <Icon name="check" size={16} />
                              </span>
                            )}
                          </button>
                        );
                      })}

                      {selectedFeeHead && (
                        <button
                          type="button"
                          className="fc-clear-heads"
                          onClick={clearFeeHeadSelection}
                        >
                          Show All Fees
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="fc-fees-table-wrap">
                <table className="fc-fees-table">
                  <thead>
                    <tr>
                      <th>S. NO.</th>
                      <th>FEES HEAD</th>
                      <th>FEES</th>
                      <th>LATE FEES</th>
                      <th>FEES DEPOSIT</th>
                      <th>LATE FEES DEPOSITED</th>
                      <th>TOTAL DUE FEES</th>
                      <th>ENTER FEE AMOUNT</th>
                      <th>ENTER LATE FEE</th>
                    </tr>
                  </thead>

                  <tbody>
                    {selectedFees.map((fee, index) => {
                      const due =
                        Number(fee.amount || 0) +
                        Number(fee.lateFee || 0) -
                        Number(fee.deposit || 0) -
                        Number(fee.lateDeposit || 0);

                      return (
                        <tr key={fee.id}>
                          <td>{index + 1}</td>

                          <td className="fc-fee-name-cell">
                            <strong>{fee.name}</strong>
                            <span>{fee.date}</span>
                          </td>

                          <td>₹ {money(fee.amount)}</td>
                          <td>₹ {money(fee.lateFee)}</td>

                          <td className="fc-deposit-cell">
                            <div className="fc-money-box fc-money-green">
                              <span>₹</span>
                              {money(fee.deposit)}
                            </div>
                          </td>

                          <td className="fc-late-deposit-cell">
                            <div className="fc-money-box fc-money-green">
                              <span>₹</span>
                              {money(fee.lateDeposit)}
                            </div>
                          </td>

                          <td className="fc-due-cell">
                            <div className="fc-money-box fc-money-red">
                              <span>₹</span>
                              {money(due)}
                            </div>
                          </td>

                          <td className="fc-enter-cell">
                            <div className="fc-input-money-box fc-input-blue">
                              <span>₹</span>

                              <input
                                type="number"
                                min="0"
                                max={due}
                                step="0.01"
                                placeholder="0.00"
                                value={amounts[fee.id] ?? ""}
                                onChange={(e) =>
                                  updateAmount(fee.id, e.target.value)
                                }
                              />
                            </div>
                          </td>

                          <td className="fc-enter-cell">
                            <div className="fc-input-money-box fc-input-red">
                              <span>₹</span>

                              <input
                                type="number"
                                min="0"
                                max={fee.lateFee}
                                step="0.01"
                                placeholder="0.00"
                                value={lateAmounts[fee.id] ?? ""}
                                onChange={(e) =>
                                  updateLateAmount(
                                    fee.id,
                                    e.target.value
                                  )
                                }
                              />
                            </div>
                          </td>
                        </tr>
                      );
                    })}

                    <tr className="fc-table-total-row">
                      <td colSpan="2">Total</td>

                      <td>
                        ₹{" "}
                        {money(
                          selectedFees.reduce(
                            (s, f) => s + Number(f.amount || 0),
                            0
                          )
                        )}
                      </td>

                      <td>
                        ₹{" "}
                        {money(
                          selectedFees.reduce(
                            (s, f) => s + Number(f.lateFee || 0),
                            0
                          )
                        )}
                      </td>

                      <td>
                        ₹{" "}
                        {money(
                          selectedFees.reduce(
                            (s, f) => s + Number(f.deposit || 0),
                            0
                          )
                        )}
                      </td>

                      <td>
                        ₹{" "}
                        {money(
                          selectedFees.reduce(
                            (s, f) =>
                              s + Number(f.lateDeposit || 0),
                            0
                          )
                        )}
                      </td>

                      <td>₹ {money(selectedDue)}</td>
                      <td>₹ {money(enteredAmount)}</td>
                      <td>₹ {money(enteredLateAmount)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Transport */}
          {activeTab === "transport" && (
            <section className="fc-transport-panel">
              <div className="fc-transport-reference">
                <BusIllustration />

                <button
                  type="button"
                  className="fc-transport-registration"
                  onClick={() => {
                    setPaymentMessage(
                      "Transport registration selected."
                    );
                  }}
                >
                  <span className="fc-registration-plus">+</span>
                  Transport Registration
                </button>
              </div>
            </section>
          )}

          {/* Payment bar */}
          <div className="fc-payment-bar">
            <div className="fc-payment-total">
              Total Amount to be Paid:
              <strong>₹ {money(totalToPay)}</strong>
            </div>

            <button
              type="button"
              className="fc-proceed-button"
              disabled={totalToPay <= 0}
              onClick={handlePayment}
            >
              Proceed to Payment
            </button>
          </div>

          {paymentMessage && (
            <div className="fc-payment-message">
              {paymentMessage}

              <button
                type="button"
                onClick={() => setPaymentMessage("")}
                aria-label="Dismiss message"
              >
                <Icon name="close" size={14} />
              </button>
            </div>
          )}

          {/* Back button */}
          <button
            type="button"
            className="fc-back-button"
            onClick={() => {
              setSelectedStudent(null);
              setSearchText("");
              setSelectedFeeHead("");
              setAmounts({});
              setLateAmounts({});
              setActiveTab("academic");
              setFeeDropdownOpen(false);
              setPaymentMessage("");
            }}
          >
            ← Back to Search
          </button>
        </div>
      )}

      {/* Siblings modal */}
      {siblingsOpen && currentStudent && (
        <div
          className="fc-modal-overlay"
          onClick={() => setSiblingsOpen(false)}
        >
          <div
            className="fc-sibling-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="fc-modal-header">
              <h2>Siblings</h2>

              <button
                type="button"
                className="fc-modal-close"
                onClick={() => setSiblingsOpen(false)}
                aria-label="Close modal"
              >
                <Icon name="close" size={22} />
              </button>
            </div>

            <div className="fc-modal-content">
              {currentStudent.siblings?.length > 0 ? (
                <div className="fc-sibling-list">
                  {currentStudent.siblings.map((sibling, index) => (
                    <div
                      className="fc-sibling-item"
                      key={sibling.id || index}
                    >
                      <StudentAvatar student={sibling} />

                      <div>
                        <strong>{sibling.name}</strong>

                        <span>
                          Class {sibling.className} | SR {sibling.sr}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <>
                  <SiblingIllustration />
                  <h3>No Sibling Found</h3>
                </>
              )}
            </div>

            <div className="fc-modal-footer">
              <button
                type="button"
                className="fc-modal-close-button"
                onClick={() => setSiblingsOpen(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Feescollection;