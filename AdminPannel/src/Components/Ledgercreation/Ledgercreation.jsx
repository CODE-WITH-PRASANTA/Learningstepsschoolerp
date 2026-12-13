
import React, { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  FileSpreadsheet,
  Printer,
  X,
  Wallet,
  Landmark,
  ReceiptText,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
} from "lucide-react";
import "./Ledgercreation.css";

const INITIAL_LEDGERS = [
  {
    id: 1,
    name: "Cash",
    type: "CASH",
    contact: "",
    email: "",
    address: "",
    openingBalance: "0",
    balanceType: "Debit",
    createdAt: "19-02-2025",
    openingDetails: false,
    taxDetails: false,
    bankDetails: false,
    openingDate: "",
    taxNumber: "",
    bankName: "",
    accountNumber: "",
    ifsc: "",
    branch: "",
  },
  {
    id: 2,
    name: "SBI",
    type: "BANK",
    contact: "",
    email: "",
    address: "",
    openingBalance: "0",
    balanceType: "Debit",
    createdAt: "19-02-2025",
    openingDetails: false,
    taxDetails: false,
    bankDetails: false,
    openingDate: "",
    taxNumber: "",
    bankName: "State Bank of India",
    accountNumber: "",
    ifsc: "",
    branch: "",
  },
  {
    id: 3,
    name: "HDFC Bank",
    type: "BANK",
    contact: "9876543210",
    email: "accounts@school.com",
    address: "Bhubaneswar, Odisha",
    openingBalance: "25000",
    balanceType: "Debit",
    createdAt: "21-02-2025",
    openingDetails: true,
    taxDetails: false,
    bankDetails: true,
    openingDate: "21-02-2025",
    taxNumber: "",
    bankName: "HDFC Bank",
    accountNumber: "XXXXXXXX4521",
    ifsc: "HDFC0001234",
    branch: "Bhubaneswar",
  },
  {
    id: 4,
    name: "Fee Collection",
    type: "GENERAL",
    contact: "",
    email: "",
    address: "School Main Office",
    openingBalance: "15000",
    balanceType: "Credit",
    createdAt: "25-02-2025",
    openingDetails: true,
    taxDetails: false,
    bankDetails: false,
    openingDate: "25-02-2025",
    taxNumber: "",
    bankName: "",
    accountNumber: "",
    ifsc: "",
    branch: "",
  },
];

const EMPTY_FORM = {
  name: "",
  type: "CASH",
  contact: "",
  email: "",
  address: "",
  openingBalance: "",
  balanceType: "Debit",
  openingDetails: false,
  taxDetails: false,
  bankDetails: false,
  openingDate: "",
  taxNumber: "",
  bankName: "",
  accountNumber: "",
  ifsc: "",
  branch: "",
};

const formatAmount = (value) =>
  `₹ ${Number(value || 0).toLocaleString("en-IN")}`;

const escapeCSV = (value) =>
  `"${String(value ?? "").replace(/"/g, '""')}"`;

export default function Ledgercreation() {
  const [ledgers, setLedgers] = useState(INITIAL_LEDGERS);
  const [searchText, setSearchText] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const filteredLedgers = useMemo(() => {
    const search = searchText.trim().toLowerCase();

    if (!search) return ledgers;

    return ledgers.filter((ledger) =>
      [
        ledger.name,
        ledger.type,
        ledger.contact,
        ledger.email,
        ledger.address,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search)
    );
  }, [ledgers, searchText]);

  const updateForm = (field, value) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    setError("");
  };

  const openAddDrawer = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM });
    setError("");
    setSuccessMessage("");
    setDrawerOpen(true);
  };

  const openEditDrawer = (ledger) => {
    setEditingId(ledger.id);
    setForm({
      ...EMPTY_FORM,
      ...ledger,
    });
    setError("");
    setSuccessMessage("");
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim()) {
      setError("Please enter the party / ledger name.");
      return;
    }

    if (
      form.contact &&
      !/^[0-9+\-\s]{7,15}$/.test(form.contact.trim())
    ) {
      setError("Please enter a valid contact number.");
      return;
    }

    if (
      form.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      setError("Please enter a valid email address.");
      return;
    }

    const today = new Date();
    const createdAt = [
      String(today.getDate()).padStart(2, "0"),
      String(today.getMonth() + 1).padStart(2, "0"),
      today.getFullYear(),
    ].join("-");

    if (editingId) {
      setLedgers((previous) =>
        previous.map((ledger) =>
          ledger.id === editingId
            ? { ...ledger, ...form, name: form.name.trim() }
            : ledger
        )
      );
      setSuccessMessage("Ledger updated successfully.");
    } else {
      setLedgers((previous) => [
        ...previous,
        {
          ...form,
          id: Date.now(),
          name: form.name.trim(),
          createdAt,
        },
      ]);
      setSuccessMessage("New ledger added successfully.");
    }

    setDrawerOpen(false);
    setSearchText("");
  };

  const exportToExcel = () => {
    const headers = [
      "S. No.",
      "Ledger Name",
      "Type",
      "Contact",
      "Email",
      "Address",
      "Opening Balance",
      "Balance Type",
      "Created At",
    ];

    const rows = filteredLedgers.map((ledger, index) => [
      index + 1,
      ledger.name,
      ledger.type,
      ledger.contact || "-",
      ledger.email || "-",
      ledger.address || "-",
      ledger.openingBalance || "0",
      ledger.balanceType || "Debit",
      ledger.createdAt,
    ]);

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ledger-list.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="ledger-page">
      <div className="ledger-heading">
        <div className="ledger-heading__left">
          <div className="ledger-heading__icon">
            <Landmark size={23} />
          </div>
          <div>
            <h2>Ledger Creation</h2>
            <p>Manage your school account ledgers</p>
          </div>
        </div>

        <div className="ledger-heading__actions">
          <button
            type="button"
            className="ledger-btn ledger-btn--excel"
            onClick={exportToExcel}
          >
            <FileSpreadsheet size={17} />
            <span>Excel</span>
          </button>

          <button
            type="button"
            className="ledger-btn ledger-btn--print"
            onClick={handlePrint}
          >
            <Printer size={17} />
            <span>Print</span>
          </button>

          <button
            type="button"
            className="ledger-btn ledger-btn--primary"
            onClick={openAddDrawer}
          >
            <Plus size={18} />
            <span>Add Ledger</span>
          </button>
        </div>
      </div>

      <section className="ledger-content">
        <div className="ledger-toolbar">
          <div className="ledger-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search by Ledger Name"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              aria-label="Search by ledger name"
            />
            {searchText && (
              <button
                type="button"
                className="ledger-search__clear"
                onClick={() => setSearchText("")}
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <div className="ledger-record-count">
            Showing <strong>{filteredLedgers.length}</strong> of{" "}
            <strong>{ledgers.length}</strong> records
          </div>
        </div>

        <div className="ledger-table-wrap">
          <table className="ledger-table">
            <thead>
              <tr>
                <th>S. NO.</th>
                <th>LEDGER NAME</th>
                <th>TYPE</th>
                <th>CONTACT</th>
                <th>EMAIL</th>
                <th>ADDRESS</th>
                <th>OPENING BALANCE</th>
                <th>CREATED AT</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredLedgers.map((ledger, index) => (
                <tr key={ledger.id}>
                  <td data-label="S. No.">{index + 1}</td>
                  <td data-label="Ledger Name">
                    <span className="ledger-name">{ledger.name}</span>
                  </td>
                  <td data-label="Type">
                    <span className="ledger-type">{ledger.type}</span>
                  </td>
                  <td data-label="Contact">{ledger.contact || "-"}</td>
                  <td data-label="Email">{ledger.email || "-"}</td>
                  <td data-label="Address">{ledger.address || "-"}</td>
                  <td data-label="Opening Balance">
                    <span className="ledger-balance">
                      {formatAmount(ledger.openingBalance)}
                    </span>
                  </td>
                  <td data-label="Created At">{ledger.createdAt}</td>
                  <td data-label="Action">
                    <button
                      type="button"
                      className="ledger-edit-btn"
                      onClick={() => openEditDrawer(ledger)}
                      aria-label={`Edit ${ledger.name}`}
                      title="Edit ledger"
                    >
                      <Pencil size={16} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredLedgers.length === 0 && (
                <tr className="ledger-empty-row">
                  <td colSpan="9">
                    <div className="ledger-empty">
                      <Search size={25} />
                      <strong>No ledger found</strong>
                      <span>Try searching with another ledger name.</span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* MOBILE CARD VIEW */}
        <div className="ledger-mobile-list">
          {filteredLedgers.map((ledger, index) => (
            <article className="ledger-mobile-card" key={ledger.id}>
              <div className="ledger-mobile-card__top">
                <div className="ledger-mobile-card__identity">
                  <span className="ledger-mobile-card__number">
                    LEDGER {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{ledger.name}</h3>
                </div>

                <span className="ledger-mobile-type">{ledger.type}</span>
              </div>

              <div className="ledger-mobile-card__grid">
                <div>
                  <span>Contact</span>
                  <strong>{ledger.contact || "-"}</strong>
                </div>

                <div>
                  <span>Created At</span>
                  <strong>{ledger.createdAt}</strong>
                </div>

                <div className="ledger-mobile-card__full">
                  <span>Email Address</span>
                  <strong>{ledger.email || "-"}</strong>
                </div>

                <div className="ledger-mobile-card__full">
                  <span>Address</span>
                  <strong>{ledger.address || "-"}</strong>
                </div>
              </div>

              <div className="ledger-mobile-card__footer">
                <div className="ledger-mobile-card__balance">
                  <span>Opening Balance</span>
                  <strong>{formatAmount(ledger.openingBalance)}</strong>
                  <small>{ledger.balanceType || "Debit"}</small>
                </div>

                <div className="ledger-mobile-card__actions">
                  <button
                    type="button"
                    className="ledger-edit-btn"
                    onClick={() => openEditDrawer(ledger)}
                    aria-label={`Edit ${ledger.name}`}
                    title="Edit ledger"
                  >
                    <Pencil size={15} />
                    <span>Edit</span>
                  </button>
                </div>
              </div>
            </article>
          ))}

          {filteredLedgers.length === 0 && (
            <div className="ledger-empty ledger-empty--mobile">
              <Search size={25} />
              <strong>No ledger found</strong>
              <span>Try searching with another ledger name.</span>
            </div>
          )}
        </div>

        <div className="ledger-footer">
          <span>
            Total ledgers: <strong>{filteredLedgers.length}</strong>
          </span>
          <span>Account Management</span>
        </div>
      </section>

      {drawerOpen && (
        <div className="ledger-drawer-layer">
          <button
            type="button"
            className="ledger-drawer-backdrop"
            onClick={closeDrawer}
            aria-label="Close ledger form"
          />

          <aside className="ledger-drawer" aria-modal="true" role="dialog">
            <div className="ledger-drawer__header">
              <div>
                <span className="ledger-drawer__eyebrow">
                  ACCOUNT MANAGEMENT
                </span>
                <h2>{editingId ? "Edit Ledger" : "Add New Ledger"}</h2>
                <p>
                  {editingId
                    ? "Update the ledger information below."
                    : "Enter the details to create a new ledger."}
                </p>
              </div>

              <button
                type="button"
                className="ledger-drawer__close"
                onClick={closeDrawer}
                aria-label="Close"
              >
                <X size={21} />
              </button>
            </div>

            <form className="ledger-form" onSubmit={handleSubmit}>
              <div className="ledger-form__body">
                <div className="ledger-form-section">
                  <div className="ledger-form-section__title">
                    <span className="ledger-form-section__icon">
                      <Wallet size={17} />
                    </span>
                    <div>
                      <h3>Basic Information</h3>
                      <p>Enter the main ledger details.</p>
                    </div>
                  </div>

                  <div className="ledger-field">
                    <label htmlFor="ledger-name">
                      Party Name <span>*</span>
                    </label>
                    <input
                      id="ledger-name"
                      type="text"
                      placeholder="Enter party / ledger name"
                      value={form.name}
                      onChange={(event) =>
                        updateForm("name", event.target.value)
                      }
                      required
                    />
                  </div>

                  <div className="ledger-field-grid">
                    <div className="ledger-field">
                      <label htmlFor="ledger-type">Ledger Type</label>
                      <div className="ledger-select-wrap">
                        <select
                          id="ledger-type"
                          value={form.type}
                          onChange={(event) =>
                            updateForm("type", event.target.value)
                          }
                        >
                          <option value="CASH">Cash</option>
                          <option value="BANK">Bank</option>
                          <option value="GENERAL">General</option>
                          <option value="CUSTOMER">Customer</option>
                          <option value="SUPPLIER">Supplier</option>
                        </select>
                        <ChevronDown size={16} />
                      </div>
                    </div>

                    <div className="ledger-field">
                      <label htmlFor="ledger-contact">Contact Number</label>
                      <input
                        id="ledger-contact"
                        type="tel"
                        placeholder="Enter contact number"
                        value={form.contact}
                        onChange={(event) =>
                          updateForm("contact", event.target.value)
                        }
                      />
                    </div>
                  </div>

                  <div className="ledger-field">
                    <label htmlFor="ledger-email">Email Address</label>
                    <input
                      id="ledger-email"
                      type="email"
                      placeholder="Enter email address"
                      value={form.email}
                      onChange={(event) =>
                        updateForm("email", event.target.value)
                      }
                    />
                  </div>

                  <div className="ledger-field">
                    <label htmlFor="ledger-address">Address</label>
                    <textarea
                      id="ledger-address"
                      rows="3"
                      maxLength="150"
                      placeholder="Enter complete address"
                      value={form.address}
                      onChange={(event) =>
                        updateForm("address", event.target.value)
                      }
                    />
                    <div className="ledger-character-count">
                      {form.address.length}/150 characters
                    </div>
                  </div>
                </div>

                <div className="ledger-optional-section">
                  <div className="ledger-optional-heading">
                    <span>Additional Details</span>
                    <small>OPTIONAL</small>
                  </div>

                  <div className="ledger-accordion">
                    <button
                      type="button"
                      className={`ledger-accordion__trigger ${
                        form.openingDetails ? "is-open" : ""
                      }`}
                      onClick={() =>
                        updateForm("openingDetails", !form.openingDetails)
                      }
                    >
                      <span className="ledger-accordion__left">
                        <span className="ledger-accordion__icon">
                          <Wallet size={17} />
                        </span>
                        <span>
                          <strong>Opening Details</strong>
                          <small>Opening balance and date</small>
                        </span>
                      </span>
                      {form.openingDetails ? (
                        <ChevronUp size={18} />
                      ) : (
                        <ChevronDown size={18} />
                      )}
                    </button>

                    {form.openingDetails && (
                      <div className="ledger-accordion__content">
                        <div className="ledger-field-grid">
                          <div className="ledger-field">
                            <label htmlFor="opening-balance">
                              Opening Balance (₹)
                            </label>
                            <input
                              id="opening-balance"
                              type="number"
                              min="0"
                              placeholder="0.00"
                              value={form.openingBalance}
                              onChange={(event) =>
                                updateForm("openingBalance", event.target.value)
                              }
                            />
                          </div>

                          <div className="ledger-field">
                            <label htmlFor="balance-type">Balance Type</label>
                            <div className="ledger-select-wrap">
                              <select
                                id="balance-type"
                                value={form.balanceType}
                                onChange={(event) =>
                                  updateForm("balanceType", event.target.value)
                                }
                              >
                                <option value="Debit">Debit</option>
                                <option value="Credit">Credit</option>
                              </select>
                              <ChevronDown size={16} />
                            </div>
                          </div>
                        </div>

                        <div className="ledger-field">
                          <label htmlFor="opening-date">Opening Date</label>
                          <input
                            id="opening-date"
                            type="date"
                            value={form.openingDate}
                            onChange={(event) =>
                              updateForm("openingDate", event.target.value)
                            }
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="ledger-accordion">
                    <button
                      type="button"
                      className={`ledger-accordion__trigger ${
                        form.taxDetails ? "is-open" : ""
                      }`}
                      onClick={() =>
                        updateForm("taxDetails", !form.taxDetails)
                      }
                    >
                      <span className="ledger-accordion__left">
                        <span className="ledger-accordion__icon">
                          <ReceiptText size={17} />
                        </span>
                        <span>
                          <strong>Tax Details</strong>
                          <small>Tax registration information</small>
                        </span>
                      </span>
                      {form.taxDetails ? (
                        <ChevronUp size={18} />
                      ) : (
                        <ChevronDown size={18} />
                      )}
                    </button>

                    {form.taxDetails && (
                      <div className="ledger-accordion__content">
                        <div className="ledger-field">
                          <label htmlFor="ledger-tax">GST / Tax Number</label>
                          <input
                            id="ledger-tax"
                            type="text"
                            placeholder="Enter GST or tax number"
                            value={form.taxNumber}
                            onChange={(event) =>
                              updateForm("taxNumber", event.target.value)
                            }
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="ledger-accordion">
                    <button
                      type="button"
                      className={`ledger-accordion__trigger ${
                        form.bankDetails ? "is-open" : ""
                      }`}
                      onClick={() =>
                        updateForm("bankDetails", !form.bankDetails)
                      }
                    >
                      <span className="ledger-accordion__left">
                        <span className="ledger-accordion__icon">
                          <Landmark size={17} />
                        </span>
                        <span>
                          <strong>Bank Details</strong>
                          <small>Account and branch information</small>
                        </span>
                      </span>
                      {form.bankDetails ? (
                        <ChevronUp size={18} />
                      ) : (
                        <ChevronDown size={18} />
                      )}
                    </button>

                    {form.bankDetails && (
                      <div className="ledger-accordion__content">
                        <div className="ledger-field">
                          <label htmlFor="ledger-bank-name">Bank Name</label>
                          <input
                            id="ledger-bank-name"
                            type="text"
                            placeholder="Enter bank name"
                            value={form.bankName}
                            onChange={(event) =>
                              updateForm("bankName", event.target.value)
                            }
                          />
                        </div>

                        <div className="ledger-field">
                          <label htmlFor="ledger-account-number">
                            Account Number
                          </label>
                          <input
                            id="ledger-account-number"
                            type="text"
                            placeholder="Enter account number"
                            value={form.accountNumber}
                            onChange={(event) =>
                              updateForm("accountNumber", event.target.value)
                            }
                          />
                        </div>

                        <div className="ledger-field-grid">
                          <div className="ledger-field">
                            <label htmlFor="ledger-ifsc">IFSC Code</label>
                            <input
                              id="ledger-ifsc"
                              type="text"
                              placeholder="Enter IFSC"
                              value={form.ifsc}
                              onChange={(event) =>
                                updateForm("ifsc", event.target.value)
                              }
                            />
                          </div>

                          <div className="ledger-field">
                            <label htmlFor="ledger-branch">Branch</label>
                            <input
                              id="ledger-branch"
                              type="text"
                              placeholder="Enter branch"
                              value={form.branch}
                              onChange={(event) =>
                                updateForm("branch", event.target.value)
                              }
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {error && (
                  <div className="ledger-form-error">
                    <X size={16} />
                    {error}
                  </div>
                )}
              </div>

              <div className="ledger-drawer__footer">
                <button
                  type="button"
                  className="ledger-btn ledger-btn--cancel"
                  onClick={closeDrawer}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="ledger-btn ledger-btn--primary ledger-submit"
                >
                  <CheckCircle2 size={17} />
                  {editingId ? "Update Ledger" : "Add Ledger"}
                </button>
              </div>
            </form>
          </aside>
        </div>
      )}

      {successMessage && (
        <div className="ledger-toast" role="status">
          <CheckCircle2 size={18} />
          {successMessage}
          <button
            type="button"
            onClick={() => setSuccessMessage("")}
            aria-label="Dismiss message"
          >
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
