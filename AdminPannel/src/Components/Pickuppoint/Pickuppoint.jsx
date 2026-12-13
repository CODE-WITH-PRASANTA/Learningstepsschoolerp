
import React, { useMemo, useState } from "react";
import "./Pickuppoint.css";

const initialStations = [
  {
    id: 1,
    name: "vidhyadhr nagr",
    schedules: [
      {
        id: 101,
        shift: "mmm",
        pickupTime: "10:53",
        dropTime: "14:57",
      },
      {
        id: 102,
        shift: "mmm",
        pickupTime: "19:18",
        dropTime: "13:18",
      },
      {
        id: 103,
        shift: "mmm",
        pickupTime: "20:18",
        dropTime: "13:24",
      },
    ],
  },
];

const createSchedule = () => ({
  id: Date.now() + Math.random(),
  shift: "",
  pickupTime: "",
  dropTime: "",
});

const formatTime = (time) => {
  if (!time) return "--";

  const [hours, minutes] = time.split(":");
  const hour = Number(hours);
  const suffix = hour >= 12 ? "PM" : "AM";
  const formattedHour = hour % 12 || 12;

  return `${String(formattedHour).padStart(2, "0")}:${minutes} ${suffix}`;
};

const Pickuppoint = () => {
  const [stations, setStations] = useState(initialStations);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [stationName, setStationName] = useState("");
  const [schedules, setSchedules] = useState([]);

  const [deleteId, setDeleteId] = useState(null);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [notice, setNotice] = useState("");

  const filteredStations = useMemo(() => {
    return stations.filter((station) =>
      station.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [stations, search]);

  const openAddDrawer = () => {
    setEditingId(null);
    setStationName("");
    setSchedules([createSchedule()]);
    setError("");
    setDrawerOpen(true);
  };

  const openEditDrawer = (station) => {
    setEditingId(station.id);
    setStationName(station.name);
    setSchedules(
      station.schedules.map((schedule) => ({ ...schedule }))
    );
    setError("");
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setEditingId(null);
    setError("");
  };

  const updateSchedule = (id, field, value) => {
    setSchedules((previous) =>
      previous.map((schedule) =>
        schedule.id === id
          ? { ...schedule, [field]: value }
          : schedule
      )
    );
  };

  const addSchedule = () => {
    setSchedules((previous) => [
      ...previous,
      createSchedule(),
    ]);
    setError("");
  };

  const removeSchedule = (id) => {
    if (schedules.length === 1) {
      setError("At least one schedule is required.");
      return;
    }

    setSchedules((previous) =>
      previous.filter((schedule) => schedule.id !== id)
    );
    setError("");
  };

  const handleSave = (event) => {
    event.preventDefault();

    if (!stationName.trim()) {
      setError("Please enter station name.");
      return;
    }

    if (schedules.length === 0) {
      setError("Please add at least one schedule.");
      return;
    }

    const invalidSchedule = schedules.some(
      (schedule) =>
        !schedule.shift ||
        !schedule.pickupTime ||
        !schedule.dropTime
    );

    if (invalidSchedule) {
      setError("Please complete all schedule fields.");
      return;
    }

    const updatedStation = {
      id: editingId || Date.now(),
      name: stationName.trim(),
      schedules: schedules.map((schedule) => ({
        ...schedule,
      })),
    };

    if (editingId) {
      setStations((previous) =>
        previous.map((station) =>
          station.id === editingId
            ? updatedStation
            : station
        )
      );
      setNotice("Station updated successfully.");
    } else {
      setStations((previous) => [
        ...previous,
        updatedStation,
      ]);
      setNotice("New station added successfully.");
    }

    closeDrawer();

    setTimeout(() => setNotice(""), 3000);
  };

  const confirmDelete = () => {
    setStations((previous) =>
      previous.filter((station) => station.id !== deleteId)
    );

    setDeleteId(null);
    setNotice("Station deleted successfully.");

    setTimeout(() => setNotice(""), 3000);
  };

  // EXPORT TO EXCEL-COMPATIBLE CSV
  const exportExcel = () => {
    if (!stations.length) {
      setNotice("No stations available to export.");
      setTimeout(() => setNotice(""), 3000);
      return;
    }

    const rows = [
      [
        "Station Name",
        "Shift",
        "Pickup Time",
        "Drop-off Time",
      ],
    ];

    stations.forEach((station) => {
      station.schedules.forEach((schedule) => {
        rows.push([
          station.name,
          schedule.shift,
          formatTime(schedule.pickupTime),
          formatTime(schedule.dropTime),
        ]);
      });
    });

    const csv = rows
      .map((row) =>
        row
          .map((value) =>
            `"${String(value).replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(
      ["\uFEFF" + csv],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Pickup-Points.xlsx.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  // PRINT
  const printStations = () => {
    window.print();
  };

  const selectedStation = stations.find(
    (station) => station.id === deleteId
  );

  return (
    <div className="pp-page">

      {/* HEADER */}
      <div className="pp-header">
        <div className="pp-heading">
          <h2>Pickup Points</h2>
          <p>Manage your school pickup stations and schedules.</p>
        </div>

        <div className="pp-header-actions">

          <button
            type="button"
            className="pp-action-btn pp-print-btn"
            onClick={printStations}
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M7 14h10v7H7z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Print
          </button>

          <button
            type="button"
            className="pp-action-btn pp-excel-btn"
            onClick={exportExcel}
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="M13 3v7h7M8 13l5 5m0-5-5 5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Excel
          </button>

          <button
            type="button"
            className="pp-action-btn pp-add-btn"
            onClick={openAddDrawer}
          >
            <span>+</span> Add Station
          </button>

        </div>
      </div>

      {/* SEARCH BAR */}
      <div className="pp-toolbar">
        <div className="pp-search-box">
          <svg viewBox="0 0 24 24" fill="none">
            <circle
              cx="11"
              cy="11"
              r="7"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="m16 16 4 4"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>

          <input
            type="search"
            placeholder="Search pickup station..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="pp-total">
          Total Stations: <strong>{stations.length}</strong>
        </div>
      </div>

      {/* NOTIFICATION */}
      {notice && (
        <div className="pp-notice">
          <span>✓</span> {notice}
          <button onClick={() => setNotice("")}>×</button>
        </div>
      )}

      {/* STATION CARDS */}
      <div className="pp-station-grid">
        {filteredStations.map((station, index) => (
          <div className="pp-station-card" key={station.id}>

            <h3>
              {index + 1}. {station.name}
            </h3>

            <div className="pp-schedule-list">
              {station.schedules.map((schedule) => (
                <div
                  className="pp-schedule-line"
                  key={schedule.id}
                >
                  <strong>{schedule.shift}:</strong>
                  <span>
                    {formatTime(schedule.pickupTime)}
                    {" - "}
                    {formatTime(schedule.dropTime)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pp-card-actions">

              <button
                type="button"
                className="pp-edit-icon"
                title="Edit station"
                aria-label={`Edit ${station.name}`}
                onClick={() => openEditDrawer(station)}
              >
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L9 17l-4 1 1-4z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <button
                type="button"
                className="pp-delete-icon"
                title="Delete station"
                aria-label={`Delete ${station.name}`}
                onClick={() => setDeleteId(station.id)}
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
          </div>
        ))}

        {filteredStations.length === 0 && (
          <div className="pp-empty">
            <div className="pp-empty-icon">⌕</div>
            <h3>No pickup stations found</h3>
            <p>
              {search
                ? "Try searching with another station name."
                : "Click Add Station to create your first pickup station."}
            </p>

            {!search && (
              <button onClick={openAddDrawer}>
                + Add Station
              </button>
            )}
          </div>
        )}
      </div>

      {/* DRAWER OVERLAY */}
      {drawerOpen && (
        <div
          className="pp-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeDrawer();
          }}
        >
          <aside className="pp-drawer">

            <div className="pp-drawer-header">
              <h2>
                {editingId ? "Edit Station" : "Add New Station"}
              </h2>

              <button
                type="button"
                className="pp-close-btn"
                onClick={closeDrawer}
                aria-label="Close drawer"
              >
                ×
              </button>
            </div>

            <form
              className="pp-drawer-form"
              onSubmit={handleSave}
            >

              <div className="pp-drawer-content">

                {/* STATION NAME */}
                <div className="pp-field">
                  <label htmlFor="pp-station-name">
                    Station <span>*</span>
                  </label>

                  <input
                    id="pp-station-name"
                    type="text"
                    placeholder="Enter station name"
                    value={stationName}
                    onChange={(e) => {
                      setStationName(e.target.value);
                      setError("");
                    }}
                    autoFocus
                  />
                </div>

                {/* SCHEDULES */}
                {schedules.map((schedule, index) => (
                  <div
                    className="pp-schedule-form"
                    key={schedule.id}
                  >

                    <div className="pp-schedule-form-top">
                      <span>Schedule {index + 1}</span>

                      <button
                        type="button"
                        className="pp-remove-btn"
                        onClick={() => removeSchedule(schedule.id)}
                      >
                        Remove
                      </button>
                    </div>

                    {/* SHIFT */}
                    <div className="pp-field pp-shift-field">
                      <select
                        value={schedule.shift}
                        onChange={(e) =>
                          updateSchedule(
                            schedule.id,
                            "shift",
                            e.target.value
                          )
                        }
                        aria-label="Select shift"
                      >
                        <option value="">Select Shift *</option>
                        <option value="Morning">Morning</option>
                        <option value="Afternoon">Afternoon</option>
                        <option value="Evening">Evening</option>
                        <option value="Night">Night</option>
                      </select>
                    </div>

                    {/* PICKUP TIME */}
                    <div className="pp-field pp-time-field">
                      <input
                        type="time"
                        value={schedule.pickupTime}
                        onChange={(e) =>
                          updateSchedule(
                            schedule.id,
                            "pickupTime",
                            e.target.value
                          )
                        }
                        aria-label="Pickup time"
                        required
                      />
                      {!schedule.pickupTime && (
                        <span className="pp-time-placeholder">
                          Pickup Time <b>*</b>
                        </span>
                      )}
                    </div>

                    {/* DROP TIME */}
                    <div className="pp-field pp-time-field">
                      <input
                        type="time"
                        value={schedule.dropTime}
                        onChange={(e) =>
                          updateSchedule(
                            schedule.id,
                            "dropTime",
                            e.target.value
                          )
                        }
                        aria-label="Drop-off time"
                        required
                      />
                      {!schedule.dropTime && (
                        <span className="pp-time-placeholder">
                          Drop-off Time <b>*</b>
                        </span>
                      )}
                    </div>

                  </div>
                ))}

                {/* ADD SCHEDULE */}
                <button
                  type="button"
                  className="pp-add-schedule"
                  onClick={addSchedule}
                >
                  + Add Schedule
                </button>

                {error && (
                  <div className="pp-form-error">
                    <span>!</span> {error}
                  </div>
                )}

              </div>

              {/* DRAWER FOOTER */}
              <div className="pp-drawer-footer">
                <button
                  type="button"
                  className="pp-cancel-btn"
                  onClick={closeDrawer}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="pp-save-btn"
                >
                  {editingId ? "Update" : "Add"}
                </button>
              </div>

            </form>
          </aside>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteId !== null && (
        <div
          className="pp-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setDeleteId(null);
            }
          }}
        >
          <div className="pp-delete-modal">

            <div className="pp-delete-modal-icon">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <h3>Delete Pickup Station?</h3>

            <p>
              Are you sure you want to delete{" "}
              <strong>{selectedStation?.name}</strong>?
              All its associated schedules will also be removed.
              This action cannot be undone.
            </p>

            <div className="pp-modal-actions">
              <button
                type="button"
                className="pp-modal-cancel"
                onClick={() => setDeleteId(null)}
              >
                No, Keep It
              </button>

              <button
                type="button"
                className="pp-modal-delete"
                onClick={confirmDelete}
              >
                Yes, Delete
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Pickuppoint;
