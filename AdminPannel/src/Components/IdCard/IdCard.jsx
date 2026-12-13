import React, { useEffect, useMemo, useRef, useState } from "react";
import "./IdCard.css";

/* ------------------------------------------------------------------ */
/*  Demo data – replace with your API data                            */
/* ------------------------------------------------------------------ */
const CLASS_LIST = ["Nursery", "LKG", "UKG", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];
const SECTION_LIST = ["A", "B", "C", "D"];

const DEMO_STUDENTS = [
  { id: 1, scholarNo: "9999", rollNo: "11", name: "Anjana", fatherName: "shiv", status: "Issued" },
  { id: 2, scholarNo: "09", rollNo: "12", name: "Nandani Joshi", fatherName: "Naveen Chandra Joshi", status: "Issued" },
];

/* ------------------------------------------------------------------ */
/*  Small icons                                                        */
/* ------------------------------------------------------------------ */
const ChevronIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9l6 6 6-6" />
  </svg>
);
const CloseIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
const PrintIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 8H5a3 3 0 0 0-3 3v6h4v4h12v-4h4v-6a3 3 0 0 0-3-3zm-3 11H8v-5h8v5zm3-7a1 1 0 1 1 0-2 1 1 0 0 1 0 2zM18 3H6v4h12V3z" />
  </svg>
);
const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Dropdown (floating label on the border)                            */
/* ------------------------------------------------------------------ */
const Dropdown = ({ label, required, value, options, onChange, placeholder = "" }) => {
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

  const selectedLabel = options.find((o) => o.value === value)?.label;

  const choose = (v) => {
    onChange(v);
    setOpen(false);
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") return setOpen(false);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setActive(Math.max(0, options.findIndex((o) => o.value === value)));
        return;
      }
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((i) => (i + step + options.length) % options.length);
    }
    if (e.key === "Enter" && open && active >= 0) {
      e.preventDefault();
      choose(options[active].value);
    }
  };

  const boxClass = [
    "idc-field__box",
    value ? "idc-field__box--filled" : "idc-field__box--empty",
    open ? "idc-field__box--open" : "",
  ].join(" ");

  return (
    <div className="idc-field" ref={boxRef}>
      <div className={boxClass}>
        <span className="idc-field__label">
          {label}
          {required && <span className="idc-field__star"> *</span>}
        </span>

        <button
          type="button"
          className="idc-field__btn"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          onKeyDown={onKeyDown}
        >
          {selectedLabel || placeholder}
        </button>

        {value && (
          <button type="button" className="idc-field__clear" aria-label={`Clear ${label}`} onClick={() => choose("")}>
            <CloseIcon size={12} />
          </button>
        )}

        <span className="idc-field__chevron">
          <ChevronIcon />
        </span>

        {open && (
          <ul className="idc-field__menu" role="listbox">
            {options.map((o, i) => (
              <li
                key={o.value}
                role="option"
                aria-selected={o.value === value}
                className={[
                  "idc-field__option",
                  i === active ? "idc-field__option--active" : "",
                  o.value === value ? "idc-field__option--selected" : "",
                ].join(" ")}
                onMouseEnter={() => setActive(i)}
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
/*  Main component                                                     */
/*  Id Card Layout's button has NO logic – pass onLayoutClick later.   */
/* ------------------------------------------------------------------ */
const IdCard = ({ className = "", onLayoutClick }) => {
  const [classId, setClassId] = useState("5");
  const [section, setSection] = useState("");
  const [students, setStudents] = useState([]);
  const [selected, setSelected] = useState([]);
  const [loaded, setLoaded] = useState(false);

  const classOptions = useMemo(() => CLASS_LIST.map((c) => ({ value: c, label: c })), []);
  const sectionOptions = useMemo(() => SECTION_LIST.map((s) => ({ value: s, label: s })), []);

  const canGet = Boolean(classId && section);
  const allChecked = students.length > 0 && selected.length === students.length;

  const handleGet = () => {
    if (!canGet) return;
    // TODO: call your API here with classId + section
    setStudents(DEMO_STUDENTS);
    setSelected([]);
    setLoaded(true);
  };

  const handleReset = () => {
    setClassId("");
    setSection("");
    setStudents([]);
    setSelected([]);
    setLoaded(false);
  };

  const toggleOne = (id) =>
    setSelected((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const toggleAll = () => setSelected(allChecked ? [] : students.map((s) => s.id));

  return (
    <div className={`id-card-report ${className}`}>
      {/* ---------- Top section : all controls in one line ---------- */}
      <div className="idc-toolbar idc-no-print">
        <Dropdown label="Select Class" required value={classId} options={classOptions} onChange={setClassId} />
        <Dropdown label="Select Section" required value={section} options={sectionOptions} onChange={setSection} />

        <button type="button" className="idc-btn idc-btn--primary" onClick={handleGet} disabled={!canGet}>
          Get
        </button>
        <button type="button" className="idc-btn idc-btn--layout" onClick={onLayoutClick}>
          Id Card Layout's
        </button>
        <button type="button" className="idc-btn idc-btn--icon" onClick={() => window.print()} disabled={!loaded} title="Print" aria-label="Print">
          <PrintIcon />
        </button>
        <button type="button" className="idc-btn idc-btn--icon idc-btn--ok" onClick={toggleAll} disabled={!loaded} title="Select all" aria-label="Select all">
          <CheckIcon />
        </button>
        <button type="button" className="idc-btn idc-btn--icon idc-btn--danger" onClick={handleReset} title="Reset" aria-label="Reset">
          <CloseIcon size={18} />
        </button>
      </div>

      {/* ---------- Content under the top section, same container ---------- */}
      <div className="idc-body">
        {!loaded ? (
          <p className="idc-empty">Get Class Student First</p>
        ) : (
          <div className="idc-table-wrap">
            <table className="idc-table">
              <thead>
                <tr>
                  <th className="idc-col-check">
                    <input
                      type="checkbox"
                      className="idc-check"
                      checked={allChecked}
                      onChange={toggleAll}
                      aria-label="Select all students"
                    />
                  </th>
                  <th>Sr No.</th>
                  <th>Scholar No.</th>
                  <th>Roll No.</th>
                  <th>Name</th>
                  <th>Father Name</th>
                  <th>Id Card Status</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s, i) => {
                  const isSel = selected.includes(s.id);
                  const skipPrint = selected.length > 0 && !isSel;
                  return (
                    <tr key={s.id} className={`${isSel ? "is-selected" : ""} ${skipPrint ? "idc-print-skip" : ""}`}>
                      <td className="idc-col-check">
                        <input
                          type="checkbox"
                          className="idc-check"
                          checked={isSel}
                          onChange={() => toggleOne(s.id)}
                          aria-label={`Select ${s.name}`}
                        />
                      </td>
                      <td>{i + 1}</td>
                      <td>{s.scholarNo}</td>
                      <td>{s.rollNo}</td>
                      <td>{s.name}</td>
                      <td>{s.fatherName}</td>
                      <td>
                        <span className={`idc-badge ${s.status === "Issued" ? "idc-badge--issued" : "idc-badge--pending"}`}>
                          {s.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default IdCard;