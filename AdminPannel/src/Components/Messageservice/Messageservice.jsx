
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  X,
  Pencil,
  Check,
  Send,
  Smartphone,
  Loader2,
} from "lucide-react";
import "./Messageservice.css";

const initialTemplates = [
  { id: 1, templateName: "All Subject Marks", moduleName: "All Subject Marks", userType: "student", appMessage: true, sms: false, autoMessage: false },
  { id: 2, templateName: "Due Fees SMS", moduleName: "Due Fees SMS", userType: "student", appMessage: true, sms: false, autoMessage: false },
  { id: 3, templateName: "Common SMS", moduleName: "Common SMS", userType: "student", appMessage: true, sms: false, autoMessage: false },
  { id: 4, templateName: "Marks Entry SMS", moduleName: "Marks Entry SMS", userType: "student", appMessage: true, sms: false, autoMessage: false },
  { id: 5, templateName: "Absent SMS", moduleName: "Absent SMS", userType: "student", appMessage: true, sms: false, autoMessage: false },
  { id: 6, templateName: "Birthday SMS", moduleName: "Birthday SMS", userType: "student", appMessage: true, sms: false, autoMessage: false },
  { id: 7, templateName: "Fees SMS", moduleName: "Fees SMS", userType: "student", appMessage: true, sms: false, autoMessage: false },
  { id: 8, templateName: "Admission SMS", moduleName: "Admission SMS", userType: "student", appMessage: true, sms: false, autoMessage: false },
  { id: 9, templateName: "present message", moduleName: "admission", userType: "student", appMessage: true, sms: false, autoMessage: false },
];

const messagePackages = [
  { value: "5000", label: "5000 Messages (₹2300)" },
  { value: "10000", label: "10000 Messages (₹3500)" },
  { value: "25000", label: "25000 Messages (₹6500)" },
  { value: "50000", label: "50000 Messages (₹12000)" },
  { value: "100000", label: "100000 Messages (₹23000)" },
];

const emptyEditForm = {
  templateName: "",
  moduleName: "",
  userType: "student",
  appMessage: true,
  sms: false,
  autoMessage: false,
};

function Modal({ children, onClose, className = "" }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <div
      className="ms-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className={`ms-modal ${className}`}
        role="dialog"
        aria-modal="true"
        onMouseDown={(event) => event.stopPropagation()}
      >
        {children}
      </section>
    </div>,
    document.body
  );
}

export default function Messageservice() {
  const [templates, setTemplates] = useState(initialTemplates);
  const [activeModal, setActiveModal] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [editForm, setEditForm] = useState(emptyEditForm);
  const [selectedPackage, setSelectedPackage] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const openEditModal = (template) => {
    setSelectedTemplate(template);
    setEditForm({
      templateName: template.templateName,
      moduleName: template.moduleName,
      userType: template.userType,
      appMessage: template.appMessage,
      sms: template.sms,
      autoMessage: template.autoMessage,
    });
    setActiveModal("edit");
  };

  const closeModal = () => {
    setActiveModal(null);
    setSelectedTemplate(null);
    setSelectedPackage("");
  };

  const updateEditField = (field, value) => {
    setEditForm((previous) => ({ ...previous, [field]: value }));
  };

  const handleUpdateTemplate = (event) => {
    event.preventDefault();

    if (!editForm.templateName.trim() || !editForm.moduleName.trim()) {
      setToast("Please fill in all required fields.");
      return;
    }

    setTemplates((previous) =>
      previous.map((item) =>
        item.id === selectedTemplate.id
          ? { ...item, ...editForm }
          : item
      )
    );

    closeModal();
    setToast("Message template updated successfully.");
  };

  const toggleTemplateSetting = (id, field) => {
    setTemplates((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, [field]: !item[field] } : item
      )
    );
  };

  const handleSendRequest = (event) => {
    event.preventDefault();

    if (!selectedPackage) {
      setToast("Please select a message package.");
      return;
    }

    const selected = messagePackages.find(
      (item) => item.value === selectedPackage
    );

    closeModal();
    setToast(`Request submitted for ${selected.label}.`);
  };

  return (
    <main className="messageservice-page">
      <header className="ms-page-heading">
       

        <button
          type="button"
          className="ms-activated-button"
          onClick={() => setActiveModal("bulk")}
        >
          <CheckCircle2 size={18} fill="white" color="white" />
          <span>SMS Activated</span>
        </button>
      </header>

      <section className="ms-table-card">
        <div className="ms-table-scroll">
          <table className="ms-table">
            <colgroup>
              <col className="ms-col-number" />
              <col className="ms-col-template" />
              <col className="ms-col-module" />
              <col className="ms-col-user" />
              <col className="ms-col-toggle" />
              <col className="ms-col-toggle" />
              <col className="ms-col-toggle" />
              <col className="ms-col-action" />
            </colgroup>

            <thead>
              <tr>
                <th>S. NO.</th>
                <th>TEMPLATE NAME</th>
                <th>MODULE NAME</th>
                <th>USER TYPE</th>
                <th>APP MESSAGE</th>
                <th>SMS</th>
                <th>AUTO MESSAGE</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {templates.length > 0 ? (
                templates.map((template, index) => (
                  <tr key={template.id}>
                    <td>{index + 1}</td>
                    <td>{template.templateName}</td>
                    <td>{template.moduleName}</td>
                    <td>{template.userType}</td>

                    <td>
                      <button
                        type="button"
                        className={`ms-toggle ${template.appMessage ? "is-on" : ""}`}
                        role="switch"
                        aria-checked={template.appMessage}
                        aria-label={`Toggle app message for ${template.templateName}`}
                        onClick={() =>
                          toggleTemplateSetting(template.id, "appMessage")
                        }
                      >
                        <span className="ms-toggle-knob" />
                      </button>
                    </td>

                    <td>
                      <button
                        type="button"
                        className={`ms-toggle ${template.sms ? "is-on" : ""}`}
                        role="switch"
                        aria-checked={template.sms}
                        aria-label={`Toggle SMS for ${template.templateName}`}
                        onClick={() =>
                          toggleTemplateSetting(template.id, "sms")
                        }
                      >
                        <span className="ms-toggle-knob" />
                      </button>
                    </td>

                    <td>
                      <button
                        type="button"
                        className={`ms-toggle ${template.autoMessage ? "is-on" : ""}`}
                        role="switch"
                        aria-checked={template.autoMessage}
                        aria-label={`Toggle auto message for ${template.templateName}`}
                        onClick={() =>
                          toggleTemplateSetting(template.id, "autoMessage")
                        }
                      >
                        <span className="ms-toggle-knob" />
                      </button>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="ms-edit-icon"
                        aria-label={`Edit ${template.templateName}`}
                        title="Edit template"
                        onClick={() => openEditModal(template)}
                      >
                        <Pencil size={15} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="ms-empty-state">
                    No Result Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bulk SMS package popup */}
      {activeModal === "bulk" && (
        <Modal onClose={closeModal} className="ms-bulk-modal">
          <div className="ms-modal-header">
            <div className="ms-modal-title">
              <MessageCircle size={19} />
              <h2>Bulk SMS</h2>
            </div>

            <button
              type="button"
              className="ms-close-button"
              aria-label="Close Bulk SMS popup"
              onClick={closeModal}
            >
              <X size={21} />
            </button>
          </div>

          <form className="ms-modal-form" onSubmit={handleSendRequest}>
            <div className="ms-modal-body ms-bulk-body">
              <label className="ms-package-label" htmlFor="messagePackage">
                How much message package do you want?
              </label>

              <select
                id="messagePackage"
                className="ms-package-select"
                value={selectedPackage}
                onChange={(event) => setSelectedPackage(event.target.value)}
                required
              >
                <option value="">Select message package</option>
                {messagePackages.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>

              <button type="submit" className="ms-send-request-button">
                <Send size={16} />
                Send Request
              </button>
            </div>

            <div className="ms-modal-footer ms-bulk-footer">
              <button
                type="button"
                className="ms-close-footer-button"
                onClick={closeModal}
              >
                Close
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Edit message template popup */}
      {activeModal === "edit" && selectedTemplate && (
        <Modal onClose={closeModal} className="ms-edit-modal">
          <div className="ms-modal-header">
            <div className="ms-modal-title">
              <Smartphone size={19} />
              <h2>Edit Message Template</h2>
            </div>

            <div className="ms-header-actions">
              <button
                type="submit"
                form="ms-edit-template-form"
                className="ms-header-submit"
              >
                Update
              </button>

              <button
                type="button"
                className="ms-close-button"
                aria-label="Close edit popup"
                onClick={closeModal}
              >
                <X size={21} />
              </button>
            </div>
          </div>

          <form
            id="ms-edit-template-form"
            className="ms-modal-form"
            onSubmit={handleUpdateTemplate}
          >
            <div className="ms-modal-body">
              <div className="ms-form-grid">
                <label className="ms-form-field">
                  <span>Template Name *</span>
                  <input
                    type="text"
                    value={editForm.templateName}
                    onChange={(event) =>
                      updateEditField("templateName", event.target.value)
                    }
                    placeholder="Enter template name"
                    required
                  />
                </label>

                <label className="ms-form-field">
                  <span>Module Name *</span>
                  <input
                    type="text"
                    value={editForm.moduleName}
                    onChange={(event) =>
                      updateEditField("moduleName", event.target.value)
                    }
                    placeholder="Enter module name"
                    required
                  />
                </label>

                <label className="ms-form-field">
                  <span>User Type *</span>
                  <select
                    value={editForm.userType}
                    onChange={(event) =>
                      updateEditField("userType", event.target.value)
                    }
                    required
                  >
                    <option value="student">Student</option>
                    <option value="staff">Staff</option>
                    <option value="student/staff">Student/Staff</option>
                  </select>
                </label>
              </div>

              <div className="ms-edit-options">
                <h3>Message Settings</h3>

                <div className="ms-edit-option-row">
                  <div>
                    <strong>App Message</strong>
                    <small>Enable or disable app notifications.</small>
                  </div>
                  <button
                    type="button"
                    className={`ms-toggle ${editForm.appMessage ? "is-on" : ""}`}
                    role="switch"
                    aria-checked={editForm.appMessage}
                    onClick={() =>
                      updateEditField("appMessage", !editForm.appMessage)
                    }
                  >
                    <span className="ms-toggle-knob" />
                  </button>
                </div>

                <div className="ms-edit-option-row">
                  <div>
                    <strong>SMS</strong>
                    <small>Enable or disable SMS messages.</small>
                  </div>
                  <button
                    type="button"
                    className={`ms-toggle ${editForm.sms ? "is-on" : ""}`}
                    role="switch"
                    aria-checked={editForm.sms}
                    onClick={() => updateEditField("sms", !editForm.sms)}
                  >
                    <span className="ms-toggle-knob" />
                  </button>
                </div>

                <div className="ms-edit-option-row">
                  <div>
                    <strong>Auto Message</strong>
                    <small>Enable or disable automatic messages.</small>
                  </div>
                  <button
                    type="button"
                    className={`ms-toggle ${editForm.autoMessage ? "is-on" : ""}`}
                    role="switch"
                    aria-checked={editForm.autoMessage}
                    onClick={() =>
                      updateEditField("autoMessage", !editForm.autoMessage)
                    }
                  >
                    <span className="ms-toggle-knob" />
                  </button>
                </div>
              </div>
            </div>

            <div className="ms-modal-footer ms-edit-footer">
              <button
                type="button"
                className="ms-cancel-button"
                onClick={closeModal}
              >
                Cancel
              </button>
              <button type="submit" className="ms-update-button">
                <Check size={16} />
                Update
              </button>
            </div>
          </form>
        </Modal>
      )}

      {toast && (
        <div className="ms-toast" role="status">
          <CheckCircle2 size={17} />
          {toast}
        </div>
      )}
    </main>
  );
}
