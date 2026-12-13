
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiShield,
  FiUsers,
  FiUserCheck,
  FiUserX,
  FiKey,
  FiCalendar,
  FiMessageSquare,
  FiGrid,
  FiClock,
  FiChevronRight,
  FiActivity,
  FiSettings,
  FiArrowUpRight,
  FiCheckCircle,
  FiMail,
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

import "./AdminDashboard.css";

/* =========================================================
   SAMPLE DATA
   Replace these arrays with your API data when backend is ready.
========================================================= */

const DEFAULT_USERS = [
  {
    id: 1,
    name: "demo school",
    email: "demo@school.com",
    role: "Other",
    active: true,
    initials: "DS",
    createdAt: "2026-12-12",
  },
  {
    id: 2,
    name: "Nandani",
    email: "nandani@school.com",
    role: "Other",
    active: true,
    initials: "N",
    createdAt: "2026-12-11",
  },
];

const DEFAULT_ROLES = [
  { id: 1, name: "Super Admin" },
  { id: 2, name: "Admin" },
  { id: 3, name: "Other" },
];

const DEFAULT_HOLIDAYS = [
  {
    id: 1,
    name: "School Holiday",
    date: "2026-11-13",
  },
];

const DEFAULT_TEMPLATES = [
  "Admission Confirmation",
  "Fee Reminder",
  "Payment Received",
  "Attendance Alert",
  "Holiday Notice",
  "Exam Notice",
  "Result Announcement",
  "Birthday Wishes",
  "General Notification",
];

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const STATUS_COLORS = ["#29996f", "#e34b52"];

/* =========================================================
   CUSTOM CHART TOOLTIP
========================================================= */

const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="admin-chart-tooltip">
      {label && <strong>{label}</strong>}
      {payload.map((item, index) => (
        <div className="admin-tooltip-row" key={index}>
          <span
            className="admin-tooltip-dot"
            style={{ background: item.color || item.fill }}
          />
          <span>{item.name || "Holidays"}:</span>
          <b>{item.value}</b>
        </div>
      ))}
    </div>
  );
};

/* =========================================================
   ADMIN DASHBOARD
========================================================= */

const AdminDashboard = ({
  usersData = DEFAULT_USERS,
  rolesData = DEFAULT_ROLES,
  holidaysData = DEFAULT_HOLIDAYS,
  messageTemplatesData = DEFAULT_TEMPLATES,
}) => {
  const navigate = useNavigate();

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const users = Array.isArray(usersData) ? usersData : [];
  const roles = Array.isArray(rolesData) ? rolesData : [];
  const holidays = Array.isArray(holidaysData) ? holidaysData : [];
  const templates = Array.isArray(messageTemplatesData)
    ? messageTemplatesData
    : [];

  const activeUsers = useMemo(
    () => users.filter((user) => user.active === true || user.status === "Active"),
    [users]
  );

  const inactiveUsers = useMemo(
    () =>
      users.filter(
        (user) => user.active === false || user.status === "Inactive"
      ),
    [users]
  );

  const upcomingHolidays = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return holidays.filter((holiday) => {
      const holidayDate = new Date(`${holiday.date}T00:00:00`);
      return !Number.isNaN(holidayDate.getTime()) && holidayDate >= today;
    });
  }, [holidays]);

  const holidayChartData = useMemo(() => {
    const year = currentTime.getFullYear();

    return MONTHS.map((month, index) => {
      const count = holidays.filter((holiday) => {
        const date = new Date(`${holiday.date}T00:00:00`);

        return (
          !Number.isNaN(date.getTime()) &&
          date.getFullYear() === year &&
          date.getMonth() === index
        );
      }).length;

      return { month, holidays: count };
    });
  }, [holidays, currentTime]);

  const userStatusData = [
    { name: "Active", value: activeUsers.length },
    { name: "Inactive", value: inactiveUsers.length },
  ];

  const roleSummary = useMemo(() => {
    const counts = {};

    users.forEach((user) => {
      const roleName = user.role || user.roleName || "Other";
      counts[roleName] = (counts[roleName] || 0) + 1;
    });

    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [users]);

  const maxRoleCount = Math.max(
    1,
    ...roleSummary.map((role) => role.count)
  );

  const recentUsers = useMemo(() => {
    return [...users]
      .sort((a, b) => {
        const dateA = new Date(a.createdAt || 0).getTime();
        const dateB = new Date(b.createdAt || 0).getTime();
        return dateB - dateA;
      })
      .slice(0, 5);
  }, [users]);

  const formatTime = (date) =>
    date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

  const formatDay = (date) =>
    date.toLocaleDateString("en-IN", { day: "2-digit" });

  const formatWeekday = (date) =>
    date.toLocaleDateString("en-IN", { weekday: "long" });

  const formatMonth = (date) =>
    date.toLocaleDateString("en-IN", { month: "short" }).toUpperCase();

  const formatYear = (date) => date.getFullYear();

  const statCards = [
    {
      label: "Total Users",
      value: users.length,
      description: "All registered users",
      icon: FiUsers,
      color: "blue",
      path: "/admin/users",
    },
    {
      label: "Active Users",
      value: activeUsers.length,
      description: "Currently active accounts",
      icon: FiUserCheck,
      color: "green",
      path: "/admin/users?status=active",
    },
    {
      label: "Inactive Users",
      value: inactiveUsers.length,
      description: "Deactivated accounts",
      icon: FiUserX,
      color: "red",
      path: "/admin/users?status=inactive",
    },
    {
      label: "Roles",
      value: roles.length,
      description: "Distinct user roles",
      icon: FiShield,
      color: "purple",
      path: "/admin/roles",
    },
    {
      label: "Holidays",
      value: holidays.length,
      description: `${upcomingHolidays.length} upcoming`,
      icon: FiCalendar,
      color: "teal",
      path: "/admin/holidays",
    },
    {
      label: "Message Templates",
      value: templates.length,
      description: "SMS templates",
      icon: FiMessageSquare,
      color: "orange",
      path: "/admin/message-service",
    },
  ];

  const handleNavigate = (path) => {
    if (path) navigate(path);
  };

  return (
    <main className="admin-dashboard">

      {/* ================= HEADER ================= */}

      <header className="admin-dashboard-header">
        <div className="admin-header-left">
          <div className="admin-header-icon">
            <FiShield />
          </div>

          <div className="admin-header-heading">
            <span className="admin-live-dot" />
            <h1>Admin Dashboard</h1>
            <p>Users, roles, holidays, messaging and school settings</p>
          </div>
        </div>

        <div className="admin-header-date">
          <div className="admin-date-box">
            <span>{formatMonth(currentTime)}</span>
            <strong>{formatDay(currentTime)}</strong>
          </div>

          <div className="admin-date-info">
            <strong>{formatTime(currentTime)}</strong>
            <span>
              {formatWeekday(currentTime)}, {formatYear(currentTime)}
            </span>
          </div>
        </div>
      </header>

      {/* ================= STAT CARDS ================= */}

      <section className="admin-stats-grid">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <button
              type="button"
              className={`admin-stat-card admin-stat-${card.color}`}
              key={card.label}
              onClick={() => handleNavigate(card.path)}
              aria-label={`View ${card.label}`}
            >
              <div className="admin-stat-icon">
                <Icon />
              </div>

              <div className="admin-stat-content">
                <span className="admin-stat-label">{card.label}</span>
                <strong className="admin-stat-value">{card.value}</strong>
                <span className="admin-stat-description">
                  {card.description}
                </span>
              </div>

              <FiArrowUpRight className="admin-stat-arrow" />
            </button>
          );
        })}
      </section>

      {/* ================= MAIN DASHBOARD GRID ================= */}

      <section className="admin-dashboard-grid">

        {/* HOLIDAYS CHART */}

        <article className="admin-panel admin-holidays-panel">
          <div className="admin-panel-header">
            <div className="admin-panel-title">
              <span className="admin-panel-icon">
                <FiCalendar />
              </span>
              <h2>Holidays by Month</h2>
            </div>

            <button
              type="button"
              className="admin-panel-badge"
              onClick={() => handleNavigate("/admin/holidays")}
            >
              {upcomingHolidays.length} upcoming
              <FiChevronRight />
            </button>
          </div>

          <div className="admin-holiday-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={holidayChartData}
                margin={{ top: 12, right: 8, left: -22, bottom: 0 }}
                barCategoryGap="18%"
              >
                <CartesianGrid
                  stroke="#edf1f6"
                  strokeDasharray="4 5"
                  vertical={false}
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#697586", fontSize: 11 }}
                  dy={7}
                />

                <YAxis
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8792a2", fontSize: 10 }}
                />

                <Tooltip
                  content={<ChartTooltip />}
                  cursor={{ fill: "rgba(46, 126, 190, 0.07)" }}
                />

                <Bar
                  dataKey="holidays"
                  name="Holidays"
                  fill="#4b9bd4"
                  radius={[7, 7, 0, 0]}
                  maxBarSize={40}
                  activeBar={{ fill: "#246cae" }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        {/* USER STATUS + SYSTEM OVERVIEW */}

        <div className="admin-middle-column">

          {/* USER STATUS */}

          <article className="admin-panel admin-status-panel">
            <div className="admin-panel-header">
              <div className="admin-panel-title">
                <span className="admin-panel-icon">
                  <FiActivity />
                </span>
                <h2>User Status</h2>
              </div>
            </div>

            <div className="admin-status-chart">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={userStatusData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius="65%"
                    outerRadius="83%"
                    paddingAngle={2}
                    stroke="#ffffff"
                    strokeWidth={2}
                    animationDuration={900}
                  >
                    {userStatusData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={STATUS_COLORS[index]}
                      />
                    ))}
                  </Pie>

                  <Tooltip
                    formatter={(value, name) => [value, name]}
                  />
                </PieChart>
              </ResponsiveContainer>

              <div className="admin-donut-center">
                <strong>{users.length}</strong>
                <span>USERS</span>
              </div>
            </div>

            <div className="admin-status-legend">
              {userStatusData.map((item, index) => {
                const percentage =
                  users.length > 0
                    ? Math.round((item.value / users.length) * 100)
                    : 0;

                return (
                  <div className="admin-legend-row" key={item.name}>
                    <div className="admin-legend-label">
                      <span
                        className="admin-legend-dot"
                        style={{ background: STATUS_COLORS[index] }}
                      />
                      <span>{item.name}</span>
                    </div>

                    <div className="admin-legend-value">
                      <strong>{item.value}</strong>
                      <span>{percentage}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </article>

          {/* SYSTEM OVERVIEW */}

          <article className="admin-panel admin-overview-panel">
            <div className="admin-panel-header">
              <div className="admin-panel-title">
                <span className="admin-panel-icon">
                  <FiShield />
                </span>
                <h2>System Overview</h2>
              </div>

              <button
                type="button"
                className="admin-icon-action"
                onClick={() => handleNavigate("/admin/roles")}
                title="Manage system settings"
                aria-label="Open system settings"
              >
                <FiSettings />
              </button>
            </div>

            <button
              type="button"
              className="admin-overview-row overview-purple"
              onClick={() => handleNavigate("/admin/roles")}
            >
              <span className="admin-overview-icon">
                <FiShield />
              </span>
              <span>Roles Configured</span>
              <strong>{roles.length}</strong>
              <FiChevronRight className="admin-overview-arrow" />
            </button>

            <button
              type="button"
              className="admin-overview-row overview-orange"
              onClick={() => handleNavigate("/admin/message-service")}
            >
              <span className="admin-overview-icon">
                <FiMail />
              </span>
              <span>Message Templates</span>
              <strong>{templates.length}</strong>
              <FiChevronRight className="admin-overview-arrow" />
            </button>

            <button
              type="button"
              className="admin-overview-row overview-green"
              onClick={() => handleNavigate("/admin/holidays")}
            >
              <span className="admin-overview-icon">
                <FiCalendar />
              </span>
              <span>Upcoming Holidays</span>
              <strong>{upcomingHolidays.length}</strong>
              <FiChevronRight className="admin-overview-arrow" />
            </button>
          </article>
        </div>

        {/* RIGHT COLUMN */}

        <div className="admin-right-column">

          {/* USERS BY ROLE */}

          <article className="admin-panel admin-role-panel">
            <div className="admin-panel-header">
              <div className="admin-panel-title">
                <span className="admin-panel-icon">
                  <FiUsers />
                </span>
                <h2>Users by Role</h2>
              </div>

              <button
                type="button"
                className="admin-panel-badge"
                onClick={() => handleNavigate("/admin/roles")}
              >
                {roleSummary.length}
              </button>
            </div>

            <div className="admin-role-list">
              {roleSummary.length > 0 ? (
                roleSummary.map((role) => (
                  <button
                    type="button"
                    className="admin-role-item"
                    key={role.name}
                    onClick={() => handleNavigate("/admin/users")}
                    title={`View ${role.name} users`}
                  >
                    <div className="admin-role-info">
                      <span>{role.name}</span>
                      <strong>{role.count}</strong>
                    </div>

                    <div className="admin-role-track">
                      <span
                        className="admin-role-progress"
                        style={{
                          width: `${(role.count / maxRoleCount) * 100}%`,
                        }}
                      />
                    </div>
                  </button>
                ))
              ) : (
                <div className="admin-empty-small">
                  No user role data available.
                </div>
              )}
            </div>
          </article>

          {/* RECENT USERS */}

          <article className="admin-panel admin-recent-panel">
            <div className="admin-panel-header">
              <div className="admin-panel-title">
                <span className="admin-panel-icon">
                  <FiUsers />
                </span>
                <h2>Recent Users</h2>
              </div>

              <button
                type="button"
                className="admin-view-all"
                onClick={() => handleNavigate("/admin/users")}
              >
                View all <FiChevronRight />
              </button>
            </div>

            <div className="admin-recent-list">
              {recentUsers.length > 0 ? (
                recentUsers.map((user, index) => {
                  const isActive =
                    user.active === true || user.status === "Active";

                  const initials =
                    user.initials ||
                    (user.name || "U")
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase();

                  return (
                    <button
                      type="button"
                      className="admin-recent-user"
                      key={user.id ?? index}
                      onClick={() => handleNavigate("/admin/users")}
                    >
                      <span className="admin-user-avatar">
                        {initials}
                      </span>

                      <span className="admin-user-details">
                        <strong>{user.name || "Unnamed User"}</strong>
                        <small>{user.email || user.role || "—"}</small>
                      </span>

                      <span
                        className={`admin-user-status ${
                          isActive ? "is-active" : "is-inactive"
                        }`}
                      >
                        {isActive ? "Active" : "Inactive"}
                      </span>
                    </button>
                  );
                })
              ) : (
                <div className="admin-empty-state">
                  <FiUsers />
                  <strong>No users found</strong>
                  <span>Newly registered users will appear here.</span>
                </div>
              )}
            </div>

            <button
              type="button"
              className="admin-add-user-link"
              onClick={() => handleNavigate("/admin/users")}
            >
              Manage all users <FiArrowUpRight />
            </button>
          </article>
        </div>
      </section>
    </main>
  );
};

export default AdminDashboard;
