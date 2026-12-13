
import React, { useMemo, useState } from "react";
import "./Publishmarkshit.css";

const CLASS_OPTIONS = Array.from({ length: 12 }, (_, i) => ({
  value: String(i + 1),
  label: `${i + 1}${["th", "st", "nd", "rd"][i < 3 ? (i === 0 ? 1 : i === 1 ? 2 : 3) : 0] || "th"} Class`,
}));

// Keep these mappings configurable according to your school's setup.
const STREAMS_BY_CLASS = {
  1: ["Common", "Primary"],
  2: ["Common", "Primary"],
  3: ["Common", "Primary"],
  4: ["Common", "Primary"],
  5: ["Common", "Primary"],
  6: ["General"],
  7: ["General"],
  8: ["General"],
  9: ["General"],
  10: ["General"],
  11: ["Science", "Commerce", "Arts"],
  12: ["Science", "Commerce", "Arts"],
};

const EXAM_OPTIONS = [
  "YEARLY",
  "PT-1",
  "NB-1",
  "SE-1",
  "T-1",
  "PT-2",
  "NB-2",
  "SE-2",
  "T-2",
];

const INITIAL_MARKSHEETS = [
  {
    id: 1,
    title: "01",
    class: "1",
    stream: "Common",
    exams: [],
    webPublished: true,
    appPublished: false,
    publishDate: "",
    reopeningDate: "",
    resultDate: "",
  },
  {
    id: 2,
    title: "TERM- 1",
    class: "4",
    stream: "Primary",
    exams: ["PT-1", "NB-1", "SE-1", "T-1"],
    webPublished: true,
    appPublished: true,
    publishDate: "",
    reopeningDate: "",
    resultDate: "",
  },
  {
    id: 3,
    title: "TERM- 2",
    class: "4",
    stream: "Primary",
    exams: ["PT-2", "NB-2", "SE-2", "T-2"],
    webPublished: false,
    appPublished: false,
    publishDate: "",
    reopeningDate: "",
    resultDate: "",
  },
];

const EMPTY_FORM = {
  stream: "",
  publishDate: "2026-12-08",
  reopeningDate: "",
  resultDate: "",
  exams: [],
  webPublished: false,
  appPublished: false,
};

function getOrdinal(value) {
  const n = Number(value);
  if (n >= 11 && n <= 13) return `${n}th`;
  return `${n}${n % 10 === 1 ? "st" : n % 10 === 2 ? "nd" : n % 10 === 3 ? "rd" : "th"}`;
}

function formatDate(value) {
  if (!value) return "-";
  const [year, month, day] = value.split("-");
  return `${day}/${month}/${year}`;
}

export default function Publishmarkshit() {
  const [marksheets, setMarksheets] = useState(INITIAL_MARKSHEETS);

  const [selectedClass, setSelectedClass] = useState("5");
  const [selectedStream, setSelectedStream] = useState("");

  const [appliedClass, setAppliedClass] = useState("5");
  const [appliedStream, setAppliedStream] = useState("");

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState("");
  const [search, setSearch] = useState("");

  const availableStreams = STREAMS_BY_CLASS[selectedClass] || [];

  const filteredMarksheets = useMemo(() => {
    return marksheets.filter((item) => {
      const classMatch = !appliedClass || item.class === appliedClass;
      const streamMatch = !appliedStream || item.stream === appliedStream;

      const searchMatch =
        !search ||
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.stream.toLowerCase().includes(search.toLowerCase());

      return classMatch && streamMatch && searchMatch;
    });
  }, [marksheets, appliedClass, appliedStream, search]);

  const updateForm = (field, value) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    setFormError("");
  };

  const openCreateDrawer = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      publishDate: new Date().toISOString().slice(0, 10),
    });
    setFormError("");
    setDrawerOpen(true);
  };

  const openEditDrawer = (item) => {
    setEditingId(item.id);
    setForm({
      stream: item.stream,
      publishDate: item.publishDate || "",
      reopeningDate: item.reopeningDate || "",
      resultDate: item.resultDate || "",
      exams: [...item.exams],
      webPublished: item.webPublished,
      appPublished: item.appPublished,
    });
    setFormError("");
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setFormError("");
  };

  const toggleExam = (exam) => {
    setForm((previous) => ({
      ...previous,
      exams: previous.exams.includes(exam)
        ? previous.exams.filter((item) => item !== exam)
        : [...previous.exams, exam],
    }));
  };

  const handleSave = (event) => {
    event.preventDefault();

    if (!form.stream) {
      setFormError("Please select a stream.");
      return;
    }

    if (!form.publishDate) {
      setFormError("Please select a publish date.");
      return;
    }

    if (form.exams.length === 0) {
      setFormError("Please select at least one exam.");
      return;
    }

    if (!form.webPublished && !form.appPublished) {
      setFormError("Please publish on Web or App.");
      return;
    }

    const classNumber = editingId
      ? marksheets.find((item) => item.id === editingId)?.class
      : appliedClass || selectedClass;

    if (!classNumber) {
      setFormError("Please select a class.");
      return;
    }

    const existing = marksheets.find(
      (item) =>
        item.id !== editingId &&
        item.class === classNumber &&
        item.stream === form.stream &&
        item.exams.join(",") === [...form.exams].sort().join(",")
    );

    if (existing) {
      setFormError("A marksheet with this class, stream and exams already exists.");
      return;
    }

    if (editingId) {
      setMarksheets((previous) =>
        previous.map((item) =>
          item.id === editingId
            ? {
                ...item,
                ...form,
                exams: [...form.exams],
              }
            : item
        )
      );
    } else {
      const newMarksheet = {
        id: Date.now(),
        title: `MARKSHEET-${String(marksheets.length + 1).padStart(2, "0")}`,
        class: classNumber,
        ...form,
        exams: [...form.exams],
      };

      setMarksheets((previous) => [newMarksheet, ...previous]);
    }

    setAppliedClass(classNumber);
    setAppliedStream(form.stream);
    setSelectedClass(classNumber);
    setSelectedStream(form.stream);
    closeDrawer();
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this marksheet?"
    );

    if (!confirmed) return;

    setMarksheets((previous) => previous.filter((item) => item.id !== id));
  };

  const handleGet = () => {
    setAppliedClass(selectedClass);
    setAppliedStream(selectedStream);
  };

  const handleStreamChange = (value) => {
    setSelectedStream(value);
  };

  const handleClassChange = (value) => {
    setSelectedClass(value);
    setSelectedStream("");
  };

  const togglePublish = (id, field) => {
    setMarksheets((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, [field]: !item[field] }
          : item
      )
    );
  };

  const getTitle = (item) => {
    if (item.title.startsWith("MARKSHEET")) return item.title;
    return item.title;
  };

  return (
    <div className="publishMarksheet">

      {/* TOP FILTER SECTION */}
      <div className="pm-topbar">

        <div className="pm-filter-group">
          <div className="pm-field">
            <label>
              Class <span>*</span>
            </label>

            <select
              value={selectedClass}
              onChange={(e) => handleClassChange(e.target.value)}
            >
              <option value="">Select Class</option>
              {CLASS_OPTIONS.map((item) => (
                <option key={item.value} value={item.value}>
                  {getOrdinal(item.value)}
                </option>
              ))}
            </select>
          </div>

          <div className="pm-field">
            <label>
              Stream <span>*</span>
            </label>

            <select
              value={selectedStream}
              onChange={(e) => handleStreamChange(e.target.value)}
              disabled={!selectedClass || availableStreams.length === 0}
            >
              <option value="">Select Stream</option>
              {availableStreams.map((stream) => (
                <option key={stream} value={stream}>
                  {stream}
                </option>
              ))}
            </select>
          </div>

          <button className="pm-get-btn" onClick={handleGet}>
            Get
          </button>
        </div>

        <button
          className="pm-create-btn"
          onClick={openCreateDrawer}
        >
          <span>+</span>
          Create Marksheet
        </button>

      </div>

      {/* MAIN TABLE */}
      <div className="pm-content">

        <div className="pm-table-toolbar">
          <div>
            <h3>Publish Marksheet</h3>
            <p>Manage and publish student marksheets</p>
          </div>

          <div className="pm-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search marksheets..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="pm-table-wrapper">
          <table className="pm-table">
            <thead>
              <tr>
                <th>S.NO.</th>
                <th>MARKSHEET TITLE</th>
                <th>CLASS</th>
                <th>STREAM</th>
                <th>EXAM NAME(S)</th>
                <th>PUBLISH STATUS (WEB)</th>
                <th>PUBLISH STATUS (APP)</th>
                <th>PUBLISH DATE</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredMarksheets.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td className="pm-title-cell">{getTitle(item)}</td>
                  <td>{getOrdinal(item.class)}</td>
                  <td>{item.stream}</td>
                  <td>
                    {item.exams.length
                      ? item.exams.join(", ")
                      : "-"}
                  </td>

                  <td>
                    <span
                      className={`pm-status ${
                        item.webPublished ? "published" : "not-published"
                      }`}
                    >
                      {item.webPublished ? "Published" : "Not Published"}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`pm-status ${
                        item.appPublished ? "published" : "not-published"
                      }`}
                    >
                      {item.appPublished ? "Published" : "Not Published"}
                    </span>
                  </td>

                  <td>{formatDate(item.publishDate)}</td>

                  <td>
                    <div className="pm-actions">
                      <button
                        className="pm-edit-btn"
                        title="Edit marksheet"
                        onClick={() => openEditDrawer(item)}
                      >
                        <svg viewBox="0 0 24 24" fill="none">
                          <path
                            d="M12 20H21"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                          <path
                            d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>

                      <button
                        className="pm-delete-btn"
                        title="Delete marksheet"
                        onClick={() => handleDelete(item.id)}
                      >
                        <svg viewBox="0 0 24 24" fill="none">
                          <path
                            d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredMarksheets.length === 0 && (
                <tr>
                  <td colSpan="9">
                    <div className="pm-empty">
                      <div className="pm-empty-icon">▤</div>
                      <h3>No marksheets found</h3>
                      <p>
                        No marksheet records match your selected class,
                        stream or search.
                      </p>
                      <button onClick={openCreateDrawer}>
                        + Create Marksheet
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="pm-table-footer">
          <span>
            Showing {filteredMarksheets.length} of {marksheets.length} records
          </span>
        </div>
      </div>

      {/* BACKGROUND OVERLAY */}
      <div
        className={`pm-overlay ${drawerOpen ? "show" : ""}`}
        onClick={closeDrawer}
        aria-hidden={!drawerOpen}
      />

      {/* RIGHT SIDE DRAWER */}
      <aside
        className={`pm-drawer ${drawerOpen ? "open" : ""}`}
        aria-hidden={!drawerOpen}
      >
        <div className="pm-drawer-header">
          <h2>
            {editingId ? "Edit Marksheet" : "Create Marksheet"}
          </h2>

          <button
            className="pm-close-btn"
            onClick={closeDrawer}
            aria-label="Close drawer"
            type="button"
          >
            ×
          </button>
        </div>

        <form className="pm-drawer-body" onSubmit={handleSave}>

          <div className="pm-form-field">
            <label>
              Select Stream <span>*</span>
            </label>

            <select
              value={form.stream}
              onChange={(e) => updateForm("stream", e.target.value)}
              required
            >
              <option value="">Select Stream</option>

              {(STREAMS_BY_CLASS[
                editingId
                  ? marksheets.find((item) => item.id === editingId)?.class
                  : appliedClass || selectedClass
              ] || []).map((stream) => (
                <option key={stream} value={stream}>
                  {stream}
                </option>
              ))}
            </select>
          </div>

          <div className="pm-form-field">
            <label>
              Publish Date <span>*</span>
            </label>
            <input
              type="date"
              value={form.publishDate}
              onChange={(e) => updateForm("publishDate", e.target.value)}
              required
            />
          </div>

          <div className="pm-form-field">
            <label>School Reopening Date</label>
            <input
              type="date"
              value={form.reopeningDate}
              onChange={(e) => updateForm("reopeningDate", e.target.value)}
            />
          </div>

          <div className="pm-form-field">
            <label>Result Declared Date</label>
            <input
              type="date"
              value={form.resultDate}
              onChange={(e) => updateForm("resultDate", e.target.value)}
            />
          </div>

          {/* EXAM SELECTION */}
          <div className="pm-exam-section">
            <div className="pm-section-heading">
              <h3>Select Exams</h3>
              <span>{form.exams.length} selected</span>
            </div>

            <div className="pm-exam-list">
              {EXAM_OPTIONS.map((exam) => (
                <label className="pm-exam-item" key={exam}>
                  <input
                    type="checkbox"
                    checked={form.exams.includes(exam)}
                    onChange={() => toggleExam(exam)}
                  />
                  <span className="pm-custom-check" />
                  <span>{exam}</span>
                </label>
              ))}
            </div>

            <div className="pm-exam-actions">
              <button
                type="button"
                onClick={() =>
                  updateForm("exams", [...EXAM_OPTIONS])
                }
              >
                Select All
              </button>
              <button
                type="button"
                onClick={() => updateForm("exams", [])}
              >
                Clear All
              </button>
            </div>
          </div>

          {/* PUBLISH OPTIONS */}
          <div className="pm-publish-section">
            <h3>Publish Marksheet</h3>

            <div className="pm-publish-cards">

              <div className="pm-publish-card">
                <div className="pm-publish-card-title">
                  <span className="pm-platform-icon">▣</span>
                  <span>App</span>
                </div>

                <div className="pm-publish-controls">
                  <button
                    type="button"
                    className={`pm-publish-option ${
                      form.appPublished ? "active" : ""
                    }`}
                    onClick={() => updateForm("appPublished", true)}
                  >
                    <span>↑</span> Publish
                  </button>

                  <button
                    type="button"
                    className={`pm-unpublish-option ${
                      !form.appPublished ? "active" : ""
                    }`}
                    onClick={() => updateForm("appPublished", false)}
                  >
                    <span>⊘</span> Unpublish
                  </button>
                </div>

                <small className={form.appPublished ? "pm-green" : "pm-red"}>
                  {form.appPublished ? "Ready to publish" : "Not published"}
                </small>
              </div>

              <div className="pm-publish-card">
                <div className="pm-publish-card-title">
                  <span className="pm-platform-icon">◎</span>
                  <span>Web</span>
                </div>

                <div className="pm-publish-controls">
                  <button
                    type="button"
                    className={`pm-publish-option ${
                      form.webPublished ? "active" : ""
                    }`}
                    onClick={() => updateForm("webPublished", true)}
                  >
                    <span>↑</span> Publish
                  </button>

                  <button
                    type="button"
                    className={`pm-unpublish-option ${
                      !form.webPublished ? "active" : ""
                    }`}
                    onClick={() => updateForm("webPublished", false)}
                  >
                    <span>⊘</span> Unpublish
                  </button>
                </div>

                <small className={form.webPublished ? "pm-green" : "pm-red"}>
                  {form.webPublished ? "Ready to publish" : "Not published"}
                </small>
              </div>

            </div>

            <p className="pm-publish-note">
              {form.appPublished || form.webPublished
                ? "Selected publishing channels will be updated when you save."
                : "Marksheet will not be published."}
            </p>
          </div>

          {formError && (
            <div className="pm-form-error" role="alert">
              <span>!</span> {formError}
            </div>
          )}

          <div className="pm-drawer-footer">
            <button
              type="button"
              className="pm-cancel-btn"
              onClick={closeDrawer}
            >
              Cancel
            </button>

            <button type="submit" className="pm-add-btn">
              {editingId ? "Update" : "Add"}
            </button>
          </div>

        </form>
      </aside>
    </div>
  );
}
