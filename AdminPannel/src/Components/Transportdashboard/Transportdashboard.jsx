
import React, { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import "./Transportdashboard.css";

/* =========================================
   DASHBOARD DATA
========================================= */

const dashboardStats = {
  totalFees: 1700,
  totalCollected: 0,
  totalDiscount: 0,
  duePending: 1700,
  students: 2,
  drivers: 3,

  todayCollection: 0,
  todayDiscount: 0,
  todayLateFees: 0,
  pendingDiscountRequests: 0,
  pendingDiscountAmount: 0,

  gateways: 0,
  feesAmount: 1700,
  totalDue: 1700,
  totalLateFees: 0,
  lateFeesReceived: 0,
};

const paymentModes = [
  { name: "Cash", amount: 0, icon: "cash" },
  { name: "Cheque", amount: 0, icon: "receipt" },
  { name: "NetBanking", amount: 0, icon: "bank" },
  { name: "Upi", amount: 0, icon: "upi" },
  { name: "CreditCard", amount: 0, icon: "card" },
  { name: "DebitCard", amount: 0, icon: "card" },
  { name: "PaymentGateway", amount: 0, icon: "gateway" },
  { name: "Other", amount: 0, icon: "other" },
];

const monthlyData = [
  { month: "April", collection: 0 },
  { month: "May", collection: 0 },
  { month: "June", collection: 0 },
  { month: "July", collection: 0 },
  { month: "August", collection: 0 },
  { month: "September", collection: 0 },
  { month: "October", collection: 0 },
  { month: "November", collection: 0 },
  { month: "December", collection: 0 },
];

/* =========================================
   ICON COMPONENT
   Uses inline SVG - no extra icon package
========================================= */

const Icon = ({ name, size = 23 }) => {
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

  const icons = {
    cash: (
      <>
        <rect x="2.5" y="5" width="19" height="14" rx="2" />
        <circle cx="12" cy="12" r="3" />
        <path d="M5 8h.01M19 16h.01" />
      </>
    ),
    hand: (
      <>
        <path d="M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H7" />
      </>
    ),
    discount: (
      <>
        <path d="m19 5-14 14" />
        <circle cx="6.5" cy="6.5" r="2.5" />
        <circle cx="17.5" cy="17.5" r="2.5" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18M12 14v3" />
      </>
    ),
    bus: (
      <>
        <path d="M5 18V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v13" />
        <path d="M5 11h14M5 15h14M8 21v-3M16 21v-3" />
        <circle cx="8" cy="15" r=".7" />
        <circle cx="16" cy="15" r=".7" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20v-2a6 6 0 0 1 12 0v2" />
        <path d="M16 5.5a3 3 0 0 1 0 5.8M18 14a5 5 0 0 1 3 4.5V20" />
      </>
    ),
    receipt: (
      <>
        <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
        <path d="M9 8h6M9 12h6M9 16h3" />
      </>
    ),
    document: (
      <>
        <path d="M7 3h7l5 5v13H7z" />
        <path d="M14 3v6h5M10 13h6M10 17h6" />
      </>
    ),
    check: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="m7 12 3 3 7-7M7 7h3" />
      </>
    ),
    card: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20M6 15h4" />
      </>
    ),
    bank: (
      <>
        <path d="m3 9 9-6 9 6M4 10h16M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18" />
      </>
    ),
    upi: (
      <>
        <path d="M7 3 3 12l4 9 4-9zM17 3l4 9-4 9-4-9z" />
      </>
    ),
    gateway: (
      <>
        <path d="M3 7h18M5 12h14M8 17h8" />
        <circle cx="12" cy="12" r="9" />
      </>
    ),
    other: (
      <>
        <circle cx="5" cy="12" r="1" />
        <circle cx="12" cy="12" r="1" />
        <circle cx="19" cy="12" r="1" />
      </>
    ),
  };

  return <svg {...common}>{icons[name] || icons.document}</svg>;
};

/* =========================================
   FORMAT CURRENCY
========================================= */

const formatCurrency = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN")}`;

/* =========================================
   MAIN DASHBOARD
========================================= */

const Transportdashboard = () => {
  const [activePayment, setActivePayment] = useState(null);
  const [chartPeriod, setChartPeriod] = useState("This Year");
  const [selectedMetric, setSelectedMetric] = useState(null);

  const stats = dashboardStats;

  const mainCards = [
    {
      title: "TOTAL FEES",
      value: formatCurrency(stats.totalFees),
      icon: "cash",
      color: "blue",
      detail: "Total assigned transport fees",
    },
    {
      title: "TOTAL COLLECTED",
      value: formatCurrency(stats.totalCollected),
      icon: "hand",
      color: "green",
      detail: "Total fees successfully received",
    },
    {
      title: "TOTAL DISCOUNT",
      value: formatCurrency(stats.totalDiscount),
      icon: "discount",
      color: "orange",
      detail: "Total discount applied",
    },
    {
      title: "DUE/PENDING",
      value: formatCurrency(stats.duePending),
      icon: "calendar",
      color: "red",
      detail: "Remaining fees to be collected",
    },
    {
      title: "STUDENTS",
      value: stats.students.toLocaleString("en-IN"),
      icon: "bus",
      color: "cyan",
      detail: "Students using transport",
    },
    {
      title: "DRIVERS",
      value: stats.drivers.toLocaleString("en-IN"),
      icon: "users",
      color: "teal",
      detail: "Registered transport drivers",
    },
  ];

  const secondaryCards = [
    {
      title: "Today's Fees Collection",
      value: formatCurrency(stats.todayCollection),
      icon: "cash",
    },
    {
      title: "Today's Discount",
      value: formatCurrency(stats.todayDiscount),
      icon: "discount",
    },
    {
      title: "Today's Late Fees",
      value: formatCurrency(stats.todayLateFees),
      icon: "document",
    },
    {
      title: "Pending Discount Requests",
      value: stats.pendingDiscountRequests,
      icon: "check",
    },
    {
      title: "Pending Discount Amount",
      value: formatCurrency(stats.pendingDiscountAmount),
      icon: "discount",
    },
    {
      title: "Gateways",
      value: formatCurrency(stats.gateways),
      icon: "card",
    },
    {
      title: "Fees Amt",
      value: formatCurrency(stats.feesAmount),
      icon: "cash",
    },
    {
      title: "Total Due",
      value: formatCurrency(stats.totalDue),
      icon: "calendar",
    },
    {
      title: "Total Late Fees",
      value: formatCurrency(stats.totalLateFees),
      icon: "document",
    },
    {
      title: "Late Fees Received",
      value: formatCurrency(stats.lateFeesReceived),
      icon: "document",
    },
  ];

  const chartData = useMemo(() => {
    if (chartPeriod === "Last 6 Months") {
      return monthlyData.slice(-6);
    }

    if (chartPeriod === "Last 3 Months") {
      return monthlyData.slice(-3);
    }

    return monthlyData;
  }, [chartPeriod]);

  const selectedPayment = paymentModes.find(
    (item) => item.name === activePayment
  );

  const handleMetricClick = (card) => {
    setSelectedMetric((previous) =>
      previous === card.title ? null : card.title
    );
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;

    return (
      <div className="td-chart-tooltip">
        <span>{label}</span>
        <strong>{formatCurrency(payload[0].value)}</strong>
        <small>Fees collected</small>
      </div>
    );
  };

  return (
    <main className="td-dashboard">

      {/* ================= MAIN SUMMARY ================= */}

      <section className="td-main-stats">
        {mainCards.map((card, index) => (
          <button
            type="button"
            className={`td-main-card td-${card.color} ${
              selectedMetric === card.title ? "td-card-active" : ""
            }`}
            key={card.title}
            style={{ "--td-delay": `${index * 65}ms` }}
            onClick={() => handleMetricClick(card)}
            title={card.detail}
          >
            <span className="td-main-icon">
              <Icon name={card.icon} size={25} />
            </span>

            <span className="td-main-info">
              <span className="td-main-label">{card.title}</span>
              <strong>{card.value}</strong>
              <span className="td-main-detail">{card.detail}</span>
            </span>
          </button>
        ))}
      </section>

      {/* Selected metric information */}

      {selectedMetric && (
        <div className="td-selection-info">
          <span>
            <Icon name="check" size={17} />
            Selected: <strong>{selectedMetric}</strong>
          </span>
          <button onClick={() => setSelectedMetric(null)}>
            Clear selection
          </button>
        </div>
      )}

      {/* ================= SECONDARY STATISTICS ================= */}

      <section className="td-secondary-grid">
        {secondaryCards.map((card, index) => (
          <div
            className="td-secondary-card"
            key={card.title}
            style={{ "--td-delay": `${index * 35}ms` }}
          >
            <span className="td-secondary-icon">
              <Icon name={card.icon} size={24} />
            </span>

            <div className="td-secondary-content">
              <span>{card.title}</span>
              <strong>{card.value}</strong>
            </div>
          </div>
        ))}
      </section>

      {/* ================= CHARTS SECTION ================= */}

      <section className="td-analytics">

        {/* MONTHLY COLLECTION CHART */}

        <div className="td-panel td-chart-panel">
          <div className="td-panel-header">
            <div>
              <h3>Month-wise Fees Collection</h3>
              <p>Monthly transport fee collection overview</p>
            </div>

            <div className="td-period-select">
              <select
                value={chartPeriod}
                onChange={(e) => setChartPeriod(e.target.value)}
                aria-label="Select chart period"
              >
                <option>This Year</option>
                <option>Last 6 Months</option>
                <option>Last 3 Months</option>
              </select>
              <Icon name="calendar" size={15} />
            </div>
          </div>

          <div className="td-chart-summary">
            <div>
              <span>Total collection</span>
              <strong>{formatCurrency(stats.totalCollected)}</strong>
            </div>
            <span className="td-chart-indicator">
              <span />
              Collection
            </span>
          </div>

          <div className="td-chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{
                  top: 12,
                  right: 15,
                  left: 4,
                  bottom: 0,
                }}
              >
                <defs>
                  <linearGradient
                    id="tdCollectionGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#3696e8"
                      stopOpacity={0.28}
                    />
                    <stop
                      offset="100%"
                      stopColor="#3696e8"
                      stopOpacity={0.015}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  stroke="#dce5ed"
                  strokeDasharray="3 4"
                  vertical={true}
                />

                <XAxis
                  dataKey="month"
                  tick={{ fill: "#617187", fontSize: 11 }}
                  axisLine={{ stroke: "#dce5ed" }}
                  tickLine={false}
                  interval={0}
                  tickMargin={10}
                />

                <YAxis
                  tickFormatter={(value) => `₹${value}`}
                  tick={{ fill: "#617187", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  domain={[0, "auto"]}
                  allowDecimals={false}
                  width={43}
                />

                <Tooltip content={<CustomTooltip />} />

                <Area
                  type="monotone"
                  dataKey="collection"
                  stroke="#328fdc"
                  strokeWidth={3}
                  fill="url(#tdCollectionGradient)"
                  activeDot={{
                    r: 6,
                    stroke: "#ffffff",
                    strokeWidth: 3,
                    fill: "#328fdc",
                  }}
                  dot={{
                    r: 3,
                    fill: "#328fdc",
                    stroke: "#ffffff",
                    strokeWidth: 2,
                  }}
                  animationDuration={1200}
                  animationEasing="ease-out"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* PAYMENT MODE */}

        <div className="td-panel td-payment-panel">
          <div className="td-payment-header">
            <div className="td-payment-heading-icon">
              <Icon name="hand" size={19} />
            </div>

            <div>
              <h3>Fees by Payment Mode</h3>
              <p>Collection breakdown by payment method</p>
            </div>
          </div>

          <div className="td-payment-grid">
            {paymentModes.map((mode, index) => (
              <button
                type="button"
                className={`td-payment-card ${
                  activePayment === mode.name ? "td-payment-active" : ""
                }`}
                key={mode.name}
                onClick={() =>
                  setActivePayment((previous) =>
                    previous === mode.name ? null : mode.name
                  )
                }
                style={{ "--td-delay": `${index * 45}ms` }}
              >
                <span className="td-payment-icon">
                  <Icon name={mode.icon} size={19} />
                </span>

                <span className="td-payment-name">{mode.name}</span>
                <strong>{formatCurrency(mode.amount)}</strong>
              </button>
            ))}
          </div>

          {selectedPayment && (
            <div className="td-payment-detail">
              <div>
                <span>Selected payment method</span>
                <strong>{selectedPayment.name}</strong>
              </div>
              <div>
                <span>Collected amount</span>
                <strong>{formatCurrency(selectedPayment.amount)}</strong>
              </div>
              <button
                type="button"
                onClick={() => setActivePayment(null)}
                aria-label="Close payment details"
              >
                ×
              </button>
            </div>
          )}

          <div className="td-payment-footer">
            <span>
              <Icon name="check" size={15} />
              All payment methods
            </span>
            <strong>
              {formatCurrency(
                paymentModes.reduce((total, item) => total + item.amount, 0)
              )}
            </strong>
          </div>
        </div>

      </section>
    </main>
  );
};

export default Transportdashboard;
