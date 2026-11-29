import React, { useEffect, useRef, useState } from "react";
import "./CustomReport.css";

/* ------------------------------------------------------------------ */
/*  Default options (override with props)                              */
/* ------------------------------------------------------------------ */
const DEFAULT_CLASSES = [
  { value: "all", label: "All Classes" },
  ...["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"].map((c) => ({ value: c, label: c })),
];
const DEFAULT_TYPES = [
  { value: "all", label: "All" },
  { value: "new", label: "New" },
  { value: "old", label: "Old" },
];
const DEFAULT_SECTIONS = [
  { value: "all", label: "All Sections" },
  ...["A", "B", "C", "D"].map((s) => ({ value: s, label: s })),
];
const DEFAULT_SORT = [
  { value: "name", label: "Name" },
  { value: "roll", label: "Roll No." },
  { value: "scholar", label: "Scholar No." },
  { value: "admission", label: "Admission No." },
];

/* ------------------------------------------------------------------ */
/*  Icons                                                              */
/* ------------------------------------------------------------------ */
const ChevronIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 9l6 6 6-6" />
  </svg>
);
const CloseIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Dropdown (floating label on the border)                            */
/* ------------------------------------------------------------------ */
const Dropdown = ({ id, label, required, value, options, onChange, placeholder = "Select" }) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const boxRef = useRef(null);

  useEffect(() => {
    const onDown = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const selectedIndex = options.findIndex((o) => o.value === value);
  const selected = selectedIndex > -1 ? options[selectedIndex] : null;

  const openMenu = () => {
    setActive(selectedIndex > -1 ? selectedIndex : 0);
    setOpen(true);
  };
  const choose = (v) => {
    onChange(v);
    setOpen(false);
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") return setOpen(false);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) openMenu();
      else setActive((a) => Math.min(a + 1, options.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) openMenu();
      else setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && open && active > -1) {
      e.preventDefault();
      choose(options[active].value);
    }
  };

  return (
    <div className="cr-field" ref={boxRef}>
      <div className={`cr-field__box ${selected ? "cr-field__box--filled" : "cr-field__box--empty"} ${open ? "cr-field__box--open" : ""}`}>
        <span className="cr-field__label">
          {label}
          {required && <span className="cr-field__star"> *</span>}
        </span>

        <button
          type="button"
          id={id}
          className="cr-field__btn"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => (open ? setOpen(false) : openMenu())}
          onKeyDown={onKeyDown}
        >
          {selected ? selected.label : placeholder}
        </button>

        {selected && (
          <button type="button" className="cr-field__clear" aria-label={`Clear ${label}`} onClick={() => choose("")}>
            <CloseIcon />
          </button>
        )}

        <span className="cr-field__chevron">
          <ChevronIcon />
        </span>

        {open && (
          <ul className="cr-field__menu" role="listbox">
            {options.map((o, i) => (
              <li
                key={o.value}
                role="option"
                aria-selected={o.value === value}
                className={[
                  "cr-field__option",
                  i === active ? "cr-field__option--active" : "",
                  o.value === value ? "cr-field__option--selected" : "",
                ].join(" ")}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(o.value)}
              >
                {o.label}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Custom report                                                      */
/*  Next button only reports the filters through onNext – the real     */
/*  work is left to the backend / parent.                              */
/* ------------------------------------------------------------------ */
const CustomReport = ({
  className = "",
  classOptions = DEFAULT_CLASSES,
  typeOptions = DEFAULT_TYPES,
  sectionOptions = DEFAULT_SECTIONS,
  sortOptions = DEFAULT_SORT,
  defaultClass = "all",
  onNext,
}) => {
  const [classId, setClassId] = useState(defaultClass);
  const [admissionType, setAdmissionType] = useState("");
  const [section, setSection] = useState("");
  const [sortBy, setSortBy] = useState("");

  const canNext = Boolean(classId && admissionType && sortBy);

  const handleNext = () => {
    if (!canNext) return;
    onNext?.({ classId, admissionType, section, sortBy });
  };

  return (
    <div className={`custom-report ${className}`}>
      {/* ---------- Filters : one line ---------- */}
      <div className="cr-toolbar">
        <Dropdown id="cr-class" label="Select Class" required value={classId} options={classOptions} onChange={setClassId} />
        <Dropdown id="cr-type" label="Select Admission Type" required value={admissionType} options={typeOptions} onChange={setAdmissionType} />
        <Dropdown id="cr-section" label="Select Sections" value={section} options={sectionOptions} onChange={setSection} />
        <Dropdown id="cr-sort" label="Select Sort By" required value={sortBy} options={sortOptions} onChange={setSortBy} />

        <button type="button" className="cr-btn cr-btn--primary" onClick={handleNext} disabled={!canNext}>
          Next
        </button>
      </div>
    </div>
  );
};

export default CustomReport;