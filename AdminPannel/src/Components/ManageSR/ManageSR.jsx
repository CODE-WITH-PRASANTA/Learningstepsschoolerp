import React, { useEffect, useRef, useState } from "react";
import "./ManageSR.css";

/* ------------------------------------------------------------------ */
/*  Sample data – real me props se pass karna                          */
/* ------------------------------------------------------------------ */
const SAMPLE_STUDENTS = [
  { id: 1, srNo: "01", rollNo: "", name: "SAKIL SK", fatherName: "SACHIB SK", className: "5", section: "A" },
  { id: 2, srNo: "02", rollNo: "2", name: "RIYA DAS", fatherName: "MANOJ DAS", className: "5", section: "A" },
  { id: 3, srNo: "03", rollNo: "3", name: "AMAN KHAN", fatherName: "IRFAN KHAN", className: "5", section: "B" },
  { id: 4, srNo: "04", rollNo: "1", name: "SNEHA PATRA", fatherName: "BIJAY PATRA", className: "6", section: "A" },
];

/* ------------------------------------------------------------------ */
/*  Icons                                                              */
/* ------------------------------------------------------------------ */
const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);
const CloseIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/*                                                                     */
/*  Props                                                              */
/*   students  : local list (name / father / sr no / roll no se search)*/
/*   onSearch(query) : optional API search -> array ya Promise<array>  */
/*   onSelect(student) : student choose hone par call hota hai         */
/* ------------------------------------------------------------------ */
const ManageSR = ({ students = SAMPLE_STUDENTS, onSearch, onSelect, className = "" }) => {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const wrapRef = useRef(null);

  /* search (local ya API – 300ms debounce) */
  useEffect(() => {
    const q = query.trim().toLowerCase();
    if (!q || selected) {
      setResults([]);
      setLoading(false);
      return undefined;
    }

    let cancelled = false;
    const run = async () => {
      setLoading(true);
      try {
        const list = onSearch
          ? await onSearch(query.trim())
          : students.filter((s) =>
              [s.name, s.fatherName, s.srNo, s.rollNo].some((v) =>
                String(v ?? "").toLowerCase().includes(q)
              )
            );
        if (!cancelled) {
          setResults(Array.isArray(list) ? list : []);
          setActive(0);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    const t = setTimeout(run, onSearch ? 300 : 0);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [query, selected, onSearch, students]);

  /* bahar click par menu band */
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const choose = (s) => {
    setSelected(s);
    setQuery(s.name);
    setOpen(false);
    if (onSelect) onSelect(s);
  };

  const clear = () => {
    setQuery("");
    setSelected(null);
    setResults([]);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((i) => Math.min(results.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && open && results[active]) {
      e.preventDefault();
      choose(results[active]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const showMenu = open && query.trim() && !selected;

  return (
    <div className={`manage-sr ${className}`}>
      {/* ---------- Search Student ---------- */}
      <div className="msr-field" ref={wrapRef}>
        <div className={`msr-field__box ${query ? "msr-field__box--filled" : ""}`}>
          <label className="msr-field__label" htmlFor="msr-search">
            Search Student<span className="msr-field__star"> *</span>
          </label>

          <input
            id="msr-search"
            type="text"
            className="msr-field__input"
            value={query}
            autoComplete="off"
            placeholder="Name, father name, SR no. or roll no."
            role="combobox"
            aria-expanded={Boolean(showMenu)}
            aria-controls="msr-menu"
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(null);
              setOpen(true);
            }}
            onFocus={() => query && !selected && setOpen(true)}
            onKeyDown={onKeyDown}
          />

          {query && (
            <button type="button" className="msr-field__clear" aria-label="Clear search" onClick={clear}>
              <CloseIcon />
            </button>
          )}
          <span className="msr-field__icon"><SearchIcon /></span>

          {showMenu && (
            <ul className="msr-field__menu" id="msr-menu" role="listbox">
              {loading && <li className="msr-field__note">Searching...</li>}
              {!loading && results.length === 0 && <li className="msr-field__note">No student found</li>}
              {!loading &&
                results.map((s, i) => (
                  <li
                    key={s.id}
                    role="option"
                    aria-selected={i === active}
                    className={`msr-field__option ${i === active ? "msr-field__option--active" : ""}`}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => choose(s)}
                  >
                    <span className="msr-field__name">{s.name}</span>
                    <span className="msr-field__meta">
                      S/O {s.fatherName} &middot; Class {s.className}-{s.section} &middot; SR {s.srNo}
                    </span>
                  </li>
                ))}
            </ul>
          )}
        </div>
      </div>

      {/* ---------- Selected student ---------- */}
      {!selected && <div className="msr-empty">Search a student first</div>}

      {selected && (
        <div className="msr-card">
          <div className="msr-card__head">Student Details</div>
          <div className="msr-card__grid">
            <Info label="SR No." value={selected.srNo} />
            <Info label="Roll No." value={selected.rollNo} />
            <Info label="Name" value={selected.name} />
            <Info label="Father Name" value={selected.fatherName} />
            <Info label="Class" value={selected.className} />
            <Info label="Section" value={selected.section} />
          </div>
        </div>
      )}
    </div>
  );
};

const Info = ({ label, value }) => (
  <div className="msr-info">
    <span className="msr-info__label">{label}</span>
    <span className="msr-info__value">{value || "-"}</span>
  </div>
);

export default ManageSR;