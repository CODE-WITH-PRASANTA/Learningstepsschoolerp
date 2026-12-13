import React, { useEffect, useMemo, useRef, useState } from "react";
import "./SRList.css";

/* ------------------------------------------------------------------ */
/*  Sample data – real me props se pass karna                          */
/* ------------------------------------------------------------------ */
const NAMES = [
  ["SAKIL SK", "SACHIB SK"], ["RIYA DAS", "MANOJ DAS"], ["AMAN KHAN", "IRFAN KHAN"],
  ["SNEHA PATRA", "BIJAY PATRA"], ["ROHAN SAHOO", "PRAKASH SAHOO"], ["PRIYA MISHRA", "ASHOK MISHRA"],
  ["ARJUN NAYAK", "DILIP NAYAK"], ["ANJALI BEHERA", "SURESH BEHERA"], ["IMRAN ALI", "SALIM ALI"],
  ["PUJA SWAIN", "RABI SWAIN"], ["KARAN DASH", "HARIHAR DASH"], ["MITALI JENA", "GOPAL JENA"],
];
const SAMPLE_STUDENTS = NAMES.map(([name, fatherName], i) => ({
  id: i + 1,
  srNo: String(i + 1).padStart(2, "0"),
  name,
  fatherName,
  fatherContact: `98765${String(43210 + i * 37).slice(-5)}`,
  className: String(5 + (i % 3)),
  section: i % 2 === 0 ? "A" : "B",
}));

const PER_PAGE_OPTIONS = [10, 20, 50, 100];

/* ------------------------------------------------------------------ */
/*  Icons                                                              */
/* ------------------------------------------------------------------ */
const ChevronIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);
const CloseIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
const ResetIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 12a8 8 0 1 1-2.6-5.9" />
    <path d="M20 4v5h-5" />
  </svg>
);
const DoubleLeftIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m11 17-5-5 5-5M18 17l-5-5 5-5" />
  </svg>
);
const DoubleRightIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m13 17 5-5-5-5M6 17l5-5-5-5" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Per-page dropdown                                                  */
/* ------------------------------------------------------------------ */
const PerPageSelect = ({ value, onChange }) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const toggle = () => {
    if (!open) setActive(Math.max(0, PER_PAGE_OPTIONS.indexOf(value)));
    setOpen(!open);
  };
  const choose = (v) => {
    onChange(v);
    setOpen(false);
  };
  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) toggle();
      else setActive((i) => Math.min(PER_PAGE_OPTIONS.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) toggle();
      else setActive((i) => Math.max(0, i - 1));
    } else if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      choose(PER_PAGE_OPTIONS[active]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div className="srl-select" ref={wrapRef}>
      <div className={`srl-select__box ${open ? "srl-select__box--open" : ""}`}>
        <button
          type="button"
          className="srl-select__btn"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={toggle}
          onKeyDown={onKeyDown}
        >
          {value} Per Page
        </button>
        <span className="srl-select__chevron"><ChevronIcon /></span>

        {open && (
          <ul className="srl-select__menu" role="listbox">
            {PER_PAGE_OPTIONS.map((opt, i) => (
              <li
                key={opt}
                role="option"
                aria-selected={opt === value}
                className={[
                  "srl-select__option",
                  i === active ? "srl-select__option--active" : "",
                  opt === value ? "srl-select__option--selected" : "",
                ].join(" ")}
                onMouseEnter={() => setActive(i)}
                onClick={() => choose(opt)}
              >
                {opt} Per Page
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/*                                                                     */
/*  Props                                                              */
/*   students : local list (srNo / name / fatherContact se search)     */
/*   onGet(query) : optional API call -> array ya Promise<array>       */
/*   onReset()    : Reset dabane par call hota hai                     */
/* ------------------------------------------------------------------ */
const SRList = ({ students = SAMPLE_STUDENTS, onGet, onReset, className = "" }) => {
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState(null); // null = Get abhi nahi dabaya
  const [loading, setLoading] = useState(false);
  const [perPage, setPerPage] = useState(10);
  const [page, setPage] = useState(1);

  const canGet = query.trim().length > 0 && !loading;
  const total = rows ? rows.length : 0;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const start = (page - 1) * perPage + 1;
  const end = Math.min(page * perPage, total);

  const pageRows = useMemo(
    () => (rows ? rows.slice((page - 1) * perPage, page * perPage) : []),
    [rows, page, perPage]
  );

  const handleGet = async () => {
    if (!canGet) return;
    const q = query.trim();
    const ql = q.toLowerCase();
    setLoading(true);
    try {
      const list = onGet
        ? await onGet(q)
        : students.filter((s) =>
            [s.srNo, s.name, s.fatherContact].some((v) => String(v ?? "").toLowerCase().includes(ql))
          );
      setRows(Array.isArray(list) ? list : []);
      setPage(1);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setQuery("");
    setRows(null);
    setPage(1);
    if (onReset) onReset();
  };

  return (
    <div className={`sr-list ${className}`}>
      {/* ---------- Toolbar ---------- */}
      <div className="srl-toolbar">
        <div className="srl-field">
          <div className={`srl-field__box ${query ? "srl-field__box--filled" : ""}`}>
            <label className="srl-field__label" htmlFor="srl-search">
              Search Student<span className="srl-field__star"> *</span>
            </label>
            <input
              id="srl-search"
              type="text"
              className="srl-field__input"
              value={query}
              autoComplete="off"
              placeholder="Search By Sr No/Name/Father Contact"
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleGet()}
            />
            {query && (
              <button type="button" className="srl-field__clear" aria-label="Clear search" onClick={() => setQuery("")}>
                <CloseIcon />
              </button>
            )}
          </div>
        </div>

        <button type="button" className="srl-btn srl-btn--primary" disabled={!canGet} onClick={handleGet}>
          {loading ? "Loading..." : "Get"}
        </button>

        <button type="button" className="srl-btn srl-btn--soft" onClick={handleReset}>
          <ResetIcon />
          <span>Reset</span>
        </button>

        {/* right side : per page + pager */}
        <div className="srl-toolbar__right">
          <PerPageSelect
            value={perPage}
            onChange={(v) => {
              setPerPage(v);
              setPage(1);
            }}
          />

          <div className="srl-pager" aria-label="Pagination">
            <button
              type="button"
              className="srl-pager__btn"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              aria-label="Previous page"
            >
              <DoubleLeftIcon />
            </button>
            <span className="srl-pager__text">
              {total === 0 ? 1 : start} <span className="srl-pager__dash">-</span> {end}
            </span>
            <button
              type="button"
              className="srl-pager__btn"
              disabled={page >= totalPages || total === 0}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              aria-label="Next page"
            >
              <DoubleRightIcon />
            </button>
          </div>
        </div>
      </div>

      {/* ---------- Result ---------- */}
      {rows === null && <div className="srl-empty">Search students to see the list</div>}

      {rows !== null && (
        <div className="srl-card">
          <div className="srl-scroll">
            <table className="srl-table">
              <thead>
                <tr>
                  <th className="srl-th">SR NO.</th>
                  <th className="srl-th">NAME</th>
                  <th className="srl-th">FATHER NAME</th>
                  <th className="srl-th">FATHER CONTACT</th>
                  <th className="srl-th">CLASS</th>
                  <th className="srl-th">SECTION</th>
                </tr>
              </thead>
              <tbody>
                {pageRows.length === 0 && (
                  <tr>
                    <td className="srl-td srl-td--empty" colSpan={6}>No student found</td>
                  </tr>
                )}
                {pageRows.map((r) => (
                  <tr key={r.id}>
                    <td className="srl-td">{r.srNo}</td>
                    <td className="srl-td">{r.name}</td>
                    <td className="srl-td">{r.fatherName}</td>
                    <td className="srl-td">{r.fatherContact}</td>
                    <td className="srl-td">{r.className}</td>
                    <td className="srl-td">{r.section}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default SRList;