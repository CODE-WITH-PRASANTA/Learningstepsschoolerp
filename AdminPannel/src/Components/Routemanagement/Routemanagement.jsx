
import React, { useMemo, useState } from "react";
import {
  Plus,
  Printer,
  FileSpreadsheet,
  Search,
  X,
  Pencil,
  Trash2,
  Route,
  ChevronDown,
  Bus,
  MapPin,
  Clock,
  AlertTriangle,
  ListChecks,
} from "lucide-react";
import "./RouteManagement.css";

const initialRoutes = [
  {
    id: 1,
    routeName: "jaipur",
    vehicle: "12345656",
    shift: "",
    stations: [],
  },
  {
    id: 2,
    routeName: "TEST ROUTE",
    vehicle: "12345656",
    shift: "mmm",
    stations: [],
  },
  {
    id: 3,
    routeName: "Patan",
    vehicle: "TEMPO",
    shift: "mmm",
    stations: ["vidhyadhr nagr"],
  },
];

const defaultForm = {
  routeName: "",
  vehicle: "",
  shift: "",
};

export default function RouteManagement({
  initialData,
  vehicles = ["12345656", "TEMPO", "1234"],
  shifts = ["mmm", "Morning", "Evening"],
  onCreate,
  onUpdate,
  onDelete,
}) {
  const [routes, setRoutes] = useState(initialData || initialRoutes);
  const [search, setSearch] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(defaultForm);
  const [deleteItem, setDeleteItem] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const filteredRoutes = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return routes;

    return routes.filter((route) =>
      [
        route.routeName,
        route.vehicle,
        route.shift,
        ...(route.stations || []),
      ]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [routes, search]);

  const openAddDrawer = () => {
    setEditingId(null);
    setForm(defaultForm);
    setError("");
    setDrawerOpen(true);
  };

  const openEditDrawer = (route) => {
    setEditingId(route.id);
    setForm({
      routeName: route.routeName || "",
      vehicle: route.vehicle || "",
      shift: route.shift || "",
    });
    setError("");
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    if (saving) return;
    setDrawerOpen(false);
    setEditingId(null);
    setForm(defaultForm);
    setError("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.routeName.trim()) {
      setError("Please enter route name.");
      return;
    }

    if (!form.vehicle) {
      setError("Please select vehicle.");
      return;
    }

    if (!form.shift) {
      setError("Please select shift.");
      return;
    }

    setSaving(true);

    const payload = {
      ...form,
      routeName: form.routeName.trim(),
    };

    try {
      if (editingId !== null) {
        const existing = routes.find((item) => item.id === editingId);
        const updated = { ...existing, ...payload };

        if (onUpdate) {
          await onUpdate(editingId, payload);
        }

        setRoutes((prev) =>
          prev.map((item) =>
            item.id === editingId ? updated : item
          )
        );
      } else {
        const newRoute = {
          id: Date.now(),
          ...payload,
          stations: [],
        };

        if (onCreate) {
          const response = await onCreate(payload);
          if (response?.id) newRoute.id = response.id;
        }

        setRoutes((prev) => [...prev, newRoute]);
      }

      setDrawerOpen(false);
      setEditingId(null);
      setForm(defaultForm);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteItem) return;

    try {
      if (onDelete) {
        await onDelete(deleteItem.id);
      }

      setRoutes((prev) =>
        prev.filter((item) => item.id !== deleteItem.id)
      );

      setDeleteItem(null);
    } catch (err) {
      setError(err.message || "Unable to delete route.");
      setDeleteItem(null);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExcel = () => {
    const headers = [
      "S. NO.",
      "ROUTE",
      "VEHICLE",
      "SHIFT NAME",
      "STATIONS",
    ];

    const rows = routes.map((route, index) => [
      index + 1,
      route.routeName,
      route.vehicle,
      route.shift,
      (route.stations || []).join(", ") || "No Stations Assigned",
    ]);

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csv = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "RouteManagement.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="rm-page">

      {/* TOP TOOLBAR */}
      <div className="rm-toolbar">
        <div className="rm-heading">
          <div className="rm-heading-icon">
            <Route size={22} />
          </div>

          <div>
            <h2>Routes</h2>
            <p>Manage your school transport routes</p>
          </div>
        </div>

        <div className="rm-toolbar-actions">
          <button
            type="button"
            className="rm-original-btn rm-print-btn"
            onClick={handlePrint}
          >
            <Printer size={16} />
            Print
          </button>

          <button
            type="button"
            className="rm-original-btn rm-excel-btn"
            onClick={handleExcel}
          >
            <FileSpreadsheet size={16} />
            Excel
          </button>

          <button
            type="button"
            className="rm-original-btn rm-add-btn"
            onClick={openAddDrawer}
          >
            <Plus size={17} />
            Add Route
          </button>
        </div>
      </div>

      {error && !drawerOpen && (
        <div className="rm-error-banner">{error}</div>
      )}

      {/* SEARCH */}
      <div className="rm-search-row">
        <div className="rm-search-box">
          <Search size={17} />

          <input
            type="text"
            placeholder="Search route, vehicle, shift..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className="rm-record-count">
          Total Routes: <strong>{filteredRoutes.length}</strong>
        </div>
      </div>

      {/* ROUTE TABLE */}
      <div className="rm-table-card">
        <div className="rm-table-scroll">
          <table className="rm-table">
            <thead>
              <tr>
                <th className="rm-sno">S. NO.</th>
                <th>ROUTE</th>
                <th>VEHICLE</th>
                <th>SHIFT NAME</th>
                <th>STATIONS</th>
                <th className="rm-action-heading">ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredRoutes.length > 0 ? (
                filteredRoutes.map((route, index) => (
                  <tr key={route.id}>
                    <td data-label="S. NO.">
                      {index + 1}
                    </td>

                    <td data-label="ROUTE">
                      <span className="rm-route-name">
                        {route.routeName}
                      </span>
                    </td>

                    <td data-label="VEHICLE">
                      {route.vehicle || "—"}
                    </td>

                    <td data-label="SHIFT NAME">
                      {route.shift || "—"}
                    </td>

                    <td data-label="STATIONS">
                      {route.stations?.length > 0 ? (
                        <div className="rm-stations">
                          {route.stations.map((station, i) => (
                            <span key={i}>
                              <MapPin size={12} />
                              {station}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="rm-no-stations">
                          No Stations Assigned
                        </span>
                      )}
                    </td>

                    <td data-label="ACTION">
                      <div className="rm-action-buttons">

                        {/* EDIT - ORIGINAL STYLE */}
                        <button
                          type="button"
                          className="rm-edit-btn"
                          title="Edit Route"
                          onClick={() => openEditDrawer(route)}
                        >
                          <Pencil size={16} />
                        </button>

                        {/* DELETE - SAME RED BUTTON AS PREVIOUS COMPONENTS */}
                        <button
                          type="button"
                          className="rm-delete-btn"
                          title="Delete Route"
                          onClick={() => setDeleteItem(route)}
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="rm-empty">
                    <div className="rm-empty-content">
                      <ListChecks size={34} />
                      <strong>No Routes Found</strong>
                      <span>
                        Try another search or add a new route.
                      </span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* RIGHT SIDE ADD / EDIT DRAWER */}
      {drawerOpen && (
        <div
          className="rm-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeDrawer();
          }}
        >
          <aside className="rm-drawer">

            <div className="rm-drawer-header">
              <div>
                <h3>
                  {editingId !== null
                    ? "Edit Route"
                    : "Add New Route"}
                </h3>
              </div>

              <button
                type="button"
                className="rm-close-btn"
                onClick={closeDrawer}
                aria-label="Close"
              >
                <X size={21} />
              </button>
            </div>

            <form
              className="rm-drawer-form"
              onSubmit={handleSubmit}
            >
              <div className="rm-form-fields">

                {error && (
                  <div className="rm-form-error">
                    {error}
                  </div>
                )}

                <div className="rm-field">
                  <label>
                    Route Name <span>*</span>
                  </label>

                  <input
                    type="text"
                    name="routeName"
                    placeholder="Enter Route Name"
                    value={form.routeName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="rm-field">
                  <label>
                    Vehicle <span>*</span>
                  </label>

                  <div className="rm-select-wrap">
                    <select
                      name="vehicle"
                      value={form.vehicle}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Vehicle</option>

                      {vehicles.map((vehicle, index) => (
                        <option key={index} value={vehicle}>
                          {vehicle}
                        </option>
                      ))}
                    </select>

                    <ChevronDown size={17} />
                  </div>
                </div>

                <div className="rm-field">
                  <label>
                    Select Shift <span>*</span>
                  </label>

                  <div className="rm-select-wrap">
                    <select
                      name="shift"
                      value={form.shift}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Shift</option>

                      {shifts.map((shift, index) => (
                        <option key={index} value={shift}>
                          {shift}
                        </option>
                      ))}
                    </select>

                    <ChevronDown size={17} />
                  </div>
                </div>

              </div>

              <div className="rm-drawer-footer">
                <button
                  type="button"
                  className="rm-cancel-btn"
                  onClick={closeDrawer}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rm-submit-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId !== null
                      ? "Update"
                      : "Add"}
                </button>
              </div>
            </form>
          </aside>
        </div>
      )}

      {/* DELETE CONFIRMATION */}
      {deleteItem && (
        <div
          className="rm-delete-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setDeleteItem(null);
            }
          }}
        >
          <div className="rm-delete-modal">

            <button
              type="button"
              className="rm-modal-close"
              onClick={() => setDeleteItem(null)}
              aria-label="Close"
            >
              <X size={18} />
            </button>

            <div className="rm-delete-icon">
              <AlertTriangle size={30} />
            </div>

            <h3>Delete Route?</h3>

            <p>
              Are you sure you want to delete{" "}
              <strong>{deleteItem.routeName}</strong>?
              This action cannot be undone.
            </p>

            <div className="rm-modal-actions">
              <button
                type="button"
                className="rm-cancel-btn"
                onClick={() => setDeleteItem(null)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="rm-confirm-delete"
                onClick={confirmDelete}
              >
                <Trash2 size={15} />
                Yes, Delete
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
