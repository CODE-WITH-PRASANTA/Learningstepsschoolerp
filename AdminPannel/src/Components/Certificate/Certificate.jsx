import React, { useEffect, useMemo, useRef, useState } from "react";
import "./Certificate.css";

/* ------------------------------------------------------------------ */
/*  Default / sample data – real me props se pass karna                */
/* ------------------------------------------------------------------ */
const DEFAULT_CLASSES = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];
const DEFAULT_SECTIONS = ["A", "B", "C"];

const SAMPLE_STUDENTS = [
  { id: 1, srNo: "01", rollNo: "", name: "SAKIL SK", fatherName: "SACHIB SK", className: "5", section: "A" },
  { id: 2, srNo: "02", rollNo: "2", name: "RIYA DAS", fatherName: "MANOJ DAS", className: "5", section: "A" },
  { id: 3, srNo: "03", rollNo: "3", name: "AMAN KHAN", fatherName: "IRFAN KHAN", className: "5", section: "B" },
];

const escapeHtml = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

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
const CertIcon = () => (
  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="4" width="18" height="13" rx="2" />
    <path d="M7 9h10M7 12.5h6" />
    <circle cx="17" cy="18.5" r="2.5" />
    <path d="m15.8 20.7-.8 2 2-1 2 1-.8-2" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Dropdown (custom, keyboard friendly)                               */
/* ------------------------------------------------------------------ */
const Select = ({ label, placeholder, value, options, onChange, required }) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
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
    if (!open) setActive(Math.max(0, options.indexOf(value)));
    setOpen(!open);
  };
  const choose = (opt) => {
    onChange(opt);
    setOpen(false);
  };
  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) toggle();
      else setActive((i) => Math.min(options.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) toggle();
      else setActive((i) => Math.max(0, i - 1));
    } else if ((e.key === "Enter" || e.key === " ") && open && active >= 0) {
      e.preventDefault();
      choose(options[active]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const boxClass = [
    "cert-field__box",
    value ? "cert-field__box--filled" : "cert-field__box--empty",
    open ? "cert-field__box--open" : "",
  ].join(" ");

  return (
    <div className="cert-field" ref={wrapRef}>
      <div className={boxClass}>
        <span className="cert-field__label">
          {label}
          {required && <span className="cert-field__star"> *</span>}
        </span>
        <button
          type="button"
          className="cert-field__btn"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={toggle}
          onKeyDown={onKeyDown}
        >
          {value || placeholder}
        </button>
        {value && (
          <button
            type="button"
            className="cert-field__clear"
            aria-label={`Clear ${label}`}
            onClick={(e) => {
              e.stopPropagation();
              onChange("");
            }}
          >
            <CloseIcon />
          </button>
        )}
        <span className="cert-field__chevron"><ChevronIcon /></span>

        {open && (
          <ul className="cert-field__menu" role="listbox">
            {options.map((opt, i) => (
              <li
                key={opt}
                role="option"
                aria-selected={opt === value}
                className={[
                  "cert-field__option",
                  i === active ? "cert-field__option--active" : "",
                  opt === value ? "cert-field__option--selected" : "",
                ].join(" ")}
                onMouseEnter={() => setActive(i)}
                onClick={() => choose(opt)}
              >
                {opt}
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
/*   classOptions / sectionOptions : string[]                          */
/*   students   : local list (className + section se filter hoti hai)  */
/*   onGet({className, section}) : optional, API call – rows return    */
/*                                  karo (array ya Promise<array>)     */
/*   templateName, onChangeTemplate, onEditTemplate                    */
/* ------------------------------------------------------------------ */
const Certificate = ({
  classOptions = DEFAULT_CLASSES,
  sectionOptions = DEFAULT_SECTIONS,
  students = SAMPLE_STUDENTS,
  templateName = "Birth Certificate",
  onGet,
  onChangeTemplate,
  onEditTemplate,
  className = "",
}) => {
  const [cls, setCls] = useState("");
  const [section, setSection] = useState("");
  const [rows, setRows] = useState(null); // null = Get abhi nahi dabaya
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(false);
  const headCheckRef = useRef(null);

  const canGet = Boolean(cls && section) && !loading;
  const allChecked = rows && rows.length > 0 && selected.length === rows.length;
  const someChecked = selected.length > 0 && !allChecked;

  useEffect(() => {
    if (headCheckRef.current) headCheckRef.current.indeterminate = someChecked;
  }, [someChecked]);

  const resetResult = () => {
    setRows(null);
    setSelected([]);
  };

  const handleGet = async () => {
    if (!canGet) return;
    setLoading(true);
    try {
      const list = onGet
        ? await onGet({ className: cls, section })
        : students.filter((s) => String(s.className) === cls && String(s.section) === section);
      setRows(Array.isArray(list) ? list : []);
      setSelected([]);
    } finally {
      setLoading(false);
    }
  };

  const toggleAll = () => {
    if (!rows) return;
    setSelected(allChecked ? [] : rows.map((r) => r.id));
  };
  const toggleOne = (id) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const selectedRows = useMemo(
    () => (rows ? rows.filter((r) => selected.includes(r.id)) : []),
    [rows, selected]
  );

  /* ---------- Print selected students ---------- */
  const handlePrint = () => {
    if (selectedRows.length === 0) return;

    const pages = selectedRows
      .map(
        (s) => `<section class="page">
  <div class="frame">
    <h1>${escapeHtml(templateName)}</h1>
    <p>This is to certify that <b>${escapeHtml(s.name)}</b>, child of <b>${escapeHtml(s.fatherName)}</b>,
    is a student of Class <b>${escapeHtml(s.className ?? cls)}</b> (Section <b>${escapeHtml(s.section ?? section)}</b>)
    with Sr. No. <b>${escapeHtml(s.srNo)}</b>${s.rollNo ? ` and Roll No. <b>${escapeHtml(s.rollNo)}</b>` : ""}.</p>
  </div>
</section>`
      )
      .join("");

    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(templateName)}</title>
<style>
  body{margin:0;font-family:"Manrope",system-ui,Arial,sans-serif;color:#0c2a43}
  .page{page-break-after:always;padding:32px}
  .page:last-child{page-break-after:auto}
  .frame{border:3px double #0284c7;padding:48px 36px;min-height:360px;text-align:center}
  h1{margin:0 0 28px;font-size:28px;color:#0284c7;text-transform:uppercase;letter-spacing:1px}
  p{font-size:17px;line-height:1.8;margin:0}
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
</style></head><body>${pages}</body></html>`;

    const iframe = document.createElement("iframe");
    iframe.setAttribute("aria-hidden", "true");
    iframe.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;";
    document.body.appendChild(iframe);

    const w = iframe.contentWindow;
    w.document.open();
    w.document.write(html);
    w.document.close();

    setTimeout(() => {
      w.focus();
      w.print();
      setTimeout(() => document.body.removeChild(iframe), 1000);
    }, 250);
  };

  return (
    <div className={`certificate-page ${className}`}>
      {/* ---------- Filters : one line ---------- */}
      <div className="cert-toolbar">
        <Select
          label="Class"
          placeholder="Select Class"
          value={cls}
          options={classOptions}
          onChange={(v) => {
            setCls(v);
            resetResult();
          }}
          required
        />
        <Select
          label="Section"
          placeholder="Select Section"
          value={section}
          options={sectionOptions}
          onChange={(v) => {
            setSection(v);
            resetResult();
          }}
          required
        />

        <button type="button" className="cert-btn cert-btn--primary" disabled={!canGet} onClick={handleGet}>
          {loading ? "Loading..." : "Get"}
        </button>

        <button
          type="button"
          className="cert-btn cert-btn--primary cert-toolbar__print"
          disabled={selectedRows.length === 0}
          onClick={handlePrint}
          title={selectedRows.length === 0 ? "Select students to print" : `Print ${selectedRows.length} certificate(s)`}
        >
          Print
        </button>
      </div>

      {/* ---------- Result ---------- */}
      {rows === null && <div className="cert-empty">Get Class Student First</div>}

      {rows !== null && (
        <div className="cert-result">
          {/* template block */}
          <div className="cert-template">
            <div className="cert-template__preview" aria-hidden="true">
              <CertIcon />
            </div>
            <div className="cert-template__info">
              <h3 className="cert-template__title">{templateName}</h3>
              <div className="cert-template__actions">
                <button type="button" className="cert-btn cert-btn--primary cert-btn--sm" onClick={onChangeTemplate}>
                  Change Template
                </button>
                <button type="button" className="cert-btn cert-btn--outline cert-btn--sm" onClick={onEditTemplate}>
                  Edit Template
                </button>
              </div>
            </div>
          </div>

          {/* students table */}
          <div className="cert-card">
            <div className="cert-scroll">
              <table className="cert-table">
                <thead>
                  <tr>
                    <th className="cert-th cert-th--check">
                      <input
                        ref={headCheckRef}
                        type="checkbox"
                        className="cert-check"
                        checked={Boolean(allChecked)}
                        onChange={toggleAll}
                        disabled={rows.length === 0}
                        aria-label="Select all students"
                      />
                    </th>
                    <th className="cert-th">SR NO.</th>
                    <th className="cert-th">ROLL NO.</th>
                    <th className="cert-th">NAME</th>
                    <th className="cert-th">FATHER NAME</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.length === 0 && (
                    <tr>
                      <td className="cert-td cert-td--empty" colSpan={5}>No student found</td>
                    </tr>
                  )}
                  {rows.map((r) => (
                    <tr key={r.id} className={selected.includes(r.id) ? "cert-row--selected" : ""}>
                      <td className="cert-td cert-td--check">
                        <input
                          type="checkbox"
                          className="cert-check"
                          checked={selected.includes(r.id)}
                          onChange={() => toggleOne(r.id)}
                          aria-label={`Select ${r.name}`}
                        />
                      </td>
                      <td className="cert-td">{r.srNo}</td>
                      <td className="cert-td">{r.rollNo}</td>
                      <td className="cert-td">{r.name}</td>
                      <td className="cert-td">{r.fatherName}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Certificate;