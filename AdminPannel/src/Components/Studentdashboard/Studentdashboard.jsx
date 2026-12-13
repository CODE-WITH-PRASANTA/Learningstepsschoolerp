
import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  LabelList,
} from "recharts";
import "./Studentdashboard.css";

// Dashboard statistics
const stats = [
  {
    title: "Total Students",
    value: 5,
    icon: "users",
    color: "#50A9D8",
    light: "#E0F2FC",
  },
  {
    title: "RTE Students",
    value: 2,
    icon: "id",
    color: "#40C5B5",
    light: "#DDF8F2",
  },
  {
    title: "Present Today",
    value: 0,
    icon: "trend",
    color: "#55C98B",
    light: "#E0F8E9",
  },
  {
    title: "Absent Today",
    value: 0,
    icon: "users",
    color: "#F07880",
    light: "#FFE5E6",
  },
  {
    title: "New Admission",
    value: 0,
    icon: "graduation",
    color: "#A984E9",
    light: "#F0E5FF",
  },
  {
    title: "TC This Session",
    value: 1,
    icon: "certificate",
    color: "#F4A743",
    light: "#FFF0D9",
  },
  {
    title: "Birthday This Month",
    value: 0,
    icon: "birthday",
    color: "#E97DAE",
    light: "#FFE4F0",
  },
  {
    title: "Total Attendance",
    value: 0,
    icon: "book",
    color: "#55D0E1",
    light: "#DDF8FC",
  },
];

// Monthly attendance data
const attendanceData = [
  { month: "Apr", attendance: 0 },
  { month: "May", attendance: 40 },
  { month: "Jun", attendance: 0 },
  { month: "Jul", attendance: 0 },
  { month: "Aug", attendance: 0 },
  { month: "Sep", attendance: 0 },
  { month: "Oct", attendance: 20 },
  { month: "Nov", attendance: 40 },
  { month: "Dec", attendance: 0 },
];

// Class strength data
const classStrengthData = [
  { name: "Total Students", students: 5 },
];

const icons = {
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="10" cy="7" r="4" />
      <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  id: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="2" />
      <path d="M6 16c0-2 6-2 6 0M15 9h3M15 13h3M15 17h3" />
    </>
  ),
  trend: (
    <>
      <path d="m3 17 6-6 4 4 8-9" />
      <path d="M15 6h6v6" />
    </>
  ),
  graduation: (
    <>
      <path d="m2 10 10-6 10 6-10 6-10-6Z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5M22 10v6" />
    </>
  ),
  certificate: (
    <>
      <rect x="3" y="4" width="18" height="15" rx="2" />
      <circle cx="9" cy="10" r="2" />
      <path d="M6 15c0-2 6-2 6 0M15 9h3M15 13h3M9 19v3l3-2 3 2v-3" />
    </>
  ),
  birthday: (
    <>
      <path d="M4 12h16v9H4zM2 12h20M12 12V4" />
      <path d="M12 4c-4-4-6 2 0 2M12 4c4-4 6 2 0 2M7 12V9M17 12V9" />
    </>
  ),
  book: (
    <>
      <path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H21v16H5.5A2.5 2.5 0 0 0 3 21z" />
      <path d="M3 5.5V21M7 7h10M7 11h8" />
    </>
  ),
};

const StatIcon = ({ type }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {icons[type]}
  </svg>
);

const AttendanceTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="sdb-tooltip">
        <strong>{label}</strong>
        <p>{payload[0].value}% Attendance</p>
      </div>
    );
  }
  return null;
};

const ClassTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="sdb-tooltip">
        <strong>Class Strength</strong>
        <p>{payload[0].value} Students</p>
      </div>
    );
  }
  return null;
};

const Studentdashboard = ({
  dashboardStats = stats,
  monthlyAttendance = attendanceData,
  classStrength = classStrengthData,
}) => {
  const totalStudents =
    dashboardStats.find((item) => item.title === "Total Students")?.value || 0;

  return (
    <div className="sdb-dashboard">

      {/* Statistics Cards */}
      <div className="sdb-stats-grid">
        {dashboardStats.map((item, index) => (
          <div
            className="sdb-stat-card"
            key={item.title}
            style={{
              "--card-color": item.color,
              "--card-light": item.light,
              animationDelay: `${index * 0.07}s`,
            }}
          >
            <div className="sdb-stat-icon">
              <StatIcon type={item.icon} />
            </div>

            <div className="sdb-stat-content">
              <h3>{item.title}</h3>
              <p>{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="sdb-charts-grid">

        {/* Monthly Attendance */}
        <div className="sdb-chart-card">
          <h2 className="sdb-chart-title attendance-title">
            Monthly Attendance
          </h2>

          <div className="sdb-chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={monthlyAttendance}
                margin={{
                  top: 38,
                  right: 5,
                  left: 0,
                  bottom: 0,
                }}
                barCategoryGap="22%"
              >
                <defs>
                  <linearGradient
                    id="attendanceGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#42B77D" />
                    <stop offset="100%" stopColor="#D8F7E5" />
                  </linearGradient>
                </defs>

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: "#30343B",
                    fontSize: 13,
                    fontWeight: 500,
                  }}
                  dy={10}
                />

                <YAxis hide domain={[0, 50]} />

                <Tooltip
                  content={<AttendanceTooltip />}
                  cursor={{ fill: "#F2F8F4" }}
                />

                <Bar
                  dataKey="attendance"
                  fill="url(#attendanceGradient)"
                  radius={[7, 7, 7, 7]}
                  maxBarSize={65}
                  minPointSize={9}
                  isAnimationActive={true}
                  animationDuration={1100}
                >
                  {monthlyAttendance.map((entry, index) => (
                    <Cell
                      key={`attendance-${index}`}
                      fill="url(#attendanceGradient)"
                    />
                  ))}

                  <LabelList
                    dataKey="attendance"
                    position="top"
                    formatter={(value) => `${value}%`}
                    style={{
                      fill: "#326B55",
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Class Strength */}
        <div className="sdb-chart-card">
          <h2 className="sdb-chart-title strength-title">
            Class Strength
          </h2>

          <div className="sdb-strength-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={classStrength}
                layout="vertical"
                margin={{
                  top: 35,
                  right: 10,
                  left: 0,
                  bottom: 5,
                }}
                barCategoryGap="65%"
              >
                <defs>
                  <linearGradient
                    id="strengthGradient"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="0"
                  >
                    <stop offset="0%" stopColor="#6DB6E8" />
                    <stop offset="100%" stopColor="#559BD4" />
                  </linearGradient>
                </defs>

                <XAxis type="number" hide domain={[0, "dataMax + 2"]} />
                <YAxis
                  type="category"
                  dataKey="name"
                  hide
                />

                <Tooltip
                  content={<ClassTooltip />}
                  cursor={false}
                />

                <Bar
                  dataKey="students"
                  fill="url(#strengthGradient)"
                  radius={[8, 8, 8, 8]}
                  maxBarSize={24}
                  isAnimationActive={true}
                  animationDuration={1200}
                >
                  {classStrength.map((entry, index) => (
                    <Cell
                      key={`strength-${index}`}
                      fill="url(#strengthGradient)"
                    />
                  ))}

                  <LabelList
                    dataKey="students"
                    position="top"
                    style={{
                      fill: "#405C7B",
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>

            <div className="sdb-strength-bottom">
              {totalStudents}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Studentdashboard;
