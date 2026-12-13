
import React, { useMemo, useState } from "react";
import "./Routeanalysis.css";

const initialRoutes = [
  {
    id: 1,
    routeName: "Bhubaneswar Central Route",
    routeCode: "RT-001",
    startPoint: "School Campus",
    endPoint: "Patia Square",
    via: "Vani Vihar, Jaydev Vihar",
    distance: 12.5,
    duration: 32,
    stops: 5,
    students: 42,
    vehicle: "OD02 AB 1234",
    driver: "Ramesh Kumar",
    fuel: 1.25,
    status: "Active",
  },
  {
    id: 2,
    routeName: "Patia Express Route",
    routeCode: "RT-002",
    startPoint: "School Campus",
    endPoint: "Patia Square",
    via: "KIIT Square",
    distance: 9.8,
    duration: 24,
    stops: 3,
    students: 35,
    vehicle: "OD02 CD 5678",
    driver: "Suresh Nayak",
    fuel: 0.98,
    status: "Active",
  },
  {
    id: 3,
    routeName: "Khandagiri Route",
    routeCode: "RT-003",
    startPoint: "School Campus",
    endPoint: "Khandagiri",
    via: "CRP Square, Fire Station",
    distance: 16.4,
    duration: 41,
    stops: 7,
    students: 51,
    vehicle: "OD02 EF 9012",
    driver: "Manoj Sahoo",
    fuel: 1.64,
    status: "Active",
  },
  {
    id: 4,
    routeName: "Chandrasekharpur Route",
    routeCode: "RT-004",
    startPoint: "School Campus",
    endPoint: "Chandrasekharpur",
    via: "Damana, Sailashree Vihar",
    distance: 11.2,
    duration: 29,
    stops: 4,
    students: 38,
    vehicle: "OD02 GH 3456",
    driver: "Prakash Das",
    fuel: 1.12,
    status: "Active",
  },
  {
    id: 5,
    routeName: "Old Town Route",
    routeCode: "RT-005",
    startPoint: "School Campus",
    endPoint: "Old Town",
    via: "Rasulgarh, Kalpana Square",
    distance: 18.6,
    duration: 48,
    stops: 8,
    students: 46,
    vehicle: "OD02 IJ 7890",
    driver: "Bikash Rout",
    fuel: 1.86,
    status: "Inactive",
  },
];

const emptyForm = {
  routeName: "",
  routeCode: "",
  startPoint: "School Campus",
  endPoint: "",
  via: "",
  distance: "",
  duration: "",
  stops: "",
  students: "",
  vehicle: "",
  driver: "",
  fuel: "",
  status: "Active",
};

const formatDistance = (value) => `${Number(value).toFixed(1)} km`;

const formatDuration = (minutes) => {
  const hrs = Math.floor(Number(minutes) / 60);
  const mins = Number(minutes) % 60;
  return hrs ? `${hrs} hr ${mins} min` : `${mins} min`;
};

function Routeanalysis() {
  const [routes, setRoutes] = useState(initialRoutes);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("distance");
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [notice, setNotice] = useState("");

  const shortestRoute = useMemo(() => {
    if (!routes.length) return null;
    return routes.reduce((a, b) =>
      Number(a.distance) <= Number(b.distance) ? a : b
    );
  }, [routes]);

  const fastestRoute = useMemo(() => {
    if (!routes.length) return null;
    return routes.reduce((a, b) =>
      Number(a.duration) <= Number(b.duration) ? a : b
    );
  }, [routes]);

  const activeRoutes = routes.filter(
    (route) => route.status === "Active"
  ).length;

  const totalStudents = routes.reduce(
    (sum, route) => sum + Number(route.students || 0),
    0
  );

  const filteredRoutes = useMemo(() => {
    let data = routes.filter((route) => {
      const term = search.toLowerCase();

      const matchesSearch =
        route.routeName.toLowerCase().includes(term) ||
        route.routeCode.toLowerCase().includes(term) ||
        route.startPoint.toLowerCase().includes(term) ||
        route.endPoint.toLowerCase().includes(term) ||
        route.vehicle.toLowerCase().includes(term);

      const matchesStatus =
        statusFilter === "All" || route.status === statusFilter;

      return matchesSearch && matchesStatus;
    });

    return [...data].sort((a, b) => {
      if (sortBy === "distance") {
        return Number(a.distance) - Number(b.distance);
      }
      if (sortBy === "duration") {
        return Number(a.duration) - Number(b.duration);
      }
      if (sortBy === "stops") {
        return Number(a.stops) - Number(b.stops);
      }
      return a.routeName.localeCompare(b.routeName);
    });
  }, [routes, search, statusFilter, sortBy]);

  const showNotice = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2600);
  };

  const openAddDrawer = () => {
    setEditId(null);
    setForm(emptyForm);
    setDrawerOpen(true);
  };

  const openEditDrawer = (route) => {
    setEditId(route.id);
    setForm({ ...route });
    setDrawerOpen(true);
  };

  const openDetails = (route) => {
    setSelectedRoute(route);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setEditId(null);
    setForm(emptyForm);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();

    const distance = Number(form.distance);
    const duration = Number(form.duration);

    if (!form.routeName.trim() || !form.endPoint.trim()) {
      showNotice("Please enter route name and destination.");
      return;
    }

    if (distance <= 0 || duration <= 0) {
      showNotice("Distance and duration must be greater than zero.");
      return;
    }

    const record = {
      ...form,
      id: editId || Date.now(),
      distance,
      duration,
      stops: Number(form.stops) || 0,
      students: Number(form.students) || 0,
      fuel: Number(form.fuel) || 0,
    };

    if (editId) {
      setRoutes((prev) =>
        prev.map((item) => item.id === editId ? record : item)
      );
      showNotice("Route updated successfully.");
    } else {
      setRoutes((prev) => [...prev, record]);
      showNotice("New route added successfully.");
    }

    closeDrawer();
  };

  const confirmDelete = () => {
    setRoutes((prev) => prev.filter((route) => route.id !== deleteId));
    setDeleteId(null);
    setSelectedRoute(null);
    showNotice("Route deleted successfully.");
  };

  const exportCSV = () => {
    const headers = [
      "Route",
      "Code",
      "Start",
      "Destination",
      "Distance (KM)",
      "Duration (Minutes)",
      "Stops",
      "Students",
      "Vehicle",
      "Driver",
      "Fuel (Litres)",
      "Status",
    ];

    const rows = filteredRoutes.map((r) => [
      r.routeName,
      r.routeCode,
      r.startPoint,
      r.endPoint,
      r.distance,
      r.duration,
      r.stops,
      r.students,
      r.vehicle,
      r.driver,
      r.fuel,
      r.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) =>
          `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "route-analysis.csv";
    link.click();
    URL.revokeObjectURL(url);

    showNotice("Route report exported successfully.");
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setSortBy("distance");
  };

  return (
    <div className="ra-page">

      {/* PAGE HEADER */}

      <div className="ra-page-header">
        <div>
          <h2>Route Analysis</h2>
          <p>
            Analyze school transport routes, distance, travel time
            and route efficiency.
          </p>
        </div>

        <button className="ra-primary-btn" onClick={openAddDrawer}>
          <span>＋</span> Add New Route
        </button>
      </div>

      {/* STATISTICS */}

      <div className="ra-stats-grid">

        <div className="ra-stat-card">
          <div className="ra-stat-icon ra-icon-blue">⇄</div>
          <div>
            <span>Total Routes</span>
            <h3>{routes.length}</h3>
            <small>Available transport routes</small>
          </div>
        </div>

        <div className="ra-stat-card">
          <div className="ra-stat-icon ra-icon-green">✓</div>
          <div>
            <span>Active Routes</span>
            <h3>{activeRoutes}</h3>
            <small>Currently operational</small>
          </div>
        </div>

        <div className="ra-stat-card">
          <div className="ra-stat-icon ra-icon-orange">⌖</div>
          <div>
            <span>Total Students</span>
            <h3>{totalStudents}</h3>
            <small>Across all routes</small>
          </div>
        </div>

        <div className="ra-stat-card">
          <div className="ra-stat-icon ra-icon-purple">◷</div>
          <div>
            <span>Average Distance</span>
            <h3>
              {routes.length
                ? formatDistance(
                    routes.reduce(
                      (sum, r) => sum + Number(r.distance), 0
                    ) / routes.length
                  )
                : "0 km"}
            </h3>
            <small>Per route</small>
          </div>
        </div>

      </div>

      {/* ROUTE HIGHLIGHTS */}

      <div className="ra-highlight-grid">

        <div className="ra-highlight-card ra-shortest">
          <div className="ra-highlight-top">
            <div>
              <span className="ra-highlight-label">SHORTEST ROUTE</span>
              <h3>{shortestRoute?.routeName || "No routes available"}</h3>
            </div>
            <span className="ra-highlight-symbol">↗</span>
          </div>

          <div className="ra-highlight-bottom">
            <div>
              <strong>
                {shortestRoute
                  ? formatDistance(shortestRoute.distance)
                  : "—"}
              </strong>
              <span>Total Distance</span>
            </div>
            <div>
              <strong>
                {shortestRoute
                  ? formatDuration(shortestRoute.duration)
                  : "—"}
              </strong>
              <span>Travel Time</span>
            </div>
            <button
              disabled={!shortestRoute}
              onClick={() => openDetails(shortestRoute)}
            >
              View Route →
            </button>
          </div>
        </div>

        <div className="ra-highlight-card ra-fastest">
          <div className="ra-highlight-top">
            <div>
              <span className="ra-highlight-label">FASTEST ROUTE</span>
              <h3>{fastestRoute?.routeName || "No routes available"}</h3>
            </div>
            <span className="ra-highlight-symbol">◷</span>
          </div>

          <div className="ra-highlight-bottom">
            <div>
              <strong>
                {fastestRoute
                  ? formatDuration(fastestRoute.duration)
                  : "—"}
              </strong>
              <span>Travel Time</span>
            </div>
            <div>
              <strong>
                {fastestRoute
                  ? formatDistance(fastestRoute.distance)
                  : "—"}
              </strong>
              <span>Total Distance</span>
            </div>
            <button
              disabled={!fastestRoute}
              onClick={() => openDetails(fastestRoute)}
            >
              View Route →
            </button>
          </div>
        </div>

      </div>

      {/* ROUTE COMPARISON */}

      <div className="ra-comparison-card">
        <div className="ra-section-heading">
          <div>
            <h3>Route Comparison</h3>
            <p>Compare distance and travel duration between routes.</p>
          </div>
          <span className="ra-info-label">Based on demo estimates</span>
        </div>

        {filteredRoutes.length > 0 ? (
          <div className="ra-comparison-list">
            {filteredRoutes.slice(0, 5).map((route) => {
              const distancePercent = shortestRoute
                ? (Number(route.distance) /
                    Math.max(
                      ...routes.map((r) => Number(r.distance)),
                      1
                    )) * 100
                : 0;

              const timePercent = fastestRoute
                ? (Number(route.duration) /
                    Math.max(
                      ...routes.map((r) => Number(r.duration)),
                      1
                    )) * 100
                : 0;

              return (
                <div className="ra-comparison-row" key={route.id}>
                  <div className="ra-comparison-name">
                    <strong>{route.routeName}</strong>
                    <span>{route.routeCode}</span>
                  </div>

                  <div className="ra-comparison-metric">
                    <div className="ra-metric-title">
                      <span>Distance</span>
                      <strong>{formatDistance(route.distance)}</strong>
                    </div>
                    <div className="ra-progress">
                      <div
                        className="ra-progress-fill ra-distance-fill"
                        style={{ width: `${distancePercent}%` }}
                      />
                    </div>
                  </div>

                  <div className="ra-comparison-metric">
                    <div className="ra-metric-title">
                      <span>Duration</span>
                      <strong>{formatDuration(route.duration)}</strong>
                    </div>
                    <div className="ra-progress">
                      <div
                        className="ra-progress-fill ra-time-fill"
                        style={{ width: `${timePercent}%` }}
                      />
                    </div>
                  </div>

                  <div className="ra-comparison-badges">
                    {shortestRoute?.id === route.id && (
                      <span className="ra-mini-badge ra-mini-short">
                        Shortest
                      </span>
                    )}
                    {fastestRoute?.id === route.id && (
                      <span className="ra-mini-badge ra-mini-fast">
                        Fastest
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="ra-empty">
            No routes found matching your filters.
          </div>
        )}
      </div>

      {/* ROUTE TABLE */}

      <div className="ra-table-card">

        <div className="ra-section-heading ra-table-heading">
          <div>
            <h3>All Transport Routes</h3>
            <p>Manage and analyze your school transportation routes.</p>
          </div>

          <div className="ra-table-actions">
            <button onClick={exportCSV} className="ra-outline-btn">
              ↓ Export CSV
            </button>
            <button
              onClick={() => window.print()}
              className="ra-outline-btn"
            >
              Print
            </button>
          </div>
        </div>

        {/* FILTERS */}

        <div className="ra-filter-bar">

          <div className="ra-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search route, vehicle or destination..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="distance">Shortest Distance</option>
            <option value="duration">Fastest Time</option>
            <option value="stops">Fewest Stops</option>
            <option value="name">Route Name</option>
          </select>

          <button className="ra-reset-btn" onClick={resetFilters}>
            Reset
          </button>

        </div>

        <div className="ra-result-count">
          Showing {filteredRoutes.length} of {routes.length} routes
        </div>

        {/* DESKTOP TABLE */}

        <div className="ra-table-scroll">
          <table className="ra-table">
            <thead>
              <tr>
                <th>S.NO.</th>
                <th>ROUTE NAME</th>
                <th>START POINT</th>
                <th>DESTINATION</th>
                <th>DISTANCE</th>
                <th>TIME</th>
                <th>STOPS</th>
                <th>STUDENTS</th>
                <th>VEHICLE NO.</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredRoutes.map((route, index) => (
                <tr key={route.id}>
                  <td>{index + 1}</td>
                  <td className="ra-route-name">{route.routeName}</td>
                  <td>{route.startPoint}</td>
                  <td>{route.endPoint}</td>
                  <td className="ra-strong-cell">
                    {formatDistance(route.distance)}
                  </td>
                  <td>{formatDuration(route.duration)}</td>
                  <td>{route.stops}</td>
                  <td>{route.students}</td>
                  <td>{route.vehicle}</td>
                  <td>
                    <span
                      className={`ra-status ${
                        route.status === "Active"
                          ? "ra-status-active"
                          : "ra-status-inactive"
                      }`}
                    >
                      {route.status}
                    </span>
                  </td>
                  <td>
                    <div className="ra-action-group">
                      <button
                        title="View"
                        className="ra-view-action"
                        onClick={() => openDetails(route)}
                      >
                        ◉
                      </button>
                      <button
                        title="Edit"
                        className="ra-edit-action"
                        onClick={() => openEditDrawer(route)}
                      >
                        ✎
                      </button>
                      <button
                        title="Delete"
                        className="ra-delete-action"
                        onClick={() => setDeleteId(route.id)}
                      >
                        ×
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* MOBILE ROUTE CARDS */}

        <div className="ra-mobile-list">
          {filteredRoutes.map((route, index) => (
            <div className="ra-mobile-card" key={route.id}>

              <div className="ra-mobile-top">
                <div>
                  <span className="ra-mobile-code">{route.routeCode}</span>
                  <h4>{route.routeName}</h4>
                </div>
                <span
                  className={`ra-status ${
                    route.status === "Active"
                      ? "ra-status-active"
                      : "ra-status-inactive"
                  }`}
                >
                  {route.status}
                </span>
              </div>

              <div className="ra-mobile-path">
                <div>
                  <span className="ra-path-dot" />
                  <small>START POINT</small>
                  <strong>{route.startPoint}</strong>
                </div>
                <div className="ra-path-line">
                  <span>{route.stops} stops</span>
                </div>
                <div>
                  <span className="ra-path-dot ra-path-end" />
                  <small>DESTINATION</small>
                  <strong>{route.endPoint}</strong>
                </div>
              </div>

              <div className="ra-mobile-stats">
                <div>
                  <span>Distance</span>
                  <strong>{formatDistance(route.distance)}</strong>
                </div>
                <div>
                  <span>Travel Time</span>
                  <strong>{formatDuration(route.duration)}</strong>
                </div>
                <div>
                  <span>Students</span>
                  <strong>{route.students}</strong>
                </div>
                <div>
                  <span>Vehicle</span>
                  <strong>{route.vehicle}</strong>
                </div>
              </div>

              <div className="ra-mobile-actions">
                <button onClick={() => openDetails(route)}>
                  View Details
                </button>
                <button onClick={() => openEditDrawer(route)}>
                  Edit
                </button>
                <button onClick={() => setDeleteId(route.id)}>
                  Delete
                </button>
              </div>

            </div>
          ))}
        </div>

        {filteredRoutes.length === 0 && (
          <div className="ra-empty">
            <span>⌕</span>
            <h3>No Result Found</h3>
            <p>Try changing your search or filter options.</p>
            <button onClick={resetFilters}>Clear Filters</button>
          </div>
        )}

      </div>

      {/* ADD / EDIT DRAWER */}

      {drawerOpen && (
        <div
          className="ra-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeDrawer();
          }}
        >
          <div className="ra-drawer">
            <div className="ra-drawer-header">
              <div>
                <h3>{editId ? "Edit Route" : "Add New Route"}</h3>
                <p>Enter school transport route information.</p>
              </div>
              <button onClick={closeDrawer}>×</button>
            </div>

            <form className="ra-drawer-form" onSubmit={handleSave}>

              <div className="ra-form-group">
                <label>Route Name <span>*</span></label>
                <input
                  name="routeName"
                  value={form.routeName}
                  onChange={handleFormChange}
                  placeholder="Enter route name"
                  required
                />
              </div>

              <div className="ra-form-row">
                <div className="ra-form-group">
                  <label>Route Code</label>
                  <input
                    name="routeCode"
                    value={form.routeCode}
                    onChange={handleFormChange}
                    placeholder="RT-006"
                  />
                </div>

                <div className="ra-form-group">
                  <label>Status</label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleFormChange}
                  >
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>
              </div>

              <div className="ra-form-group">
                <label>Starting Point <span>*</span></label>
                <input
                  name="startPoint"
                  value={form.startPoint}
                  onChange={handleFormChange}
                  required
                />
              </div>

              <div className="ra-form-group">
                <label>Destination <span>*</span></label>
                <input
                  name="endPoint"
                  value={form.endPoint}
                  onChange={handleFormChange}
                  placeholder="Enter destination"
                  required
                />
              </div>

              <div className="ra-form-group">
                <label>Via / Intermediate Locations</label>
                <textarea
                  name="via"
                  value={form.via}
                  onChange={handleFormChange}
                  placeholder="Enter intermediate stops"
                />
              </div>

              <div className="ra-form-row">
                <div className="ra-form-group">
                  <label>Distance (KM) <span>*</span></label>
                  <input
                    type="number"
                    min="0.1"
                    step="0.1"
                    name="distance"
                    value={form.distance}
                    onChange={handleFormChange}
                    required
                  />
                </div>

                <div className="ra-form-group">
                  <label>Duration (Minutes) <span>*</span></label>
                  <input
                    type="number"
                    min="1"
                    name="duration"
                    value={form.duration}
                    onChange={handleFormChange}
                    required
                  />
                </div>
              </div>

              <div className="ra-form-row">
                <div className="ra-form-group">
                  <label>Total Stops</label>
                  <input
                    type="number"
                    min="0"
                    name="stops"
                    value={form.stops}
                    onChange={handleFormChange}
                  />
                </div>

                <div className="ra-form-group">
                  <label>Students</label>
                  <input
                    type="number"
                    min="0"
                    name="students"
                    value={form.students}
                    onChange={handleFormChange}
                  />
                </div>
              </div>

              <div className="ra-form-group">
                <label>Vehicle Number</label>
                <input
                  name="vehicle"
                  value={form.vehicle}
                  onChange={handleFormChange}
                  placeholder="Enter vehicle number"
                />
              </div>

              <div className="ra-form-group">
                <label>Driver Name</label>
                <input
                  name="driver"
                  value={form.driver}
                  onChange={handleFormChange}
                  placeholder="Enter driver name"
                />
              </div>

              <div className="ra-form-group">
                <label>Estimated Fuel (Litres)</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  name="fuel"
                  value={form.fuel}
                  onChange={handleFormChange}
                />
              </div>

              <div className="ra-drawer-footer">
                <button
                  type="button"
                  className="ra-cancel-btn"
                  onClick={closeDrawer}
                >
                  Cancel
                </button>
                <button type="submit" className="ra-primary-btn">
                  {editId ? "Update Route" : "Save Route"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* ROUTE DETAIL DRAWER */}

      {selectedRoute && (
        <div
          className="ra-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelectedRoute(null);
          }}
        >
          <div className="ra-drawer">
            <div className="ra-drawer-header">
              <div>
                <h3>Route Details</h3>
                <p>{selectedRoute.routeCode} · {selectedRoute.routeName}</p>
              </div>
              <button onClick={() => setSelectedRoute(null)}>×</button>
            </div>

            <div className="ra-detail-content">

              <div className="ra-detail-highlight">
                <span>ROUTE DISTANCE</span>
                <strong>{formatDistance(selectedRoute.distance)}</strong>
                <small>
                  Estimated travel time: {formatDuration(selectedRoute.duration)}
                </small>
              </div>

              <div className="ra-detail-section">
                <h4>Route Path</h4>
                <div className="ra-detail-path">
                  <div className="ra-detail-stop">
                    <span className="ra-path-dot" />
                    <div>
                      <small>STARTING POINT</small>
                      <strong>{selectedRoute.startPoint}</strong>
                    </div>
                  </div>

                  {selectedRoute.via
                    .split(",")
                    .filter(Boolean)
                    .map((stop, i) => (
                      <div className="ra-detail-stop" key={i}>
                        <span className="ra-path-dot ra-path-middle" />
                        <div>
                          <small>INTERMEDIATE STOP {i + 1}</small>
                          <strong>{stop.trim()}</strong>
                        </div>
                      </div>
                    ))}

                  <div className="ra-detail-stop">
                    <span className="ra-path-dot ra-path-end" />
                    <div>
                      <small>DESTINATION</small>
                      <strong>{selectedRoute.endPoint}</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="ra-detail-section">
                <h4>Transport Information</h4>
                <div className="ra-detail-grid">
                  <div>
                    <span>Vehicle Number</span>
                    <strong>{selectedRoute.vehicle}</strong>
                  </div>
                  <div>
                    <span>Driver</span>
                    <strong>{selectedRoute.driver}</strong>
                  </div>
                  <div>
                    <span>Students</span>
                    <strong>{selectedRoute.students}</strong>
                  </div>
                  <div>
                    <span>Total Stops</span>
                    <strong>{selectedRoute.stops}</strong>
                  </div>
                  <div>
                    <span>Fuel Estimate</span>
                    <strong>{selectedRoute.fuel} L</strong>
                  </div>
                  <div>
                    <span>Status</span>
                    <strong>{selectedRoute.status}</strong>
                  </div>
                </div>
              </div>

              <div className="ra-detail-note">
                <strong>Route Analysis Note</strong>
                <p>
                  {selectedRoute.id === shortestRoute?.id
                    ? "This is currently the shortest route by recorded distance."
                    : `This route is ${(
                        Number(selectedRoute.distance) -
                        Number(shortestRoute?.distance || 0)
                      ).toFixed(1)} km longer than the shortest recorded route.`}
                  {" "}
                  {selectedRoute.id === fastestRoute?.id
                    ? "It is also the fastest route by recorded travel time."
                    : `Estimated travel time is ${formatDuration(
                        selectedRoute.duration
                      )}.`}
                </p>
              </div>

            </div>

            <div className="ra-drawer-footer">
              <button
                className="ra-cancel-btn"
                onClick={() => setSelectedRoute(null)}
              >
                Close
              </button>
              <button
                className="ra-primary-btn"
                onClick={() => {
                  setSelectedRoute(null);
                  openEditDrawer(selectedRoute);
                }}
              >
                Edit Route
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION */}

      {deleteId !== null && (
        <div
          className="ra-delete-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setDeleteId(null);
          }}
        >
          <div className="ra-delete-modal">
            <div className="ra-delete-icon">!</div>
            <h3>Delete Route?</h3>
            <p>
              Are you sure you want to delete this transport route?
              This action cannot be undone.
            </p>
            <div className="ra-delete-actions">
              <button
                className="ra-cancel-btn"
                onClick={() => setDeleteId(null)}
              >
                Cancel
              </button>
              <button
                className="ra-delete-confirm"
                onClick={confirmDelete}
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* NOTIFICATION */}

      {notice && (
        <div className="ra-notice">
          <span>✓</span>
          {notice}
          <button onClick={() => setNotice("")}>×</button>
        </div>
      )}

    </div>
  );
}

export default Routeanalysis;
