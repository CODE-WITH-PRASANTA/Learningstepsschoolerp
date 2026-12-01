
import React, { useEffect, useMemo, useState } from "react";
import "./SiblingrecordsMain.css";

const initialFamily = {
  name: "Anjana",
  className: "5",
  stream: "Secondary",
  phone: "9876543210",
  siblings: [
    {
      id: 1,
      name: "SAKIL SK - 01",
      admissionNo: "123456",
      className: "5",
      stream: "Secondary",
      guardian: "SACHIB SK",
      phone: "123456",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop",
      currentFees: 0,
      totalFees: 0,
      lateFees: 0,
      paid: 0,
    },
    {
      id: 2,
      name: "Anjana - 9999",
      admissionNo: "9999",
      className: "5",
      stream: "Secondary",
      guardian: "shiv",
      phone: "9876543210",
      image:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop",
      currentFees: 400,
      totalFees: 2400,
      lateFees: 0,
      paid: 1888,
    },
  ],
};

const Icon = ({ name, size = 20 }) => {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  const icons = {
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    phone: (
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.08 5.18 2 2 0 0 1 5.07 3h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.68 2.8a2 2 0 0 1-.45 2.11L9.03 10.9a16 16 0 0 0 4.07 4.07l1.27-1.27a2 2 0 0 1 2.11-.45c.9.33 1.84.56 2.8.68A2 2 0 0 1 22 16.92z" />
    ),
    school: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M7 8h.01M17 8h.01M7 12h.01M17 12h.01M9 20v-4h6v4" />
      </>
    ),
    plus: (
      <>
        <path d="M12 5v14M5 12h14" />
      </>
    ),
    close: (
      <>
        <path d="m18 6-12 12M6 6l12 12" />
      </>
    ),
    wallet: (
      <>
        <rect x="2" y="5" width="20" height="15" rx="2" />
        <path d="M2 9h20M16 15h.01" />
      </>
    ),
    check: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    print: (
      <>
        <path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
        <path d="M6 14h12v7H6zM18 12h.01" />
      </>
    ),
    arrow: (
      <>
        <path d="M19 12H5M12 19l-7-7 7-7" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M5 21a7 7 0 0 1 14 0" />
      </>
    ),
    eye: (
      <>
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    trash: (
      <>
        <path d="M3 6h18" />
        <path d="M8 6V4h8v2" />
        <path d="m19 6-1 14H6L5 6" />
        <path d="M10 11v5M14 11v5" />
      </>
    ),
    alert: (
      <>
        <path d="M10.3 3.9 2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
        <path d="M12 9v4M12 17h.01" />
      </>
    ),
  };

  return <svg {...common}>{icons[name] || icons.user}</svg>;
};

const formatCurrency = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN")}`;

const SiblingrecordsMain = () => {
  const [family, setFamily] = useState(initialFamily);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    admissionNo: "",
    className: "",
    stream: "Secondary",
    guardian: "",
    phone: "",
    currentFees: "",
    totalFees: "",
    lateFees: "",
    paid: "",
  });

  const summary = useMemo(() => {
    return family.siblings.reduce(
      (acc, sibling) => {
        acc.totalFees += Number(sibling.totalFees || 0);
        acc.lateFees += Number(sibling.lateFees || 0);
        acc.paid += Number(sibling.paid || 0);
        acc.due += Math.max(
          0,
          Number(sibling.totalFees || 0) +
            Number(sibling.lateFees || 0) -
            Number(sibling.paid || 0)
        );

        return acc;
      },
      {
        totalFees: 0,
        lateFees: 0,
        paid: 0,
        due: 0,
      }
    );
  }, [family.siblings]);

  const filteredSiblings = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    return family.siblings.filter((sibling) =>
      [
        sibling.name,
        sibling.admissionNo,
        sibling.className,
        sibling.guardian,
        sibling.phone,
      ].some((value) =>
        String(value || "").toLowerCase().includes(search)
      )
    );
  }, [family.siblings, searchTerm]);

  useEffect(() => {
    if (!isDetailsOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        if (deleteTarget) {
          setDeleteTarget(null);
        } else if (showAddForm) {
          setShowAddForm(false);
        } else {
          setIsDetailsOpen(false);
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isDetailsOpen, showAddForm, deleteTarget]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleDeleteSibling = (sibling) => {
    setDeleteTarget(sibling);
  };

  const confirmDeleteSibling = () => {
    if (!deleteTarget) return;

    const siblingId = deleteTarget.id;

    setFamily((previous) => ({
      ...previous,
      siblings: previous.siblings.filter(
        (sibling) => sibling.id !== siblingId
      ),
    }));

    setDeleteTarget(null);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      admissionNo: "",
      className: "",
      stream: "Secondary",
      guardian: "",
      phone: "",
      currentFees: "",
      totalFees: "",
      lateFees: "",
      paid: "",
    });

    setShowAddForm(false);
  };

  const handleAddSibling = (event) => {
    event.preventDefault();

    const newSibling = {
      id: Date.now(),
      name: formData.name.trim(),
      admissionNo: formData.admissionNo.trim(),
      className: formData.className.trim(),
      stream: formData.stream,
      guardian: formData.guardian.trim(),
      phone: formData.phone.trim(),
      image:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop",
      currentFees: Number(formData.currentFees || 0),
      totalFees: Number(formData.totalFees || 0),
      lateFees: Number(formData.lateFees || 0),
      paid: Number(formData.paid || 0),
    };

    setFamily((previous) => ({
      ...previous,
      siblings: [...previous.siblings, newSibling],
    }));

    resetForm();
  };

  const handlePrint = () => {
    window.print();
  };

  const handleClose = () => {
    setDeleteTarget(null);
    setIsDetailsOpen(false);
    resetForm();
  };

  return (
    <main className="siblingPage">
      <div className="siblingPage__container">
        <header className="siblingPage__header">
          <div>
            <span className="siblingPage__eyebrow">
              STUDENT MANAGEMENT
            </span>

            <h1>Sibling Records</h1>

            <p>
              Manage family connections and monitor sibling fee details
              in one place.
            </p>
          </div>

          <div className="siblingPage__headerIcon">
            <Icon name="users" size={30} />
          </div>
        </header>

        <section className="siblingPage__grid">
          <button
            type="button"
            className="familyCard"
            onClick={() => setIsDetailsOpen(true)}
            aria-label={`View ${family.name}'s sibling details`}
          >
            <span className="familyCard__count">
              <Icon name="users" size={15} />
              {family.siblings.length} SIBLINGS
            </span>

            <div className="familyCard__content">
              <div className="familyCard__avatar">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop"
                  alt={family.name}
                />
                <span className="familyCard__online" />
              </div>

              <div className="familyCard__info">
                <h2>{family.name}</h2>

                <p>
                  <Icon name="school" size={19} />
                  <span>
                    {family.className} - {family.stream}
                  </span>
                </p>

                <p>
                  <Icon name="phone" size={18} />
                  <span>{family.phone}</span>
                </p>

                <span className="familyCard__view">
                  View sibling details
                  <Icon name="arrow" size={16} />
                </span>
              </div>
            </div>

            <div className="familyCard__bottom">
              <span>Family record</span>
              <span>
                View details <Icon name="eye" size={15} />
              </span>
            </div>
          </button>
        </section>
      </div>

      {isDetailsOpen && (
        <div
          className="siblingModal__overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              handleClose();
            }
          }}
        >
          <section
            className="siblingModal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="siblingModalTitle"
          >
            <div className="siblingModal__header">
              <div>
                <span className="siblingModal__eyebrow">
                  FAMILY MANAGEMENT
                </span>

                <h2 id="siblingModalTitle">Sibling Details</h2>

                <p>
                  Manage siblings and track their fee information.
                </p>
              </div>

              <div className="siblingModal__headerActions">
                <button
                  type="button"
                  className="siblingModal__addBtn"
                  onClick={() => setShowAddForm(!showAddForm)}
                >
                  {showAddForm ? (
                    <>
                      <Icon name="arrow" size={18} />
                      Back
                    </>
                  ) : (
                    <>
                      <Icon name="plus" size={20} />
                      Add Sibling
                    </>
                  )}
                </button>

                <button
                  type="button"
                  className="siblingModal__closeBtn"
                  onClick={handleClose}
                  aria-label="Close sibling details"
                >
                  <Icon name="close" size={22} />
                </button>
              </div>
            </div>

            {showAddForm ? (
              <form
                className="siblingForm"
                onSubmit={handleAddSibling}
              >
                <div className="siblingForm__heading">
                  <div className="siblingForm__icon">
                    <Icon name="user" size={23} />
                  </div>

                  <div>
                    <h3>Add New Sibling</h3>
                    <p>Enter the student's information below.</p>
                  </div>
                </div>

                <div className="siblingForm__grid">
                  <label>
                    Student Name *
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter student name"
                      required
                    />
                  </label>

                  <label>
                    Admission Number *
                    <input
                      name="admissionNo"
                      value={formData.admissionNo}
                      onChange={handleInputChange}
                      placeholder="Enter admission number"
                      required
                    />
                  </label>

                  <label>
                    Class *
                    <input
                      name="className"
                      value={formData.className}
                      onChange={handleInputChange}
                      placeholder="Enter class"
                      required
                    />
                  </label>

                  <label>
                    Stream
                    <select
                      name="stream"
                      value={formData.stream}
                      onChange={handleInputChange}
                    >
                      <option value="Secondary">Secondary</option>
                      <option value="Primary">Primary</option>
                    </select>
                  </label>

                  <label>
                    Guardian Name
                    <input
                      name="guardian"
                      value={formData.guardian}
                      onChange={handleInputChange}
                      placeholder="Enter guardian name"
                    />
                  </label>

                  <label>
                    Phone Number
                    <input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Enter phone number"
                    />
                  </label>

                  <label>
                    Current Fees (₹)
                    <input
                      name="currentFees"
                      type="number"
                      min="0"
                      value={formData.currentFees}
                      onChange={handleInputChange}
                      placeholder="0"
                    />
                  </label>

                  <label>
                    Total Fees (₹)
                    <input
                      name="totalFees"
                      type="number"
                      min="0"
                      value={formData.totalFees}
                      onChange={handleInputChange}
                      placeholder="0"
                    />
                  </label>

                  <label>
                    Late Fees (₹)
                    <input
                      name="lateFees"
                      type="number"
                      min="0"
                      value={formData.lateFees}
                      onChange={handleInputChange}
                      placeholder="0"
                    />
                  </label>

                  <label>
                    Paid Amount (₹)
                    <input
                      name="paid"
                      type="number"
                      min="0"
                      value={formData.paid}
                      onChange={handleInputChange}
                      placeholder="0"
                    />
                  </label>
                </div>

                <div className="siblingForm__actions">
                  <button
                    type="button"
                    className="siblingForm__cancel"
                    onClick={resetForm}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="siblingForm__save"
                  >
                    <Icon name="plus" size={18} />
                    Save Sibling
                  </button>
                </div>
              </form>
            ) : (
              <>
                <div className="feeSummary">
                  <div className="feeSummary__family">
                    <div className="feeSummary__familyIcon">
                      <Icon name="users" size={25} />
                    </div>

                    <span>Total Siblings</span>
                    <strong>{family.siblings.length}</strong>
                  </div>

                  <div className="feeSummary__divider" />

                  <div className="feeSummary__metrics">
                    <div className="feeSummary__item">
                      <span>
                        <Icon name="wallet" size={15} />
                        Total Fees
                      </span>
                      <strong>
                        {formatCurrency(summary.totalFees)}
                      </strong>
                    </div>

                    <div className="feeSummary__item feeSummary__late">
                      <span>
                        <Icon name="clock" size={15} />
                        Late Fees
                      </span>
                      <strong>
                        {formatCurrency(summary.lateFees)}
                      </strong>
                    </div>

                    <div className="feeSummary__item feeSummary__paid">
                      <span>
                        <Icon name="check" size={15} />
                        Paid
                      </span>
                      <strong>
                        {formatCurrency(summary.paid)}
                      </strong>
                    </div>

                    <div className="feeSummary__item feeSummary__due">
                      <span>
                        <Icon name="wallet" size={15} />
                        Due
                      </span>
                      <strong>
                        {formatCurrency(summary.due)}
                      </strong>
                    </div>
                  </div>
                </div>

                <div className="siblingList__header">
                  <div>
                    <h3>Family Members</h3>
                    <p>
                      {family.siblings.length} students registered
                    </p>
                  </div>

                  <div className="siblingSearch">
                    <Icon name="search" size={18} />

                    <input
                      type="search"
                      placeholder="Search siblings..."
                      value={searchTerm}
                      onChange={(event) =>
                        setSearchTerm(event.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="siblingList">
                  {filteredSiblings.length > 0 ? (
                    filteredSiblings.map((sibling) => {
                      const due = Math.max(
                        0,
                        Number(sibling.totalFees || 0) +
                          Number(sibling.lateFees || 0) -
                          Number(sibling.paid || 0)
                      );

                      return (
                        <article
                          className="siblingItem"
                          key={sibling.id}
                        >
                          <div className="siblingItem__identity">
                            <div className="siblingItem__avatar">
                              <img
                                src={sibling.image}
                                alt={sibling.name}
                              />

                              <span>
                                {sibling.className} Class
                              </span>
                            </div>

                            <div className="siblingItem__details">
                              <div className="siblingItem__titleRow">
                                <h3>{sibling.name}</h3>

                                <button
                                  type="button"
                                  className="siblingItem__deleteBtn"
                                  onClick={() =>
                                    handleDeleteSibling(sibling)
                                  }
                                  aria-label={`Delete ${sibling.name}`}
                                  title={`Delete ${sibling.name}`}
                                >
                                  <Icon name="trash" size={15} />
                                </button>
                              </div>

                              <p className="siblingItem__class">
                                <Icon name="school" size={17} />
                                {sibling.stream}
                              </p>

                              <p className="siblingItem__guardian">
                                {sibling.guardian ||
                                  "Guardian not provided"}
                              </p>

                              <p className="siblingItem__phone">
                                <Icon name="phone" size={16} />
                                {sibling.phone || "Phone not provided"}
                              </p>

                              <span className="siblingItem__admission">
                                ID: {sibling.admissionNo || "N/A"}
                              </span>
                            </div>
                          </div>

                          <div className="siblingItem__fees">
                            <div>
                              <span>Current Fees</span>
                              <strong>
                                {formatCurrency(sibling.currentFees)}
                              </strong>
                            </div>

                            <div>
                              <span>Total Fees</span>
                              <strong>
                                {formatCurrency(sibling.totalFees)}
                              </strong>
                            </div>

                            <div>
                              <span>Late Fees</span>
                              <strong className="fee-orange">
                                {formatCurrency(sibling.lateFees)}
                              </strong>
                            </div>

                            <div>
                              <span>Paid</span>
                              <strong className="fee-green">
                                {formatCurrency(sibling.paid)}
                              </strong>
                            </div>

                            <div>
                              <span>Due</span>
                              <strong className="fee-red">
                                {formatCurrency(due)}
                              </strong>
                            </div>

                            <div className="siblingItem__status">
                              <span
                                className={
                                  due === 0
                                    ? "status-pill status-pill--paid"
                                    : "status-pill status-pill--pending"
                                }
                              >
                                {due === 0
                                  ? "Fully Paid"
                                  : "Payment Due"}
                              </span>
                            </div>
                          </div>
                        </article>
                      );
                    })
                  ) : (
                    <div className="siblingList__empty">
                      <Icon name="search" size={30} />
                      <h3>No siblings found</h3>
                      <p>
                        Try another name or admission number.
                      </p>
                    </div>
                  )}
                </div>

                <div className="siblingModal__footer">
                  <div>
                    <span>Outstanding balance</span>
                    <strong>{formatCurrency(summary.due)}</strong>
                  </div>

                  <button
                    type="button"
                    className="siblingModal__printBtn"
                    onClick={handlePrint}
                  >
                    <Icon name="print" size={18} />
                    Print Details
                  </button>
                </div>
              </>
            )}
          </section>
        </div>
      )}

      {deleteTarget && (
        <div
          className="deleteConfirm__overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setDeleteTarget(null);
            }
          }}
        >
          <section
            className="deleteConfirm"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="deleteConfirmTitle"
            aria-describedby="deleteConfirmDescription"
          >
            <div className="deleteConfirm__icon">
              <Icon name="alert" size={28} />
            </div>

            <h3 id="deleteConfirmTitle">Delete Sibling?</h3>

            <p id="deleteConfirmDescription">
              Are you sure you want to delete this sibling record?
              This action cannot be undone.
            </p>

            <div className="deleteConfirm__name">
              {deleteTarget.name}
            </div>

            <div className="deleteConfirm__actions">
              <button
                type="button"
                className="deleteConfirm__cancel"
                onClick={() => setDeleteTarget(null)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="deleteConfirm__delete"
                onClick={confirmDeleteSibling}
              >
                <Icon name="trash" size={15} />
                Yes, Delete
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
};

export default SiblingrecordsMain;
