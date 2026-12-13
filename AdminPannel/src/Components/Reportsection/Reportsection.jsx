
import React, { useEffect, useMemo, useState } from "react";
import "./Reportsection.css";

const API_BASE_URL = "";

const emptyFilters = {
  classId: "",
  streamId: "",
  sectionId: "",
  examId: "",
  subjectIds: [],
};

const DEFAULT_CLASSES = Array.from({ length: 12 }, (_, i) => ({
  id: String(i + 1),
  name: `Class ${i + 1}`,
}));

const DEFAULT_STREAMS = [
  { id: "primary", name: "Primary" },
  { id: "secondary", name: "Secondary" },
];

const DEFAULT_SECTIONS = ["A", "B", "C", "D"].map((item) => ({
  id: item,
  name: `Section ${item}`,
}));

const DEFAULT_EXAMS = [
  "Yearly",
  "PT-1",
  "NB-1",
  "SE-1",
  "T-1",
  "PT-2",
  "NB-2",
  "SE-2",
].map((item) => ({
  id: item,
  name: item,
}));

const DEFAULT_SUBJECTS = {
  primary: [
    "English",
    "Odia",
    "Mathematics",
    "EVS",
    "Hindi",
    "Computer",
    "General Knowledge",
  ],
  secondary: [
    "English",
    "Odia",
    "Mathematics",
    "Science",
    "Social Science",
    "Hindi",
    "Computer",
    "Sanskrit",
  ],
};

const getId = (item) =>
  String(item?.id ?? item?._id ?? item?.value ?? item?.code ?? "");

const getName = (item) =>
  String(
    item?.name ??
      item?.title ??
      item?.label ??
      item?.subjectName ??
      ""
  );

const normalizeList = (items) => {
  if (!Array.isArray(items)) return [];

  return items
    .map((item) =>
      typeof item === "string"
        ? { id: item, name: item }
        : { ...item, id: getId(item), name: getName(item) }
    )
    .filter((item) => item.id && item.name);
};

const matchesParent = (item, parentId, keys) => {
  if (!parentId) return true;

  const parentValue = keys
    .map((key) => item?.[key])
    .find(
      (value) =>
        value !== undefined &&
        value !== null &&
        value !== ""
    );

  if (parentValue === undefined) return true;

  const value =
    typeof parentValue === "object"
      ? getId(parentValue)
      : String(parentValue);

  return String(value) === String(parentId);
};

export default function Reportsection({
  apiBaseUrl = API_BASE_URL,
  onFetchReport,
  onDownloadExcel,
}) {
  const [page, setPage] = useState("home");
  const [reportType, setReportType] = useState("single");

  const [filters, setFilters] = useState(emptyFilters);

  const [options, setOptions] = useState({
    classes: DEFAULT_CLASSES,
    streams: DEFAULT_STREAMS,
    sections: DEFAULT_SECTIONS,
    exams: DEFAULT_EXAMS,
    subjects: [],
  });

  const [rows, setRows] = useState([]);
  const [loadingOptions, setLoadingOptions] = useState(false);
  const [loadingReport, setLoadingReport] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [subjectSearch, setSubjectSearch] = useState("");

  useEffect(() => {
    let active = true;

    const loadFilters = async () => {
      setLoadingOptions(true);

      try {
        const response = await fetch(
          `${apiBaseUrl}/api/reports/filters`
        );

        if (!response.ok) {
          throw new Error("Using default dropdown options.");
        }

        const responseData = await response.json();
        const data =
          responseData.filters ??
          responseData.data ??
          responseData;

        if (!active) return;

        setOptions({
          classes:
            normalizeList(data.classes).length > 0
              ? normalizeList(data.classes)
              : DEFAULT_CLASSES,

          streams:
            normalizeList(data.streams).length > 0
              ? normalizeList(data.streams)
              : DEFAULT_STREAMS,

          sections:
            normalizeList(data.sections).length > 0
              ? normalizeList(data.sections)
              : DEFAULT_SECTIONS,

          exams:
            normalizeList(data.exams).length > 0
              ? normalizeList(data.exams)
              : DEFAULT_EXAMS,

          subjects: normalizeList(data.subjects),
        });
      } catch (err) {
        if (active) {
          setOptions((previous) => ({
            ...previous,
            classes: previous.classes.length
              ? previous.classes
              : DEFAULT_CLASSES,
            streams: previous.streams.length
              ? previous.streams
              : DEFAULT_STREAMS,
            sections: previous.sections.length
              ? previous.sections
              : DEFAULT_SECTIONS,
            exams: previous.exams.length
              ? previous.exams
              : DEFAULT_EXAMS,
          }));
        }
      } finally {
        if (active) setLoadingOptions(false);
      }
    };

    loadFilters();

    return () => {
      active = false;
    };
  }, [apiBaseUrl]);

  const streams = useMemo(
    () =>
      options.streams.filter((item) =>
        matchesParent(item, filters.classId, [
          "classId",
          "class_id",
          "class",
        ])
      ),
    [options.streams, filters.classId]
  );

  const sections = useMemo(
    () =>
      options.sections.filter(
        (item) =>
          matchesParent(item, filters.classId, [
            "classId",
            "class_id",
            "class",
          ]) &&
          matchesParent(item, filters.streamId, [
            "streamId",
            "stream_id",
            "stream",
          ])
      ),
    [
      options.sections,
      filters.classId,
      filters.streamId,
    ]
  );

  const exams = useMemo(
    () =>
      options.exams.filter(
        (item) =>
          matchesParent(item, filters.classId, [
            "classId",
            "class_id",
            "class",
          ]) &&
          matchesParent(item, filters.streamId, [
            "streamId",
            "stream_id",
            "stream",
          ]) &&
          matchesParent(item, filters.sectionId, [
            "sectionId",
            "section_id",
            "section",
          ])
      ),
    [
      options.exams,
      filters.classId,
      filters.streamId,
      filters.sectionId,
    ]
  );

  const subjects = useMemo(() => {
    const apiSubjects = options.subjects.filter(
      (item) =>
        matchesParent(item, filters.classId, [
          "classId",
          "class_id",
          "class",
        ]) &&
        matchesParent(item, filters.streamId, [
          "streamId",
          "stream_id",
          "stream",
        ]) &&
        matchesParent(item, filters.sectionId, [
          "sectionId",
          "section_id",
          "section",
        ])
    );

    if (apiSubjects.length > 0) return apiSubjects;

    if (!filters.streamId) return [];

    return (DEFAULT_SUBJECTS[filters.streamId] || []).map(
      (subject) => ({
        id: subject.toLowerCase().replace(/\s+/g, "-"),
        name: subject,
      })
    );
  }, [
    options.subjects,
    filters.classId,
    filters.streamId,
    filters.sectionId,
  ]);

  const visibleSubjects = subjects.filter((subject) =>
    subject.name
      .toLowerCase()
      .includes(subjectSearch.toLowerCase())
  );

  const updateFilter = (name, value) => {
    setFilters((previous) => {
      const next = { ...previous, [name]: value };

      if (name === "classId") {
        next.streamId = "";
        next.sectionId = "";
        next.examId = "";
        next.subjectIds = [];
      }

      if (name === "streamId") {
        next.sectionId = "";
        next.examId = "";
        next.subjectIds = [];
      }

      if (name === "sectionId") {
        next.examId = "";
        next.subjectIds = [];
      }

      if (name === "examId") {
        next.subjectIds = [];
      }

      return next;
    });

    setError("");
    setSuccess(false);
  };

  const toggleSubject = (subjectId) => {
    setFilters((previous) => ({
      ...previous,
      subjectIds: previous.subjectIds.includes(subjectId)
        ? previous.subjectIds.filter((id) => id !== subjectId)
        : [...previous.subjectIds, subjectId],
    }));
  };

  const selectAllSubjects = () => {
    setFilters((previous) => ({
      ...previous,
      subjectIds:
        previous.subjectIds.length === subjects.length
          ? []
          : subjects.map((subject) => subject.id),
    }));
  };

  const resetFilters = () => {
    setFilters(emptyFilters);
    setRows([]);
    setError("");
    setSuccess(false);
    setSubjectSearch("");
  };

  const openReport = (type) => {
    setReportType(type);
    resetFilters();
    setPage("filters");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess(false);
    setRows([]);

    if (
      !filters.classId ||
      !filters.streamId ||
      !filters.sectionId ||
      !filters.examId ||
      filters.subjectIds.length === 0
    ) {
      setError(
        "Please select Class, Stream, Section, Exam and at least one Subject."
      );
      return;
    }

    const payload = {
      ...filters,
      reportType,
    };

    setLoadingReport(true);

    try {
      let result;

      if (onFetchReport) {
        result = await onFetchReport(payload);
      } else {
        const response = await fetch(
          `${apiBaseUrl}/api/reports/exam`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
          }
        );

        if (!response.ok) {
          throw new Error(
            `Report request failed (${response.status}).`
          );
        }

        result = await response.json();
      }

      const reportRows = Array.isArray(result)
        ? result
        : result?.rows ?? result?.data ?? [];

      if (!Array.isArray(reportRows)) {
        throw new Error(
          "The report API returned an invalid response."
        );
      }

      setRows(reportRows);
      setSuccess(true);
    } catch (err) {
      setError(err.message || "Unable to generate report.");
    } finally {
      setLoadingReport(false);
    }
  };

  const downloadCSV = () => {
    if (!rows.length) return;

    if (onDownloadExcel) {
      onDownloadExcel(rows, filters);
      return;
    }

    const columns = [
      ...new Set(rows.flatMap((row) => Object.keys(row))),
    ];

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csv = [
      columns.map(escapeCSV).join(","),
      ...rows.map((row) =>
        columns
          .map((column) => escapeCSV(row[column]))
          .join(",")
      ),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "exam-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <main className="report-page">
      <header className="report-header">
        <div>
          <span className="report-eyebrow">
            ACADEMIC MANAGEMENT
          </span>
          <h1>Reports</h1>
          <p>
            Generate and manage student examination reports.
          </p>
        </div>

        {page === "filters" && (
          <button
            type="button"
            className="report-back-button"
            onClick={() => {
              setPage("home");
              resetFilters();
            }}
          >
            <span aria-hidden="true">←</span>
            Back to Reports
          </button>
        )}
      </header>

      {page === "home" ? (
        <section className="report-home">
          <div className="report-section-heading">
            <div>
              <h2>Select Report Type</h2>
              <p>
                Choose the type of examination report you want
                to generate.
              </p>
            </div>
          </div>

          <div className="report-type-grid">
            <button
              type="button"
              className="report-type-card report-card-single"
              onClick={() => openReport("single")}
            >
              <span className="report-card-icon">📄</span>

              <span className="report-card-content">
                <strong>
                  Single Test / Exam Report
                </strong>

                <small>
                  View student performance for one examination.
                </small>

                <span className="report-card-action">
                  Generate report <span>→</span>
                </span>
              </span>
            </button>

            <button
              type="button"
              className="report-type-card report-card-multiple"
              onClick={() => openReport("multiple")}
            >
              <span className="report-card-icon">📊</span>

              <span className="report-card-content">
                <strong>
                  Multiple Test / Exam Report
                </strong>

                <small>
                  View student performance using the selected
                  report type.
                </small>

                <span className="report-card-action">
                  Generate report <span>→</span>
                </span>
              </span>
            </button>
          </div>
        </section>
      ) : (
        <section className="report-workspace">
          <div className="report-workspace-title">
            <div>
              <span className="report-eyebrow">
                REPORT CONFIGURATION
              </span>

              <h2>
                {reportType === "single"
                  ? "Single Test / Exam Report"
                  : "Multiple Test / Exam Report"}
              </h2>

              <p>
                Select the academic details below to generate
                your report.
              </p>
            </div>

            <span className="report-type-tag">
              {reportType === "single"
                ? "Single Report"
                : "Multiple Report"}
            </span>
          </div>

          {loadingOptions && (
            <div className="report-info-message">
              Loading dropdown options...
            </div>
          )}

          {error && (
            <div className="report-error-message">
              {error}
            </div>
          )}

          <form
            className="report-filter-form"
            onSubmit={handleSubmit}
          >
            <div className="report-form-grid">
              <div className="report-field">
                <label htmlFor="report-class">
                  Class <span>*</span>
                </label>

                <select
                  id="report-class"
                  value={filters.classId}
                  onChange={(e) =>
                    updateFilter("classId", e.target.value)
                  }
                  required
                >
                  <option value="">Select Class</option>

                  {options.classes.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="report-field">
                <label htmlFor="report-stream">
                  Stream <span>*</span>
                </label>

                <select
                  id="report-stream"
                  value={filters.streamId}
                  onChange={(e) =>
                    updateFilter("streamId", e.target.value)
                  }
                  required
                >
                  <option value="">Select Stream</option>

                  {streams.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="report-field">
                <label htmlFor="report-section">
                  Section <span>*</span>
                </label>

                <select
                  id="report-section"
                  value={filters.sectionId}
                  onChange={(e) =>
                    updateFilter("sectionId", e.target.value)
                  }
                  required
                >
                  <option value="">Select Section</option>

                  {sections.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="report-field">
                <label htmlFor="report-exam">
                  Exam <span>*</span>
                </label>

                <select
                  id="report-exam"
                  value={filters.examId}
                  onChange={(e) =>
                    updateFilter("examId", e.target.value)
                  }
                  required
                >
                  <option value="">Select Exam</option>

                  {exams.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="report-subject-area">
              <div className="report-subject-heading">
                <label>
                  Subjects <span>*</span>
                </label>

                <div className="report-subject-heading-actions">
                  <small>
                    {filters.subjectIds.length} selected
                  </small>

                  <button
                    type="button"
                    className="report-select-all"
                    onClick={selectAllSubjects}
                    disabled={subjects.length === 0}
                  >
                    {filters.subjectIds.length === subjects.length &&
                    subjects.length > 0
                      ? "Deselect All"
                      : "Select All"}
                  </button>
                </div>
              </div>

              <input
                type="search"
                className="report-subject-search"
                placeholder="Search subjects..."
                value={subjectSearch}
                onChange={(e) =>
                  setSubjectSearch(e.target.value)
                }
              />

              {visibleSubjects.length > 0 ? (
                <div className="report-subject-list">
                  {visibleSubjects.map((subject) => (
                    <label
                      className="report-subject-option"
                      key={subject.id}
                    >
                      <input
                        type="checkbox"
                        checked={filters.subjectIds.includes(
                          subject.id
                        )}
                        onChange={() =>
                          toggleSubject(subject.id)
                        }
                      />

                      <span>{subject.name}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <p className="report-empty-subjects">
                  {!filters.streamId
                    ? "Select a stream to view subjects."
                    : subjects.length === 0
                      ? "No subjects available for the selected class and section."
                      : "No subjects match your search."}
                </p>
              )}
            </div>

            <div className="report-form-actions">
              <button
                type="button"
                className="report-reset-button"
                onClick={resetFilters}
              >
                Reset
              </button>

              <button
                type="submit"
                className="report-generate-button"
                disabled={loadingReport || loadingOptions}
              >
                {loadingReport
                  ? "Generating..."
                  : "Generate Report"}

                {!loadingReport && <span>→</span>}
              </button>
            </div>
          </form>

          {success && (
            <section className="report-results">
              <div className="report-results-heading">
                <div>
                  <h3>Report Results</h3>
                  <p>{rows.length} record(s) found</p>
                </div>

                {rows.length > 0 && (
                  <button
                    type="button"
                    className="report-download-button"
                    onClick={downloadCSV}
                  >
                    ↓ Export CSV
                  </button>
                )}
              </div>

              {rows.length === 0 ? (
                <div className="report-no-results">
                  No records found for the selected filters.
                </div>
              ) : (
                <div className="report-table-wrap">
                  <table className="report-table">
                    <thead>
                      <tr>
                        {Object.keys(rows[0]).map((key) => (
                          <th key={key}>
                            {key.replace(/([A-Z])/g, " $1")}
                          </th>
                        ))}
                      </tr>
                    </thead>

                    <tbody>
                      {rows.map((row, index) => (
                        <tr key={row.id ?? row._id ?? index}>
                          {Object.keys(rows[0]).map((key) => (
                            <td key={key}>
                              {String(row[key] ?? "-")}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}
        </section>
      )}
    </main>
  );
}
