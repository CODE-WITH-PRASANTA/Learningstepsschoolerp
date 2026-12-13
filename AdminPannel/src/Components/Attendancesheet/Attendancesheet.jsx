
import React, { useMemo, useState } from "react";
import {
  CalendarDays,
  Search,
  Printer,
  FileSpreadsheet,
  Users,
  CheckCircle2,
  XCircle,
  Clock3,
  CalendarCheck,
  RefreshCw,
  Download,
} from "lucide-react";
import "./Attendancesheet.css";

const initialEmployees = [
  { id: 1, name: "Aarav Sharma", code: "EMP001", department: "Teaching", designation: "Senior Teacher" },
  { id: 2, name: "Priya Das", code: "EMP002", department: "Administration", designation: "Office Executive" },
  { id: 3, name: "Rahul Mishra", code: "EMP003", department: "Teaching", designation: "Math Teacher" },
  { id: 4, name: "Sneha Patel", code: "EMP004", department: "Accounts", designation: "Accountant" },
  { id: 5, name: "Rohan Kumar", code: "EMP005", department: "Transport", designation: "Driver" },
  { id: 6, name: "Ananya Roy", code: "EMP006", department: "Teaching", designation: "English Teacher" },
  { id: 7, name: "Vikash Sahu", code: "EMP007", department: "Security", designation: "Security Guard" },
  { id: 8, name: "Meera Nair", code: "EMP008", department: "Administration", designation: "Receptionist" },
  { id: 9, name: "Amit Behera", code: "EMP009", department: "Transport", designation: "Bus Assistant" },
  { id: 10, name: "Kavita Singh", code: "EMP010", department: "Teaching", designation: "Science Teacher" },
  { id: 11, name: "Sanjay Rout", code: "EMP011", department: "Maintenance", designation: "Maintenance Staff" },
  { id: 12, name: "Pooja Gupta", code: "EMP012", department: "Accounts", designation: "Account Assistant" },
];

const statusOptions = ["P", "A", "L", "H"];

const statusLabels = {
  P: "Present",
  A: "Absent",
  L: "Leave",
  H: "Holiday",
};

const getDays = (month) => {
  if (!month) return [];
  const [year, mon] = month.split("-").map(Number);
  const total = new Date(year, mon, 0).getDate();

  return Array.from({ length: total }, (_, i) => {
    const date = new Date(year, mon - 1, i + 1);
    return {
      day: i + 1,
      weekday: date.toLocaleDateString("en-US", { weekday: "short" }),
      weekend: date.getDay() === 0 || date.getDay() === 6,
    };
  });
};

const makeAttendance = (month, employees) => {
  const days = getDays(month);
  const result = {};

  employees.forEach((employee, index) => {
    result[employee.id] = {};
    days.forEach((day) => {
      // Demo attendance data. Sundays are holidays.
      if (day.weekday === "Sun") {
        result[employee.id][day.day] = "H";
      } else {
        const seed = (employee.id * 7 + day.day * 3 + index) % 19;
        result[employee.id][day.day] =
          seed === 0 ? "A" : seed === 4 ? "L" : "P";
      }
    });
  });

  return result;
};

export default function Attendancesheet() {
  const currentMonth = new Date().toISOString().slice(0, 7);

  const [monthInput, setMonthInput] = useState(currentMonth);
  const [activeMonth, setActiveMonth] = useState("");
  const [attendance, setAttendance] = useState({});
  const [employees] = useState(initialEmployees);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All Departments");
  const [toast, setToast] = useState("");

  const days = useMemo(() => getDays(activeMonth), [activeMonth]);

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const matchesSearch =
        employee.name.toLowerCase().includes(search.toLowerCase()) ||
        employee.code.toLowerCase().includes(search.toLowerCase());

      const matchesDepartment =
        department === "All Departments" ||
        employee.department === department;

      return matchesSearch && matchesDepartment;
    });
  }, [employees, search, department]);

  const departments = [
    "All Departments",
    ...new Set(employees.map((employee) => employee.department)),
  ];

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2500);
  };

  const handleGet = () => {
    if (!monthInput) {
      showToast("Please select a month first.");
      return;
    }

    setActiveMonth(monthInput);
    setAttendance(makeAttendance(monthInput, employees));
    setSearch("");
    setDepartment("All Departments");
  };

  const updateStatus = (employeeId, day, value) => {
    setAttendance((prev) => ({
      ...prev,
      [employeeId]: {
        ...prev[employeeId],
        [day]: value,
      },
    }));
  };

  const getEmployeeSummary = (employeeId) => {
    const record = attendance[employeeId] || {};
    return {
      present: Object.values(record).filter((v) => v === "P").length,
      absent: Object.values(record).filter((v) => v === "A").length,
      leave: Object.values(record).filter((v) => v === "L").length,
      holiday: Object.values(record).filter((v) => v === "H").length,
    };
  };

  const overall = useMemo(() => {
    const totals = { present: 0, absent: 0, leave: 0, holiday: 0 };

    Object.values(attendance).forEach((record) => {
      Object.values(record).forEach((status) => {
        if (status === "P") totals.present++;
        if (status === "A") totals.absent++;
        if (status === "L") totals.leave++;
        if (status === "H") totals.holiday++;
      });
    });

    return totals;
  }, [attendance]);

  const monthLabel = activeMonth
    ? new Date(`${activeMonth}-01T00:00:00`).toLocaleDateString("en-IN", {
        month: "long",
        year: "numeric",
      })
    : "";

  const exportCSV = () => {
    if (!activeMonth) return;

    const header = [
      "Employee ID",
      "Employee Name",
      "Department",
      ...days.map((day) => `${day.day}`),
      "Present",
      "Absent",
      "Leave",
      "Holiday",
    ];

    const rows = filteredEmployees.map((employee) => {
      const summary = getEmployeeSummary(employee.id);
      return [
        employee.code,
        employee.name,
        employee.department,
        ...days.map((day) => attendance[employee.id]?.[day.day] || ""),
        summary.present,
        summary.absent,
        summary.leave,
        summary.holiday,
      ];
    });

    const csv = [header, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Attendance-${activeMonth}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    showToast("Attendance CSV exported successfully.");
  };

  const handlePrint = () => {
    window.print();
  };

  const resetAttendance = () => {
    if (!activeMonth) return;
    setAttendance(makeAttendance(activeMonth, employees));
    showToast("Demo attendance has been reset.");
  };

  return (
    <div className="attendance-sheet-page">
      <div className="attendance-sheet-header">
        <div>
          <div className="attendance-sheet-breadcrumb">
            Dashboard <span>/</span> Human Resources <span>/</span> Attendance
          </div>
          <h2>Attendance Sheet</h2>
          <p>View and manage employee monthly attendance.</p>
        </div>

        {activeMonth && (
          <div className="attendance-header-month">
            <CalendarDays size={17} />
            {monthLabel}
          </div>
        )}
      </div>

      <section className="attendance-month-panel">
        <div className="attendance-month-controls">
          <div className="attendance-month-input-wrap">
            <CalendarDays size={17} />
            <input
              type="month"
              value={monthInput}
              onChange={(e) => setMonthInput(e.target.value)}
              aria-label="Select attendance month"
            />
          </div>

          <button className="attendance-get-btn" onClick={handleGet}>
            Get
          </button>
        </div>

        {!activeMonth ? (
          <div className="attendance-empty-state">
            <div className="attendance-empty-icon">
              <CalendarCheck size={34} />
            </div>
            <h3>No Month Selected</h3>
            <p>
              Please choose a specific month and click the Get button
              <br className="attendance-desktop-break" /> to view and manage
              attendance details.
            </p>
          </div>
        ) : (
          <>
            <div className="attendance-summary-grid">
              <div className="attendance-summary-card">
                <div className="attendance-summary-icon blue">
                  <Users size={20} />
                </div>
                <div>
                  <span>Total Employees</span>
                  <strong>{employees.length}</strong>
                </div>
              </div>

              <div className="attendance-summary-card">
                <div className="attendance-summary-icon green">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <span>Present Entries</span>
                  <strong>{overall.present}</strong>
                </div>
              </div>

              <div className="attendance-summary-card">
                <div className="attendance-summary-icon red">
                  <XCircle size={20} />
                </div>
                <div>
                  <span>Absent Entries</span>
                  <strong>{overall.absent}</strong>
                </div>
              </div>

              <div className="attendance-summary-card">
                <div className="attendance-summary-icon orange">
                  <Clock3 size={20} />
                </div>
                <div>
                  <span>Leave Entries</span>
                  <strong>{overall.leave}</strong>
                </div>
              </div>
            </div>

            <div className="attendance-toolbar">
              <div className="attendance-toolbar-left">
                <div className="attendance-search">
                  <Search size={17} />
                  <input
                    type="text"
                    placeholder="Search employee..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <select
                  className="attendance-department-select"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                >
                  {departments.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="attendance-toolbar-actions">
                <button onClick={resetAttendance} className="attendance-action-btn">
                  <RefreshCw size={16} />
                  <span>Reset</span>
                </button>
                <button onClick={exportCSV} className="attendance-action-btn">
                  <FileSpreadsheet size={16} />
                  <span>Excel</span>
                </button>
                <button onClick={handlePrint} className="attendance-action-btn">
                  <Printer size={16} />
                  <span>Print</span>
                </button>
              </div>
            </div>

            <div className="attendance-legend">
              <span><i className="legend-dot present-dot" /> P - Present</span>
              <span><i className="legend-dot absent-dot" /> A - Absent</span>
              <span><i className="legend-dot leave-dot" /> L - Leave</span>
              <span><i className="legend-dot holiday-dot" /> H - Holiday</span>
              <small>Click a status to change it.</small>
            </div>

            <div className="attendance-table-info">
              <strong>{monthLabel} Attendance</strong>
              <span>{filteredEmployees.length} employees found</span>
            </div>

            <div className="attendance-table-scroll">
              <table className="attendance-table">
                <thead>
                  <tr>
                    <th className="attendance-sticky-col attendance-employee-heading">
                      Employee
                    </th>
                    {days.map((day) => (
                      <th
                        key={day.day}
                        className={day.weekend ? "attendance-weekend" : ""}
                      >
                        <span>{day.day}</span>
                        <small>{day.weekday}</small>
                      </th>
                    ))}
                    <th className="attendance-total-heading">P</th>
                    <th className="attendance-total-heading">A</th>
                    <th className="attendance-total-heading">L</th>
                    <th className="attendance-total-heading">H</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredEmployees.map((employee) => {
                    const summary = getEmployeeSummary(employee.id);

                    return (
                      <tr key={employee.id}>
                        <td className="attendance-sticky-col attendance-employee-cell">
                          <strong>{employee.name}</strong>
                          <small>{employee.code} · {employee.department}</small>
                        </td>

                        {days.map((day) => {
                          const value =
                            attendance[employee.id]?.[day.day] || "P";

                          return (
                            <td
                              key={day.day}
                              className={day.weekend ? "attendance-weekend" : ""}
                            >
                              <select
                                className={`attendance-status-select status-${value.toLowerCase()}`}
                                value={value}
                                onChange={(e) =>
                                  updateStatus(employee.id, day.day, e.target.value)
                                }
                                aria-label={`${employee.name}, day ${day.day}`}
                                title={`${employee.name} - ${day.day}: ${statusLabels[value]}`}
                              >
                                {statusOptions.map((status) => (
                                  <option key={status} value={status}>
                                    {status}
                                  </option>
                                ))}
                              </select>
                            </td>
                          );
                        })}

                        <td className="attendance-total-cell total-present">{summary.present}</td>
                        <td className="attendance-total-cell total-absent">{summary.absent}</td>
                        <td className="attendance-total-cell total-leave">{summary.leave}</td>
                        <td className="attendance-total-cell total-holiday">{summary.holiday}</td>
                      </tr>
                    );
                  })}

                  {filteredEmployees.length === 0 && (
                    <tr>
                      <td colSpan={days.length + 5} className="attendance-no-results">
                        No employees found matching your search.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="attendance-table-footer">
              <span>
                Showing {filteredEmployees.length} of {employees.length} employees
              </span>
              <span>Attendance for {monthLabel}</span>
            </div>
          </>
        )}
      </section>

      {toast && (
        <div className="attendance-toast">
          <CheckCircle2 size={17} />
          {toast}
        </div>
      )}
    </div>
  );
}
