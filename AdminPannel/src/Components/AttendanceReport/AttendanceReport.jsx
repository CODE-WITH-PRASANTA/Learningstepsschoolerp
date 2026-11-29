import { useEffect, useMemo, useRef, useState } from "react";
import "./AttendanceReport.css";

/* ------------------------------------------------------------------ */
/*  Props (all optional)                                               */
/*  <AttendanceReport                                                  */
/*     showStream={false}                    // Stream box + column    */
/*     classOptions / streamOptions / sectionOptions / typeOptions     */
/*       = [{ value, label }]                                          */
/*     summaryFilterOptions={[{ value: "all", label: "All" }, ...]}    */
/*       // status dropdown of tab 3 (All, Present, Absent, ...)       */
/*     summaryGroups={[{ classNo: "5", sections: [{ stream, section,   */
/*        total, mobile, present, absent, halfDay, leave, notMarked }] */
/*     }]}                                                             */
/*     onGetStudent={async (filters) => rows}   // tab 1 Get           */
/*     onPrintStudent={(rows, filters) => {}}   // tab 1 Print         */
/*     onGetRegister={async (filters) => rows}  // tab 2 Get           */
/*     onPrintRegister={(filters) => {}}        // tab 2 Print         */
/*     onSummaryChange={({ date, filter }) => {}} // tab 3 filters     */
/*     onViewSummary={({ date, filter }) => {}} // tab 3 eye button    */
/*     onPrintSummary={() => {}}                // tab 3 Print icon    */
/*     onCloseSummary={() => {}}                // tab 3 cross button  */
/*     onView={(classNo, row) => {}}            // tab 3 table eye     */
/*  />                                                                 */
/* ------------------------------------------------------------------ */
const DEFAULT_TABS = [
  { key: "student", label: "Student Attendance" },
  { key: "register", label: "Attendance Register" },
  { key: "summary", label: "Attendance Summary" },
];

const DEFAULT_CLASSES = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"].map((c) => ({ value: c, label: c }));
const DEFAULT_STREAMS = ["Primary", "Secondary", "Senior Secondary"].map((s) => ({ value: s, label: s }));
const DEFAULT_SECTIONS = ["A", "B", "C", "D"].map((s) => ({ value: s, label: s }));
const DEFAULT_TYPES = ["All", "Present", "Absent", "Half Day", "Leave", "Not Marked"].map((t) => ({ value: t, label: t }));
const DEFAULT_SUMMARY_FILTER = [
  { value: "all", label: "All" },
  { value: "present", label: "Present" },
  { value: "absent", label: "Absent" },
  { value: "half-day", label: "Half Day" },
  { value: "leave", label: "Leave" },
  { value: "not-marked", label: "Not Marked" },
];

const DEFAULT_SUMMARY_GROUPS = [
  {
    classNo: "5",
    sections: [
      { stream: "Secondary", section: "A", total: 2, mobile: "", present: 0, absent: 2, halfDay: 0, leave: 0, notMarked: 0 },
      { stream: "Secondary", section: "B", total: 1, mobile: "", present: 0, absent: 1, halfDay: 0, leave: 0, notMarked: 0 },
    ],
  },
];

const todayISO = () => {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
};

/* ------------------------------------------------------------------ */
/*  Icons                                                              */
/* ------------------------------------------------------------------ */
const BoardIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="4" width="18" height="14" rx="2" />
    <circle cx="12" cy="9.5" r="1.9" />
    <path d="M8.3 15.5c.5-1.7 2-2.5 3.7-2.5s3.2.8 3.7 2.5" />
    <path d="M8 21h8" />
  </svg>
);

const PrintIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 9V3h10v6" />
    <rect x="3" y="9" width="18" height="9" rx="2" />
    <rect x="7" y="14" width="10" height="7" rx="1" fill="#fff" />
  </svg>
);

const EyeIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const CrossCircleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M15 9l-6 6M9 9l6 6" />
  </svg>
);

const ChevronIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Floating-label date input                                          */
/* ------------------------------------------------------------------ */
const InputField = ({ id, label, type = "date", value, onChange, required }) => (
  <div className="ar-field">
    <div className="ar-field__box ar-field__box--input">
      <input id={id} type={type} className="ar-field__input" value={value} onChange={(e) => onChange(e.target.value)} />
      <label htmlFor={id} className="ar-field__label">
        {label}
        {required && <span className="ar-field__star"> *</span>}
      </label>
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/*  Styled dropdown (label is optional)                                */
/* ------------------------------------------------------------------ */
const SelectField = ({ id, label, value, options, onChange, required, placeholder = "Select", className = "" }) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const wrapRef = useRef(null);

  const selectedIndex = options.findIndex((o) => o.value === value);
  const selected = selectedIndex > -1 ? options[selectedIndex] : null;

  useEffect(() => {
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const openMenu = () => {
    setActive(selectedIndex > -1 ? selectedIndex : 0);
    setOpen(true);
  };
  const choose = (v) => {
    onChange(v);
    setOpen(false);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) openMenu();
      else setActive((a) => Math.min(a + 1, options.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) openMenu();
      else setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!open) openMenu();
      else if (active > -1) choose(options[active].value);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div className={`ar-field ${className}`} ref={wrapRef}>
      <div className={`ar-field__box ${open ? "ar-field__box--open" : ""} ${selected ? "ar-field__box--filled" : "ar-field__box--empty"}`}>
        <button
          type="button"
          id={id}
          className="ar-field__btn"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-label={label ? undefined : "Filter"}
          onClick={() => (open ? setOpen(false) : openMenu())}
          onKeyDown={onKeyDown}
        >
          {selected ? selected.label : placeholder}
        </button>

        {label && (
          <label htmlFor={id} className="ar-field__label">
            {label}
            {required && <span className="ar-field__star"> *</span>}
          </label>
        )}

        <span className="ar-field__chevron"><ChevronIcon /></span>

        {open && (
          <ul id={`${id}-list`} className="ar-field__menu" role="listbox">
            {options.map((o, i) => (
              <li
                key={o.value}
                role="option"
                aria-selected={o.value === value}
                className={[
                  "ar-field__option",
                  o.value === value ? "ar-field__option--selected" : "",
                  i === active ? "ar-field__option--active" : "",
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
/*  Attendance report                                                  */
/* ------------------------------------------------------------------ */
const AttendanceReport = ({
  tabs = DEFAULT_TABS,
  showStream = false,
  classOptions = DEFAULT_CLASSES,
  streamOptions = DEFAULT_STREAMS,
  sectionOptions = DEFAULT_SECTIONS,
  typeOptions = DEFAULT_TYPES,
  summaryFilterOptions = DEFAULT_SUMMARY_FILTER,
  summaryGroups = DEFAULT_SUMMARY_GROUPS,
  defaultTab = "student",
  defaultClass = "5",
  defaultDate,
  onGetStudent,
  onPrintStudent,
  onGetRegister,
  onPrintRegister,
  onSummaryChange,
  onViewSummary,
  onPrintSummary,
  onCloseSummary,
  onView,
  className = "",
}) => {
  const [activeTab, setActiveTab] = useState(defaultTab);

  /* filters shared by the Student Attendance + Attendance Register tabs */
  const [classNo, setClassNo] = useState(defaultClass);
  const [stream, setStream] = useState("");
  const [section, setSection] = useState("");

  /* tab 1 */
  const [type, setType] = useState("");
  const [studentDate, setStudentDate] = useState(defaultDate || todayISO());
  const [studentRows, setStudentRows] = useState([]);
  const [studentLoading, setStudentLoading] = useState(false);

  /* tab 2 */
  const [registerDate, setRegisterDate] = useState("");
  const [registerLoading, setRegisterLoading] = useState(false);

  /* tab 3 */
  const [summaryDate, setSummaryDate] = useState(defaultDate || todayISO());
  const [summaryFilter, setSummaryFilter] = useState("all");

  const streamOk = !showStream || !!stream;

  /* ---------- tab 1 ---------- */
  const studentFilters = { classNo, stream: showStream ? stream : undefined, section, type, date: studentDate };
  const canGetStudent = !!classNo && streamOk && !!section && !!type && !!studentDate && !studentLoading;
  const handleGetStudent = async () => {
    if (!canGetStudent) return;
    setStudentLoading(true);
    try {
      const result = await onGetStudent?.(studentFilters);
      setStudentRows(Array.isArray(result) ? result : []);
    } finally {
      setStudentLoading(false);
    }
  };
  const handlePrintStudent = () => {
    if (!studentRows.length) return;
    if (onPrintStudent) onPrintStudent(studentRows, studentFilters);
    else window.print();
  };

  /* ---------- tab 2 ---------- */
  const registerFilters = { classNo, stream: showStream ? stream : undefined, section, date: registerDate };
  const canGetRegister = !!classNo && streamOk && !!section && !!registerDate && !registerLoading;
  const handleGetRegister = async () => {
    if (!canGetRegister) return;
    setRegisterLoading(true);
    try {
      await onGetRegister?.(registerFilters);
    } finally {
      setRegisterLoading(false);
    }
  };
  const handlePrintRegister = () => {
    if (onPrintRegister) onPrintRegister(registerFilters);
    else window.print();
  };

  /* ---------- tab 3 ---------- */
  const changeSummaryDate = (v) => {
    setSummaryDate(v);
    onSummaryChange?.({ date: v, filter: summaryFilter });
  };
  const changeSummaryFilter = (v) => {
    setSummaryFilter(v);
    onSummaryChange?.({ date: summaryDate, filter: v });
  };
  const handlePrintSummary = () => {
    if (onPrintSummary) onPrintSummary();
    else window.print();
  };

  const totals = useMemo(() => {
    const t = { present: 0, absent: 0, halfDay: 0, leave: 0, notMarked: 0 };
    summaryGroups.forEach((g) =>
      g.sections.forEach((s) => {
        t.present += Number(s.present) || 0;
        t.absent += Number(s.absent) || 0;
        t.halfDay += Number(s.halfDay) || 0;
        t.leave += Number(s.leave) || 0;
        t.notMarked += Number(s.notMarked) || 0;
      })
    );
    return t;
  }, [summaryGroups]);

  const headers = [
    "CLASS",
    ...(showStream ? ["STREAM"] : []),
    "SECTION",
    "TOTAL STUDENT",
    "MOBILE NO.",
    "PRESENT",
    "ABSENT",
    "HALF DAY",
    "LEAVE",
    "NOT MARKED",
    "ACTION",
  ];

  return (
    <div className={`attendance-report ${className}`}>
      {/* ---------- Tabs ---------- */}
      <div className="ar-tabs" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={activeTab === t.key}
            className={`ar-tab ${activeTab === t.key ? "ar-tab--active" : ""}`}
            onClick={() => setActiveTab(t.key)}
          >
            <span className="ar-tab__icon"><BoardIcon /></span>
            <span className="ar-tab__text">{t.label}</span>
          </button>
        ))}
      </div>

      {/* ---------- Student attendance ---------- */}
      {activeTab === "student" && (
        <div className="ar-body">
          <div className="ar-filters">
            <SelectField id="ar-s-class" label="Select Class" required value={classNo} options={classOptions} onChange={setClassNo} />
            {showStream && (
              <SelectField id="ar-s-stream" label="Select Stream" required value={stream} options={streamOptions} onChange={setStream} />
            )}
            <SelectField id="ar-s-section" label="Select Section" required value={section} options={sectionOptions} onChange={setSection} />
            <SelectField id="ar-s-type" label="Select Type" required value={type} options={typeOptions} onChange={setType} />
            <InputField id="ar-s-date" label="Date" required value={studentDate} onChange={setStudentDate} />
            <button type="button" className="ar-btn ar-btn--primary" onClick={handleGetStudent} disabled={!canGetStudent}>
              Get
            </button>
            <button type="button" className="ar-btn ar-btn--print" onClick={handlePrintStudent} disabled={!studentRows.length}>
              Print
            </button>
          </div>
        </div>
      )}

      {/* ---------- Attendance register ---------- */}
      {activeTab === "register" && (
        <div className="ar-body">
          <div className="ar-filters">
            <SelectField id="ar-r-class" label="Select Class" required value={classNo} options={classOptions} onChange={setClassNo} />
            {showStream && (
              <SelectField id="ar-r-stream" label="Select Stream" required value={stream} options={streamOptions} onChange={setStream} />
            )}
            <SelectField id="ar-r-section" label="Select Section" required value={section} options={sectionOptions} onChange={setSection} />
            <InputField id="ar-r-date" label="Date" required value={registerDate} onChange={setRegisterDate} />
            <button type="button" className="ar-btn ar-btn--primary" onClick={handleGetRegister} disabled={!canGetRegister}>
              Get
            </button>
            <button type="button" className="ar-btn ar-btn--print" onClick={handlePrintRegister}>
              Print Attendance
            </button>
          </div>
        </div>
      )}

      {/* ---------- Attendance summary ---------- */}
      {activeTab === "summary" && (
        <div className="ar-body">
          <div className="ar-toolbar">
            {/* date | status select | eye  -> one line */}
            <div className="ar-toolbar__left">
              <input
                type="date"
                className="ar-date"
                value={summaryDate}
                onChange={(e) => changeSummaryDate(e.target.value)}
                aria-label="Summary date"
              />
              <SelectField
                id="ar-summary-filter"
                value={summaryFilter}
                options={summaryFilterOptions}
                onChange={changeSummaryFilter}
                placeholder="All"
                className="ar-field--filter"
              />
              {/* no logic here – connect onViewSummary when needed */}
              <button
                type="button"
                className="ar-icon-btn ar-eye"
                onClick={() => onViewSummary?.({ date: summaryDate, filter: summaryFilter })}
                aria-label="View"
                title="View"
              >
                <EyeIcon size={18} />
              </button>
            </div>

            {/* print | cross -> far right */}
            <div className="ar-toolbar__right">
              <button type="button" className="ar-print" onClick={handlePrintSummary} aria-label="Print" title="Print">
                <PrintIcon />
              </button>
              {/* no logic here – connect onCloseSummary when needed */}
              <button
                type="button"
                className="ar-icon-btn ar-close"
                onClick={() => onCloseSummary?.()}
                aria-label="Close"
                title="Close"
              >
                <CrossCircleIcon />
              </button>
            </div>
          </div>

          <div className="ar-card">
            <div className="ar-table-wrap">
              <table className="ar-table">
                <thead className="ar-thead">
                  <tr>
                    {headers.map((h) => (
                      <th key={h} className="ar-th">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="ar-tbody">
                  {summaryGroups.map((g) =>
                    g.sections.map((s, i) => (
                      <tr
                        key={`${g.classNo}-${s.section}-${i}`}
                        className={`ar-tr ${showStream ? "ar-tr--stream" : ""}`}
                        data-class={g.classNo}
                      >
                        {i === 0 && (
                          <td className="ar-td ar-td--class" rowSpan={g.sections.length}>
                            {g.classNo}
                          </td>
                        )}
                        {showStream && <td className="ar-td ar-td--strong" data-label="Stream">{s.stream}</td>}
                        <td className="ar-td ar-td--strong" data-label="Section">{s.section}</td>
                        <td className="ar-td ar-td--total" data-label="Total Student">{s.total}</td>
                        <td className="ar-td ar-td--mobile" data-label="Mobile No.">{s.mobile}</td>
                        <td className="ar-td ar-td--center" data-label="Present"><span className="ar-badge ar-badge--present">{s.present}</span></td>
                        <td className="ar-td ar-td--center" data-label="Absent"><span className="ar-badge ar-badge--absent">{s.absent}</span></td>
                        <td className="ar-td ar-td--center" data-label="Half Day"><span className="ar-badge ar-badge--half">{s.halfDay}</span></td>
                        <td className="ar-td ar-td--center" data-label="Leave"><span className="ar-badge ar-badge--leave">{s.leave}</span></td>
                        <td className="ar-td ar-td--center ar-td--wide" data-label="Not Marked"><span className="ar-badge ar-badge--none">{s.notMarked}</span></td>
                        <td className="ar-td ar-td--center ar-td--action" data-label="Action">
                          <button
                            type="button"
                            className="ar-action"
                            aria-label="View"
                            title="View"
                            onClick={() => onView?.(g.classNo, s)}
                          >
                            <EyeIcon />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
                <tfoot className="ar-tfoot">
                  <tr className="ar-total">
                    <td className="ar-tf ar-tf--label" colSpan={showStream ? 4 : 3}>TOTAL</td>
                    <td className="ar-tf ar-tf--center ar-tf--hide-sm">-</td>
                    <td className="ar-tf ar-tf--center" data-label="Present">{totals.present}</td>
                    <td className="ar-tf ar-tf--center" data-label="Absent">{totals.absent}</td>
                    <td className="ar-tf ar-tf--center" data-label="Half Day">{totals.halfDay}</td>
                    <td className="ar-tf ar-tf--center" data-label="Leave">{totals.leave}</td>
                    <td className="ar-tf ar-tf--center ar-tf--wide" data-label="Not Marked">{totals.notMarked}</td>
                    <td className="ar-tf ar-tf--hide-sm" />
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AttendanceReport;