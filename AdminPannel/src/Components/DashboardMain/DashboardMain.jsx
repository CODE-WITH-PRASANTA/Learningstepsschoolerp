
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiGrid,
  FiDollarSign,
  FiUserPlus,
  FiCalendar,
  FiAlertCircle,
  FiEye,
  FiEyeOff,
  FiUsers,
  FiTrendingUp,
  FiCreditCard,
  FiClock,
  FiArrowUpRight,
  FiBookOpen,
} from "react-icons/fi";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import "./DashboardMain.css";

/* =====================================================
   DASHBOARD DATA
   Replace sample values with API data when backend
   is connected.
===================================================== */

const monthlyData = [
  { month: "April", amount: 0 },
  { month: "May", amount: 0 },
  { month: "June", amount: 100 },
  { month: "July", amount: 1110 },
  { month: "August", amount: 1510 },
  { month: "September", amount: 20 },
  { month: "October", amount: 120 },
  { month: "November", amount: 28 },
  { month: "December", amount: 1300 },
];

const paymentData = [
  { name: "Cash", value: 0 },
  { name: "UPI", value: 0 },
  { name: "Cheque", value: 0 },
  { name: "Card", value: 0 },
  { name: "Other", value: 0 },
];

const paymentColors = [
  "#287fc0",
  "#20a879",
  "#e7a13c",
  "#8b78c7",
  "#e27b82",
];

const holidays = [];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

/* =====================================================
   CUSTOM TOOLTIP
===================================================== */

const MonthlyTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="ls-chart-tooltip">
      <span>{label}</span>
      <strong>{formatCurrency(payload[0].value)}</strong>
    </div>
  );
};

/* =====================================================
   DASHBOARD MAIN
===================================================== */

const DashboardMain = () => {
  const navigate = useNavigate();

  const [showFees, setShowFees] = useState(false);

  const today = new Date();

  const dateText = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  /* =====================================================
     QUICK ACTION NAVIGATION
  ===================================================== */

  const quickActions = [
    {
      label: "Collect Fees",
      path: "/fees/collection",
      icon: FiDollarSign,
      primary: true,
    },
    {
      label: "New Admission",
      path: "/students/admission",
      icon: FiUserPlus,
    },
    {
      label: "Attendance",
      path: "/students/attendance-entry",
      icon: FiCalendar,
    },
    {
      label: "Due Fees",
      path: "/fees/due-report",
      icon: FiAlertCircle,
    },
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  /* =====================================================
     SAMPLE DASHBOARD VALUES
  ===================================================== */

  const dashboard = {
    totalFees: 0,
    deposit: 0,
    discount: 0,
    balance: 0,
    todayDeposit: 0,

    totalStudents: 5,
    presentStudents: 0,
    absentStudents: 5,

    totalStaff: 24,
    presentStaff: 0,
  };

  const studentPercentage =
    dashboard.totalStudents > 0
      ? (dashboard.presentStudents / dashboard.totalStudents) * 100
      : 0;

  const staffPercentage =
    dashboard.totalStaff > 0
      ? (dashboard.presentStaff / dashboard.totalStaff) * 100
      : 0;

  const totalCollected = paymentData.reduce(
    (sum, item) => sum + item.value,
    0
  );

  return (
    <main className="ls-dashboard">

      {/* =================================================
          HEADER
      ================================================= */}

      <header className="ls-DashboardMainheader">

        <div className="ls-welcome">
          <div className="ls-current-date">
            <span className="ls-live-dot" />
            {dateText}
          </div>

          <h1>
            Good morning, LearningStepSchool
            <span className="ls-wave"> 👋</span>
          </h1>

          <p>
            Here's what's happening at your school today.
          </p>
        </div>

        {/* QUICK ACTIONS */}

        <div className="ls-quick-actions">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <button
                key={action.path}
                type="button"
                className={`ls-action-btn ${
                  action.primary ? "primary" : ""
                }`}
                onClick={() => handleNavigation(action.path)}
                aria-label={action.label}
              >
                <Icon size={16} />
                <span>{action.label}</span>
                <FiArrowUpRight
                  className="ls-action-arrow"
                  size={13}
                />
              </button>
            );
          })}
        </div>

      </header>

      {/* =================================================
          TOP GRID
      ================================================= */}

      <section className="ls-top-grid">

        {/* FEE OVERVIEW */}

        <article className="ls-fee-overview">

          <div className="ls-fee-background-circle" />
          <div className="ls-fee-background-lines" />

          <div className="ls-fee-heading">

            <div className="ls-fee-title">
              <div className="ls-icon-box ls-fee-icon">
                <FiDollarSign size={20} />
              </div>

              <div>
                <h2>Fee Overview</h2>
                <p>Session 2026-27 · Collection status</p>
              </div>
            </div>

            <button
              type="button"
              className="ls-show-details"
              onClick={() => setShowFees((previous) => !previous)}
              aria-expanded={showFees}
            >
              {showFees ? <FiEyeOff /> : <FiEye />}
              {showFees ? "Hide details" : "Show details"}
            </button>

          </div>

          <div className="ls-fee-content">

            <div className="ls-total-fees">

              <span className="ls-fee-caption">
                TOTAL FEES
              </span>

              <div className="ls-total-amount">
                <strong>
                  {showFees
                    ? formatCurrency(dashboard.totalFees)
                    : "₹ • • • • • •"}
                </strong>
              </div>

              <div className="ls-fee-progress">
                <div
                  className="ls-fee-progress-fill"
                  style={{
                    width: `${
                      dashboard.totalFees > 0
                        ? (dashboard.deposit / dashboard.totalFees) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>

              <div className="ls-fee-hint">
                <span>
                  {showFees
                    ? "Fee collection overview"
                    : "Fee details are hidden"}
                </span>

                <span>
                  {showFees ? "Details visible" : "Tap Show details"}
                </span>
              </div>

            </div>

            <div className="ls-fee-stats">

              {[
                {
                  label: "Deposit",
                  value: dashboard.deposit,
                  type: "deposit",
                },
                {
                  label: "Discount",
                  value: dashboard.discount,
                  type: "discount",
                },
                {
                  label: "Balance",
                  value: dashboard.balance,
                  type: "balance",
                },
                {
                  label: "Today's Deposit",
                  value: dashboard.todayDeposit,
                  type: "today",
                },
              ].map((item) => (
                <div className="ls-fee-stat" key={item.label}>
                  <div className="ls-fee-stat-label">
                    <span className={`ls-status-dot ${item.type}`} />
                    {item.label}
                  </div>

                  <strong>
                    {showFees
                      ? formatCurrency(item.value)
                      : "₹ • • • •"}
                  </strong>
                </div>
              ))}

            </div>
          </div>
        </article>

        {/* STUDENTS AND ATTENDANCE */}

        <article className="ls-attendance-card">

          <div className="ls-card-heading">

            <div className="ls-heading-icon">
              <FiUsers size={19} />
            </div>

            <div>
              <h2>Students & Attendance</h2>
              <p>Today's strength</p>
            </div>

            <span className="ls-overall-badge">
              {studentPercentage.toFixed(0)}% overall
            </span>

          </div>

          <div className="ls-student-count">
            <strong>{dashboard.totalStudents}</strong>
            <span>total students</span>
          </div>

          <div className="ls-attendance-stats">

            <div className="ls-attendance-stat present">
              <span>PRESENT</span>
              <strong>{dashboard.presentStudents}</strong>
            </div>

            <div className="ls-attendance-stat absent">
              <span>ABSENT</span>
              <strong>{dashboard.absentStudents}</strong>
            </div>

            <div className="ls-attendance-stat staff">
              <span>STAFF IN</span>
              <strong>{dashboard.presentStaff}</strong>
            </div>

          </div>

          <div className="ls-progress-section">

            <div className="ls-progress-label">
              <span>Students present</span>
              <strong>
                {dashboard.presentStudents} / {dashboard.totalStudents}
                {" · "}
                <small>{studentPercentage.toFixed(0)}%</small>
              </strong>
            </div>

            <div className="ls-attendance-progress">
              <div style={{ width: `${studentPercentage}%` }} />
            </div>

            <div className="ls-progress-label">
              <span>Teachers present</span>
              <strong>
                {dashboard.presentStaff} / {dashboard.totalStaff}
                {" · "}
                <small>{staffPercentage.toFixed(0)}%</small>
              </strong>
            </div>

            <div className="ls-attendance-progress staff-progress">
              <div style={{ width: `${staffPercentage}%` }} />
            </div>

          </div>

        </article>

      </section>

      {/* =================================================
          BOTTOM GRID
      ================================================= */}

      <section className="ls-bottom-grid">

        {/* MONTHLY TREND */}

        <article className="ls-DashboardMaincard ls-monthly-card">

          <div className="ls-card-heading">

            <div className="ls-heading-icon">
              <FiTrendingUp size={19} />
            </div>

            <div>
              <h2>Monthly Trend</h2>
              <p>Fee collection, month by month</p>
            </div>

            <span className="ls-card-value">
              {formatCurrency(
                monthlyData.reduce((sum, item) => sum + item.amount, 0)
              )}
            </span>

          </div>

          <div className="ls-monthly-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={monthlyData}
                margin={{
                  top: 15,
                  right: 8,
                  left: -15,
                  bottom: 0,
                }}
                barCategoryGap="22%"
              >
                <defs>
                  <linearGradient
                    id="lsBarGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#62b6e9" />
                    <stop offset="100%" stopColor="#287fc0" />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  stroke="#edf1f5"
                  strokeDasharray="4 4"
                  vertical={false}
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#7b8795", fontSize: 10 }}
                  interval={0}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8b98a7", fontSize: 10 }}
                  tickFormatter={(value) =>
                    value >= 1000
                      ? `₹${(value / 1000).toFixed(1)}k`
                      : `₹${value}`
                  }
                  width={48}
                />

                <Tooltip content={<MonthlyTooltip />} />

                <Bar
                  dataKey="amount"
                  fill="url(#lsBarGradient)"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={45}
                  isAnimationActive
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

        </article>

        {/* TODAY COLLECTION */}

        <article className="ls-DashboardMaincard ls-collection-card">

          <div className="ls-card-heading">

            <div className="ls-heading-icon">
              <FiCreditCard size={19} />
            </div>

            <div>
              <h2>Today's Collection</h2>
              <p>By payment mode</p>
            </div>

            <span className="ls-card-value">
              {formatCurrency(totalCollected)}
            </span>

          </div>

          <div className="ls-donut-wrapper">

            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius="66%"
                  outerRadius="83%"
                  paddingAngle={2}
                  stroke="none"
                >
                  {paymentData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={paymentColors[index]}
                    />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>

            <div className="ls-donut-center">
              <strong>{formatCurrency(totalCollected)}</strong>
              <span>TODAY</span>
            </div>

          </div>

          <div className="ls-collection-caption">
            {totalCollected > 0
              ? "Today's fee collection summary"
              : "No fee collected yet today."}
          </div>

          <div className="ls-payment-list">

            {paymentData.map((item, index) => (
              <div className="ls-payment-item" key={item.name}>
                <div>
                  <span
                    className="ls-payment-dot"
                    style={{ background: paymentColors[index] }}
                  />
                  <span>{item.name}</span>
                </div>

                <strong>{formatCurrency(item.value)}</strong>
              </div>
            ))}

          </div>

        </article>

        {/* UPCOMING HOLIDAYS */}

        <article className="ls-DashboardMaincard ls-holiday-card">

          <div className="ls-card-heading">

            <div className="ls-heading-icon">
              <FiCalendar size={19} />
            </div>

            <div>
              <h2>Upcoming Holidays</h2>
              <p>Events & breaks ahead</p>
            </div>

            <span className="ls-card-value">
              {holidays.length}
            </span>

          </div>

          {holidays.length === 0 ? (
            <div className="ls-holiday-empty">

              <div className="ls-holiday-empty-icon">
                <FiCalendar size={27} />
              </div>

              <strong>No upcoming holidays</strong>

              <p>
                School holidays and events will appear here.
              </p>

            </div>
          ) : (
            <div className="ls-holiday-list">
              {holidays.map((holiday, index) => (
                <div className="ls-holiday-item" key={index}>
                  <div className="ls-holiday-date">
                    <FiCalendar />
                  </div>

                  <div>
                    <strong>{holiday.name}</strong>
                    <span>{holiday.date}</span>
                  </div>

                  <span className="ls-holiday-day">
                    {holiday.day}
                  </span>
                </div>
              ))}
            </div>
          )}

        </article>

      </section>

      {/* =================================================
          FOOTER
      ================================================= */}

      <footer className="ls-DashboardMainfooter">
        <span>© {today.getFullYear()} LearningStepSchool</span>
        <span>School Management Dashboard</span>
      </footer>

    </main>
  );
};

export default DashboardMain;
