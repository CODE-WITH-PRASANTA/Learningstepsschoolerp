
import React, { useMemo, useState } from "react";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaTimes,
  FaGasPump,
  FaSearch,
  FaCalendarAlt,
  FaCheck,
  FaExclamationTriangle,
} from "react-icons/fa";
import "./Fuelmanagement.css";

/* =========================================================
   FUEL MANAGEMENT - SCHOOL TRANSPORT
   Dummy Data | Add | Edit | Delete | Filter
========================================================= */

const getToday = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const formatDate = (date) => {
  if (!date) return "—";
  const [year, month, day] = date.split("-");
  return `${Number(day)}/${Number(month)}/${year}`;
};

const initialFuelData = [
  {
    id: 1,
    vehicleNo: "OD02AB1234",
    vehicleType: "School Bus",
    fuelType: "Diesel",
    quantity: 25,
    qtyType: "Litre",
    remark: "Kisan seva kendra",
    date: "2026-12-10",
  },
  {
    id: 2,
    vehicleNo: "OD02CD5678",
    vehicleType: "Mini Bus",
    fuelType: "Diesel",
    quantity: 35,
    qtyType: "Litre",
    remark: "School transport fuel refill",
    date: "2026-12-10",
  },
  {
    id: 3,
    vehicleNo: "OD02EF9012",
    vehicleType: "School Van",
    fuelType: "Petrol",
    quantity: 18,
    qtyType: "Litre",
    remark: "Daily route fuel",
    date: "2026-12-09",
  },
  {
    id: 4,
    vehicleNo: "OD02GH3456",
    vehicleType: "School Bus",
    fuelType: "Diesel",
    quantity: 40,
    qtyType: "Litre",
    remark: "Main bus depot",
    date: "2026-12-08",
  },
  {
    id: 5,
    vehicleNo: "OD02IJ7890",
    vehicleType: "School Van",
    fuelType: "CNG",
    quantity: 12,
    qtyType: "Kg",
    remark: "Transport maintenance center",
    date: "2026-12-07",
  },
];

const vehicles = [
  {
    vehicleNo: "OD02AB1234",
    vehicleType: "School Bus",
  },
  {
    vehicleNo: "OD02CD5678",
    vehicleType: "Mini Bus",
  },
  {
    vehicleNo: "OD02EF9012",
    vehicleType: "School Van",
  },
  {
    vehicleNo: "OD02GH3456",
    vehicleType: "School Bus",
  },
  {
    vehicleNo: "OD02IJ7890",
    vehicleType: "School Van",
  },
];

const emptyForm = {
  vehicleNo: "",
  fuelType: "Diesel",
  quantity: "",
  qtyType: "Litre",
  remark: "",
  date: getToday(),
};

const Fuelmanagement = () => {
  const [fuelData, setFuelData] = useState(initialFuelData);

  const [filterDate, setFilterDate] = useState(getToday());
  const [filterVehicle, setFilterVehicle] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({
    date: "",
    vehicle: "",
  });

  const [search, setSearch] = useState("");
  const [showDrawer, setShowDrawer] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const [deleteId, setDeleteId] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const [showResults, setShowResults] = useState(true);

  /* =====================================================
     FILTER RECORDS
  ===================================================== */

  const filteredData = useMemo(() => {
    let result = [...fuelData];

    if (appliedFilters.date) {
      result = result.filter(
        (item) => item.date === appliedFilters.date
      );
    }

    if (appliedFilters.vehicle) {
      result = result.filter(
        (item) => item.vehicleNo === appliedFilters.vehicle
      );
    }

    if (search.trim()) {
      const value = search.toLowerCase();

      result = result.filter((item) =>
        [
          item.vehicleNo,
          item.vehicleType,
          item.fuelType,
          item.remark,
          item.qtyType,
        ]
          .join(" ")
          .toLowerCase()
          .includes(value)
      );
    }

    return result;
  }, [fuelData, appliedFilters, search]);

  /* =====================================================
     GET BUTTON
  ===================================================== */

  const handleGet = () => {
    setAppliedFilters({
      date: filterDate,
      vehicle: filterVehicle,
    });
    setShowResults(true);
  };

  /* =====================================================
     SHOW MESSAGE
  ===================================================== */

  const showNotification = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);
  };

  /* =====================================================
     OPEN ADD DRAWER
  ===================================================== */

  const handleAdd = () => {
    setEditingId(null);
    setFormData({
      ...emptyForm,
      date: getToday(),
    });
    setShowDrawer(true);
  };

  /* =====================================================
     OPEN EDIT DRAWER
  ===================================================== */

  const handleEdit = (item) => {
    setEditingId(item.id);

    setFormData({
      vehicleNo: item.vehicleNo,
      fuelType: item.fuelType,
      quantity: item.quantity,
      qtyType: item.qtyType,
      remark: item.remark,
      date: item.date,
    });

    setShowDrawer(true);
  };

  /* =====================================================
     FORM HANDLER
  ===================================================== */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "fuelType" && value === "CNG"
        ? { qtyType: "Kg" }
        : {}),
      ...(name === "fuelType" && value !== "CNG"
        ? { qtyType: "Litre" }
        : {}),
    }));
  };

  /* =====================================================
     SAVE FUEL RECORD
  ===================================================== */

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.vehicleNo) {
      showNotification("Please select a vehicle.", "error");
      return;
    }

    if (!formData.quantity || Number(formData.quantity) <= 0) {
      showNotification("Please enter a valid fuel quantity.", "error");
      return;
    }

    if (!formData.date) {
      showNotification("Please select a date.", "error");
      return;
    }

    const selectedVehicle = vehicles.find(
      (vehicle) => vehicle.vehicleNo === formData.vehicleNo
    );

    if (editingId) {
      setFuelData((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                ...formData,
                quantity: Number(formData.quantity),
                vehicleType: selectedVehicle?.vehicleType || "School Vehicle",
              }
            : item
        )
      );

      showNotification("Fuel record updated successfully.");
    } else {
      const newRecord = {
        id: Date.now(),
        ...formData,
        quantity: Number(formData.quantity),
        vehicleType: selectedVehicle?.vehicleType || "School Vehicle",
      };

      setFuelData((prev) => [newRecord, ...prev]);

      showNotification("Fuel record added successfully.");
    }

    setAppliedFilters({
      date: "",
      vehicle: "",
    });

    setFilterDate(getToday());
    setFilterVehicle("");
    setSearch("");
    setShowResults(true);
    setShowDrawer(false);
  };

  /* =====================================================
     DELETE RECORD
  ===================================================== */

  const handleDelete = () => {
    setFuelData((prev) =>
      prev.filter((item) => item.id !== deleteId)
    );

    setDeleteId(null);
    showNotification("Fuel record deleted successfully.");
  };

  /* =====================================================
     EXPORT CSV
  ===================================================== */

  const handleExport = () => {
    const headers = [
      "S.No",
      "Vehicle No",
      "Vehicle Type",
      "Fuel Type",
      "Quantity",
      "Quantity Type",
      "Remark",
      "Date",
    ];

    const rows = filteredData.map((item, index) => [
      index + 1,
      item.vehicleNo,
      item.vehicleType,
      item.fuelType,
      item.quantity,
      item.qtyType,
      item.remark,
      formatDate(item.date),
    ]);

    const csv = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "school-fuel-management.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  /* =====================================================
     RENDER
  ===================================================== */

  return (
    <div className="fm-page">

      {/* NOTIFICATION */}

      {message && (
        <div className={`fm-notification fm-notification--${messageType}`}>
          <span>
            {messageType === "success" ? (
              <FaCheck />
            ) : (
              <FaExclamationTriangle />
            )}
          </span>

          {message}

          <button
            type="button"
            onClick={() => setMessage("")}
            aria-label="Close notification"
          >
            <FaTimes />
          </button>
        </div>
      )}

      {/* =================================================
          FILTER SECTION
      ================================================= */}

      <div className="fm-filter-section">

        <div className="fm-filter-field fm-date-field">
          <label>
            Date <span>*</span>
          </label>

          <div className="fm-input-wrap">
            <FaCalendarAlt className="fm-input-icon" />

            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
            />
          </div>
        </div>

        <div className="fm-filter-field fm-vehicle-field">
          <label>
            Select Vehicle <span>*</span>
          </label>

          <select
            value={filterVehicle}
            onChange={(e) => setFilterVehicle(e.target.value)}
          >
            <option value="">All Vehicles</option>

            {vehicles.map((vehicle) => (
              <option
                key={vehicle.vehicleNo}
                value={vehicle.vehicleNo}
              >
                {vehicle.vehicleNo}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          className="fm-get-btn"
          onClick={handleGet}
        >
          Get
        </button>

        <div className="fm-filter-spacer" />

        <div className="fm-record-count">
          <FaGasPump />
          <span>{filteredData.length} Records</span>
        </div>

      </div>

      {/* =================================================
          TABLE SECTION
      ================================================= */}

      <div className="fm-table-card">

        <div className="fm-table-heading">
          <div>
            <h3>Fuel Records</h3>
            <p>Manage school transport fuel expenses and entries.</p>
          </div>

          <div className="fm-table-actions">
            <button
              type="button"
              className="fm-export-btn"
              onClick={handleExport}
            >
              Export CSV
            </button>

            <button
              type="button"
              className="fm-export-btn fm-print-btn"
              onClick={() => window.print()}
            >
              Print
            </button>
          </div>
        </div>

        <div className="fm-search-row">
          <div className="fm-search-box">
            <FaSearch />

            <input
              type="search"
              placeholder="Search vehicle, fuel type or remark..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <span className="fm-result-label">
            Showing {filteredData.length} records
          </span>
        </div>

        {/* DESKTOP TABLE */}

        {filteredData.length > 0 ? (
          <>
            <div className="fm-table-scroll">
              <table className="fm-table">
                <thead>
                  <tr>
                    <th>S.NO.</th>
                    <th>VEHICLE NO.</th>
                    <th>VEHICLE TYPE</th>
                    <th>FUEL TYPE</th>
                    <th>QUANTITY</th>
                    <th>QTY TYPE</th>
                    <th>REMARK</th>
                    <th>DATE</th>
                    <th>ACTION</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredData.map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>

                      <td className="fm-vehicle-number">
                        {item.vehicleNo}
                      </td>

                      <td>{item.vehicleType}</td>

                      <td>
                        <span className={`fm-fuel-badge fm-fuel-${item.fuelType.toLowerCase()}`}>
                          {item.fuelType}
                        </span>
                      </td>

                      <td className="fm-quantity">
                        {item.quantity}
                      </td>

                      <td>{item.qtyType}</td>

                      <td className="fm-remark">
                        {item.remark || "—"}
                      </td>

                      <td>{formatDate(item.date)}</td>

                      <td>
                        <div className="fm-action-buttons">
                          <button
                            type="button"
                            className="fm-action-edit"
                            title="Edit"
                            onClick={() => handleEdit(item)}
                          >
                            <FaEdit />
                          </button>

                          <button
                            type="button"
                            className="fm-action-delete"
                            title="Delete"
                            onClick={() => setDeleteId(item.id)}
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* MOBILE CARDS */}

            <div className="fm-mobile-list">
              {filteredData.map((item, index) => (
                <div className="fm-mobile-card" key={item.id}>

                  <div className="fm-mobile-card-top">
                    <div>
                      <span className="fm-mobile-label">
                        Vehicle Number
                      </span>

                      <strong>{item.vehicleNo}</strong>
                    </div>

                    <span className={`fm-fuel-badge fm-fuel-${item.fuelType.toLowerCase()}`}>
                      {item.fuelType}
                    </span>
                  </div>

                  <div className="fm-mobile-grid">
                    <div>
                      <span>Serial No.</span>
                      <strong>{index + 1}</strong>
                    </div>

                    <div>
                      <span>Vehicle Type</span>
                      <strong>{item.vehicleType}</strong>
                    </div>

                    <div>
                      <span>Quantity</span>
                      <strong>{item.quantity} {item.qtyType}</strong>
                    </div>

                    <div>
                      <span>Date</span>
                      <strong>{formatDate(item.date)}</strong>
                    </div>

                    <div className="fm-mobile-remark">
                      <span>Remark</span>
                      <strong>{item.remark || "—"}</strong>
                    </div>
                  </div>

                  <div className="fm-mobile-card-actions">
                    <button
                      type="button"
                      className="fm-action-edit"
                      onClick={() => handleEdit(item)}
                    >
                      <FaEdit /> Edit
                    </button>

                    <button
                      type="button"
                      className="fm-action-delete"
                      onClick={() => setDeleteId(item.id)}
                    >
                      <FaTrash /> Delete
                    </button>
                  </div>

                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="fm-empty-state">
            <div className="fm-empty-icon">
              <FaGasPump />
            </div>

            <h3>No Fuel Records Found</h3>

            <p>
              No fuel entries match your selected date or vehicle.
              Try changing your filters or add a new record.
            </p>

            <button
              type="button"
              onClick={() => {
                setAppliedFilters({ date: "", vehicle: "" });
                setFilterDate(getToday());
                setFilterVehicle("");
                setSearch("");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}

      </div>

      {/* =================================================
          FLOATING ADD BUTTON
      ================================================= */}

      <button
        type="button"
        className="fm-floating-add"
        onClick={handleAdd}
        title="Add Fuel Record"
        aria-label="Add Fuel Record"
      >
        <FaPlus />
      </button>

      {/* =================================================
          ADD / EDIT DRAWER
      ================================================= */}

      {showDrawer && (
        <div
          className="fm-drawer-overlay"
          onClick={() => setShowDrawer(false)}
        >
          <div
            className="fm-drawer"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="fm-drawer-header">
              <div className="fm-drawer-title">
                <div className="fm-drawer-icon">
                  <FaGasPump />
                </div>

                <div>
                  <h3>
                    {editingId ? "Edit Fuel Record" : "Add Fuel Record"}
                  </h3>

                  <p>
                    {editingId
                      ? "Update vehicle fuel information"
                      : "Enter new vehicle fuel information"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="fm-close-btn"
                onClick={() => setShowDrawer(false)}
                aria-label="Close drawer"
              >
                <FaTimes />
              </button>
            </div>

            <form className="fm-drawer-form" onSubmit={handleSubmit}>

              <div className="fm-form-group">
                <label>
                  Select Vehicle <span>*</span>
                </label>

                <select
                  name="vehicleNo"
                  value={formData.vehicleNo}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Vehicle</option>

                  {vehicles.map((vehicle) => (
                    <option
                      key={vehicle.vehicleNo}
                      value={vehicle.vehicleNo}
                    >
                      {vehicle.vehicleNo} - {vehicle.vehicleType}
                    </option>
                  ))}
                </select>
              </div>

              <div className="fm-form-group">
                <label>
                  Fuel Type <span>*</span>
                </label>

                <select
                  name="fuelType"
                  value={formData.fuelType}
                  onChange={handleChange}
                  required
                >
                  <option value="Diesel">Diesel</option>
                  <option value="Petrol">Petrol</option>
                  <option value="CNG">CNG</option>
                </select>
              </div>

              <div className="fm-form-row">

                <div className="fm-form-group">
                  <label>
                    Quantity <span>*</span>
                  </label>

                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="Enter quantity"
                    min="0.01"
                    step="0.01"
                    required
                  />
                </div>

                <div className="fm-form-group">
                  <label>
                    Quantity Type <span>*</span>
                  </label>

                  <select
                    name="qtyType"
                    value={formData.qtyType}
                    onChange={handleChange}
                    required
                  >
                    <option value="Litre">Litre</option>
                    <option value="Kg">Kg</option>
                  </select>
                </div>

              </div>

              <div className="fm-form-group">
                <label>
                  Date <span>*</span>
                </label>

                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="fm-form-group">
                <label>Remark</label>

                <textarea
                  name="remark"
                  value={formData.remark}
                  onChange={handleChange}
                  placeholder="Enter fuel station or other details..."
                  rows="4"
                />
              </div>

              <div className="fm-drawer-footer">
                <button
                  type="button"
                  className="fm-cancel-btn"
                  onClick={() => setShowDrawer(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="fm-save-btn"
                >
                  <FaCheck />

                  {editingId ? "Update Record" : "Save Record"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* =================================================
          DELETE CONFIRMATION
      ================================================= */}

      {deleteId !== null && (
        <div
          className="fm-delete-overlay"
          onClick={() => setDeleteId(null)}
        >
          <div
            className="fm-delete-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="fm-delete-icon">
              <FaTrash />
            </div>

            <h3>Delete Fuel Record?</h3>

            <p>
              Are you sure you want to delete this fuel record?
              This action cannot be undone.
            </p>

            <div className="fm-delete-actions">
              <button
                type="button"
                className="fm-cancel-btn"
                onClick={() => setDeleteId(null)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="fm-confirm-delete"
                onClick={handleDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Fuelmanagement;
