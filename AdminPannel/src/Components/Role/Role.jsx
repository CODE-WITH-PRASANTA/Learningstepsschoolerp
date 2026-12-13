import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  Plus,
  Search,
  RotateCcw,
  Pencil,
  Trash2,
  LockKeyhole,
  X,
  ChevronLeft,
  ChevronRight,
  Check,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";
import "./Role.css";

const initialRoles = [
  {
    id: 1,
    name: "Admin",
    description: "Full system access",
  },
  {
    id: 2,
    name: "Student",
    description: "Student access",
  },
  {
    id: 3,
    name: "sub admin",
    description: "Limited administration access",
  },
];

const permissionGroups = [
  {
    id: "general",
    title: "General Permissions",
    showActions: false,
    modules: [
      "Student Search",
      "Profile",
      "Master All",
      "School Setting",
      "Change Password",
    ],
  },
  {
    id: "master",
    title: "Master",
    showActions: true,
    modules: [
      "Class",
      "IP Address",
      "Stream",
      "Section",
      "Subject",
      "Class Subject",
      "Session",
      "Department",
      "Designation",
    ],
  },
  {
    id: "students",
    title: "Students",
    showActions: true,
    modules: [
      "Student Admission",
      "Student List",
      "Student Promotion",
      "Student Attendance",
      "Student Reports",
    ],
  },
  {
    id: "fees",
    title: "Fees",
    showActions: true,
    modules: [
      "Fees Collection",
      "Collection List",
      "Due Fees Report",
      "Online Transactions",
    ],
  },
  {
    id: "examination",
    title: "Examination",
    showActions: true,
    modules: [
      "Exam Dashboard",
      "Create Exam",
      "Marks Entry",
      "Marksheet",
      "Result Report",
    ],
  },
  {
    id: "employees",
    title: "Employee",
    showActions: true,
    modules: [
      "Employee List",
      "Attendance",
      "Generate Salary",
      "Leave Management",
    ],
  },
];

const createDefaultPermissions = () => {
  const permissions = {};

  permissionGroups.forEach((group) => {
    permissions[group.id] = {};

    group.modules.forEach((module) => {
      permissions[group.id][module] = {
        enabled: false,
        add: false,
        edit: false,
        delete: false,
      };
    });
  });

  return permissions;
};

const createAdminPermissions = () => {
  const permissions = createDefaultPermissions();

  permissionGroups.forEach((group) => {
    group.modules.forEach((module) => {
      permissions[group.id][module] = {
        enabled: true,
        add: true,
        edit: true,
        delete: true,
      };
    });
  });

  return permissions;
};

const getInitialPermissions = (roleName) => {
  if (roleName?.toLowerCase() === "admin") {
    return createAdminPermissions();
  }

  return createDefaultPermissions();
};

const Role = () => {
  const [roles, setRoles] = useState(initialRoles);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [modalType, setModalType] = useState("");
  const [selectedRole, setSelectedRole] = useState(null);

  const [roleName, setRoleName] = useState("");
  const [roleDescription, setRoleDescription] = useState("");
  const [formError, setFormError] = useState("");

  const [permissionRole, setPermissionRole] = useState(null);
  const [permissions, setPermissions] = useState(
    createDefaultPermissions()
  );

  const [deletePosition, setDeletePosition] = useState({
    top: 0,
    left: 0,
  });

  const [deleteTarget, setDeleteTarget] = useState(null);

  const filteredRoles = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return roles;

    return roles.filter(
      (role) =>
        role.name.toLowerCase().includes(value) ||
        role.description.toLowerCase().includes(value)
    );
  }, [roles, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredRoles.length / pageSize)
  );

  const currentPage = Math.min(page, totalPages);

  const paginatedRoles = filteredRoles.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const lockBodyScroll = (locked) => {
    document.body.style.overflow = locked ? "hidden" : "";
  };

  const closeAllPopups = () => {
    setModalType("");
    setSelectedRole(null);
    setPermissionRole(null);
    setDeleteTarget(null);
    setFormError("");
    lockBodyScroll(false);
  };

  useEffect(() => {
    const popupOpen =
      Boolean(modalType) ||
      Boolean(permissionRole) ||
      Boolean(deleteTarget);

    lockBodyScroll(popupOpen);

    return () => {
      document.body.style.overflow = "";
    };
  }, [modalType, permissionRole, deleteTarget]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeAllPopups();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const openAddPopup = () => {
    setSelectedRole(null);
    setRoleName("");
    setRoleDescription("");
    setFormError("");
    setModalType("add");
  };

  const openEditPopup = (role) => {
    setSelectedRole(role);
    setRoleName(role.name);
    setRoleDescription(role.description);
    setFormError("");
    setModalType("edit");
  };

  const saveRole = (event) => {
    event.preventDefault();

    const cleanName = roleName.trim();
    const cleanDescription = roleDescription.trim();

    if (!cleanName) {
      setFormError("Please enter a role name.");
      return;
    }

    const duplicate = roles.some(
      (role) =>
        role.name.toLowerCase() === cleanName.toLowerCase() &&
        role.id !== selectedRole?.id
    );

    if (duplicate) {
      setFormError("This role already exists.");
      return;
    }

    if (modalType === "add") {
      const newRole = {
        id: Date.now(),
        name: cleanName,
        description: cleanDescription || "Custom role",
      };

      setRoles((previous) => [...previous, newRole]);
      setPage(Math.ceil((filteredRoles.length + 1) / pageSize));
    }

    if (modalType === "edit" && selectedRole) {
      setRoles((previous) =>
        previous.map((role) =>
          role.id === selectedRole.id
            ? {
                ...role,
                name: cleanName,
                description: cleanDescription || "Custom role",
              }
            : role
        )
      );
    }

    closeAllPopups();
  };

  const openDeletePopup = (role, event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const popupWidth = Math.min(340, window.innerWidth - 24);
    const popupHeight = 190;
    const margin = 12;

    let left = rect.right - popupWidth;
    let top = rect.bottom + 8;

    if (left < margin) {
      left = margin;
    }

    if (left + popupWidth > window.innerWidth - margin) {
      left = window.innerWidth - popupWidth - margin;
    }

    if (top + popupHeight > window.innerHeight - margin) {
      top = rect.top - popupHeight - 8;
    }

    if (top < margin) {
      top = Math.max(
        margin,
        Math.min(
          rect.top,
          window.innerHeight - popupHeight - margin
        )
      );
    }

    setDeletePosition({ top, left });
    setDeleteTarget(role);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;

    setRoles((previous) =>
      previous.filter((role) => role.id !== deleteTarget.id)
    );

    setDeleteTarget(null);
  };

  const openPermissionPopup = (role) => {
    setPermissionRole(role);
    setPermissions(getInitialPermissions(role.name));
  };

  const closePermissionPopup = () => {
    setPermissionRole(null);
  };

  const updateModulePermission = (
    groupId,
    moduleName,
    field,
    checked
  ) => {
    setPermissions((previous) => ({
      ...previous,
      [groupId]: {
        ...previous[groupId],
        [moduleName]: {
          ...previous[groupId][moduleName],
          [field]: checked,
          ...(field === "enabled" && !checked
            ? {
                add: false,
                edit: false,
                delete: false,
              }
            : {}),
        },
      },
    }));
  };

  const toggleGroup = (group, checked) => {
    setPermissions((previous) => {
      const updatedGroup = {};

      group.modules.forEach((module) => {
        updatedGroup[module] = {
          enabled: checked,
          add: checked && group.showActions,
          edit: checked && group.showActions,
          delete: checked && group.showActions,
        };
      });

      return {
        ...previous,
        [group.id]: updatedGroup,
      };
    });
  };

  const toggleGroupAction = (group, action, checked) => {
    setPermissions((previous) => {
      const updatedGroup = { ...previous[group.id] };

      group.modules.forEach((module) => {
        updatedGroup[module] = {
          ...updatedGroup[module],
          enabled: checked || updatedGroup[module].enabled,
          [action]: checked,
        };
      });

      return {
        ...previous,
        [group.id]: updatedGroup,
      };
    });
  };

  const isGroupChecked = (group) =>
    group.modules.every(
      (module) => permissions[group.id]?.[module]?.enabled
    );

  const isGroupActionChecked = (group, action) =>
    group.modules.every(
      (module) => permissions[group.id]?.[module]?.[action]
    );

  const savePermissions = () => {
    // Frontend state is ready for backend API integration.
    closePermissionPopup();
  };

  const resetSearch = () => {
    setSearch("");
    setPage(1);
  };

  return (
    <div className="role-page">
      {/* PAGE HEADER */}
      <div className="role-page-heading">
        

        <button
          type="button"
          className="role-add-btn"
          onClick={openAddPopup}
        >
          <Plus size={17} />
          Add Role
        </button>
      </div>

      {/* SEARCH */}
      <div className="role-toolbar">
        <div className="role-search">
          <Search size={17} />
          <input
            type="text"
            placeholder="Search role..."
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
          />
        </div>

        <button
          type="button"
          className="role-reset-btn"
          onClick={resetSearch}
        >
          <RotateCcw size={15} />
          Reset
        </button>
      </div>

      {/* ROLE TABLE */}
      <div className="role-table-wrap">
        <table className="role-table">
          <thead>
            <tr>
              <th>S. NO.</th>
              <th>ROLE</th>
              <th>ACTION</th>
            </tr>
          </thead>

          <tbody>
            {paginatedRoles.length > 0 ? (
              paginatedRoles.map((role, index) => (
                <tr key={role.id}>
                  <td>
                    {(currentPage - 1) * pageSize + index + 1}
                  </td>

                  <td>
                    <span className="role-name">{role.name}</span>
                    {role.description && (
                      <span className="role-description">
                        {role.description}
                      </span>
                    )}
                  </td>

                  <td>
                    <div className="role-actions">
                      <button
                        type="button"
                        className="role-icon-btn edit"
                        title="Edit Role"
                        aria-label={`Edit ${role.name}`}
                        onClick={() => openEditPopup(role)}
                      >
                        <Pencil size={15} />
                      </button>

                      <button
                        type="button"
                        className="role-icon-btn delete"
                        title="Delete Role"
                        aria-label={`Delete ${role.name}`}
                        onClick={(event) =>
                          openDeletePopup(role, event)
                        }
                      >
                        <Trash2 size={16} />
                      </button>

                      <button
                        type="button"
                        className="role-icon-btn permission"
                        title="Manage Permissions"
                        aria-label={`Manage ${role.name} permissions`}
                        onClick={() => openPermissionPopup(role)}
                      >
                        <LockKeyhole size={16} fill="currentColor" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="role-empty">
                  No Result Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="role-pagination">
        <div className="role-page-size">
          <span>Show</span>
          <select
            value={pageSize}
            onChange={(event) => {
              setPageSize(Number(event.target.value));
              setPage(1);
            }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
          <span>entries</span>
        </div>

        <div className="role-page-controls">
          <span>
            {filteredRoles.length === 0
              ? "0"
              : `${(currentPage - 1) * pageSize + 1}-${Math.min(
                  currentPage * pageSize,
                  filteredRoles.length
                )}`}{" "}
            of {filteredRoles.length}
          </span>

          <button
            type="button"
            aria-label="Previous page"
            disabled={currentPage <= 1}
            onClick={() => setPage((previous) => previous - 1)}
          >
            <ChevronLeft size={17} />
          </button>

          <button
            type="button"
            aria-label="Next page"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((previous) => previous + 1)}
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </div>

      {/* ADD / EDIT ROLE POPUP */}
      {modalType &&
        createPortal(
          <div
            className="role-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                closeAllPopups();
              }
            }}
          >
            <form className="role-modal" onSubmit={saveRole}>
              <div className="role-modal-header">
                <h2>
                  {modalType === "add" ? "Add Role" : "Edit Role"}
                </h2>

                <div className="role-header-actions">
                  <button
                    type="submit"
                    className="role-mobile-submit"
                  >
                    {modalType === "add" ? "Add" : "Update"}
                  </button>

                  <button
                    type="button"
                    className="role-close"
                    aria-label="Close popup"
                    onClick={closeAllPopups}
                  >
                    <X size={21} />
                  </button>
                </div>
              </div>

              <div className="role-modal-body">
                <label className="role-field">
                  Role Name <span>*</span>
                  <input
                    type="text"
                    placeholder="Enter role name"
                    value={roleName}
                    onChange={(event) => {
                      setRoleName(event.target.value);
                      setFormError("");
                    }}
                    autoFocus
                    required
                  />
                </label>

                <label className="role-field">
                  Description
                  <textarea
                    placeholder="Enter role description"
                    value={roleDescription}
                    onChange={(event) =>
                      setRoleDescription(event.target.value)
                    }
                    rows={3}
                  />
                </label>

                {formError && (
                  <p className="role-form-error">{formError}</p>
                )}
              </div>

              <div className="role-modal-footer">
                <button
                  type="button"
                  className="role-secondary-btn"
                  onClick={closeAllPopups}
                >
                  Cancel
                </button>

                <button type="submit" className="role-primary-btn">
                  <Check size={16} />
                  {modalType === "add" ? "Add Role" : "Update Role"}
                </button>
              </div>
            </form>
          </div>,
          document.body
        )}

      {/* PERMISSION DRAWER */}
      {permissionRole &&
        createPortal(
          <div
            className="role-overlay permission-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                closePermissionPopup();
              }
            }}
          >
            <section
              className="permission-drawer"
              aria-label="Edit user permission"
            >
              <header className="permission-header">
                <div>
                  <h2>
                    Edit User Permission
                    <small> — {permissionRole.name}</small>
                  </h2>
                </div>

                <button
                  type="button"
                  className="role-close"
                  aria-label="Close permissions"
                  onClick={closePermissionPopup}
                >
                  <X size={21} />
                </button>
              </header>

              <div className="permission-body">
                {permissionGroups.map((group) => (
                  <section className="permission-group" key={group.id}>
                    <div className="permission-group-title">
                      <label>
                        <input
                          type="checkbox"
                          checked={isGroupChecked(group)}
                          onChange={(event) =>
                            toggleGroup(group, event.target.checked)
                          }
                        />
                        <strong>{group.title}</strong>
                      </label>
                    </div>

                    <div className="permission-select-all">
                      <label>
                        <input
                          type="checkbox"
                          checked={isGroupChecked(group)}
                          onChange={(event) =>
                            toggleGroup(group, event.target.checked)
                          }
                        />
                        Select All
                      </label>
                    </div>

                    <div className="permission-grid permission-grid-head">
                      <span>Modules</span>
                      {group.showActions ? (
                        <>
                          <span>Add</span>
                          <span>Edit</span>
                          <span>Delete</span>
                        </>
                      ) : (
                        <span className="permission-general-label">
                          Access
                        </span>
                      )}
                    </div>

                    {group.modules.map((module) => {
                      const modulePermission =
                        permissions[group.id]?.[module] || {};

                      return (
                        <div
                          className="permission-grid permission-row"
                          key={module}
                        >
                          <label className="permission-module">
                            <input
                              type="checkbox"
                              checked={Boolean(modulePermission.enabled)}
                              onChange={(event) =>
                                updateModulePermission(
                                  group.id,
                                  module,
                                  "enabled",
                                  event.target.checked
                                )
                              }
                            />
                            <span>{module}</span>
                          </label>

                          {group.showActions ? (
                            <>
                              {["add", "edit", "delete"].map((action) => (
                                <div
                                  className="permission-cell"
                                  key={action}
                                >
                                  <input
                                    type="checkbox"
                                    aria-label={`${action} ${module}`}
                                    checked={Boolean(
                                      modulePermission[action]
                                    )}
                                    disabled={!modulePermission.enabled}
                                    onChange={(event) =>
                                      updateModulePermission(
                                        group.id,
                                        module,
                                        action,
                                        event.target.checked
                                      )
                                    }
                                  />
                                </div>
                              ))}
                            </>
                          ) : (
                            <div className="permission-cell">
                              <Check
                                size={15}
                                color={
                                  modulePermission.enabled
                                    ? "#3688c5"
                                    : "#c5cdd5"
                                }
                              />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </section>
                ))}
              </div>

              <footer className="permission-footer">
                <button
                  type="button"
                  className="role-secondary-btn"
                  onClick={closePermissionPopup}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className="role-primary-btn"
                  onClick={savePermissions}
                >
                  <Check size={16} />
                  Update
                </button>
              </footer>
            </section>
          </div>,
          document.body
        )}

      {/* DELETE CONFIRMATION POPUP */}
      {deleteTarget &&
        createPortal(
          <div
            className="role-overlay delete-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setDeleteTarget(null);
              }
            }}
          >
            <section
              className="role-delete-popover"
              style={{
                top: `${deletePosition.top}px`,
                left: `${deletePosition.left}px`,
              }}
              role="dialog"
              aria-modal="true"
              aria-label="Confirm role deletion"
            >
              <header className="role-delete-header">
                <h2>Delete Role</h2>

                <button
                  type="button"
                  className="role-close"
                  aria-label="Close delete confirmation"
                  onClick={() => setDeleteTarget(null)}
                >
                  <X size={19} />
                </button>
              </header>

              <div className="role-delete-content">
                <AlertTriangle
                  size={27}
                  color="#df454b"
                  className="role-delete-icon"
                />

                <p>
                  Are you sure you want to delete the role{" "}
                  <strong>{deleteTarget.name}</strong>?
                </p>
                <p>This action cannot be undone.</p>
              </div>

              <footer className="role-delete-footer">
                <button
                  type="button"
                  className="role-secondary-btn"
                  onClick={() => setDeleteTarget(null)}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className="role-danger-btn"
                  onClick={confirmDelete}
                >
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
};

export default Role;