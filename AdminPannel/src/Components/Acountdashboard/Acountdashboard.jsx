
import React, { useMemo } from "react";
import {
  FiDollarSign,
  FiTrendingUp,
  FiTrendingDown,
  FiCreditCard,
  FiArrowUpRight,
  FiArrowDownRight,
  FiActivity,
  FiCalendar,
} from "react-icons/fi";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import "./Acountdashboard.css";

/* =====================================================
   DEMO DATA
===================================================== */

const monthlyData = [
  { month: "Jan", income: 85000, expense: 42000 },
  { month: "Feb", income: 92000, expense: 48000 },
  { month: "Mar", income: 78000, expense: 39000 },
  { month: "Apr", income: 105000, expense: 55000 },
  { month: "May", income: 98000, expense: 46000 },
  { month: "Jun", income: 118000, expense: 62000 },
  { month: "Jul", income: 110000, expense: 58000 },
  { month: "Aug", income: 125000, expense: 65000 },
  { month: "Sep", income: 115000, expense: 54000 },
  { month: "Oct", income: 135000, expense: 72000 },
  { month: "Nov", income: 128000, expense: 68000 },
  { month: "Dec", income: 148000, expense: 76000 },
];

const transactions = [
  {
    id: 1,
    title: "Tuition Fees",
    category: "Income",
    date: "10 Dec 2026",
    amount: 25000,
    type: "income",
    mode: "Online",
  },
  {
    id: 2,
    title: "Staff Salary",
    category: "Expense",
    date: "09 Dec 2026",
    amount: 18000,
    type: "expense",
    mode: "Bank",
  },
  {
    id: 3,
    title: "Hostel Fees",
    category: "Income",
    date: "08 Dec 2026",
    amount: 12000,
    type: "income",
    mode: "Cash",
  },
  {
    id: 4,
    title: "Electricity Bill",
    category: "Expense",
    date: "07 Dec 2026",
    amount: 6500,
    type: "expense",
    mode: "Online",
  },
  {
    id: 5,
    title: "Admission Fees",
    category: "Income",
    date: "06 Dec 2026",
    amount: 15000,
    type: "income",
    mode: "Bank",
  },
];

/* =====================================================
   FORMAT CURRENCY
===================================================== */

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

/* =====================================================
   CUSTOM CHART TOOLTIP
===================================================== */

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="Account-chartTooltip">
      <strong>{label}</strong>

      {payload.map((item) => (
        <div key={item.dataKey} className="Account-tooltipRow">
          <span
            className="Account-tooltipDot"
            style={{ background: item.color }}
          />
          <span>{item.name}</span>
          <b>{formatCurrency(item.value)}</b>
        </div>
      ))}
    </div>
  );
};

/* =====================================================
   MAIN COMPONENT
===================================================== */

const Accountdashboard = () => {
  const summary = useMemo(() => {
    const totalIncome = monthlyData.reduce(
      (sum, item) => sum + item.income,
      0
    );

    const totalExpense = monthlyData.reduce(
      (sum, item) => sum + item.expense,
      0
    );

    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      transactions: transactions.length,
    };
  }, []);

  const stats = [
    {
      title: "Total Income",
      amount: formatCurrency(summary.totalIncome),
      subtitle: "Annual collection",
      icon: FiTrendingUp,
      color: "income",
      trend: "+12.8%",
      trendIcon: FiArrowUpRight,
    },
    {
      title: "Total Expense",
      amount: formatCurrency(summary.totalExpense),
      subtitle: "Annual expenditure",
      icon: FiTrendingDown,
      color: "expense",
      trend: "+5.4%",
      trendIcon: FiArrowUpRight,
    },
    {
      title: "Net Balance",
      amount: formatCurrency(summary.balance),
      subtitle: "Available balance",
      icon: FiDollarSign,
      color: "balance",
      trend: "Positive",
      trendIcon: FiArrowUpRight,
    },
    {
      title: "Transactions",
      amount: summary.transactions,
      subtitle: "Recent entries",
      icon: FiCreditCard,
      color: "transactions",
      trend: "Updated",
      trendIcon: FiActivity,
    },
  ];

  return (
    <main className="Account-dashboard">

      {/* HEADER */}

      <header className="Account-header">
       
          

        <div className="Account-dateBadge">
          <FiCalendar />
          <span>Academic Year 2026–27</span>
        </div>
      </header>

      {/* SUMMARY CARDS */}

      <section className="Account-statsGrid">
        {stats.map((item, index) => {
          const Icon = item.icon;
          const TrendIcon = item.trendIcon;

          return (
            <article
              className={`Account-statCard Account-statCard--${item.color}`}
              key={item.title}
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="Account-statTop">
                <div className="Account-statIcon">
                  <Icon />
                </div>

                <span className="Account-statTrend">
                  <TrendIcon />
                  {item.trend}
                </span>
              </div>

              <div className="Account-statInfo">
                <p>{item.title}</p>
                <h2>{item.amount}</h2>
                <span>{item.subtitle}</span>
              </div>
            </article>
          );
        })}
      </section>

      {/* CHART */}

      <section className="Account-chartSection">
        <div className="Account-sectionHeader">
          <div>
            <h2>Income & Expense Overview</h2>
            <p>Monthly financial performance</p>
          </div>

          <div className="Account-chartYear">
            <FiCalendar />
            2026
          </div>
        </div>

        <div className="Account-chart">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={monthlyData}
              margin={{ top: 15, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient
                  id="accountIncomeGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="#429bd8"
                    stopOpacity={0.25}
                  />
                  <stop
                    offset="95%"
                    stopColor="#429bd8"
                    stopOpacity={0}
                  />
                </linearGradient>

                <linearGradient
                  id="accountExpenseGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="#f0a15a"
                    stopOpacity={0.2}
                  />
                  <stop
                    offset="95%"
                    stopColor="#f0a15a"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                stroke="#e9eef3"
                strokeDasharray="4 4"
                vertical={false}
              />

              <XAxis
                dataKey="month"
                tick={{ fill: "#7c8995", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                interval={0}
              />

              <YAxis
                tickFormatter={(value) => `${value / 1000}k`}
                tick={{ fill: "#7c8995", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                width={42}
              />

              <Tooltip content={<CustomTooltip />} />

              <Legend
                verticalAlign="top"
                align="right"
                iconType="circle"
                wrapperStyle={{
                  fontSize: "12px",
                  paddingBottom: "15px",
                }}
              />

              <Area
                type="monotone"
                dataKey="income"
                name="Income"
                stroke="#429bd8"
                strokeWidth={2.5}
                fill="url(#accountIncomeGradient)"
                activeDot={{ r: 5 }}
              />

              <Area
                type="monotone"
                dataKey="expense"
                name="Expense"
                stroke="#f0a15a"
                strokeWidth={2.5}
                fill="url(#accountExpenseGradient)"
                activeDot={{ r: 5 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* RECENT TRANSACTIONS */}

      <section className="Account-transactionsSection">
        <div className="Account-sectionHeader">
          <div>
            <h2>Recent Transactions</h2>
            <p>Latest income and expense records</p>
          </div>

          <span className="Account-recordBadge">
            {transactions.length} Records
          </span>
        </div>

        {/* DESKTOP TABLE */}

        <div className="Account-tableWrapper">
          <table className="Account-table">
            <thead>
              <tr>
                <th>S.NO.</th>
                <th>DESCRIPTION</th>
                <th>CATEGORY</th>
                <th>DATE</th>
                <th>PAYMENT MODE</th>
                <th>AMOUNT</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>

                  <td className="Account-transactionTitle">
                    {item.title}
                  </td>

                  <td>
                    <span
                      className={`Account-category Account-category--${item.type}`}
                    >
                      {item.category}
                    </span>
                  </td>

                  <td>{item.date}</td>

                  <td>{item.mode}</td>

                  <td
                    className={`Account-amount Account-amount--${item.type}`}
                  >
                    {item.type === "income" ? "+" : "-"}
                    {formatCurrency(item.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* MOBILE CARDS */}

        <div className="Account-mobileTransactions">
          {transactions.map((item) => (
            <article
              className="Account-mobileCard"
              key={item.id}
            >
              <div className="Account-mobileCardTop">
                <div className="Account-mobileTitle">
                  <div
                    className={`Account-mobileIcon Account-mobileIcon--${item.type}`}
                  >
                    {item.type === "income" ? (
                      <FiArrowDownRight />
                    ) : (
                      <FiArrowUpRight />
                    )}
                  </div>

                  <div>
                    <h3>{item.title}</h3>
                    <span>{item.date}</span>
                  </div>
                </div>

                <strong
                  className={`Account-amount Account-amount--${item.type}`}
                >
                  {item.type === "income" ? "+" : "-"}
                  {formatCurrency(item.amount)}
                </strong>
              </div>

              <div className="Account-mobileCardBottom">
                <span
                  className={`Account-category Account-category--${item.type}`}
                >
                  {item.category}
                </span>

                <span>Payment: {item.mode}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

    </main>
  );
};

export default Accountdashboard;
