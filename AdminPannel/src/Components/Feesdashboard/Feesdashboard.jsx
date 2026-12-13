
import React, { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from "recharts";
import "./Feesdashboard.css";

const DEFAULT_DATA = {
  totalFees: 13900,
  totalCollected: 4188,
  totalDiscount: 100,
  duePending: 9612,
  todayCollection: 0,
  awaitingDiscount: 212,
  discountPending: 2,
  gatewayTransactions: 0,

  monthlyCollection: [
    { month: "April", amount: 0 },
    { month: "May", amount: 0 },
    { month: "June", amount: 100 },
    { month: "July", amount: 1110 },
    { month: "August", amount: 1510 },
    { month: "September", amount: 20 },
    { month: "October", amount: 120 },
    { month: "November", amount: 28 },
    { month: "December", amount: 1300 },
    { month: "January", amount: 0 },
    { month: "February", amount: 0 },
    { month: "March", amount: 0 },
  ],

  paymentModes: [
    { name: "Cash", amount: 0 },
    { name: "Cheque", amount: 0 },
    { name: "NetBanking", amount: 0 },
    { name: "UPI", amount: 0 },
    { name: "Credit Card", amount: 0 },
    { name: "Debit Card", amount: 0 },
    { name: "Payment Gateway", amount: 0 },
    { name: "Other", amount: 0 },
  ],

  classWise: [
    { name: "5 - Primary", amount: 1300 },
    { name: "5 - Secondary", amount: 2888 },
    { name: "5 - Secondary B", amount: 0 },
  ],
};

const COLORS = {
  blue: "#429bd9",
  green: "#39b77e",
  orange: "#f1a744",
  red: "#ed7078",
};

const formatMoney = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN")}`;

export default function Feesdashboard({
  dashboardData = {},
  onRefresh,
}) {
  const [selectedYear, setSelectedYear] = useState("2026");
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const data = useMemo(() => ({
    ...DEFAULT_DATA,
    ...dashboardData,
    monthlyCollection:
      dashboardData.monthlyCollection ??
      DEFAULT_DATA.monthlyCollection,
    paymentModes:
      dashboardData.paymentModes ??
      DEFAULT_DATA.paymentModes,
    classWise:
      dashboardData.classWise ??
      DEFAULT_DATA.classWise,
  }), [dashboardData]);

  const mainCards = [
    {
      title: "TOTAL FEES",
      value: formatMoney(data.totalFees),
      icon: "₹",
      color: "blue",
    },
    {
      title: "TOTAL COLLECTED",
      value: formatMoney(data.totalCollected),
      icon: "↗",
      color: "green",
    },
    {
      title: "TOTAL DISCOUNT",
      value: formatMoney(data.totalDiscount),
      icon: "▧",
      color: "orange",
    },
    {
      title: "DUE / PENDING",
      value: formatMoney(data.duePending),
      icon: "▣",
      color: "red",
    },
  ];

  const secondaryCards = [
    {
      title: "Today's Fees Collection",
      value: formatMoney(data.todayCollection),
    },
    {
      title: "Awaiting Discount Approval",
      value: formatMoney(data.awaitingDiscount),
    },
    {
      title: "Discount Pending Requests",
      value: formatMoney(data.discountPending),
    },
    {
      title: "Gateway Transactions Count",
      value: data.gatewayTransactions,
    },
  ];

  const breakdown = [
    {
      name: "Collected",
      amount: data.totalCollected,
      color: COLORS.green,
    },
    {
      name: "Discount",
      amount: data.totalDiscount,
      color: COLORS.orange,
    },
    {
      name: "Pending",
      amount: data.duePending,
      color: COLORS.red,
    },
    {
      name: "Total",
      amount: data.totalFees,
      color: COLORS.blue,
    },
  ];

  const handleRefresh = () => {
    setLastUpdated(new Date());
    if (onRefresh) onRefresh();
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExport = () => {
    const rows = [
      ["FEES DASHBOARD"],
      ["Selected Year", selectedYear],
      [],
      ["SUMMARY"],
      ["Total Fees", data.totalFees],
      ["Total Collected", data.totalCollected],
      ["Total Discount", data.totalDiscount],
      ["Due/Pending", data.duePending],
      ["Today's Collection", data.todayCollection],
      ["Awaiting Discount Approval", data.awaitingDiscount],
      ["Discount Pending Requests", data.discountPending],
      ["Gateway Transactions", data.gatewayTransactions],
      [],
      ["MONTHLY COLLECTION"],
      ["Month", "Amount"],
      ...data.monthlyCollection.map((x) => [x.month, x.amount]),
      [],
      ["PAYMENT MODE"],
      ["Mode", "Amount"],
      ...data.paymentModes.map((x) => [x.name, x.amount]),
      [],
      ["CLASS-WISE COLLECTION"],
      ["Class", "Amount"],
      ...data.classWise.map((x) => [x.name, x.amount]),
    ];

    const csv = rows.map((row) =>
      row.map((cell) =>
        `"${String(cell ?? "").replace(/"/g, '""')}"`
      ).join(",")
    ).join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `Fees_Dashboard_${selectedYear}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;

    return (
      <div className="fd-tooltip">
        <strong>{label}</strong>
        <p>{formatMoney(payload[0].value)}</p>
      </div>
    );
  };

  return (
    <div className="fd-dashboard">

      {/* HEADER */}
      <div className="fd-header">
        <div className="fd-header-left">
          <div className="fd-back-icon">←</div>
          <div>
            <h2>Fees Dashboard</h2>
            <div className="fd-breadcrumb">
              Home <span>›</span> Fees
            </div>
          </div>
        </div>

        <div className="fd-header-actions">
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            aria-label="Select year"
          >
            {["2024", "2025", "2026", "2027", "2028"].map((year) => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>

          <button onClick={handleRefresh} className="fd-refresh">
            ↻ Refresh
          </button>

          <button onClick={handleExport} className="fd-export">
            ⇩ Excel
          </button>

          <button onClick={handlePrint} className="fd-print">
            ▣ Print
          </button>
        </div>
      </div>

      <div className="fd-updated">
        Last updated: {lastUpdated.toLocaleTimeString()}
      </div>

      {/* MAIN SUMMARY CARDS */}
      <section className="fd-main-cards">
        {mainCards.map((card) => (
          <div
            key={card.title}
            className={`fd-main-card fd-${card.color}`}
          >
            <div className="fd-card-icon">
              {card.icon}
            </div>

            <div className="fd-card-content">
              <span>{card.title}</span>
              <h3>{card.value}</h3>
            </div>
          </div>
        ))}
      </section>

      {/* SECONDARY CARDS */}
      <section className="fd-secondary-cards">
        {secondaryCards.map((card) => (
          <div className="fd-secondary-card" key={card.title}>
            <span>{card.title}</span>
            <strong>{typeof card.value === "number"
              ? card.value.toLocaleString("en-IN")
              : card.value}
            </strong>
          </div>
        ))}
      </section>

      {/* CHARTS ROW ONE */}
      <section className="fd-chart-grid">

        {/* MONTHLY COLLECTION */}
        <div className="fd-panel fd-monthly-panel">
          <div className="fd-panel-heading">
            <div>
              <h3>Monthly Collection</h3>
              <p>Month-wise fee collection overview</p>
            </div>
          </div>

          {data.monthlyCollection.length ? (
            <div className="fd-monthly-chart">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={data.monthlyCollection}
                  margin={{ top: 25, right: 12, left: 0, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#edf0f4"
                  />

                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 12, fill: "#596579" }}
                    axisLine={false}
                    tickLine={false}
                    interval={0}
                    angle={-25}
                    textAnchor="end"
                    height={55}
                  />

                  <YAxis hide />

                  <Tooltip content={<CustomTooltip />} />

                  <Bar
                    dataKey="amount"
                    radius={[9, 9, 0, 0]}
                    maxBarSize={42}
                    minPointSize={3}
                  >
                    {data.monthlyCollection.map((entry, index) => (
                      <Cell
                        key={index}
                        fill="#469fdb"
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="fd-chart-empty">No collection data found</div>
          )}
        </div>

        {/* FEES BREAKDOWN */}
        <div className="fd-panel fd-breakdown-panel">
          <div className="fd-panel-heading">
            <div>
              <h3>Fees Breakdown</h3>
              <p>Collection and pending summary</p>
            </div>
          </div>

          <div className="fd-breakdown-highlights">
            {breakdown.slice(0, 3).map((item) => (
              <div className="fd-highlight" key={item.name}>
                <strong style={{ color: item.color }}>
                  {formatMoney(item.amount)}
                </strong>
                <span>{item.name}</span>
              </div>
            ))}
          </div>

          <div className="fd-breakdown-list">
            {breakdown.map((item) => (
              <div className="fd-breakdown-item" key={item.name}>
                <div className="fd-breakdown-label">
                  <span
                    className="fd-dot"
                    style={{ background: item.color }}
                  />
                  <span>{item.name}</span>
                </div>

                <strong style={{ color: "#344d69" }}>
                  {formatMoney(item.amount)}
                </strong>
              </div>
            ))}
          </div>

          <div className="fd-progress">
            <div
              className="fd-progress-collected"
              style={{
                width: `${data.totalFees > 0
                  ? Math.min(100, data.totalCollected / data.totalFees * 100)
                  : 0}%`,
              }}
            />
          </div>

          <div className="fd-progress-caption">
            <span>Collection progress</span>
            <strong>
              {data.totalFees > 0
                ? ((data.totalCollected / data.totalFees) * 100).toFixed(1)
                : "0.0"}%
            </strong>
          </div>
        </div>

        {/* PAYMENT MODES */}
        <div className="fd-panel fd-payment-panel">
          <div className="fd-panel-heading fd-payment-heading">
            <div>
              <h3>Fees by Payment Mode</h3>
              <p>Payment method-wise collection</p>
            </div>
          </div>

          <div className="fd-payment-grid">
            {data.paymentModes.map((mode) => (
              <div className="fd-payment-item" key={mode.name}>
                <span>{mode.name}</span>
                <strong>{formatMoney(mode.amount)}</strong>
              </div>
            ))}
          </div>
        </div>

        {/* CLASS WISE */}
        <div className="fd-panel fd-class-panel">
          <div className="fd-panel-heading">
            <div>
              <h3>Class-wise Fees Collection</h3>
              <p>Collection distribution by class and stream</p>
            </div>
          </div>

          {data.classWise.length ? (
            <div className="fd-class-chart">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={data.classWise}
                  margin={{ top: 25, right: 10, left: 0, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#edf0f4"
                  />

                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 11, fill: "#56647a" }}
                    axisLine={false}
                    tickLine={false}
                    interval={0}
                    height={45}
                  />

                  <YAxis hide />

                  <Tooltip content={<CustomTooltip />} />

                  <Bar
                    dataKey="amount"
                    radius={[7, 7, 0, 0]}
                    maxBarSize={90}
                    fill="#469fdb"
                    minPointSize={3}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="fd-chart-empty">
              No class-wise collection found
            </div>
          )}
        </div>

      </section>
    </div>
  );
}
