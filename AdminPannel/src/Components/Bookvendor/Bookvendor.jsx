
import React, { useMemo, useState } from "react";
import {
  Plus,
  X,
  Pencil,
  Trash2,
  RotateCcw,
  Search,
  FileSpreadsheet,
  Users,
} from "lucide-react";
import "./Bookvendor.css";

const INITIAL_FORM = {
  vendorName: "",
  contactNumber: "",
  email: "",
  pan: "",
  gst: "",
  address: "",
};

const DUMMY_VENDORS = [
  {
    id: 1,
    vendorName: "ABC Book Distributors",
    contactNumber: "9876543210",
    email: "abcbooks@gmail.com",
    pan: "ABCDE1234F",
    gst: "21ABCDE1234F1Z5",
    address: "Unit 4, Bhubaneswar, Odisha",
  },
  {
    id: 2,
    vendorName: "Odisha Educational Suppliers",
    contactNumber: "9861234567",
    email: "odishaedu@gmail.com",
    pan: "FGHIJ5678K",
    gst: "21FGHIJ5678K1Z2",
    address: "Cuttack Road, Bhubaneswar, Odisha",
  },
  {
    id: 3,
    vendorName: "Modern Library House",
    contactNumber: "9123456789",
    email: "modernlibrary@gmail.com",
    pan: "KLMNO1234P",
    gst: "21KLMNO1234P1Z8",
    address: "Master Canteen, Bhubaneswar, Odisha",
  },
  {
    id: 4,
    vendorName: "National Book Agency",
    contactNumber: "9345678120",
    email: "nationalbook@gmail.com",
    pan: "PQRST5678U",
    gst: "21PQRST5678U1Z6",
    address: "Janpath, Bhubaneswar, Odisha",
  },
  {
    id: 5,
    vendorName: "Smart School Stationers",
    contactNumber: "9654321870",
    email: "smartschool@gmail.com",
    pan: "UVWXY1234Z",
    gst: "21UVWXY1234Z1Z4",
    address: "Saheed Nagar, Bhubaneswar, Odisha",
  },
];

const Bookvendor = () => {
  const [vendors, setVendors] = useState(DUMMY_VENDORS);

  const [searchText, setSearchText] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState(null);

  const [deleteId, setDeleteId] = useState(null);

  // SEARCH
  const filteredVendors = useMemo(() => {
    const term = appliedSearch.trim().toLowerCase();

    if (!term) return vendors;

    return vendors.filter((vendor) =>
      [
        vendor.vendorName,
        vendor.contactNumber,
        vendor.email,
        vendor.pan,
        vendor.gst,
        vendor.address,
      ].some((value) =>
        String(value || "").toLowerCase().includes(term)
      )
    );
  }, [vendors, appliedSearch]);

  const handleSearch = (e) => {
    e.preventDefault();
    setAppliedSearch(searchText);
  };

  const handleReset = () => {
    setSearchText("");
    setAppliedSearch("");
  };

  // OPEN ADD
  const openAddVendor = () => {
    setFormData(INITIAL_FORM);
    setEditingId(null);
    setDrawerOpen(true);
  };

  // OPEN EDIT
  const handleEdit = (vendor) => {
    setFormData({
      vendorName: vendor.vendorName,
      contactNumber: vendor.contactNumber,
      email: vendor.email,
      pan: vendor.pan,
      gst: vendor.gst,
      address: vendor.address,
    });

    setEditingId(vendor.id);
    setDrawerOpen(true);
  };

  // CLOSE DRAWER
  const closeDrawer = () => {
    setDrawerOpen(false);
    setFormData(INITIAL_FORM);
    setEditingId(null);
  };

  // INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ADD / UPDATE
  const handleSubmit = (e) => {
    e.preventDefault();

    const vendorData = {
      ...formData,
      id: editingId || Date.now(),
    };

    if (editingId) {
      setVendors((prev) =>
        prev.map((vendor) =>
          vendor.id === editingId ? vendorData : vendor
        )
      );
    } else {
      setVendors((prev) => [...prev, vendorData]);
    }

    closeDrawer();
    setSearchText("");
    setAppliedSearch("");
  };

  // DELETE
  const handleDelete = () => {
    setVendors((prev) =>
      prev.filter((vendor) => vendor.id !== deleteId)
    );

    setDeleteId(null);
  };

  // EXCEL DOWNLOAD
  const downloadExcel = () => {
    const headers = [
      "S. No.",
      "Vendor Name",
      "Contact Number",
      "Email",
      "PAN",
      "GST Number",
      "Address",
    ];

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const rows = vendors.map((vendor, index) =>
      [
        index + 1,
        vendor.vendorName,
        vendor.contactNumber,
        vendor.email,
        vendor.pan,
        vendor.gst,
        vendor.address,
      ]
        .map(escapeCSV)
        .join(",")
    );

    const csv = [
      headers.map(escapeCSV).join(","),
      ...rows,
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Book_Vendor_List.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  const selectedVendor = vendors.find(
    (vendor) => vendor.id === deleteId
  );

  return (
    <div className="bookvendor-page">

      {/* SEARCH SECTION */}
      <div className="bookvendor-toolbar">
        <form
          className="bookvendor-search-form"
          onSubmit={handleSearch}
        >
          <div className="bookvendor-search-box">
            <label htmlFor="vendorSearch">
              Search By Vendor Name <span>*</span>
            </label>

            <input
              id="vendorSearch"
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>

          <button type="submit" className="bookvendor-get-btn">
            Get
          </button>

          <button
            type="button"
            className="bookvendor-reset-btn"
            onClick={handleReset}
          >
            <RotateCcw size={14} />
            Reset
          </button>
        </form>
      </div>

      {/* ACTION BUTTONS */}
      <div className="bookvendor-actions">
        <button
          type="button"
          className="bookvendor-excel-btn"
          onClick={downloadExcel}
        >
          <FileSpreadsheet size={16} />
          Excel Download
        </button>

        <button
          type="button"
          className="bookvendor-add-btn"
          onClick={openAddVendor}
        >
          <Plus size={17} />
          Add Vendor
        </button>
      </div>

      {/* VENDOR TABLE */}
      {filteredVendors.length > 0 ? (
        <div className="bookvendor-table-wrapper">
          <table className="bookvendor-table">
            <thead>
              <tr>
                <th>S. NO.</th>
                <th>VENDOR NAME</th>
                <th>CONTACT</th>
                <th>EMAIL</th>
                <th>PAN</th>
                <th>GST</th>
                <th>ADDRESS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredVendors.map((vendor, index) => (
                <tr key={vendor.id}>
                  <td>{index + 1}</td>

                  <td className="bookvendor-name">
                    {vendor.vendorName}
                  </td>

                  <td>{vendor.contactNumber}</td>
                  <td>{vendor.email}</td>
                  <td>{vendor.pan}</td>
                  <td>{vendor.gst}</td>

                  <td className="bookvendor-address">
                    {vendor.address}
                  </td>

                  <td>
                    <div className="bookvendor-row-actions">
                      <button
                        type="button"
                        className="bookvendor-edit-icon"
                        title="Edit Vendor"
                        onClick={() => handleEdit(vendor)}
                      >
                        <Pencil size={15} />
                      </button>

                      <button
                        type="button"
                        className="bookvendor-delete-icon"
                        title="Delete Vendor"
                        onClick={() => setDeleteId(vendor.id)}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bookvendor-empty">
          <div className="bookvendor-empty-icon">
            <Users size={32} />
          </div>

          <h3>
            {appliedSearch.trim()
              ? "No Result Found"
              : "No Vendor Found"}
          </h3>

          {appliedSearch.trim() && (
            <p>
              No vendor matches your search. Please try another keyword.
            </p>
          )}
        </div>
      )}

      {/* =====================================
          ADD / EDIT DRAWER
      ===================================== */}

      {drawerOpen && (
        <div
          className="bookvendor-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeDrawer();
          }}
        >
          <form
            className="bookvendor-drawer"
            onSubmit={handleSubmit}
          >
            {/* FIXED HEADER */}
            <div className="bookvendor-drawer-header">
              <h2>
                {editingId ? "Edit Vendor" : "Add New Vendor"}
              </h2>

              <div className="bookvendor-header-right">

                {/* MOBILE UPDATE / ADD BESIDE X */}
                <button
                  type="submit"
                  className="bookvendor-mobile-add"
                >
                  {editingId ? "Update" : "Add"}
                </button>

                {/* EXISTING X BUTTON */}
                <button
                  type="button"
                  className="bookvendor-close-btn"
                  onClick={closeDrawer}
                  aria-label="Close popup"
                >
                  <X size={23} />
                </button>
              </div>
            </div>

            {/* SCROLLABLE FORM BODY */}
            <div className="bookvendor-drawer-body">
              <div className="bookvendor-form-grid">

                <div className="bookvendor-form-group">
                  <input
                    type="text"
                    name="vendorName"
                    placeholder="Vendor Name *"
                    value={formData.vendorName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="bookvendor-form-group">
                  <input
                    type="tel"
                    name="contactNumber"
                    placeholder="Contact Number *"
                    value={formData.contactNumber}
                    onChange={(e) => {
                      const value = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 10);

                      setFormData((prev) => ({
                        ...prev,
                        contactNumber: value,
                      }));
                    }}
                    pattern="[6-9][0-9]{9}"
                    title="Enter a valid 10-digit mobile number"
                    maxLength={10}
                    required
                  />
                </div>

                <div className="bookvendor-form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="bookvendor-form-group">
                  <input
                    type="text"
                    name="pan"
                    placeholder="PAN Number"
                    value={formData.pan}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        pan: e.target.value.toUpperCase().slice(0, 10),
                      }))
                    }
                    maxLength={10}
                    pattern="[A-Z]{5}[0-9]{4}[A-Z]"
                    title="Enter a valid PAN number"
                  />
                </div>

                <div className="bookvendor-form-group">
                  <input
                    type="text"
                    name="gst"
                    placeholder="GST Number"
                    value={formData.gst}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        gst: e.target.value.toUpperCase().slice(0, 15),
                      }))
                    }
                    maxLength={15}
                    pattern="[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]"
                    title="Enter a valid GST number"
                  />
                </div>

                <div className="bookvendor-form-group bookvendor-full-width">
                  <textarea
                    name="address"
                    placeholder="Address *"
                    value={formData.address}
                    onChange={handleChange}
                    rows={4}
                    required
                  />
                </div>

              </div>
            </div>

            {/* DESKTOP FOOTER */}
            <div className="bookvendor-drawer-footer">
              <button
                type="button"
                className="bookvendor-cancel-btn"
                onClick={closeDrawer}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="bookvendor-submit-btn"
              >
                {editingId ? "Update" : "Add"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* =====================================
          DELETE CONFIRMATION POPUP
      ===================================== */}

      {deleteId !== null && (
        <div
          className="bookvendor-delete-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setDeleteId(null);
            }
          }}
        >
          <div className="bookvendor-delete-modal">

            {/* DELETE POPUP HEADER */}
            <div className="bookvendor-delete-header">
              <h3>Delete Vendor</h3>

              <div className="bookvendor-delete-header-actions">
                {/* MOBILE DELETE BUTTON BESIDE X */}
                <button
                  type="button"
                  className="bookvendor-mobile-delete"
                  onClick={handleDelete}
                >
                  Delete
                </button>

                <button
                  type="button"
                  className="bookvendor-delete-close"
                  onClick={() => setDeleteId(null)}
                  aria-label="Close delete popup"
                >
                  <X size={22} />
                </button>
              </div>
            </div>

            <div className="bookvendor-delete-content">
              <div className="bookvendor-delete-icon">
                <Trash2 size={25} />
              </div>

              <h4>Are you sure?</h4>

              <p>
                Do you really want to delete
                <strong>
                  {" "}{selectedVendor?.vendorName}
                </strong>
                ? This action cannot be undone.
              </p>
            </div>

            {/* DESKTOP DELETE FOOTER */}
            <div className="bookvendor-delete-footer">
              <button
                type="button"
                className="bookvendor-delete-cancel"
                onClick={() => setDeleteId(null)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="bookvendor-delete-confirm"
                onClick={handleDelete}
              >
                <Trash2 size={15} />
                Delete
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Bookvendor;
