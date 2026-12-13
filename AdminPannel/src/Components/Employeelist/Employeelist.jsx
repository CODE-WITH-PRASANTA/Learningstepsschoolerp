
import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowLeft, Plus, Printer, FileSpreadsheet, Search, X,
  MoreVertical, Pencil, Trash2, Eye, UserPlus, UserRound,
  Check, Users, IdCard, Download, CheckCircle2,
  AlertTriangle, RefreshCw
} from "lucide-react";
import "./Employeelist.css";

const initialEmployees = [
  { id: 1, name: "RAMSWROOP VERMA", device: "N/A", mobile: "8984561230", designation: "Driver", department: "non-teaching", gender: "Male", dob: "", address: "abcd", status: "working" },
  { id: 2, name: "MUKESHA YADAV", device: "N/A", mobile: "9876543210", designation: "Teacher", department: "teaching", gender: "Male", dob: "", address: "Bhubaneswar", status: "working" },
  { id: 3, name: "MUKESH VERMA", device: "N/A", mobile: "9861234567", designation: "Teacher", department: "teaching", gender: "Male", dob: "", address: "Cuttack", status: "working" },
  { id: 4, name: "AMIT KUMAR", device: "N/A", mobile: "9123456780", designation: "Teacher", department: "teaching", gender: "Male", dob: "", address: "Bhubaneswar", status: "working" },
  { id: 5, name: "RANI", device: "N/A", mobile: "1230", designation: "Teacher", department: "teaching", gender: "Female", dob: "2004-02-04", address: "Patia", status: "working" },
  { id: 6, name: "DEMO", device: "N/A", mobile: "9694000003", designation: "Admin", department: "non-teaching", gender: "Male", dob: "", address: "School Campus", status: "working" },
  { id: 7, name: "BHAWANA", device: "N/A", mobile: "8572845375", designation: "Teacher", department: "teaching", gender: "Female", dob: "2026-11-19", address: "Bhubaneswar", status: "working" },
  { id: 8, name: "ANITA RANI", device: "N/A", mobile: "9802525353", designation: "Teacher", department: "teaching", gender: "Female", dob: "2026-07-02", address: "Jaydev Vihar", status: "working" },
  { id: 9, name: "PARAMJEET KAUR", device: "N/A", mobile: "8055352442", designation: "Teacher", department: "teaching", gender: "Female", dob: "2026-07-02", address: "Unit 4", status: "working" },
  { id: 10, name: "RASHMI", device: "N/A", mobile: "9315134699", designation: "Teacher", department: "teaching", gender: "Female", dob: "2026-07-02", address: "Saheed Nagar", status: "working" },
  { id: 11, name: "AJAY KUMAR", device: "N/A", mobile: "9467113543", designation: "Teacher", department: "teaching", gender: "Male", dob: "2026-07-02", address: "Old Town", status: "working" },
  { id: 12, name: "REKHA RANI", device: "N/A", mobile: "9729287296", designation: "Teacher", department: "teaching", gender: "Female", dob: "2026-07-02", address: "Patia", status: "working" },
  { id: 13, name: "SUNITA DEVI", device: "N/A", mobile: "9438123456", designation: "Teacher", department: "teaching", gender: "Female", dob: "1998-05-12", address: "Khandagiri", status: "relieved" },
  { id: 14, name: "RAJESH SAHU", device: "N/A", mobile: "9437001234", designation: "Accountant", department: "non-teaching", gender: "Male", dob: "1990-08-15", address: "Nayapalli", status: "relieved" }
];

const emptyForm = {
  name: "",
  device: "N/A",
  mobile: "",
  designation: "Teacher",
  department: "teaching",
  gender: "Male",
  dob: "",
  address: ""
};

const getInitials = (name = "") =>
  name.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join("").toUpperCase();

const formatDate = date => {
  if (!date) return "-";
  const parsed = new Date(date + "T00:00:00");
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("en-GB");
};

const EmployeeList = () => {
  const [employees, setEmployees] = useState(initialEmployees);
  const [activeTab, setActiveTab] = useState("working");
  const [department, setDepartment] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]);
  const [menuId, setMenuId] = useState(null);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [viewEmployee, setViewEmployee] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [toast, setToast] = useState("");
  const [idEmployee, setIdEmployee] = useState(null);

  const showToast = message => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  };

  const filteredEmployees = useMemo(() => {
    return employees.filter(employee => {
      const matchesTab = employee.status === activeTab;
      const matchesDepartment =
        department === "All" || employee.department === department;

      const query = search.trim().toLowerCase();
      const matchesSearch = !query || [
        employee.name,
        employee.mobile,
        employee.designation,
        employee.department,
        employee.address
      ].some(value => String(value || "").toLowerCase().includes(query));

      return matchesTab && matchesDepartment && matchesSearch;
    });
  }, [employees, activeTab, department, search]);

  const selectedVisible = filteredEmployees.length > 0 &&
    filteredEmployees.every(employee => selected.includes(employee.id));

  useEffect(() => {
    setSelected([]);
    setMenuId(null);
  }, [activeTab, department, search]);

  useEffect(() => {
    const isOpen = modal || viewEmployee || confirmDelete || idEmployee;
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = event => {
      if (event.key === "Escape") {
        setModal(null);
        setViewEmployee(null);
        setConfirmDelete(null);
        setIdEmployee(null);
        setMenuId(null);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [modal, viewEmployee, confirmDelete, idEmployee]);

  const openAdd = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setModal("add");
    setMenuId(null);
  };

  const openEdit = employee => {
    setEditingId(employee.id);
    setForm({
      name: employee.name || "",
      device: employee.device || "N/A",
      mobile: employee.mobile || "",
      designation: employee.designation || "Teacher",
      department: employee.department || "teaching",
      gender: employee.gender || "Male",
      dob: employee.dob || "",
      address: employee.address || ""
    });
    setModal("edit");
    setMenuId(null);
  };

  const closeModal = () => {
    setModal(null);
    setEditingId(null);
    setForm({ ...emptyForm });
  };

  const handleFormChange = event => {
    const { name, value } = event.target;
    setForm(previous => ({ ...previous, [name]: value }));
  };

  const saveEmployee = event => {
    event.preventDefault();

    if (!form.name.trim()) {
      showToast("Please enter employee name.");
      return;
    }

    if (form.mobile && !/^[0-9+\-\s]{7,15}$/.test(form.mobile.trim())) {
      showToast("Please enter a valid mobile number.");
      return;
    }

    if (modal === "edit") {
      setEmployees(previous => previous.map(employee =>
        employee.id === editingId
          ? { ...employee, ...form, name: form.name.trim() }
          : employee
      ));
      showToast("Employee updated successfully.");
    } else {
      const newEmployee = {
        ...form,
        id: Date.now(),
        name: form.name.trim(),
        status: "working"
      };

      setEmployees(previous => [newEmployee, ...previous]);
      setActiveTab("working");
      setDepartment("All");
      setSearch("");
      showToast("Employee added successfully.");
    }

    closeModal();
  };

  const deleteEmployee = () => {
    if (!confirmDelete) return;

    setEmployees(previous => previous.filter(employee =>
      employee.id !== confirmDelete.id
    ));

    setSelected(previous => previous.filter(id => id !== confirmDelete.id));
    setConfirmDelete(null);
    showToast("Employee deleted successfully.");
  };

  const toggleSelect = id => {
    setSelected(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedVisible) {
      setSelected(previous =>
        previous.filter(id => !filteredEmployees.some(employee => employee.id === id))
      );
    } else {
      setSelected(previous => [
        ...new Set([...previous, ...filteredEmployees.map(employee => employee.id)])
      ]);
    }
  };

  const exportExcel = () => {
    const rows = [
      ["S No", "Name", "Device ID", "Mobile", "Designation", "Department", "Gender", "DOB", "Address", "Status"],
      ...filteredEmployees.map((employee, index) => [
        index + 1,
        employee.name,
        employee.device,
        employee.mobile,
        employee.designation,
        employee.department,
        employee.gender,
        formatDate(employee.dob),
        employee.address,
        employee.status
      ])
    ];

    const csv = rows.map(row =>
      row.map(value => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")
    ).join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "employee-list.csv";
    link.click();
    URL.revokeObjectURL(url);
    showToast("Employee list exported.");
  };

  const printList = () => window.print();

  const printIDCard = () => {
    if (!idEmployee) return;

    document.body.classList.add("el-print-id");

    const cleanup = () => document.body.classList.remove("el-print-id");

    window.addEventListener("afterprint", cleanup, { once: true });
    window.print();
    window.setTimeout(cleanup, 1500);
  };

  const openIDCard = employee => {
    setIdEmployee(employee);
    setMenuId(null);
  };

  const moveToRelieved = employee => {
    setEmployees(previous => previous.map(item =>
      item.id === employee.id
        ? { ...item, status: item.status === "working" ? "relieved" : "working" }
        : item
    ));

    setMenuId(null);

    showToast(employee.status === "working"
      ? "Employee moved to relieved staff."
      : "Employee restored to working staff."
    );
  };

  const renderActions = (employee, mobile = false) => (
    <div className={`el-action-wrap ${mobile ? "el-mobile-menu-wrap" : ""}`}>
      <button
        type="button"
        className={`el-more-btn ${menuId === employee.id ? "open" : ""}`}
        onClick={() => setMenuId(menuId === employee.id ? null : employee.id)}
        aria-label="Employee actions"
      >
        <MoreVertical size={19} />
      </button>

      {menuId === employee.id && (
        <div className={`el-action-menu ${mobile ? "el-mobile-action-menu" : ""}`}>
          <button type="button" onClick={() => {
            setViewEmployee(employee);
            setMenuId(null);
          }}>
            <Eye size={15} /> View Details
          </button>

          <button type="button" onClick={() => openEdit(employee)}>
            <Pencil size={15} /> Edit Employee
          </button>

          <button type="button" onClick={() => openIDCard(employee)}>
            <IdCard size={15} /> Print ID Card
          </button>

          <button type="button" onClick={() => moveToRelieved(employee)}>
            <RefreshCw size={15} />
            {employee.status === "working" ? "Relieve Staff" : "Restore Staff"}
          </button>

          <button
            type="button"
            className="el-danger-action"
            onClick={() => {
              setConfirmDelete(employee);
              setMenuId(null);
            }}
          >
            <Trash2 size={15} /> Delete
          </button>
        </div>
      )}
    </div>
  );

  const renderMobileCard = (employee, index) => (
    <article className="el-mobile-card" key={employee.id}>
      <div className="el-mobile-card-top">
        <label className="el-mobile-select">
          <input
            type="checkbox"
            checked={selected.includes(employee.id)}
            onChange={() => toggleSelect(employee.id)}
          />
        </label>

        <div className="el-avatar">{getInitials(employee.name)}</div>

        <div className="el-mobile-identity">
          <h3>{employee.name}</h3>
          <span>{employee.designation} · #{index + 1}</span>
        </div>

        {renderActions(employee, true)}
      </div>

      <div className="el-mobile-card-details">
        <div><span>Mobile Number</span><strong>{employee.mobile || "—"}</strong></div>
        <div><span>Department</span><strong>{employee.department || "—"}</strong></div>
        <div><span>Device ID</span><strong>{employee.device || "N/A"}</strong></div>
        <div><span>Gender</span><strong>{employee.gender || "—"}</strong></div>
        <div><span>Date of Birth</span><strong>{formatDate(employee.dob)}</strong></div>
        <div><span>Address</span><strong>{employee.address || "—"}</strong></div>
      </div>

      <div className="el-mobile-card-footer">
        <span className={`el-status ${employee.status === "relieved" ? "relieved" : ""}`}>
          <i /> {employee.status === "working" ? "Working Staff" : "Relieved Staff"}
        </span>

        <button
          type="button"
          className="el-mobile-view-btn"
          onClick={() => setViewEmployee(employee)}
        >
          <Eye size={14} /> View Profile
        </button>
      </div>
    </article>
  );

  const modalUI = modal && createPortal(
    <div
      className="el-overlay"
      onMouseDown={event => {
        if (event.target === event.currentTarget) closeModal();
      }}
    >
      <section className="el-modal" role="dialog" aria-modal="true" aria-labelledby="el-modal-title">
        <header className="el-modal-header">
          <div className="el-modal-heading">
            <span className="el-modal-icon">
              {modal === "add" ? <UserPlus size={21} /> : <Pencil size={20} />}
            </span>

            <div>
              <h2 id="el-modal-title">
                {modal === "add" ? "Add Employee" : "Edit Employee"}
              </h2>
              <p>
                {modal === "add"
                  ? "Enter employee information below."
                  : "Update the employee information."}
              </p>
            </div>
          </div>

          <div className="el-modal-header-actions">
            <button
              type="submit"
              form="el-employee-form"
              className="el-header-submit"
            >
              {modal === "add" ? <Plus size={15} /> : <Check size={15} />}
              {modal === "add" ? "ADD" : "UPDATE"}
            </button>

            <button
              type="button"
              className="el-modal-close"
              onClick={closeModal}
              aria-label="Close popup"
            >
              <X size={19} />
            </button>
          </div>
        </header>

        <form id="el-employee-form" className="el-form" onSubmit={saveEmployee}>
          <div className="el-form-grid">
            <div className="el-form-field full">
              <label>Employee Name <span>*</span></label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleFormChange}
                placeholder="Enter employee full name"
                required
                autoFocus
              />
            </div>

            <div className="el-form-field">
              <label>Device ID</label>
              <input
                type="text"
                name="device"
                value={form.device}
                onChange={handleFormChange}
                placeholder="Enter device ID"
              />
            </div>

            <div className="el-form-field">
              <label>Mobile Number</label>
              <input
                type="tel"
                name="mobile"
                value={form.mobile}
                onChange={handleFormChange}
                placeholder="Enter mobile number"
                maxLength={15}
              />
            </div>

            <div className="el-form-field">
              <label>Designation <span>*</span></label>
              <select name="designation" value={form.designation} onChange={handleFormChange}>
                <option>Teacher</option>
                <option>Principal</option>
                <option>Vice Principal</option>
                <option>Admin</option>
                <option>Accountant</option>
                <option>Driver</option>
                <option>Librarian</option>
                <option>Clerk</option>
                <option>Peon</option>
                <option>Other</option>
              </select>
            </div>

            <div className="el-form-field">
              <label>Department <span>*</span></label>
              <select name="department" value={form.department} onChange={handleFormChange}>
                <option value="teaching">Teaching</option>
                <option value="non-teaching">Non-Teaching</option>
              </select>
            </div>

            <div className="el-form-field">
              <label>Gender</label>
              <select name="gender" value={form.gender} onChange={handleFormChange}>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            <div className="el-form-field">
              <label>Date of Birth</label>
              <input
                type="date"
                name="dob"
                value={form.dob}
                onChange={handleFormChange}
              />
            </div>

            <div className="el-form-field full">
              <label>Address</label>
              <textarea
                name="address"
                value={form.address}
                onChange={handleFormChange}
                placeholder="Enter complete address"
                rows={3}
              />
            </div>
          </div>

          <footer className="el-modal-footer">
            <button type="button" className="el-cancel-btn" onClick={closeModal}>
              <X size={15} /> Cancel
            </button>

            <button type="submit" className="el-save-btn">
              {modal === "add" ? <Plus size={15} /> : <Check size={15} />}
              {modal === "add" ? "Add Employee" : "Update Employee"}
            </button>
          </footer>
        </form>
      </section>
    </div>,
    document.body
  );

  const viewUI = viewEmployee && createPortal(
    <div
      className="el-overlay"
      onMouseDown={event => {
        if (event.target === event.currentTarget) setViewEmployee(null);
      }}
    >
      <section className="el-modal el-view-modal" role="dialog" aria-modal="true">
        <header className="el-modal-header">
          <div className="el-modal-heading">
            <span className="el-modal-icon"><UserRound size={21} /></span>
            <div>
              <h2>Employee Details</h2>
              <p>Complete employee profile</p>
            </div>
          </div>

          <button
            type="button"
            className="el-modal-close"
            onClick={() => setViewEmployee(null)}
          >
            <X size={19} />
          </button>
        </header>

        <div className="el-view-body">
          <div className="el-view-profile">
            <div className="el-view-avatar">{getInitials(viewEmployee.name)}</div>
            <h3>{viewEmployee.name}</h3>
            <span>{viewEmployee.designation}</span>
            <span className={`el-status ${viewEmployee.status === "relieved" ? "relieved" : ""}`}>
              <i /> {viewEmployee.status === "working" ? "Working Staff" : "Relieved Staff"}
            </span>
          </div>

          <div className="el-view-grid">
            <div><span>Device ID</span><strong>{viewEmployee.device || "N/A"}</strong></div>
            <div><span>Mobile Number</span><strong>{viewEmployee.mobile || "—"}</strong></div>
            <div><span>Designation</span><strong>{viewEmployee.designation}</strong></div>
            <div><span>Department</span><strong>{viewEmployee.department}</strong></div>
            <div><span>Gender</span><strong>{viewEmployee.gender || "—"}</strong></div>
            <div><span>Date of Birth</span><strong>{formatDate(viewEmployee.dob)}</strong></div>
            <div className="el-view-full">
              <span>Address</span>
              <strong>{viewEmployee.address || "—"}</strong>
            </div>
          </div>
        </div>

        <footer className="el-modal-footer">
          <button className="el-cancel-btn" onClick={() => setViewEmployee(null)}>
            Close
          </button>

          <button
            className="el-save-btn"
            onClick={() => {
              const employee = viewEmployee;
              setViewEmployee(null);
              openEdit(employee);
            }}
          >
            <Pencil size={15} /> Edit Employee
          </button>
        </footer>
      </section>
    </div>,
    document.body
  );

  /* DELETE POPUP - ORIGINAL DESIGN AND FUNCTIONALITY */
  const deleteUI = confirmDelete && createPortal(
    <div
      className="el-overlay el-confirm-overlay"
      onMouseDown={event => {
        if (event.target === event.currentTarget) setConfirmDelete(null);
      }}
    >
      <section className="el-confirm-modal" role="alertdialog" aria-modal="true">
        <div className="el-delete-icon"><AlertTriangle size={26} /></div>
        <h2>Delete Employee?</h2>
        <p>
          Are you sure you want to delete{" "}
          <strong>{confirmDelete.name}</strong>?
          This action cannot be undone.
        </p>

        <div className="el-confirm-actions">
          <button className="el-cancel-btn" onClick={() => setConfirmDelete(null)}>
            Cancel
          </button>

          <button className="el-delete-btn" onClick={deleteEmployee}>
            <Trash2 size={15} /> Delete
          </button>
        </div>
      </section>
    </div>,
    document.body
  );

  const idUI = idEmployee && createPortal(
    <div
      className="el-overlay"
      onMouseDown={event => {
        if (event.target === event.currentTarget) setIdEmployee(null);
      }}
    >
      <section className="el-modal el-id-modal">
        <header className="el-modal-header">
          <div className="el-modal-heading">
            <span className="el-modal-icon"><IdCard size={21} /></span>
            <div>
              <h2>Employee ID Card</h2>
              <p>Preview and print employee ID</p>
            </div>
          </div>

          <button className="el-modal-close" onClick={() => setIdEmployee(null)}>
            <X size={19} />
          </button>
        </header>

        <div className="el-id-preview">
          <div className="el-id-school">SCHOOL EMPLOYEE IDENTITY CARD</div>

          <div className="el-id-content">
            <div className="el-id-avatar">{getInitials(idEmployee.name)}</div>
            <div>
              <h3>{idEmployee.name}</h3>
              <p><strong>Designation:</strong> {idEmployee.designation}</p>
              <p><strong>Department:</strong> {idEmployee.department}</p>
              <p><strong>Mobile:</strong> {idEmployee.mobile || "—"}</p>
              <p><strong>Employee ID:</strong> EL-{idEmployee.id}</p>
            </div>
          </div>

          <div className="el-id-bottom">AUTHORIZED STAFF</div>
        </div>

        <footer className="el-modal-footer">
          <button className="el-cancel-btn" onClick={() => setIdEmployee(null)}>
            Close
          </button>
          <button className="el-save-btn" onClick={printIDCard}>
            <Printer size={15} /> Print ID Card
          </button>
        </footer>
      </section>
    </div>,
    document.body
  );

  return (
    <div
      className="employeelist-page"
      onClick={() => {
        if (menuId !== null) setMenuId(null);
      }}
    >
      <header className="el-header">
        <div className="el-header-left">
          <button className="el-back-btn" onClick={() => window.history.back()}>
            <ArrowLeft size={19} />
          </button>

          <div className="el-heading">
            <h1>Employee List</h1>
            <div className="el-breadcrumb">
              <span>Home</span><i>›</i><span>Staff</span><i>›</i>
              <strong>Staff List</strong>
            </div>
          </div>
        </div>

        <div className="el-header-actions">
          <button
            className="el-action-btn el-id-btn"
            onClick={() => {
              if (selected.length === 1) {
                const employee = employees.find(item => item.id === selected[0]);
                openIDCard(employee);
              } else if (selected.length > 1) {
                showToast("Select only one employee for ID card.");
              } else {
                showToast("Please select an employee first.");
              }
            }}
          >
            <IdCard size={14} /> Print ID Card
          </button>

          <button className="el-action-btn el-excel-btn" onClick={exportExcel}>
            <FileSpreadsheet size={17} />
          </button>

          <button className="el-action-btn el-add-btn" onClick={openAdd}>
            <Plus size={16} /> Add Staff
          </button>

          <button className="el-action-btn el-header-print" onClick={printList}>
            <Printer size={17} />
          </button>
        </div>
      </header>

      <main className="el-main">
        <div className="el-tabs">
          <button
            className={`el-tab ${activeTab === "working" ? "active" : ""}`}
            onClick={() => setActiveTab("working")}
          >
            Working Staff
            <span className="el-tab-count">
              {employees.filter(e => e.status === "working").length}
            </span>
          </button>

          <button
            className={`el-tab ${activeTab === "relieved" ? "active" : ""}`}
            onClick={() => setActiveTab("relieved")}
          >
            Relieved Staff
            <span className="el-tab-count">
              {employees.filter(e => e.status === "relieved").length}
            </span>
          </button>
        </div>

        <div className="el-toolbar" onClick={event => event.stopPropagation()}>
          <div className="el-filter-group">
            <label>Department <span>*</span></label>
            <select value={department} onChange={event => setDepartment(event.target.value)}>
              <option value="All">All</option>
              <option value="teaching">Teaching</option>
              <option value="non-teaching">Non-Teaching</option>
            </select>
          </div>

          <label className="el-search">
            <Search size={16} />
            <input
              type="search"
              placeholder="Search name, mobile, designation..."
              value={search}
              onChange={event => setSearch(event.target.value)}
            />
            {search && (
              <button type="button" onClick={() => setSearch("")}>
                <X size={15} />
              </button>
            )}
          </label>
        </div>

        {selected.length > 0 && (
          <div className="el-selection-bar">
            <span>{selected.length} employee(s) selected</span>
            <div>
              <button onClick={exportExcel}><Download size={14} /> Export</button>
              <button onClick={() => setSelected([])}><X size={14} /> Clear</button>
            </div>
          </div>
        )}

        {filteredEmployees.length > 0 ? (
          <>
            <div className="el-table-wrap" onClick={event => event.stopPropagation()}>
              <table className="el-table">
                <thead>
                  <tr>
                    <th className="el-check-cell">
                      <input type="checkbox" checked={selectedVisible} onChange={toggleSelectAll} />
                    </th>
                    <th>S NO</th>
                    <th>NAME</th>
                    <th>DEVICE ID</th>
                    <th>MOBILE</th>
                    <th>DESIGNATION</th>
                    <th>DEPARTMENT</th>
                    <th>GENDER</th>
                    <th>DOB</th>
                    <th>ADDRESS</th>
                    <th>ACTION</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredEmployees.map((employee, index) => (
                    <tr key={employee.id}>
                      <td className="el-check-cell">
                        <input
                          type="checkbox"
                          checked={selected.includes(employee.id)}
                          onChange={() => toggleSelect(employee.id)}
                        />
                      </td>
                      <td>{index + 1}</td>
                      <td className="el-name-cell">{employee.name}</td>
                      <td>{employee.device || "N/A"}</td>
                      <td>{employee.mobile || "—"}</td>
                      <td>{employee.designation}</td>
                      <td>{employee.department}</td>
                      <td>{employee.gender || "—"}</td>
                      <td>{formatDate(employee.dob)}</td>
                      <td className="el-address-cell">{employee.address || "—"}</td>
                      <td className="el-action-cell" onClick={event => event.stopPropagation()}>
                        {renderActions(employee)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="el-mobile-list" onClick={event => event.stopPropagation()}>
              {filteredEmployees.map((employee, index) => renderMobileCard(employee, index))}
            </div>

            <div className="el-table-footer">
              <span>
                Showing <strong>{filteredEmployees.length}</strong> of{" "}
                <strong>{employees.filter(e => e.status === activeTab).length}</strong> employees
              </span>
              <span>Selected: <strong>{selected.length}</strong></span>
            </div>
          </>
        ) : (
          <div className="el-empty">
            <div><Users size={26} /></div>
            <h3>No Employees Found</h3>
            <p>Try changing your filters or add a new employee.</p>
            <button onClick={openAdd}><Plus size={14} /> Add Employee</button>
          </div>
        )}
      </main>

      {modalUI}
      {viewUI}
      {deleteUI}
      {idUI}

      {toast && createPortal(
        <div className="el-toast">
          <CheckCircle2 size={17} /> {toast}
        </div>,
        document.body
      )}
    </div>
  );
};

export default EmployeeList;
