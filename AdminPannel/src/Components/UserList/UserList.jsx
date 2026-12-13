import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  Plus,
  Search,
  RotateCcw,
  Eye,
  EyeOff,
  Pencil,
  Trash2,
  X,
  ChevronLeft,
  ChevronRight,
  Check,
  AlertTriangle,
  Users,
} from "lucide-react";
import "./UserList.css";

const initialUsers = [
  {
    id: 1,
    name: "demo school",
    contact: "9694000003",
    email: "info@websquaresoftware.com",
    role: "Admin",
    status: "Active",
    password: "123456",
  },
  {
    id: 2,
    name: "Nandani",
    contact: "9694000003",
    email: "abc@gmail.com",
    role: "Admin",
    status: "Active",
    password: "123456",
  },
];

const emptyForm = {
  name: "",
  contact: "",
  email: "",
  role: "Admin",
  password: "",
};

const roleOptions = ["Admin", "Student", "Sub Admin"];

export default function UserList() {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [popupType, setPopupType] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [selectedUser, setSelectedUser] = useState(null);
  const [visiblePasswords, setVisiblePasswords] = useState({});
  const [showFormPassword, setShowFormPassword] = useState(false);
  const [deletePosition, setDeletePosition] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [error, setError] = useState("");

  const filteredUsers = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return users;

    return users.filter((user) =>
      [
        user.name,
        user.contact,
        user.email,
        user.role,
        user.status,
      ].some((item) => String(item).toLowerCase().includes(value))
    );
  }, [users, search]);

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  useEffect(() => {
    setPage(1);
  }, [search, pageSize]);

  // Prevent background scrolling while any popup is open.
  useEffect(() => {
    if (!popupType && !deleteTarget) return;

    const scrollY = window.scrollY;
    const body = document.body;
    const previousStyles = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
    };

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";

    return () => {
      body.style.position = previousStyles.position;
      body.style.top = previousStyles.top;
      body.style.left = previousStyles.left;
      body.style.right = previousStyles.right;
      body.style.width = previousStyles.width;
      body.style.overflow = previousStyles.overflow;
      window.scrollTo(0, scrollY);
    };
  }, [popupType, deleteTarget]);

  // Close popups with Escape.
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeAllPopups();
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  });

  const closeAllPopups = () => {
    setPopupType("");
    setDeleteTarget(null);
    setDeletePosition(null);
    setSelectedUser(null);
    setForm(emptyForm);
    setError("");
    setShowFormPassword(false);
  };

  const openAddPopup = () => {
    setForm(emptyForm);
    setSelectedUser(null);
    setError("");
    setShowFormPassword(false);
    setPopupType("add");
  };

  const openEditPopup = (user) => {
    setSelectedUser(user);
    setForm({
      name: user.name,
      contact: user.contact,
      email: user.email,
      role: user.role,
      password: user.password,
    });
    setError("");
    setShowFormPassword(false);
    setPopupType("edit");
  };

  const updateForm = (field, value) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const validateForm = () => {
    if (
      !form.name.trim() ||
      !form.contact.trim() ||
      !form.email.trim() ||
      !form.role ||
      !form.password.trim()
    ) {
      setError("Please fill in all required fields.");
      return false;
    }

    if (!/^[0-9]{10,15}$/.test(form.contact.trim())) {
      setError("Please enter a valid contact number.");
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return false;
    }

    return true;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    const cleanForm = {
      name: form.name.trim(),
      contact: form.contact.trim(),
      email: form.email.trim(),
      role: form.role,
      password: form.password,
    };

    if (popupType === "add") {
      const newUser = {
        id: Date.now(),
        ...cleanForm,
        status: "Active",
      };

      setUsers((previous) => [newUser, ...previous]);
      setPage(1);
    } else if (popupType === "edit" && selectedUser) {
      setUsers((previous) =>
        previous.map((user) =>
          user.id === selectedUser.id ? { ...user, ...cleanForm } : user
        )
      );
    }

    closeAllPopups();
  };

  const openDeletePopup = (user, event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const popupWidth = Math.min(340, window.innerWidth - 24);
    const popupHeight = 190;
    const margin = 12;

    let left = rect.right - popupWidth;
    left = Math.max(margin, Math.min(left, window.innerWidth - popupWidth - margin));

    let top = rect.bottom + 10;

    if (top + popupHeight > window.innerHeight - margin) {
      top = rect.top - popupHeight - 10;
    }

    top = Math.max(margin, Math.min(top, window.innerHeight - popupHeight - margin));

    setDeleteTarget(user);
    setDeletePosition({ top, left, width: popupWidth });
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;

    setUsers((previous) =>
      previous.filter((user) => user.id !== deleteTarget.id)
    );

    setDeleteTarget(null);
    setDeletePosition(null);
  };

  const toggleStatus = (userId) => {
    setUsers((previous) =>
      previous.map((user) =>
        user.id === userId
          ? {
              ...user,
              status: user.status === "Active" ? "Inactive" : "Active",
            }
          : user
      )
    );
  };

  const togglePassword = (userId) => {
    setVisiblePasswords((previous) => ({
      ...previous,
      [userId]: !previous[userId],
    }));
  };

  const resetSearch = () => {
    setSearch("");
    setPage(1);
  };

  const startRecord = filteredUsers.length
    ? (currentPage - 1) * pageSize + 1
    : 0;

  const endRecord = Math.min(currentPage * pageSize, filteredUsers.length);

  return (
    <div className="user-list-page">
      <div className="user-list-heading">
        

        <button className="user-add-button" onClick={openAddPopup}>
          <Plus size={18} />
          <span>Add User</span>
        </button>
      </div>

      <div className="user-list-toolbar">
        <div className="user-search-box">
          <Search size={18} />
          <input
            type="search"
            placeholder="Search name, contact, email or role..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <button className="user-reset-button" onClick={resetSearch}>
          <RotateCcw size={16} />
          Reset
        </button>
      </div>

      <div className="user-table-card">
        <div className="user-table-scroll">
          <table className="user-table">
            <thead>
              <tr>
                <th>S. NO.</th>
                <th>NAME</th>
                <th>CONTACT</th>
                <th>EMAIL</th>
                <th>ROLE</th>
                <th>STATUS</th>
                <th>PASSWORD</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {paginatedUsers.length > 0 ? (
                paginatedUsers.map((user, index) => (
                  <tr key={user.id}>
                    <td>{(currentPage - 1) * pageSize + index + 1}</td>
                    <td className="user-name-cell">{user.name}</td>
                    <td>{user.contact}</td>
                    <td>{user.email}</td>
                    <td className="user-role-cell">{user.role}</td>

                    <td>
                      <button
                        className={`user-status ${
                          user.status === "Active" ? "active" : "inactive"
                        }`}
                        onClick={() => toggleStatus(user.id)}
                        title="Click to change status"
                      >
                        {user.status}
                      </button>
                    </td>

                    <td>
                      <div className="user-password-cell">
                        <span>
                          {visiblePasswords[user.id]
                            ? user.password
                            : "••••••"}
                        </span>
                        <button
                          className="user-icon-button password-toggle"
                          onClick={() => togglePassword(user.id)}
                          title={
                            visiblePasswords[user.id]
                              ? "Hide password"
                              : "Show password"
                          }
                        >
                          {visiblePasswords[user.id] ? (
                            <EyeOff size={16} />
                          ) : (
                            <Eye size={16} />
                          )}
                        </button>
                      </div>
                    </td>

                    <td>
                      <div className="user-row-actions">
                        <button
                          className="user-icon-button edit-action"
                          onClick={() => openEditPopup(user)}
                          title="Edit user"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          className="user-icon-button delete-action"
                          onClick={(event) => openDeletePopup(user, event)}
                          title="Delete user"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="user-empty-state">
                    No Result Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="user-table-footer">
          <div className="user-page-size">
            <span>Rows per page</span>
            <select
              value={pageSize}
              onChange={(event) => setPageSize(Number(event.target.value))}
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
            <span>
              {startRecord}-{endRecord} of {filteredUsers.length}
            </span>
          </div>

          <div className="user-pagination">
            <button
              onClick={() => setPage((previous) => Math.max(1, previous - 1))}
              disabled={currentPage <= 1}
              aria-label="Previous page"
            >
              <ChevronLeft size={18} />
            </button>

            <span>
              {currentPage} / {totalPages}
            </span>

            <button
              onClick={() =>
                setPage((previous) => Math.min(totalPages, previous + 1))
              }
              disabled={currentPage >= totalPages}
              aria-label="Next page"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* ADD / EDIT DRAWER */}
      {popupType &&
        createPortal(
          <div className="user-popup-overlay" onMouseDown={closeAllPopups}>
            <section
              className="user-form-drawer"
              role="dialog"
              aria-modal="true"
              aria-labelledby="user-form-title"
              onMouseDown={(event) => event.stopPropagation()}
            >
              <header className="user-drawer-header">
                <h3 id="user-form-title">
                  {popupType === "add" ? "Add User" : "Edit User"}
                </h3>

                <div className="user-drawer-header-actions">
                  <button
                    className="user-header-submit"
                    type="submit"
                    form="user-form"
                  >
                    {popupType === "add" ? "Add" : "Update"}
                  </button>

                  <button
                    className="user-popup-close"
                    onClick={closeAllPopups}
                    aria-label="Close popup"
                    type="button"
                  >
                    <X size={21} />
                  </button>
                </div>
              </header>

              <form
                id="user-form"
                className="user-form-body"
                onSubmit={handleSubmit}
              >
                <div className="user-form-field">
                  <label htmlFor="user-name">
                    Name <span>*</span>
                  </label>
                  <input
                    id="user-name"
                    type="text"
                    placeholder="Enter name"
                    value={form.name}
                    onChange={(event) =>
                      updateForm("name", event.target.value)
                    }
                    required
                  />
                </div>

                <div className="user-form-field">
                  <label htmlFor="user-contact">
                    Contact <span>*</span>
                  </label>
                  <input
                    id="user-contact"
                    type="tel"
                    inputMode="numeric"
                    placeholder="Enter contact number"
                    value={form.contact}
                    onChange={(event) =>
                      updateForm(
                        "contact",
                        event.target.value.replace(/[^0-9]/g, "").slice(0, 15)
                      )
                    }
                    required
                  />
                </div>

                <div className="user-form-field">
                  <label htmlFor="user-email">
                    Email <span>*</span>
                  </label>
                  <input
                    id="user-email"
                    type="email"
                    placeholder="Enter email address"
                    value={form.email}
                    onChange={(event) =>
                      updateForm("email", event.target.value)
                    }
                    required
                  />
                </div>

                <div className="user-form-field">
                  <label htmlFor="user-role">
                    Role <span>*</span>
                  </label>
                  <select
                    id="user-role"
                    value={form.role}
                    onChange={(event) =>
                      updateForm("role", event.target.value)
                    }
                    required
                  >
                    {roleOptions.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="user-form-field">
                  <label htmlFor="user-password">
                    Password <span>*</span>
                  </label>
                  <div className="user-password-input">
                    <input
                      id="user-password"
                      type={showFormPassword ? "text" : "password"}
                      placeholder="Enter password"
                      value={form.password}
                      onChange={(event) =>
                        updateForm("password", event.target.value)
                      }
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowFormPassword((previous) => !previous)}
                      aria-label={
                        showFormPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showFormPassword ? (
                        <EyeOff size={17} />
                      ) : (
                        <Eye size={17} />
                      )}
                    </button>
                  </div>
                </div>

                {error && <p className="user-form-error">{error}</p>}

                <div className="user-form-desktop-footer">
                  <button
                    type="button"
                    className="user-form-cancel"
                    onClick={closeAllPopups}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="user-form-save">
                    <Check size={16} />
                    {popupType === "add" ? "Add User" : "Update User"}
                  </button>
                </div>
              </form>
            </section>
          </div>,
          document.body
        )}

      {/* DELETE CONFIRMATION */}
      {deleteTarget &&
        deletePosition &&
        createPortal(
          <div
            className="user-delete-overlay"
            onMouseDown={() => {
              setDeleteTarget(null);
              setDeletePosition(null);
            }}
          >
            <section
              className="user-delete-popup"
              role="alertdialog"
              aria-modal="true"
              style={{
                top: deletePosition.top,
                left: deletePosition.left,
                width: deletePosition.width,
              }}
              onMouseDown={(event) => event.stopPropagation()}
            >
              <header className="user-delete-header">
                <h3>Delete User</h3>
                <button
                  className="user-popup-close"
                  onClick={() => {
                    setDeleteTarget(null);
                    setDeletePosition(null);
                  }}
                  aria-label="Close delete popup"
                >
                  <X size={20} />
                </button>
              </header>

              <div className="user-delete-content">
                <div className="user-delete-icon">
                  <AlertTriangle size={23} />
                </div>
                <p>
                  Are you sure you want to delete{" "}
                  <strong>{deleteTarget.name}</strong>?
                </p>
                <span>This action cannot be undone.</span>
              </div>

              <footer className="user-delete-footer">
                <button
                  className="user-form-cancel"
                  onClick={() => {
                    setDeleteTarget(null);
                    setDeletePosition(null);
                  }}
                >
                  Cancel
                </button>
                <button className="user-delete-confirm" onClick={confirmDelete}>
                  <Trash2 size={15} />
                  Delete
                </button>
              </footer>
            </section>
          </div>,
          document.body
        )}
    </div>
  );
}