
import React, { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Printer,
  FileSpreadsheet,
  X,
  Bus,
  UserRound,
  UserPlus,
  Search,
  ChevronDown,
  CheckCircle2,
  AlertTriangle,
  MapPin,
  Save,
} from "lucide-react";
import "./VehicleRecords.css";

const defaultVehicles = [
  {
    id: 1,
    vehicleNo: "12345656",
    gpsId: "",
    vehicleType: "Mini-Bus",
    assignedDriver: "RAMSWROOP VERMA",
  },
  {
    id: 2,
    vehicleNo: "TEMPO",
    gpsId: "",
    vehicleType: "Auto",
    assignedDriver: "",
  },
  {
    id: 3,
    vehicleNo: "1234",
    gpsId: "",
    vehicleType: "Van",
    assignedDriver: "",
  },
];

const defaultDrivers = [
  { id: 1, name: "RAMSWROOP VERMA", mobile: "8984561230" },
  { id: 2, name: "Ramanand Sharma", mobile: "9887451236" },
  { id: 3, name: "Hukam Meena", mobile: "6589321478" },
];

const emptyForm = {
  vehicleNo: "",
  gpsId: "",
  vehicleType: "",
  assignedDriver: "",
};

export default function VehicleRecords({
  initialVehicles,
  drivers = defaultDrivers,
  onCreateVehicle,
  onUpdateVehicle,
  onDeleteVehicle,
  onAssignDriver,
}) {
  const [vehicles, setVehicles] = useState(
    initialVehicles || defaultVehicles
  );

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState("add");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const [deleteItem, setDeleteItem] = useState(null);
  const [assignItem, setAssignItem] = useState(null);
  const [selectedDriver, setSelectedDriver] = useState("");

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (initialVehicles) {
      setVehicles(initialVehicles);
    }
  }, [initialVehicles]);

  const filteredVehicles = useMemo(() => {
    return vehicles.filter((vehicle) =>
      [
        vehicle.vehicleNo,
        vehicle.gpsId,
        vehicle.vehicleType,
        vehicle.assignedDriver,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [vehicles, search]);

  const notify = (message) => {
    setSuccess(message);
    setTimeout(() => setSuccess(""), 2800);
  };

  const openAddDrawer = () => {
    setDrawerMode("add");
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setDrawerOpen(true);
  };

  const openEditDrawer = (vehicle) => {
    setDrawerMode("edit");
    setEditingId(vehicle.id);
    setForm({
      vehicleNo: vehicle.vehicleNo || "",
      gpsId: vehicle.gpsId || "",
      vehicleType: vehicle.vehicleType || "",
      assignedDriver: vehicle.assignedDriver || "",
    });
    setError("");
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    if (loading) return;
    setDrawerOpen(false);
    setError("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.vehicleNo.trim()) {
      setError("Please enter vehicle number.");
      return;
    }

    if (!form.vehicleType) {
      setError("Please select vehicle type.");
      return;
    }

    const payload = {
      ...form,
      vehicleNo: form.vehicleNo.trim(),
      gpsId: form.gpsId.trim(),
    };

    setLoading(true);

    try {
      if (drawerMode === "add") {
        if (onCreateVehicle) {
          const result = await onCreateVehicle(payload);
          const created = result?.vehicle || result || {
            ...payload,
            id: Date.now(),
          };

          setVehicles((prev) => [...prev, created]);
        } else {
          setVehicles((prev) => [
            ...prev,
            { ...payload, id: Date.now() },
          ]);
        }

        notify("Vehicle added successfully!");
      } else {
        if (onUpdateVehicle) {
          const result = await onUpdateVehicle(editingId, payload);
          const updated = result?.vehicle || result || payload;

          setVehicles((prev) =>
            prev.map((item) =>
              item.id === editingId
                ? { ...item, ...updated, id: editingId }
                : item
            )
          );
        } else {
          setVehicles((prev) =>
            prev.map((item) =>
              item.id === editingId
                ? { ...item, ...payload }
                : item
            )
          );
        }

        notify("Vehicle updated successfully!");
      }

      setDrawerOpen(false);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteItem) return;

    setLoading(true);

    try {
      if (onDeleteVehicle) {
        await onDeleteVehicle(deleteItem.id);
      }

      setVehicles((prev) =>
        prev.filter((item) => item.id !== deleteItem.id)
      );

      setDeleteItem(null);
      notify("Vehicle deleted successfully!");
    } catch (err) {
      setError(err.message || "Unable to delete vehicle.");
    } finally {
      setLoading(false);
    }
  };

  const openAssign = (vehicle) => {
    setAssignItem(vehicle);
    setSelectedDriver(vehicle.assignedDriver || "");
    setError("");
  };

  const handleAssign = async () => {
    if (!assignItem) return;

    setLoading(true);

    try {
      const payload = {
        assignedDriver: selectedDriver,
      };

      if (onAssignDriver) {
        await onAssignDriver(assignItem.id, payload);
      } else if (onUpdateVehicle) {
        await onUpdateVehicle(assignItem.id, {
          ...assignItem,
          ...payload,
        });
      }

      setVehicles((prev) =>
        prev.map((item) =>
          item.id === assignItem.id
            ? { ...item, assignedDriver: selectedDriver }
            : item
        )
      );

      setAssignItem(null);
      notify("Driver assignment updated!");
    } catch (err) {
      setError(err.message || "Unable to assign driver.");
    } finally {
      setLoading(false);
    }
  };

  const exportExcel = () => {
    const headers = [
      "S.No.",
      "Vehicle No.",
      "GPS ID",
      "Vehicle Type",
      "Assigned Driver",
    ];

    const rows = filteredVehicles.map((v, i) => [
      i + 1,
      v.vehicleNo,
      v.gpsId || "-",
      v.vehicleType,
      v.assignedDriver || "No Driver Assigned",
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((cell) =>
          `"${String(cell ?? "").replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Vehicle_Records.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      notify("Please allow popups to print.");
      return;
    }

    const rows = filteredVehicles.map((v, i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${v.vehicleNo}</td>
        <td>${v.gpsId || "-"}</td>
        <td>${v.vehicleType}</td>
        <td>${v.assignedDriver || "No Driver Assigned"}</td>
      </tr>
    `).join("");

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Vehicle Records</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 25px; }
          h2 { color: #285b82; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th { background: #4299dc; color: white; }
          th, td { border: 1px solid #ccc; padding: 12px; text-align: left; }
        </style>
      </head>
      <body>
        <h2>Vehicle Records</h2>
        <table>
          <thead>
            <tr>
              <th>S.No.</th>
              <th>Vehicle No.</th>
              <th>GPS ID</th>
              <th>Vehicle Type</th>
              <th>Assigned Driver</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  return (
    <div className="vr-page">

      {/* SUCCESS MESSAGE */}
      {success && (
        <div className="vr-toast">
          <CheckCircle2 size={19} />
          {success}
        </div>
      )}

      {/* HEADER */}
      <div className="vr-toolbar">
        <div className="vr-toolbar-left">
          <div className="vr-heading-icon">
            <Bus size={23} />
          </div>
          <div>
            <h2>Vehicle Records</h2>
            <p>Manage your school vehicles and driver assignments</p>
          </div>
        </div>

        <div className="vr-toolbar-actions">
          <button className="vr-btn vr-print" onClick={handlePrint}>
            <Printer size={17} />
            <span>Print</span>
          </button>

          <button className="vr-btn vr-excel" onClick={exportExcel}>
            <FileSpreadsheet size={17} />
            <span>Excel</span>
          </button>

          <button className="vr-btn vr-add" onClick={openAddDrawer}>
            <Plus size={18} />
            <span>Add Vehicle</span>
          </button>
        </div>
      </div>

      {/* SEARCH */}
      <div className="vr-search-row">
        <div className="vr-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search vehicle, GPS ID, type or driver..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button onClick={() => setSearch("")}>
              <X size={16} />
            </button>
          )}
        </div>

        <div className="vr-total">
          Total Vehicles: <strong>{filteredVehicles.length}</strong>
        </div>
      </div>

      {/* TABLE */}
      <div className="vr-table-container">
        <table className="vr-table">
          <thead>
            <tr>
              <th>S. NO.</th>
              <th>VEHICLE NO.</th>
              <th>GPS ID</th>
              <th>VEHICLE TYPE</th>
              <th>ASSIGNED DRIVER</th>
              <th>DRIVER</th>
              <th>ACTION</th>
            </tr>
          </thead>

          <tbody>
            {filteredVehicles.length > 0 ? (
              filteredVehicles.map((vehicle, index) => (
                <tr key={vehicle.id}>
                  <td data-label="S. NO.">{index + 1}</td>

                  <td data-label="VEHICLE NO.">
                    <strong>{vehicle.vehicleNo}</strong>
                  </td>

                  <td data-label="GPS ID">
                    {vehicle.gpsId || "—"}
                  </td>

                  <td data-label="VEHICLE TYPE">
                    {vehicle.vehicleType}
                  </td>

                  <td data-label="ASSIGNED DRIVER">
                    {vehicle.assignedDriver ? (
                      <div className="vr-driver-name">
                        <div className="vr-driver-avatar">
                          <UserRound size={21} />
                        </div>
                        <span>{vehicle.assignedDriver}</span>
                      </div>
                    ) : (
                      <div className="vr-no-driver">
                        No Driver Assigned
                      </div>
                    )}
                  </td>

                  <td data-label="DRIVER">
                    <button
                      className="vr-driver-action"
                      title={vehicle.assignedDriver ? "Change Driver" : "Assign Driver"}
                      onClick={() => openAssign(vehicle)}
                    >
                      {vehicle.assignedDriver ? (
                        <Pencil size={17} />
                      ) : (
                        <Plus size={19} />
                      )}
                    </button>
                  </td>

                  <td data-label="ACTION">
                    <div className="vr-row-actions">
                      <button
                        className="vr-edit-icon"
                        title="Edit Vehicle"
                        onClick={() => openEditDrawer(vehicle)}
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        className="vr-delete-icon"
                        title="Delete Vehicle"
                        onClick={() => {
                          setError("");
                          setDeleteItem(vehicle);
                        }}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="vr-empty">
                  <Bus size={35} />
                  <strong>No vehicles found</strong>
                  <span>Add a vehicle or change your search.</span>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ADD / EDIT DRAWER */}
      <div
        className={`vr-overlay ${drawerOpen ? "show" : ""}`}
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) closeDrawer();
        }}
      >
        <aside className={`vr-drawer ${drawerOpen ? "open" : ""}`}>
          <div className="vr-drawer-header">
            <div>
              <h3>
                {drawerMode === "edit" ? "Edit Vehicle" : "Add New Vehicle"}
              </h3>
              <p>
                {drawerMode === "edit"
                  ? "Update vehicle information"
                  : "Enter the new vehicle details"}
              </p>
            </div>

            <button onClick={closeDrawer} disabled={loading}>
              <X size={21} />
            </button>
          </div>

          <form className="vr-form" onSubmit={handleSubmit}>
            <div className="vr-field">
              <label>Vehicle No. <span>*</span></label>
              <input
                autoFocus={drawerOpen}
                name="vehicleNo"
                value={form.vehicleNo}
                onChange={handleChange}
                placeholder="Enter vehicle number"
                required
              />
            </div>

            <div className="vr-field">
              <label>Vehicle Type <span>*</span></label>
              <div className="vr-select-wrap">
                <select
                  name="vehicleType"
                  value={form.vehicleType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Vehicle Type</option>
                  <option value="Mini-Bus">Mini-Bus</option>
                  <option value="Bus">Bus</option>
                  <option value="Auto">Auto</option>
                  <option value="Van">Van</option>
                  <option value="Tempo">Tempo</option>
                  <option value="Car">Car</option>
                  <option value="Other">Other</option>
                </select>
                <ChevronDown size={17} />
              </div>
            </div>

            <div className="vr-field">
              <label>GPS ID</label>
              <input
                name="gpsId"
                value={form.gpsId}
                onChange={handleChange}
                placeholder="Enter GPS ID (optional)"
              />
            </div>

            <div className="vr-field">
              <label>Assigned Driver</label>
              <div className="vr-select-wrap">
                <select
                  name="assignedDriver"
                  value={form.assignedDriver}
                  onChange={handleChange}
                >
                  <option value="">No Driver Assigned</option>
                  {drivers.map((driver) => (
                    <option key={driver.id} value={driver.name}>
                      {driver.name}
                    </option>
                  ))}
                </select>
                <ChevronDown size={17} />
              </div>
            </div>

            {error && (
              <div className="vr-form-error">
                <AlertTriangle size={16} />
                {error}
              </div>
            )}

            <div className="vr-drawer-footer">
              <button
                type="button"
                className="vr-cancel-btn"
                onClick={closeDrawer}
                disabled={loading}
              >
                Cancel
              </button>

              <button type="submit" className="vr-submit-btn" disabled={loading}>
                {loading ? "Please wait..." : drawerMode === "edit" ? (
                  <>
                    <Save size={16} /> Update
                  </>
                ) : (
                  <>
                    <Plus size={17} /> Add
                  </>
                )}
              </button>
            </div>
          </form>
        </aside>
      </div>

      {/* ASSIGN DRIVER DRAWER */}
      <div
        className={`vr-overlay ${assignItem ? "show" : ""}`}
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) setAssignItem(null);
        }}
      >
        <aside className={`vr-drawer ${assignItem ? "open" : ""}`}>
          <div className="vr-drawer-header">
            <div>
              <h3>Assign Driver</h3>
              <p>Choose a driver for this vehicle</p>
            </div>
            <button onClick={() => setAssignItem(null)}>
              <X size={21} />
            </button>
          </div>

          {assignItem && (
            <div className="vr-form">
              <div className="vr-vehicle-info">
                <Bus size={23} />
                <div>
                  <strong>{assignItem.vehicleNo}</strong>
                  <span>{assignItem.vehicleType}</span>
                </div>
              </div>

              <div className="vr-field">
                <label>Select Driver</label>
                <div className="vr-select-wrap">
                  <select
                    value={selectedDriver}
                    onChange={(e) => setSelectedDriver(e.target.value)}
                  >
                    <option value="">No Driver Assigned</option>
                    {drivers.map((driver) => (
                      <option key={driver.id} value={driver.name}>
                        {driver.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={17} />
                </div>
              </div>

              {error && <div className="vr-form-error">{error}</div>}

              <div className="vr-drawer-footer">
                <button
                  className="vr-cancel-btn"
                  onClick={() => setAssignItem(null)}
                >
                  Cancel
                </button>
                <button
                  className="vr-submit-btn"
                  onClick={handleAssign}
                  disabled={loading}
                >
                  {loading ? "Please wait..." : "Save Assignment"}
                </button>
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* DELETE CONFIRMATION */}
      {deleteItem && (
        <div
          className="vr-modal-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !loading) {
              setDeleteItem(null);
            }
          }}
        >
          <div className="vr-delete-modal">
            <div className="vr-delete-symbol">
              <Trash2 size={27} />
            </div>

            <button
              className="vr-modal-close"
              onClick={() => setDeleteItem(null)}
              disabled={loading}
            >
              <X size={19} />
            </button>

            <h3>Delete Vehicle?</h3>
            <p>
              Are you sure you want to delete vehicle{" "}
              <strong>{deleteItem.vehicleNo}</strong>?
              This action cannot be undone.
            </p>

            {error && <div className="vr-form-error">{error}</div>}

            <div className="vr-modal-actions">
              <button
                className="vr-cancel-btn"
                onClick={() => setDeleteItem(null)}
                disabled={loading}
              >
                Keep Vehicle
              </button>

              <button
                className="vr-confirm-delete"
                onClick={handleDelete}
                disabled={loading}
              >
                {loading ? "Deleting..." : (
                  <>
                    <Trash2 size={16} /> Delete
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
