
import React, { useEffect, useState } from "react";
import {
  BookOpen,
  LibraryBig,
  BookCopy,
  ClipboardPlus,
  BookMarked,
  TrendingUp,
  ChartNoAxesCombined,
  Zap,
  ShoppingCart,
  Rows3,
  Barcode,
  Clock3,
  ChevronRight,
} from "lucide-react";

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

import "./Librarydashboard.css";

// Monthly circulation data
const circulationData = [
  { month: "Jan", issued: 200, returned: 180 },
  { month: "Feb", issued: 250, returned: 230 },
  { month: "Mar", issued: 300, returned: 290 },
  { month: "Apr", issued: 280, returned: 260 },
  { month: "May", issued: 320, returned: 310 },
  { month: "Jun", issued: 350, returned: 340 },
  { month: "Jul", issued: 400, returned: 390 },
  { month: "Aug", issued: 420, returned: 410 },
  { month: "Sep", issued: 390, returned: 380 },
  { month: "Oct", issued: 370, returned: 360 },
  { month: "Nov", issued: 360, returned: 350 },
  { month: "Dec", issued: 340, returned: 330 },
];

// Book status data
const bookStatusData = [
  { name: "Available", value: 9000, color: "#3989ca" },
  { name: "Issued", value: 3200, color: "#35a476" },
  { name: "Reserved", value: 250, color: "#e47b2d" },
];

// Summary cards
const statistics = [
  {
    title: "TOTAL BOOKS",
    value: "12,450",
    description: "All books in library",
    icon: LibraryBig,
    color: "blue",
    percentage: "100%",
  },
  {
    title: "BOOKS ISSUED",
    value: "3,200",
    description: "Currently issued",
    icon: BookOpen,
    color: "green",
    percentage: "26%",
  },
  {
    title: "BOOKS RETURNED",
    value: "3,100",
    description: "Returned this year",
    icon: ClipboardPlus,
    color: "orange",
    percentage: "25%",
  },
  {
    title: "VENDORS",
    value: "12",
    description: "Active vendors",
    icon: BookMarked,
    color: "purple",
    percentage: "12",
  },
];

// Quick access modules
const quickAccessItems = [
  {
    title: "Book/Journal Type",
    description: "Categories of books",
    icon: BookOpen,
    path: "/library/book-journal-type",
  },
  {
    title: "Catalog",
    description: "All titles",
    icon: BookCopy,
    path: "/library/catalog",
  },
  {
    title: "Book Vendor",
    description: "Suppliers",
    icon: LibraryBig,
    path: "/library/book-vendor",
  },
  {
    title: "Stock Entry",
    description: "Add purchased stock",
    icon: ShoppingCart,
    path: "/library/stock-entry",
  },
  {
    title: "Shelf Location",
    description: "Where books live",
    icon: Rows3,
    path: "/library/shelf-location",
  },
  {
    title: "Accession",
    description: "Accession numbers",
    icon: Barcode,
    path: "/library/accession",
  },
];

// Custom chart tooltip
const CirculationTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="library-chart-tooltip">
        <p className="library-tooltip-title">{label}</p>

        {payload.map((item, index) => (
          <div className="library-tooltip-row" key={index}>
            <span
              className="library-tooltip-dot"
              style={{ background: item.color }}
            />
            <span>{item.name}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
    );
  }

  return null;
};

const Librarydashboard = ({ onNavigate }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  // Update dashboard clock
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 30000);

    return () => clearInterval(timer);
  }, []);

  const time = currentDate.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  const day = currentDate.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
  });

  const month = currentDate.toLocaleDateString("en-US", {
    month: "short",
  }).toUpperCase();

  const date = currentDate.getDate();

  const totalBooks = bookStatusData.reduce(
    (total, item) => total + item.value,
    0
  );

  const handleNavigation = (path) => {
    if (onNavigate) {
      onNavigate(path);
    }
  };

  return (
    <div className="library-dashboard">

      {/* ================= HEADER ================= */}

      <header className="library-header">

        <div className="library-header-left">

          <div className="library-header-icon">
            <LibraryBig size={23} strokeWidth={1.8} />
          </div>

          <div className="library-header-content">
            <h1>
              <span className="library-live-dot"></span>
              Library Dashboard
            </h1>

            <p>Books, circulation and stock at a glance</p>
          </div>

        </div>

        <div className="library-header-right">

          <div className="library-date-box">
            <span>{month}</span>
            <strong>{String(date).padStart(2, "0")}</strong>
          </div>

          <div className="library-time-info">
            <strong>{time}</strong>
            <span>{day}</span>
          </div>

          <div className="library-clock-icon">
            <Clock3 size={19} />
          </div>

        </div>

      </header>


      {/* ================= STATISTICS ================= */}

      <section className="library-stats-grid">

        {statistics.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              className={`library-stat-card library-stat-${item.color}`}
              key={item.title}
              style={{ "--card-index": index }}
            >

              <div className="library-stat-icon">
                <Icon size={22} strokeWidth={2} />
              </div>

              <div className="library-stat-content">

                <span className="library-stat-title">
                  {item.title}
                </span>

                <h2>{item.value}</h2>

                <p>{item.description}</p>

              </div>

              {item.color === "green" && (
                <div className="library-stat-progress">
                  <span></span>
                </div>
              )}

            </div>
          );
        })}

      </section>


      {/* ================= MAIN DASHBOARD ================= */}

      <section className="library-main-grid">

        {/* MONTHLY CIRCULATION */}

        <div className="library-panel library-circulation-panel">

          <div className="library-panel-heading">

            <div className="library-panel-icon">
              <TrendingUp size={19} />
            </div>

            <div>
              <h3>Monthly Circulation</h3>
              <p>Books issued vs returned</p>
            </div>

          </div>

          <div className="library-chart-legend">
            <span>
              <i className="legend-issued"></i>
              Issued
            </span>

            <span>
              <i className="legend-returned"></i>
              Returned
            </span>
          </div>

          <div className="library-bar-chart">

            <ResponsiveContainer width="100%" height="100%">

              <BarChart
                data={circulationData}
                margin={{
                  top: 12,
                  right: 5,
                  left: -20,
                  bottom: 0,
                }}
                barGap={3}
                barCategoryGap="17%"
              >

                <CartesianGrid
                  strokeDasharray="4 6"
                  vertical={false}
                  stroke="#edf0f4"
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: "#778392",
                    fontSize: 11,
                  }}
                  dy={8}
                  interval={0}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: "#8993a0",
                    fontSize: 10,
                  }}
                  domain={[0, 500]}
                  ticks={[0, 125, 250, 375, 500]}
                />

                <Tooltip
                  content={<CirculationTooltip />}
                  cursor={{ fill: "#edf5fc", opacity: 0.55 }}
                />

                <Bar
                  dataKey="issued"
                  name="Issued"
                  fill="#57a6df"
                  radius={[7, 7, 0, 0]}
                  maxBarSize={23}
                />

                <Bar
                  dataKey="returned"
                  name="Returned"
                  fill="#f1a64f"
                  radius={[7, 7, 0, 0]}
                  maxBarSize={23}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>


        {/* BOOK STATUS */}

        <div className="library-panel library-status-panel">

          <div className="library-panel-heading">

            <div className="library-panel-icon">
              <ChartNoAxesCombined size={19} />
            </div>

            <div>
              <h3>Book Status</h3>
            </div>

          </div>

          <div className="library-donut-wrapper">

            <div className="library-donut-chart">

              <ResponsiveContainer width="100%" height="100%">

                <PieChart>

                  <Pie
                    data={bookStatusData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius="72%"
                    outerRadius="92%"
                    paddingAngle={2}
                    stroke="none"
                    startAngle={90}
                    endAngle={-270}
                  >

                    {bookStatusData.map((entry) => (
                      <Cell
                        key={entry.name}
                        fill={entry.color}
                      />
                    ))}

                  </Pie>

                  <Tooltip
                    formatter={(value, name) => [
                      value.toLocaleString("en-IN"),
                      name,
                    ]}
                  />

                </PieChart>

              </ResponsiveContainer>

              <div className="library-donut-center">
                <strong>{totalBooks.toLocaleString("en-IN")}</strong>
                <span>BOOKS</span>
              </div>

            </div>

          </div>

          <div className="library-status-legend">

            {bookStatusData.map((item) => {
              const percentage = (
                (item.value / totalBooks) * 100
              ).toFixed(0);

              return (
                <div
                  className="library-status-row"
                  key={item.name}
                >

                  <div className="library-status-name">
                    <i style={{ background: item.color }}></i>
                    <span>{item.name}</span>
                  </div>

                  <div className="library-status-value">
                    <strong>
                      {item.value.toLocaleString("en-IN")}
                    </strong>

                    <span>{percentage}%</span>
                  </div>

                </div>
              );
            })}

          </div>

        </div>


        {/* QUICK ACCESS */}

        <div className="library-panel library-quick-panel">

          <div className="library-panel-heading">

            <div className="library-panel-icon">
              <Zap size={19} />
            </div>

            <div>
              <h3>Quick Access</h3>
            </div>

          </div>

          <div className="library-quick-list">

            {quickAccessItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <button
                  type="button"
                  className="library-quick-item"
                  key={item.title}
                  style={{ "--quick-index": index }}
                  onClick={() => handleNavigation(item.path)}
                >

                  <div className="library-quick-icon">
                    <Icon size={19} strokeWidth={1.8} />
                  </div>

                  <div className="library-quick-text">
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                  </div>

                  <ChevronRight
                    className="library-quick-arrow"
                    size={17}
                  />

                </button>
              );
            })}

          </div>

        </div>

      </section>

    </div>
  );
};

export default Librarydashboard;
