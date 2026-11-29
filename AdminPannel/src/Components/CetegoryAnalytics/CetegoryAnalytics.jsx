import React, { useMemo, useState } from "react";
import "./CetegoryAnalytics.css";

const CATEGORIES = ["GENERAL", "MBC", "OBC", "SC", "ST", "SBC", "EWS", "MINORITY", "OTHER"];

const TABS = [
  { key: "catGender", label: "Category and Gender Wise", short: "Cat. & Gender", icon: "list" },
  { key: "gender", label: "Gender Wise", short: "Gender", icon: "gender" },
  { key: "category", label: "Category Wise", short: "Category", icon: "list" },
];

/* API data isi shape me map kar lena: { className, GENERAL: {male, female}, MBC: {...}, ... } */
const SAMPLE_DATA = [{ className: "5", GENERAL: { male: 1, female: 2 } }];

const ListIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm1 4v2h2V8H5Zm4 0v2h10V8H9Zm-4 4v2h2v-2H5Zm4 0v2h10v-2H9Zm-4 4v1h2v-1H5Zm4 0v1h10v-1H9Z" />
  </svg>
);

const GenderIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="9" cy="14" r="4" />
    <path d="M9 18v4M7 20h4" />
    <circle cx="16" cy="8" r="3.5" />
    <path d="M18.5 5.5 22 2M18 2h4v4" />
  </svg>
);

const dash = (n) => (n ? n : "-");
const pick = (row, cat, g) => (row[cat] ? row[cat][g] || 0 : 0);

const CetegoryAnalytics = ({ data = SAMPLE_DATA, className = "" }) => {
  const [active, setActive] = useState("catGender");

  const { rows, grand } = useMemo(() => {
    const gc = {};
    CATEGORIES.forEach((c) => (gc[c] = { male: 0, female: 0 }));

    const computed = data.map((row) => {
      const cats = {};
      let male = 0;
      let female = 0;
      CATEGORIES.forEach((c) => {
        const m = pick(row, c, "male");
        const f = pick(row, c, "female");
        cats[c] = { male: m, female: f, total: m + f };
        gc[c].male += m;
        gc[c].female += f;
        male += m;
        female += f;
      });
      return { className: row.className, cats, male, female, total: male + female };
    });

    const g = { cats: {}, male: 0, female: 0, total: 0 };
    CATEGORIES.forEach((c) => {
      const { male: m, female: f } = gc[c];
      g.cats[c] = { male: m, female: f, total: m + f };
      g.male += m;
      g.female += f;
    });
    g.total = g.male + g.female;
    return { rows: computed, grand: g };
  }, [data]);

  const renderCatGender = () => (
    <table className="ca-table">
      <thead>
        <tr>
          <th rowSpan={2} className="ca-th ca-th--class ca-sticky">CLASS</th>
          {CATEGORIES.map((c) => (
            <th key={c} colSpan={3} className="ca-th ca-th--group">{c}</th>
          ))}
        </tr>
        <tr>
          {CATEGORIES.map((c) => (
            <React.Fragment key={c}>
              <th className="ca-th ca-th--sub">MALE</th>
              <th className="ca-th ca-th--sub">FEMALE</th>
              <th className="ca-th ca-th--sub">TOTAL</th>
            </React.Fragment>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.className}>
            <td className="ca-td ca-td--class ca-sticky">{r.className}</td>
            {CATEGORIES.map((c) => (
              <React.Fragment key={c}>
                <td className="ca-td">{dash(r.cats[c].male)}</td>
                <td className="ca-td">{dash(r.cats[c].female)}</td>
                <td className="ca-td ca-td--total">{r.cats[c].total}</td>
              </React.Fragment>
            ))}
          </tr>
        ))}
        <tr className="ca-grand">
          <td className="ca-td ca-td--class ca-sticky">Grand Total</td>
          {CATEGORIES.map((c) => (
            <React.Fragment key={c}>
              <td className="ca-td">{dash(grand.cats[c].male)}</td>
              <td className="ca-td">{dash(grand.cats[c].female)}</td>
              <td className="ca-td">{dash(grand.cats[c].total)}</td>
            </React.Fragment>
          ))}
        </tr>
      </tbody>
    </table>
  );

  const renderGender = () => (
    <table className="ca-table ca-table--fluid">
      <thead>
        <tr>
          <th className="ca-th ca-th--class">CLASS</th>
          <th className="ca-th ca-th--center">MALE</th>
          <th className="ca-th ca-th--center">FEMALE</th>
          <th className="ca-th ca-th--center">GRAND TOTAL</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.className}>
            <td className="ca-td ca-td--class">{r.className}</td>
            <td className="ca-td">{dash(r.male)}</td>
            <td className="ca-td">{dash(r.female)}</td>
            <td className="ca-td ca-td--highlight">{r.total}</td>
          </tr>
        ))}
        <tr className="ca-grand">
          <td className="ca-td ca-td--class">Grand Total</td>
          <td className="ca-td">{dash(grand.male)}</td>
          <td className="ca-td">{dash(grand.female)}</td>
          <td className="ca-td">{dash(grand.total)}</td>
        </tr>
      </tbody>
    </table>
  );

  const renderCategory = () => (
    <table className="ca-table ca-table--fluid">
      <thead>
        <tr>
          <th className="ca-th ca-th--class ca-sticky">CLASS</th>
          {CATEGORIES.map((c) => (
            <th key={c} className="ca-th ca-th--center">{c}</th>
          ))}
          <th className="ca-th ca-th--center">GRAND TOTAL</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.className}>
            <td className="ca-td ca-td--class ca-sticky">{r.className}</td>
            {CATEGORIES.map((c) => (
              <td key={c} className="ca-td">{dash(r.cats[c].total)}</td>
            ))}
            <td className="ca-td ca-td--highlight">{r.total}</td>
          </tr>
        ))}
        <tr className="ca-grand">
          <td className="ca-td ca-td--class ca-sticky">Grand Total</td>
          {CATEGORIES.map((c) => (
            <td key={c} className="ca-td">{dash(grand.cats[c].total)}</td>
          ))}
          <td className="ca-td">{dash(grand.total)}</td>
        </tr>
      </tbody>
    </table>
  );

  return (
    <div className={`category-analytics ${className}`}>
      <div className="ca-tabs" role="tablist" aria-label="Analytics view">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={active === t.key}
            className={`ca-tab ${active === t.key ? "ca-tab--active" : ""}`}
            onClick={() => setActive(t.key)}
          >
            {t.icon === "gender" ? <GenderIcon /> : <ListIcon />}
            <span className="ca-tab__full">{t.label}</span>
            <span className="ca-tab__short">{t.short}</span>
          </button>
        ))}
      </div>

      <div className="ca-card">
        <div className="ca-scroll">
          {active === "catGender" && renderCatGender()}
          {active === "gender" && renderGender()}
          {active === "category" && renderCategory()}
        </div>
      </div>
    </div>
  );
};

export default CetegoryAnalytics;