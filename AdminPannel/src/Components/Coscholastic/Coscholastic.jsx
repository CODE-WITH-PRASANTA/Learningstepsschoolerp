
import React, { useMemo, useState } from "react";
import {
  BookOpen,
  GraduationCap,
  Users,
  Plus,
  Search,
  ClipboardList,
  Layers,
  X,
  Trash2,
  CheckCircle2,
  RefreshCw,
  FileText,
} from "lucide-react";
import "./Coscholastic.css";

const CLASS_OPTIONS = Array.from({ length: 12 }, (_, i) => String(i + 1));
const SECTION_OPTIONS = ["All", "A", "B", "C", "D"];
const STREAM_OPTIONS = ["All", "Primary", "Secondary"];
const GROUP_OPTIONS = ["01", "TERM-1", "TERM-2"];

const initialMasters = [];
const initialAreas = [];

export default function Coscholastic() {
  const [activeTab, setActiveTab] = useState("master");
  const [masters, setMasters] = useState(initialMasters);
  const [areas, setAreas] = useState(initialAreas);
  const [students, setStudents] = useState([]);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const [filters, setFilters] = useState({
    classId: "",
    streamId: "All",
    sectionId: "All",
    examId: "01",
  });

  const [masterForm, setMasterForm] = useState({
    name: "",
    description: "",
  });

  const [areaForm, setAreaForm] = useState({
    name: "",
    description: "",
  });

  const [showMasterModal, setShowMasterModal] = useState(false);
  const [showAreaModal, setShowAreaModal] = useState(false);

  const filteredStudents = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return students;

    return students.filter((student) =>
      `${student.name || ""} ${student.admissionNo || ""}`
        .toLowerCase()
        .includes(term)
    );
  }, [students, search]);

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const addMaster = (event) => {
    event.preventDefault();

    if (!masterForm.name.trim()) {
      setMessage("Please enter a scholastic master name.");
      return;
    }

    setMasters((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: masterForm.name.trim(),
        description: masterForm.description.trim(),
      },
    ]);

    setMasterForm({ name: "", description: "" });
    setShowMasterModal(false);
    setMessage("Scholastic master added successfully.");
  };

  const addArea = (event) => {
    event.preventDefault();

    if (!areaForm.name.trim()) {
      setMessage("Please enter a co-scholastic area name.");
      return;
    }

    setAreas((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: areaForm.name.trim(),
        description: areaForm.description.trim(),
      },
    ]);

    setAreaForm({ name: "", description: "" });
    setShowAreaModal(false);
    setMessage("Co-scholastic area added successfully.");
  };

  const deleteMaster = (id) => {
    setMasters((prev) => prev.filter((item) => item.id !== id));
  };

  const deleteArea = (id) => {
    setAreas((prev) => prev.filter((item) => item.id !== id));
  };

  const getStudents = () => {
    setStudents([]);
    setSelectedStudents([]);
    setMessage("Result not found.");
  };

  const toggleStudent = (id) => {
    setSelectedStudents((prev) =>
      prev.includes(id)
        ? prev.filter((studentId) => studentId !== id)
        : [...prev, id]
    );
  };

  const toggleAllStudents = () => {
    if (selectedStudents.length === filteredStudents.length) {
      setSelectedStudents([]);
    } else {
      setSelectedStudents(filteredStudents.map((student) => student.id));
    }
  };

  const assignStudents = () => {
    if (!areas.length) {
      setMessage("Please add a co-scholastic area first.");
      return;
    }

    if (!selectedStudents.length) {
      setMessage("Please select students first.");
      return;
    }

    setMessage("Assignment is ready. Connect the backend to save this data.");
  };

  const tabs = [
    { id: "master", label: "Scholastic Master", icon: BookOpen },
    { id: "areas", label: "Co-Scholastic Areas", icon: Layers },
    { id: "assign", label: "Assign to Students", icon: Users },
  ];

  return (
    <div className="cs-page">
      <div className="cs-page-header">
        <div>
          <span className="cs-eyebrow">ACADEMIC MANAGEMENT</span>
          <h1>Co-Scholastic Management</h1>
          <p>
            Manage scholastic masters, co-scholastic areas and student
            assignments.
          </p>
        </div>

        <div className="cs-header-icon">
          <GraduationCap size={27} />
        </div>
      </div>

      <div className="cs-tabs">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            type="button"
            key={id}
            className={`cs-tab ${activeTab === id ? "active" : ""}`}
            onClick={() => {
              setActiveTab(id);
              setMessage("");
            }}
          >
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {message && (
        <div className="cs-message">
          <span>{message}</span>
          <button
            type="button"
            onClick={() => setMessage("")}
            aria-label="Close message"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {activeTab === "master" && (
        <section className="cs-tab-content">
          <div className="cs-action-bar">
            <div>
              <h2>Scholastic Master</h2>
              <p>Create and manage scholastic master records.</p>
            </div>

            <button
              className="cs-primary-btn"
              type="button"
              onClick={() => setShowMasterModal(true)}
            >
              <Plus size={18} /> Add Master
            </button>
          </div>

          {masters.length === 0 ? (
            <div className="cs-empty">
              <div className="cs-empty-icon">
                <BookOpen size={30} />
              </div>
              <h3>No scholastic master found</h3>
              <p>Add a master to display records here.</p>
              <button
                className="cs-primary-btn"
                onClick={() => setShowMasterModal(true)}
              >
                <Plus size={17} /> Add Master
              </button>
            </div>
          ) : (
            <div className="cs-record-grid">
              {masters.map((item) => (
                <article className="cs-record-card" key={item.id}>
                  <div className="cs-record-icon">
                    <BookOpen size={21} />
                  </div>

                  <div className="cs-record-info">
                    <h3>{item.name}</h3>
                    <p>{item.description || "No description added"}</p>
                  </div>

                  <button
                    className="cs-icon-btn danger"
                    onClick={() => deleteMaster(item.id)}
                    aria-label="Delete master"
                  >
                    <Trash2 size={17} />
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {activeTab === "areas" && (
        <section className="cs-tab-content">
          <div className="cs-action-bar">
            <div>
              <h2>Co-Scholastic Areas</h2>
              <p>Create and manage co-scholastic activity areas.</p>
            </div>

            <button
              className="cs-primary-btn"
              type="button"
              onClick={() => setShowAreaModal(true)}
            >
              <Plus size={18} /> Add Area
            </button>
          </div>

          {areas.length === 0 ? (
            <div className="cs-empty">
              <div className="cs-empty-icon">
                <Layers size={30} />
              </div>
              <h3>No co-scholastic areas found</h3>
              <p>Add an area to display records here.</p>
              <button
                className="cs-primary-btn"
                onClick={() => setShowAreaModal(true)}
              >
                <Plus size={17} /> Add Area
              </button>
            </div>
          ) : (
            <div className="cs-record-grid">
              {areas.map((item) => (
                <article className="cs-record-card" key={item.id}>
                  <div className="cs-record-icon">
                    <Layers size={21} />
                  </div>

                  <div className="cs-record-info">
                    <h3>{item.name}</h3>
                    <p>{item.description || "No description added"}</p>
                  </div>

                  <button
                    className="cs-icon-btn danger"
                    onClick={() => deleteArea(item.id)}
                    aria-label="Delete area"
                  >
                    <Trash2 size={17} />
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {activeTab === "assign" && (
        <section className="cs-tab-content">
          <div className="cs-section-heading">
            <div>
              <h2>Assign to Students</h2>
              <p>
                Choose class details and find students for assignment.
              </p>
            </div>
          </div>

          <div className="cs-filter-card">
            <div className="cs-filter-title">
              <ClipboardList size={19} />
              <h3>Student Filters</h3>
            </div>

            <div className="cs-filter-grid">
              <div className="cs-field">
                <label htmlFor="cs-class">Class</label>
                <select
                  id="cs-class"
                  value={filters.classId}
                  onChange={(e) => updateFilter("classId", e.target.value)}
                >
                  <option value="">Select Class</option>
                  {CLASS_OPTIONS.map((item) => (
                    <option key={item} value={item}>
                      Class {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="cs-field">
                <label htmlFor="cs-stream">Stream</label>
                <select
                  id="cs-stream"
                  value={filters.streamId}
                  onChange={(e) => updateFilter("streamId", e.target.value)}
                >
                  {STREAM_OPTIONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="cs-field">
                <label htmlFor="cs-section">Section</label>
                <select
                  id="cs-section"
                  value={filters.sectionId}
                  onChange={(e) => updateFilter("sectionId", e.target.value)}
                >
                  {SECTION_OPTIONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="cs-field">
                <label htmlFor="cs-exam">Marksheet Group</label>
                <select
                  id="cs-exam"
                  value={filters.examId}
                  onChange={(e) => updateFilter("examId", e.target.value)}
                >
                  {GROUP_OPTIONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="cs-field cs-get-field">
                <label>&nbsp;</label>
                <button
                  className="cs-get-btn"
                  type="button"
                  onClick={getStudents}
                >
                  <Search size={17} /> Get Students
                </button>
              </div>
            </div>
          </div>

          <div className="cs-student-results">
            <div className="cs-student-toolbar">
              <div>
                <h3>Student List</h3>
                <p>{selectedStudents.length} students selected</p>
              </div>

              <div className="cs-toolbar-actions">
                <div className="cs-search-box">
                  <Search size={17} />
                  <input
                    type="search"
                    placeholder="Search students..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <button
                  className="cs-secondary-btn"
                  type="button"
                  onClick={getStudents}
                >
                  <RefreshCw size={16} /> Refresh
                </button>
              </div>
            </div>

            {filteredStudents.length === 0 ? (
              <div className="cs-empty cs-empty-small">
                <div className="cs-empty-icon">
                  <Users size={27} />
                </div>
                <h3>Result not found</h3>
                <p>No student records are available.</p>
              </div>
            ) : (
              <div className="cs-table-wrapper">
                <table className="cs-student-table">
                  <thead>
                    <tr>
                      <th>
                        <input
                          type="checkbox"
                          checked={
                            filteredStudents.length > 0 &&
                            filteredStudents.every((student) =>
                              selectedStudents.includes(student.id)
                            )
                          }
                          onChange={toggleAllStudents}
                          aria-label="Select all students"
                        />
                      </th>
                      <th>Sl. No.</th>
                      <th>Student Name</th>
                      <th>Admission No.</th>
                      <th>Class</th>
                      <th>Section</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredStudents.map((student, index) => (
                      <tr key={student.id}>
                        <td>
                          <input
                            type="checkbox"
                            checked={selectedStudents.includes(student.id)}
                            onChange={() => toggleStudent(student.id)}
                          />
                        </td>
                        <td>{index + 1}</td>
                        <td>{student.name}</td>
                        <td>{student.admissionNo}</td>
                        <td>{student.className}</td>
                        <td>{student.section}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="cs-assign-controls">
            <div className="cs-assign-note">
              <FileText size={18} />
              <span>
                Select students and assign the available co-scholastic areas.
              </span>
            </div>

            <button
              className="cs-primary-btn"
              type="button"
              onClick={assignStudents}
            >
              <CheckCircle2 size={18} /> Assign Selected Students
            </button>
          </div>
        </section>
      )}

      {showMasterModal && (
        <div
          className="cs-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowMasterModal(false);
            }
          }}
        >
          <div className="cs-modal">
            <div className="cs-modal-header">
              <div>
                <h2>Add Scholastic Master</h2>
                <p>Create a new master record.</p>
              </div>

              <button
                type="button"
                className="cs-modal-close"
                onClick={() => setShowMasterModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={addMaster}>
              <div className="cs-modal-body">
                <div className="cs-field">
                  <label>Master Name *</label>
                  <input
                    autoFocus
                    value={masterForm.name}
                    onChange={(e) =>
                      setMasterForm({ ...masterForm, name: e.target.value })
                    }
                    placeholder="Enter master name"
                    required
                  />
                </div>

                <div className="cs-field">
                  <label>Description</label>
                  <textarea
                    value={masterForm.description}
                    onChange={(e) =>
                      setMasterForm({
                        ...masterForm,
                        description: e.target.value,
                      })
                    }
                    placeholder="Enter description"
                    rows={3}
                  />
                </div>
              </div>

              <div className="cs-modal-footer">
                <button
                  type="button"
                  className="cs-cancel-btn"
                  onClick={() => setShowMasterModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="cs-primary-btn">
                  <Plus size={17} /> Save Master
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAreaModal && (
        <div
          className="cs-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowAreaModal(false);
            }
          }}
        >
          <div className="cs-modal">
            <div className="cs-modal-header">
              <div>
                <h2>Add Co-Scholastic Area</h2>
                <p>Create a new co-scholastic area.</p>
              </div>

              <button
                type="button"
                className="cs-modal-close"
                onClick={() => setShowAreaModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={addArea}>
              <div className="cs-modal-body">
                <div className="cs-field">
                  <label>Area Name *</label>
                  <input
                    autoFocus
                    value={areaForm.name}
                    onChange={(e) =>
                      setAreaForm({ ...areaForm, name: e.target.value })
                    }
                    placeholder="Enter area name"
                    required
                  />
                </div>

                <div className="cs-field">
                  <label>Description</label>
                  <textarea
                    value={areaForm.description}
                    onChange={(e) =>
                      setAreaForm({
                        ...areaForm,
                        description: e.target.value,
                      })
                    }
                    placeholder="Enter description"
                    rows={3}
                  />
                </div>
              </div>

              <div className="cs-modal-footer">
                <button
                  type="button"
                  className="cs-cancel-btn"
                  onClick={() => setShowAreaModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="cs-primary-btn">
                  <Plus size={17} /> Save Area
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
