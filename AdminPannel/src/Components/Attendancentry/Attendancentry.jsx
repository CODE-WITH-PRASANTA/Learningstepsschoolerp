
import React, { useMemo, useState } from "react";
import {
  CalendarDays,
  Pencil,
  Download,
  Printer,
  CheckCircle2,
  Users,
  Search,
  ChevronDown,
} from "lucide-react";
import "./Attendancentry.css";

const getToday = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const staffData = [
  { id: 4, device: "4", name: "RAMSWROOP VERMA", phone: "8984561230", designation: "Driver", department: "non-teaching", gender: "Male" },
  { id: 5, device: "5", name: "MUKESHA YADAV", phone: "", designation: "Teacher", department: "teaching", gender: "Male" },
  { id: 6, device: "6", name: "MUKESH VERMA", phone: "", designation: "Teacher", department: "teaching", gender: "Male" },
  { id: 7, device: "7", name: "AMIT", phone: "", designation: "Teacher", department: "teaching", gender: "Male" },
  { id: 9, device: "9", name: "rani", phone: "1230", designation: "Teacher", department: "teaching", gender: "Female" },
  { id: 10, device: "EMP00010", name: "demo", phone: "9694000003", designation: "Admin", department: "non-teaching", gender: "Male" },
  { id: 11, device: "11", name: "BHAWANA", phone: "8572845375", designation: "Teacher", department: "teaching", gender: "Female" },
  { id: 12, device: "12", name: "ANITA RANI", phone: "9802525353", designation: "Teacher", department: "teaching", gender: "Female" },
  { id: 13, device: "13", name: "PARAMJEET KAUR", phone: "8053532442", designation: "Teacher", department: "teaching", gender: "Female" },
  { id: 14, device: "14", name: "RASHMI", phone: "9315134699", designation: "Teacher", department: "teaching", gender: "Female" },
  { id: 15, device: "15", name: "AJAY KUMAR", phone: "9467113456", designation: "Teacher", department: "teaching", gender: "Male" },
  { id: 16, device: "16", name: "REKHA RANI", phone: "9729287296", designation: "Teacher", department: "teaching", gender: "Female" },
  { id: 17, device: "17", name: "HARPREET KAUR", phone: "8812612531", designation: "Teacher", department: "teaching", gender: "Female" },
  { id: 18, device: "18", name: "KAVITA", phone: "", designation: "Teacher", department: "teaching", gender: "Female" },
  { id: 19, device: "19", name: "KULWANT SINGH", phone: "", designation: "Teacher", department: "teaching", gender: "Male" },
  { id: 20, device: "20", name: "HARSHDEEP KAUR", phone: "", designation: "Teacher", department: "teaching", gender: "Female" },
  { id: 21, device: "21", name: "KOMAL RANI", phone: "", designation: "Teacher", department: "teaching", gender: "Female" },
  { id: 22, device: "22", name: "GURMEET KAUR", phone: "", designation: "Teacher", department: "teaching", gender: "Female" },
  { id: 23, device: "23", name: "AMANDEEP KAUR", phone: "", designation: "Teacher", department: "teaching", gender: "Female" },
  { id: 24, device: "24", name: "ANIL KUMARI", phone: "", designation: "Teacher", department: "teaching", gender: "Female" },
  { id: 25, device: "EMP00025", name: "barkha", phone: "6367908919", designation: "Teacher", department: "teaching", gender: "Female" },
  { id: 26, device: "26", name: "Ramanand Sharma", phone: "9887451236", designation: "Driver", department: "non-teaching", gender: "Male" },
  { id: 27, device: "27", name: "Hukam meena", phone: "6589321478", designation: "Driver", department: "non-teaching", gender: "Male" },
  { id: 28, device: "EMP00028", name: "Madhav Sharma", phone: "1234567890", designation: "Principal", department: "teaching", gender: "Male" },
];

const statusOptions = [
  { value: "P", label: "P", color: "present" },
  { value: "A", label: "A", color: "absent" },
  { value: "H", label: "H", color: "half" },
  { value: "L", label: "L", color: "leave" },
];

const Attendancentry = () => {
  const [activeTab, setActiveTab] = useState("daily");
  const [attendance, setAttendance] = useState(() => {
    const initial = Object.fromEntries(
      staffData.map((staff) => [staff.id, ""])
    );
    initial[5] = "P";
    return initial;
  });

  const [attendanceDate, setAttendanceDate] = useState(getToday());
  const [department, setDepartment] = useState("all");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [month, setMonth] = useState(getToday().slice(0, 7));
  const [monthSearched, setMonthSearched] = useState(false);

  const [startDate, setStartDate] = useState(getToday());
  const [endDate, setEndDate] = useState(getToday());
  const [biometricSearched, setBiometricSearched] = useState(false);

  const filteredStaff = useMemo(() => {
    return staffData.filter((staff) => {
      const departmentMatch =
        department === "all" || staff.department === department;

      const query = search.toLowerCase().trim();

      const searchMatch =
        staff.name.toLowerCase().includes(query) ||
        staff.device.toLowerCase().includes(query) ||
        staff.phone.includes(query);

      return departmentMatch && searchMatch;
    });
  }, [department, search]);

  const summary = useMemo(() => ({
    total: filteredStaff.length,
    present: filteredStaff.filter((s) => attendance[s.id] === "P").length,
    absent: filteredStaff.filter((s) => attendance[s.id] === "A").length,
    half: filteredStaff.filter((s) => attendance[s.id] === "H").length,
    leave: filteredStaff.filter((s) => attendance[s.id] === "L").length,
    notMarked: filteredStaff.filter((s) => !attendance[s.id]).length,
  }), [attendance, filteredStaff]);

  const changeStatus = (id, value) => {
    setAttendance((prev) => ({ ...prev, [id]: value }));
    setSubmitted(false);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setEditing(false);
  };

  const handleExcel = () => {
    const headers = [
      "Sr. No.", "Device ID", "Staff Name", "Contact",
      "Designation", "Department", "Gender", "Attendance",
    ];

    const rows = filteredStaff.map((staff, index) => [
      index + 1,
      staff.device,
      staff.name,
      staff.phone,
      staff.designation,
      staff.department,
      staff.gender,
      attendance[staff.id] || "Not Marked",
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) =>
          `"${String(value).replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Attendance_Report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="as-page">

      {/* ================= TABS ================= */}

      <div className="as-tabs">
        <button
          className={`as-tab ${activeTab === "daily" ? "active" : ""}`}
          onClick={() => setActiveTab("daily")}
        >
          Daily Attendance
        </button>

        <button
          className={`as-tab ${activeTab === "monthly" ? "active" : ""}`}
          onClick={() => setActiveTab("monthly")}
        >
          Monthly Attendance
        </button>

        <button
          className={`as-tab ${activeTab === "biometric" ? "active" : ""}`}
          onClick={() => setActiveTab("biometric")}
        >
          Biometric Attendance
        </button>
      </div>

      {/* ================= DAILY ATTENDANCE ================= */}

      {activeTab === "daily" && (
        <section className="as-content">

          <div className="as-filter-row">
            <div className="as-date-field">
              <input
                type="date"
                value={attendanceDate}
                onChange={(e) => setAttendanceDate(e.target.value)}
              />
              <CalendarDays size={16} />
            </div>

            <div className="as-select-field">
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              >
                <option value="all">ALL DEPARTMENTS</option>
                <option value="teaching">TEACHING</option>
                <option value="non-teaching">NON-TEACHING</option>
              </select>
              <ChevronDown size={16} />
            </div>

            <div className="as-search-field">
              <Search size={16} />
              <input
                type="search"
                placeholder="Search staff..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* SUMMARY CARDS */}

          <div className="as-summary">
            <div className="as-summary-item total">
              <span>Total Staff</span>
              <strong>{summary.total}</strong>
            </div>

            <div className="as-summary-item present">
              <span>Present</span>
              <strong>{summary.present}</strong>
            </div>

            <div className="as-summary-item absent">
              <span>Absent</span>
              <strong>{summary.absent}</strong>
            </div>

            <div className="as-summary-item half">
              <span>Half Day</span>
              <strong>{summary.half}</strong>
            </div>

            <div className="as-summary-item leave">
              <span>Leave</span>
              <strong>{summary.leave}</strong>
            </div>

            <div className="as-summary-item not-marked">
              <span>Not Marked</span>
              <strong>{summary.notMarked}</strong>
            </div>
          </div>

          {/* STAFF TABLE */}

          <div className="as-table-wrapper">
            <table className="as-table">
              <thead>
                <tr>
                  <th>SR. NO.</th>
                  <th>DEVICE ID</th>
                  <th>STAFF NAME</th>
                  <th>CONTACT</th>
                  <th>DESIGNATION</th>
                  <th>DEPARTMENT</th>
                  <th>GENDER</th>
                  <th className="as-attendance-heading">
                    PRESENT / ABSENT
                    <button
                      className={`as-edit-btn ${editing ? "selected" : ""}`}
                      onClick={() => setEditing(!editing)}
                      title="Edit attendance"
                    >
                      <Pencil size={16} />
                    </button>
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredStaff.length > 0 ? (
                  filteredStaff.map((staff, index) => (
                    <tr key={staff.id}>
                      <td>{index}</td>
                      <td>{staff.device}</td>

                      <td>
                        <div className="as-staff-name">
                          <span className="as-avatar">
                            <Users size={17} />
                          </span>
                          <strong>{staff.name}</strong>
                        </div>
                      </td>

                      <td>{staff.phone || "—"}</td>
                      <td>{staff.designation}</td>
                      <td>{staff.department}</td>
                      <td>{staff.gender}</td>

                      <td>
                        <div className="as-status-options">
                          {statusOptions.map((option) => (
                            <label
                              key={option.value}
                              className={`as-status-option ${option.color} ${
                                attendance[staff.id] === option.value ? "checked" : ""
                              }`}
                            >
                              <input
                                type="radio"
                                name={`attendance-${staff.id}`}
                                checked={attendance[staff.id] === option.value}
                                onChange={() => changeStatus(staff.id, option.value)}
                                disabled={!editing}
                              />
                              <span className="as-radio-circle" />
                              <span>{option.label}</span>
                            </label>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="as-empty-row">
                      Data Not Found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="as-daily-footer">
            <div className="as-footer-info">
              {submitted && (
                <span className="as-success-message">
                  <CheckCircle2 size={16} />
                  Attendance submitted successfully.
                </span>
              )}

              {editing && (
                <span className="as-edit-hint">
                  Select attendance for staff members.
                </span>
              )}
            </div>

            <button
              className="as-submit-btn"
              onClick={handleSubmit}
              disabled={!editing}
            >
              <CheckCircle2 size={17} />
              Submit Attendance
            </button>
          </div>
        </section>
      )}

      {/* ================= MONTHLY ATTENDANCE ================= */}

      {activeTab === "monthly" && (
        <section className="as-monthly-content">

          <div className="as-month-filter">
            <div className="as-month-input">
              <input
                type="month"
                value={month}
                onChange={(e) => {
                  setMonth(e.target.value);
                  setMonthSearched(false);
                }}
                aria-label="Select attendance month"
              />
            </div>

            <button
              className="as-get-btn"
              onClick={() => setMonthSearched(true)}
              disabled={!month}
            >
              Get
            </button>
          </div>

          <div className="as-month-empty">
            <div className="as-empty-message">
              <h3>
                {monthSearched ? "Data Not Found" : "No Month Selected"}
              </h3>

              <p>
                {monthSearched
                  ? "No attendance records found for the selected month."
                  : "Please choose a specific month and click the Get button"}
              </p>

              {!monthSearched && (
                <p>to view and manage attendance details.</p>
              )}
            </div>
          </div>

        </section>
      )}

      {/* ================= BIOMETRIC ATTENDANCE ================= */}

      {activeTab === "biometric" && (
        <section className="as-biometric-content">

          <h3 className="as-biometric-title">
            Fetch Your Data from Device.
          </h3>

          <div className="as-biometric-toolbar">

            <div className="as-biometric-filters">

              <label className="as-biometric-date">
                <span>Start Date <b>*</b></span>
                <div>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => {
                      setStartDate(e.target.value);
                      setBiometricSearched(false);
                    }}
                  />
                </div>
              </label>

              <label className="as-biometric-date">
                <span>End Date <b>*</b></span>
                <div>
                  <input
                    type="date"
                    value={endDate}
                    min={startDate}
                    onChange={(e) => {
                      setEndDate(e.target.value);
                      setBiometricSearched(false);
                    }}
                  />
                </div>
              </label>

              <button
                className="as-get-btn"
                onClick={() => setBiometricSearched(true)}
                disabled={!startDate || !endDate || endDate < startDate}
              >
                Get
              </button>

            </div>

            <div className="as-export-actions">
              <button className="as-excel-btn" onClick={handleExcel}>
                <Download size={15} />
                Excel
              </button>

              <button className="as-print-btn" onClick={handlePrint}>
                <Printer size={15} />
                Print
              </button>
            </div>
          </div>

          {biometricSearched && (
            <div className="as-biometric-empty">
              Data Not Found
            </div>
          )}

        </section>
      )}

    </div>
  );
};

export default Attendancentry;
