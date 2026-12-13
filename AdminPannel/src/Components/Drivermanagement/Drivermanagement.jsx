
import React, { useMemo, useState } from "react";
import "./Drivermanagement.css";

const defaultDrivers = [
  {
    id: 1,
    name: "RAMSWROOP VERMA",
    mobile: "8984561230",
    licence: "N/A",
    address: "abcd",
    status: "Active",
    image: "",
  },
  {
    id: 2,
    name: "Ramanand Sharma",
    mobile: "9887451236",
    licence: "5363745",
    address: "Rtdeophsvsh",
    status: "Active",
    image: "",
  },
  {
    id: 3,
    name: "Hukam meena",
    mobile: "6589321478",
    licence: "35267",
    address: "Gadshejs g",
    status: "Active",
    image: "",
  },
];

const emptyForm = {
  name: "",
  mobile: "",
  licence: "",
  address: "",
  status: "",
  image: "",
  imageFile: null,
};

const Drivermanagement = ({
  initialDrivers = defaultDrivers,
  onCreateDriver,
  onUpdateDriver,
  onDeleteDriver,
}) => {
  const [drivers, setDrivers] = useState(initialDrivers);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteId, setDeleteId] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");

  const [imagePreview, setImagePreview] = useState("");

  const filteredDrivers = useMemo(() => {
    return drivers.filter((driver) => {
      const query = search.toLowerCase();

      const matchesSearch =
        driver.name.toLowerCase().includes(query) ||
        driver.mobile.includes(query) ||
        driver.licence.toLowerCase().includes(query) ||
        driver.address.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" ||
        driver.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [drivers, search, statusFilter]);

  const showNotice = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3000);
  };

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: "",
    }));
  };

  const openAddDrawer = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setImagePreview("");
    setErrors({});
    setDrawerOpen(true);
  };

  const openEditDrawer = (driver) => {
    setEditingId(driver.id);

    setForm({
      name: driver.name || "",
      mobile: driver.mobile || "",
      licence: driver.licence || "",
      address: driver.address || "",
      status: driver.status || "Active",
      image: driver.image || "",
      imageFile: null,
    });

    setImagePreview(driver.image || "");
    setErrors({});
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    if (loading) return;

    setDrawerOpen(false);
    setEditingId(null);
    setForm({ ...emptyForm });
    setImagePreview("");
    setErrors({});
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setErrors((previous) => ({
        ...previous,
        image: "Only PNG, JPG and WEBP files are allowed.",
      }));
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrors((previous) => ({
        ...previous,
        image: "Image size must be less than 5 MB.",
      }));
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setImagePreview(reader.result);
    };

    reader.readAsDataURL(file);

    setForm((previous) => ({
      ...previous,
      imageFile: file,
      image: "",
    }));

    setErrors((previous) => ({
      ...previous,
      image: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Driver name is required.";
    }

    if (!/^[0-9]{10}$/.test(form.mobile.trim())) {
      newErrors.mobile = "Enter a valid 10-digit mobile number.";
    }

    if (!form.licence.trim()) {
      newErrors.licence = "Licence number is required.";
    }

    if (!form.address.trim()) {
      newErrors.address = "Address is required.";
    }

    if (form.address.length > 150) {
      newErrors.address = "Address cannot exceed 150 characters.";
    }

    if (!form.status) {
      newErrors.status = "Please select publish status.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    const payload = {
      name: form.name.trim(),
      mobile: form.mobile.trim(),
      licence: form.licence.trim(),
      address: form.address.trim(),
      status: form.status,
      image: form.image,
      imageFile: form.imageFile,
    };

    setLoading(true);

    try {
      if (editingId !== null) {
        let updatedDriver = {
          ...payload,
          id: editingId,
          image: imagePreview || form.image,
        };

        if (onUpdateDriver) {
          const response = await onUpdateDriver(editingId, payload);

          if (response && response.driver) {
            updatedDriver = response.driver;
          } else if (response && response.id) {
            updatedDriver = response;
          }
        }

        setDrivers((previous) =>
          previous.map((driver) =>
            driver.id === editingId
              ? { ...driver, ...updatedDriver }
              : driver
          )
        );

        showNotice("Driver updated successfully.");
      } else {
        let newDriver = {
          ...payload,
          id: Date.now(),
          image: imagePreview,
        };

        if (onCreateDriver) {
          const response = await onCreateDriver(payload);

          if (response && response.driver) {
            newDriver = response.driver;
          } else if (response && response.id) {
            newDriver = response;
          }
        }

        setDrivers((previous) => [
          ...previous,
          newDriver,
        ]);

        showNotice("New driver added successfully.");
      }

      setDrawerOpen(false);
      setEditingId(null);
      setForm({ ...emptyForm });
      setImagePreview("");
      setErrors({});
    } catch (error) {
      setErrors((previous) => ({
        ...previous,
        submit:
          error?.message ||
          "Something went wrong. Please try again.",
      }));
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    const driver = drivers.find((item) => item.id === deleteId);

    if (!driver) return;

    setLoading(true);

    try {
      if (onDeleteDriver) {
        await onDeleteDriver(deleteId);
      }

      setDrivers((previous) =>
        previous.filter((item) => item.id !== deleteId)
      );

      setDeleteId(null);
      showNotice("Driver deleted successfully.");
    } catch (error) {
      showNotice(
        error?.message || "Unable to delete driver."
      );
    } finally {
      setLoading(false);
    }
  };

  // EXCEL-COMPATIBLE CSV EXPORT
  const handleExcelExport = () => {
    const headers = [
      "S.No.",
      "Driver Name",
      "Mobile No.",
      "Licence No.",
      "Address",
      "Status",
    ];

    const rows = filteredDrivers.map((driver, index) => [
      index + 1,
      driver.name,
      driver.mobile,
      driver.licence,
      driver.address,
      driver.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value ?? "").replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\r\n");

    const blob = new Blob(
      ["\uFEFF" + csv],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Driver-Management.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  // PRINT
  const handlePrint = () => {
    window.print();
  };

  const activeCount = drivers.filter(
    (driver) => driver.status === "Active"
  ).length;

  const selectedDriver = drivers.find(
    (driver) => driver.id === deleteId
  );

  return (
    <div className="dm-page">

      {/* HEADER */}
      <div className="dm-header">
        <div className="dm-heading">
          <h2>Driver Management</h2>
          <p>Manage and maintain your transport drivers.</p>
        </div>

        <div className="dm-header-actions">
          <button
            type="button"
            className="dm-btn dm-print-btn"
            onClick={handlePrint}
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
            className="dm-btn dm-excel-btn"
            onClick={handleExcelExport}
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
            className="dm-btn dm-add-btn"
            onClick={openAddDrawer}
          >
            <span>+</span> Add Driver
          </button>
        </div>
      </div>

      {/* SUMMARY */}
      <div className="dm-summary">
        <div className="dm-summary-card">
          <div className="dm-summary-icon dm-blue-icon">D</div>
          <div>
            <span>Total Drivers</span>
            <strong>{drivers.length}</strong>
          </div>
        </div>

        <div className="dm-summary-card">
          <div className="dm-summary-icon dm-green-icon">✓</div>
          <div>
            <span>Active Drivers</span>
            <strong>{activeCount}</strong>
          </div>
        </div>

        <div className="dm-summary-card">
          <div className="dm-summary-icon dm-red-icon">!</div>
          <div>
            <span>Inactive Drivers</span>
            <strong>{drivers.length - activeCount}</strong>
          </div>
        </div>
      </div>

      {/* NOTIFICATION */}
      {notice && (
        <div className="dm-notice">
          <span>✓</span>
          {notice}
          <button
            type="button"
            onClick={() => setNotice("")}
          >
            ×
          </button>
        </div>
      )}

      {/* TABLE SECTION */}
      <div className="dm-table-section">

        <div className="dm-table-toolbar">
          <div className="dm-table-title">
            <h3>Driver List</h3>
            <span>{filteredDrivers.length} records</span>
          </div>

          <div className="dm-filters">
            <div className="dm-search">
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
                placeholder="Search driver..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter driver status"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="dm-table-scroll">
          <table className="dm-table">
            <thead>
              <tr>
                <th>S.NO.</th>
                <th>DRIVER NAME</th>
                <th>MOBILE NO</th>
                <th>LICENCE NO.</th>
                <th>ADDRESS</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredDrivers.length > 0 ? (
                filteredDrivers.map((driver, index) => (
                  <tr key={driver.id}>
                    <td>{index + 1}</td>

                    <td>
                      <div className="dm-driver-info">
                        <div className="dm-avatar">
                          {driver.image ? (
                            <img
                              src={driver.image}
                              alt={driver.name}
                            />
                          ) : (
                            <span>
                              {driver.name
                                .split(" ")
                                .map((word) => word[0])
                                .slice(0, 2)
                                .join("")
                                .toUpperCase()}
                            </span>
                          )}
                        </div>

                        <strong>{driver.name}</strong>
                      </div>
                    </td>

                    <td>{driver.mobile}</td>
                    <td>{driver.licence}</td>
                    <td>{driver.address}</td>

                    <td>
                      <span
                        className={`dm-status ${
                          driver.status === "Active"
                            ? "dm-active"
                            : "dm-inactive"
                        }`}
                      >
                        {driver.status.toUpperCase()}
                      </span>
                    </td>

                    <td>
                      <div className="dm-row-actions">
                        <button
                          type="button"
                          className="dm-edit-action"
                          title="Edit Driver"
                          aria-label={`Edit ${driver.name}`}
                          onClick={() => openEditDrawer(driver)}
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
                          className="dm-delete-action"
                          title="Delete Driver"
                          aria-label={`Delete ${driver.name}`}
                          onClick={() => setDeleteId(driver.id)}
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
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="dm-no-data">
                    <div className="dm-empty">
                      <span>⌕</span>
                      <strong>No drivers found</strong>
                      <p>Try another search or add a new driver.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="dm-table-footer">
          Showing {filteredDrivers.length} of {drivers.length} drivers
        </div>
      </div>

      {/* =====================================
          RIGHT SIDE DRAWER
      ===================================== */}

      {drawerOpen && (
        <div
          className="dm-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeDrawer();
          }}
        >
          <aside className="dm-drawer">

            <div className="dm-drawer-header">
              <h2>
                {editingId !== null
                  ? "Edit Driver"
                  : "Add New Driver"}
              </h2>

              <button
                type="button"
                className="dm-close"
                onClick={closeDrawer}
                disabled={loading}
                aria-label="Close drawer"
              >
                ×
              </button>
            </div>

            <form
              className="dm-form"
              onSubmit={handleSubmit}
            >
              <div className="dm-form-content">

                {/* DRIVER NAME */}
                <div className="dm-field">
                  <label>
                    Driver Name <span>*</span>
                  </label>

                  <input
                    type="text"
                    placeholder="Driver Name"
                    value={form.name}
                    onChange={(e) =>
                      updateField("name", e.target.value)
                    }
                    className={
                      errors.name ? "dm-input-error" : ""
                    }
                  />

                  {errors.name && (
                    <small>{errors.name}</small>
                  )}
                </div>

                {/* MOBILE */}
                <div className="dm-field">
                  <label>
                    Mobile No <span>*</span>
                  </label>

                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="Mobile No"
                    value={form.mobile}
                    onChange={(e) =>
                      updateField(
                        "mobile",
                        e.target.value.replace(/\D/g, "").slice(0, 10)
                      )
                    }
                    className={
                      errors.mobile ? "dm-input-error" : ""
                    }
                  />

                  {errors.mobile && (
                    <small>{errors.mobile}</small>
                  )}
                </div>

                {/* LICENCE */}
                <div className="dm-field">
                  <label>
                    Licence No <span>*</span>
                  </label>

                  <input
                    type="text"
                    placeholder="Licence No"
                    value={form.licence}
                    onChange={(e) =>
                      updateField("licence", e.target.value)
                    }
                    className={
                      errors.licence ? "dm-input-error" : ""
                    }
                  />

                  {errors.licence && (
                    <small>{errors.licence}</small>
                  )}
                </div>

                {/* ADDRESS */}
                <div className="dm-field dm-address-field">
                  <label>
                    Address <span>*</span>
                  </label>

                  <textarea
                    rows="3"
                    maxLength={150}
                    placeholder="Address"
                    value={form.address}
                    onChange={(e) =>
                      updateField("address", e.target.value)
                    }
                    className={
                      errors.address ? "dm-input-error" : ""
                    }
                  />

                  <div className="dm-char-count">
                    {form.address.length}/150 characters
                  </div>

                  {errors.address && (
                    <small>{errors.address}</small>
                  )}
                </div>

                {/* IMAGE UPLOAD */}
                <div className="dm-upload-area">
                  <input
                    type="file"
                    id="dm-driver-image"
                    accept=".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp"
                    onChange={handleImageChange}
                    hidden
                  />

                  {imagePreview ? (
                    <div className="dm-image-preview">
                      <img
                        src={imagePreview}
                        alt="Driver preview"
                      />

                      <div className="dm-preview-actions">
                        <span>Driver Photo</span>
                        <label htmlFor="dm-driver-image">
                          Change Photo
                        </label>
                      </div>

                      <button
                        type="button"
                        className="dm-remove-image"
                        onClick={() => {
                          setImagePreview("");
                          setForm((previous) => ({
                            ...previous,
                            image: "",
                            imageFile: null,
                          }));
                        }}
                      >
                        ×
                      </button>
                    </div>
                  ) : (
                    <label
                      htmlFor="dm-driver-image"
                      className="dm-upload-label"
                    >
                      <svg viewBox="0 0 24 24" fill="none">
                        <path
                          d="M12 16V4m0 0L7 9m5-5 5 5M4 16v4h16v-4"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>

                      <span className="dm-browse">Browse</span>
                      <span className="dm-upload-title">
                        Upload Your File Here
                      </span>
                      <span className="dm-upload-info">
                        <b>*</b> File supported .png, .jpg & .webp
                      </span>
                    </label>
                  )}

                  {errors.image && (
                    <small>{errors.image}</small>
                  )}
                </div>

                {/* PUBLISH STATUS */}
                <div className="dm-publish-box">
                  <h4>Publish Status</h4>

                  <div className="dm-radio-options">
                    <label>
                      <input
                        type="radio"
                        name="driverStatus"
                        value="Active"
                        checked={form.status === "Active"}
                        onChange={(e) =>
                          updateField("status", e.target.value)
                        }
                      />
                      <span>Active</span>
                    </label>

                    <label>
                      <input
                        type="radio"
                        name="driverStatus"
                        value="Inactive"
                        checked={form.status === "Inactive"}
                        onChange={(e) =>
                          updateField("status", e.target.value)
                        }
                      />
                      <span>InActive</span>
                    </label>
                  </div>

                  {errors.status && (
                    <small>{errors.status}</small>
                  )}
                </div>

                {errors.submit && (
                  <div className="dm-submit-error">
                    {errors.submit}
                  </div>
                )}

              </div>

              {/* DRAWER FOOTER */}
              <div className="dm-drawer-footer">
                <button
                  type="button"
                  className="dm-cancel-btn"
                  onClick={closeDrawer}
                  disabled={loading}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="dm-submit-btn"
                  disabled={loading}
                >
                  {loading
                    ? "Please wait..."
                    : editingId !== null
                    ? "Update"
                    : "Add"}
                </button>
              </div>

            </form>
          </aside>
        </div>
      )}

      {/* =====================================
          DELETE CONFIRMATION
      ===================================== */}

      {deleteId !== null && (
        <div
          className="dm-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !loading) {
              setDeleteId(null);
            }
          }}
        >
          <div className="dm-delete-modal">

            <div className="dm-delete-icon">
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

            <h3>Delete Driver?</h3>

            <p>
              Are you sure you want to delete{" "}
              <strong>{selectedDriver?.name}</strong>?
              This driver record will be permanently removed.
            </p>

            <div className="dm-modal-actions">
              <button
                type="button"
                className="dm-keep-btn"
                onClick={() => setDeleteId(null)}
                disabled={loading}
              >
                Cancel
              </button>

              <button
                type="button"
                className="dm-confirm-delete"
                onClick={handleDelete}
                disabled={loading}
              >
                {loading ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Drivermanagement;
