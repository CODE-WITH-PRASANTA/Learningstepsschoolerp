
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

import "./Examdashboard.css";

// ==========================================
// EXAM STATISTICS
// ==========================================

const defaultStats = [
  {
    title: "Total Exams",
    value: 12,
    color: "#398FC5",
    border: "#C9E3F1",
  },
  {
    title: "Total Test",
    value: 1248,
    color: "#6250A0",
    border: "#E1D9F0",
  },
  {
    title: "Topper Percentage (Last Exam)",
    value: 98.5,
    color: "#A75B32",
    border: "#EAE8C9",
  },
  {
    title: "Lowest Percentage (Last Exam)",
    value: 10.5,
    color: "#A75B32",
    border: "#EAE8C9",
  },
];

// ==========================================
// EXAM PERFORMANCE DATA
// ==========================================

const defaultPerformance = [
  { className: "Nur", percentage: 95 },
  { className: "5", percentage: 88 },
  { className: "8", percentage: 91 },
  { className: "10", percentage: 84 },
  { className: "11", percentage: 89 },
  { className: "12", percentage: 93 },
];

// ==========================================
// CUSTOM TOOLTIP
// ==========================================

const ExamTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="examdb-tooltip">
        <strong>Class {label}</strong>
        <p>{payload[0].value}% Performance</p>
      </div>
    );
  }

  return null;
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const Examdashboard = ({
  stats = defaultStats,
  performance = defaultPerformance,
}) => {
  return (
    <div className="examdb-dashboard">

      {/* ======================================
          STATISTICS CARDS
      ====================================== */}

      <div className="examdb-stats-grid">
        {stats.map((item, index) => (
          <div
            className="examdb-stat-card"
            key={item.title}
            style={{
              "--examdb-color": item.color,
              "--examdb-border": item.border,
              animationDelay: `${index * 0.1}s`,
            }}
          >
            <div className="examdb-stat-info">
              <h3>{item.title}</h3>
              <p>{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ======================================
          LAST EXAM PERFORMANCE
      ====================================== */}

      <section className="examdb-performance-card">

        <div className="examdb-card-heading">
          <h2>Last Exam Performance Overview</h2>
        </div>

        <div className="examdb-chart-wrapper">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={performance}
              margin={{
                top: 42,
                right: 8,
                left: 8,
                bottom: 4,
              }}
              barCategoryGap="6%"
            >
              <defs>
                <linearGradient
                  id="examdbBarGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#3587C8" />
                  <stop offset="100%" stopColor="#62B5E9" />
                </linearGradient>
              </defs>

              <XAxis
                dataKey="className"
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: "#292D35",
                  fontSize: 13,
                  fontWeight: 500,
                }}
                dy={10}
              />

              <YAxis
                hide
                domain={[0, 110]}
              />

              <Tooltip
                content={<ExamTooltip />}
                cursor={{ fill: "#F1F7FC" }}
              />

              <Bar
                dataKey="percentage"
                fill="url(#examdbBarGradient)"
                radius={[8, 8, 8, 8]}
                maxBarSize={100}
                isAnimationActive={true}
                animationDuration={1200}
              >
                {performance.map((entry, index) => (
                  <Cell
                    key={`examdb-bar-${index}`}
                    fill="url(#examdbBarGradient)"
                  />
                ))}

                <LabelList
                  dataKey="percentage"
                  position="top"
                  formatter={(value) => `${value}%`}
                  style={{
                    fill: "#242832",
                    fontSize: 13,
                    fontWeight: 700,
                  }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

      </section>

    </div>
  );
};

export default Examdashboard;
