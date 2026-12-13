
import React, { useMemo, useState } from "react";
import {
  Users,
  GraduationCap,
  Smartphone,
  UserRound,
  CheckCircle2,
  UserCheck,
  ChevronDown,
  Loader2,
  UsersRound,
} from "lucide-react";
import "./Adminbulkmessage.css";

/* =========================================
   API CONFIGURATION
========================================= */

const API_BASE_URL = import.meta.env.VITE_API_URL || "";

const STUDENTS_API = "/api/students/bulk-message";

// Set this to your actual backend SMS sending endpoint.
const SEND_MESSAGE_API =
  import.meta.env.VITE_BULK_MESSAGE_SEND_URL || "";

const apiRequest = async (endpoint, options = {}) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.message ||
      data.error ||
      `Request failed: ${response.status}`
    );
  }

  return data;
};

/* =========================================
   STAFF DATA
   Replace with actual API data through prop
========================================= */

const demoStaff = [
  { id: 1, name: "RAMSWROOP VERMA", phone: "8984561230", dept: "non-teaching", designation: "Driver" },
  { id: 2, name: "MUKESHA YADAV", phone: "", dept: "", designation: "Teacher" },
  { id: 3, name: "MUKESH VERMA", phone: "", dept: "", designation: "Teacher" },
  { id: 4, name: "AMIT", phone: "", dept: "", designation: "Teacher" },
  { id: 5, name: "rani", phone: "1230", dept: "teaching", designation: "Teacher" },
  { id: 6, name: "demo", phone: "9694000003", dept: "non-teaching", designation: "Admin" },
  { id: 7, name: "BHAWANA", phone: "8572845375", dept: "teaching", designation: "Teacher" },
  { id: 8, name: "ANITA RANI", phone: "9802525353", dept: "teaching", designation: "Teacher" },
  { id: 9, name: "PARAMJEET KAUR", phone: "8053532442", dept: "teaching", designation: "Teacher" },
  { id: 10, name: "RASHMI", phone: "9315134699", dept: "teaching", designation: "Teacher" },
  { id: 11, name: "AJAY KUMAR", phone: "9467113543", dept: "teaching", designation: "Teacher" },
  { id: 12, name: "REKHA RANI", phone: "9729287296", dept: "teaching", designation: "Teacher" },
  { id: 13, name: "HARPREET KAUR", phone: "8812612531", dept: "teaching", designation: "Teacher" },
  { id: 14, name: "KAVITA", phone: "", dept: "teaching", designation: "Teacher" },
  { id: 15, name: "KULWANT SINGH", phone: "", dept: "teaching", designation: "Teacher" },
  { id: 16, name: "HARS HDEEP KAUR", phone: "", dept: "teaching", designation: "Teacher" },
  { id: 17, name: "KOMAL RANI", phone: "", dept: "teaching", designation: "Teacher" },
  { id: 18, name: "GURMEET KAUR", phone: "", dept: "teaching", designation: "Teacher" },
  { id: 19, name: "AMANDEEP KAUR", phone: "", dept: "teaching", designation: "Teacher" },
  { id: 20, name: "ANIL KUMARI", phone: "", dept: "teaching", designation: "Teacher" },
  { id: 21, name: "barkha", phone: "6367908919", dept: "teaching", designation: "Teacher" },
  { id: 22, name: "Ramanand Sharma", phone: "9887451236", dept: "", designation: "Driver" },
  { id: 23, name: "Hukam meena", phone: "6589321478", dept: "", designation: "Driver" },
  { id: 24, name: "Madhav Sharma", phone: "1234567890", dept: "teaching", designation: "Principal" },
];

const getId = (item) =>
  String(item?._id ?? item?.id ?? item?.value ?? item?.studentId ?? "");

const getList = (data) => {
  if (Array.isArray(data)) return data;

  if (Array.isArray(data?.students)) return data.students;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.results)) return data.results;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.data?.students)) return data.data.students;
  if (Array.isArray(data?.data?.items)) return data.data.items;

  return [];
};

/* =========================================
   COMPONENT
========================================= */

function Adminbulkmessage({
  staffData = demoStaff,
  onGetStudents,
  onSendMessage,
}) {
  const [recipientType, setRecipientType] = useState("");

  const [selectedIds, setSelectedIds] = useState([]);

  const [classId, setClassId] = useState("5");
  const [streamId, setStreamId] = useState("");
  const [sectionId, setSectionId] = useState("");

  const [students, setStudents] = useState([]);
  const [studentsLoaded, setStudentsLoaded] = useState(false);

  const [message, setMessage] = useState("");

  const [loadingStudents, setLoadingStudents] = useState(false);
  const [sending, setSending] = useState(false);

  const [notice, setNotice] = useState("");
  const [noticeType, setNoticeType] = useState("");

  /* =========================================
     RECIPIENTS
  ========================================= */

  const recipients =
    recipientType === "staff"
      ? staffData
      : students;

  const safeRecipients = Array.isArray(recipients)
    ? recipients
    : [];

  const validRecipients = safeRecipients.filter(
    (item) => getId(item)
  );

  const selectedRecipients = useMemo(
    () =>
      validRecipients.filter((item) =>
        selectedIds.includes(getId(item))
      ),
    [validRecipients, selectedIds]
  );

  const allSelected =
    validRecipients.length > 0 &&
    validRecipients.every((item) =>
      selectedIds.includes(getId(item))
    );

  const fieldOne = message.slice(0, 30);
  const fieldTwo = message.slice(30, 60);

  /* =========================================
     NOTICE
  ========================================= */

  const showNotice = (text, type = "error") => {
    setNotice(text);
    setNoticeType(type);
  };

  /* =========================================
     SWITCH RECIPIENT
  ========================================= */

  const toggleRecipientType = (type) => {
    setRecipientType(type);
    setSelectedIds([]);
    setMessage("");
    setNotice("");
    setStudents([]);
    setStudentsLoaded(false);
  };

  /* =========================================
     INDIVIDUAL SELECTION
  ========================================= */

  const toggleSelection = (id) => {
    const value = String(id);

    setSelectedIds((previous) =>
      previous.includes(value)
        ? previous.filter((item) => item !== value)
        : [...previous, value]
    );

    setNotice("");
  };

  /* =========================================
     SELECT ALL / DESELECT ALL
  ========================================= */

  const toggleAll = () => {
    if (allSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(
        validRecipients.map((item) => getId(item))
      );
    }

    setNotice("");
  };

  /* =========================================
     GET STUDENTS API
  ========================================= */

  const handleGetStudents = async () => {
    if (!classId || !streamId || !sectionId) {
      showNotice(
        "Please select Class, Stream and Section."
      );
      return;
    }

    setLoadingStudents(true);
    setStudents([]);
    setStudentsLoaded(false);
    setSelectedIds([]);
    setNotice("");

    try {
      const payload = {
        classId,
        streamId: streamId || null,
        sectionIds: [sectionId],
        typeId: null,
        examId: null,
      };

      let result;

      if (onGetStudents) {
        result = await onGetStudents(payload);
      } else {
        result = await apiRequest(STUDENTS_API, {
          method: "POST",
          body: JSON.stringify(payload),
        });
      }

      const studentList = getList(result);

      setStudents(studentList);
      setStudentsLoaded(true);

      if (!studentList.length) {
        showNotice(
          "No students found for the selected class.",
          "error"
        );
      } else {
        showNotice(
          `${studentList.length} students loaded successfully.`,
          "success"
        );
      }
    } catch (error) {
      console.error("Student API Error:", error);

      showNotice(
        error.message || "Unable to load students."
      );
    } finally {
      setLoadingStudents(false);
    }
  };

  /* =========================================
     SEND MESSAGE API
  ========================================= */

  const handleSendMessage = async () => {
    if (!selectedRecipients.length) {
      showNotice("Please select at least one recipient.");
      return;
    }

    if (!message.trim()) {
      showNotice("Please enter your message.");
      return;
    }

    if (message.length > 60) {
      showNotice("Message cannot exceed 60 characters.");
      return;
    }

    if (recipientType === "student" && !studentsLoaded) {
      showNotice("Please load students first.");
      return;
    }

    const payload = {
      recipientType,
      recipientIds: selectedRecipients.map(getId),
      recipients: selectedRecipients,
      message: message.trim(),
      field1: fieldOne,
      field2: fieldTwo,
      classId: recipientType === "student" ? classId : null,
      streamId: recipientType === "student" ? streamId : null,
      sectionId: recipientType === "student" ? sectionId : null,
    };

    setSending(true);
    setNotice("");

    try {
      let result;

      if (onSendMessage) {
        result = await onSendMessage(payload);
      } else {
        if (!SEND_MESSAGE_API) {
          throw new Error(
            "SMS sending API URL is not configured. Set VITE_BULK_MESSAGE_SEND_URL in your .env file."
          );
        }

        result = await apiRequest(SEND_MESSAGE_API, {
          method: "POST",
          body: JSON.stringify(payload),
        });
      }

      if (result?.success === false || result?.status === "error") {
        throw new Error(
          result.message || result.error || "Message sending failed."
        );
      }

      showNotice(
        result?.message || "Message sent successfully!",
        "success"
      );

      setMessage("");
      setSelectedIds([]);
    } catch (error) {
      console.error("Send Message API Error:", error);

      showNotice(
        error.message || "Message sending failed. Please try again."
      );
    } finally {
      setSending(false);
    }
  };

  /* =========================================
     RECIPIENT INFORMATION
  ========================================= */

  const getRecipientName = (item) =>
    item?.name ||
    item?.fullName ||
    item?.studentName ||
    item?.firstName ||
    "Unknown";

  const getRecipientPhone = (item) =>
    item?.phone ||
    item?.mobile ||
    item?.contact ||
    item?.mobileNumber ||
    "";

  const getDepartment = (item) =>
    item?.dept ||
    item?.department ||
    "";

  const getDesignation = (item) =>
    item?.designation ||
    item?.desg ||
    item?.role ||
    "";

  const preview = `Dear ${
    recipientType === "staff" ? "Staff" : "Student"
  }, ${fieldOne}${fieldTwo ? ` ${fieldTwo}` : ""} Institute name`;

  /* =========================================
     UI
  ========================================= */

  return (
    <div className="admin-bulk-page">

      {/* INITIAL TWO OPTIONS ONLY */}

      {!recipientType && (
        <div className="abm-initial-screen">

          <button
            type="button"
            className="abm-recipient-tab"
            onClick={() => toggleRecipientType("staff")}
          >
            <Users size={17} />
            <span>Send to Staff</span>
            <span className="abm-tab-radio" />
          </button>

          <button
            type="button"
            className="abm-recipient-tab"
            onClick={() => toggleRecipientType("student")}
          >
            <GraduationCap size={18} />
            <span>Send to Student</span>
            <span className="abm-tab-radio" />
          </button>

        </div>
      )}

      {recipientType && (
        <>

          {/* TOP SECTION */}

          <div className="abm-top-card">

            <div className="abm-recipient-tabs">

              <button
                type="button"
                className={`abm-recipient-tab ${
                  recipientType === "staff" ? "active" : ""
                }`}
                onClick={() => toggleRecipientType("staff")}
              >
                <Users size={17} />
                <span>Send to Staff</span>
                <span className="abm-tab-radio" />
              </button>

              <button
                type="button"
                className={`abm-recipient-tab ${
                  recipientType === "student" ? "active" : ""
                }`}
                onClick={() => toggleRecipientType("student")}
              >
                <GraduationCap size={18} />
                <span>Send to Student</span>
                <span className="abm-tab-radio" />
              </button>

            </div>

            {/* STUDENT FILTERS */}

            {recipientType === "student" && (
              <div className="abm-student-filters">

                <div className="abm-select-wrap">
                  <label>
                    Select Class <span>*</span>
                  </label>

                  <select
                    value={classId}
                    onChange={(e) => {
                      setClassId(e.target.value);
                      setStudents([]);
                      setStudentsLoaded(false);
                      setSelectedIds([]);
                    }}
                  >
                    <option value="">Select Class</option>

                    {Array.from(
                      { length: 12 },
                      (_, index) => index + 1
                    ).map((number) => (
                      <option
                        key={number}
                        value={String(number)}
                      >
                        {number}
                      </option>
                    ))}
                  </select>

                  <ChevronDown size={17} />
                </div>

                <div className="abm-select-wrap">
                  <label>
                    Select Stream <span>*</span>
                  </label>

                  <select
                    value={streamId}
                    onChange={(e) => {
                      setStreamId(e.target.value);
                      setStudents([]);
                      setStudentsLoaded(false);
                      setSelectedIds([]);
                    }}
                  >
                    <option value="">Select Stream</option>
                    <option value="Primary">Primary</option>
                    <option value="Secondary">Secondary</option>
                  </select>

                  <ChevronDown size={17} />
                </div>

                <div className="abm-select-wrap">
                  <label>
                    Select Section <span>*</span>
                  </label>

                  <select
                    value={sectionId}
                    onChange={(e) => {
                      setSectionId(e.target.value);
                      setStudents([]);
                      setStudentsLoaded(false);
                      setSelectedIds([]);
                    }}
                  >
                    <option value="">Select Section</option>

                    {["A", "B", "C", "D"].map((section) => (
                      <option key={section} value={section}>
                        {section}
                      </option>
                    ))}
                  </select>

                  <ChevronDown size={17} />
                </div>

                <button
                  type="button"
                  className="abm-get-students"
                  onClick={handleGetStudents}
                  disabled={loadingStudents}
                >
                  {loadingStudents && (
                    <Loader2
                      size={17}
                      className="abm-spin"
                    />
                  )}

                  {loadingStudents
                    ? "Loading..."
                    : "Get Students"}
                </button>

              </div>
            )}

          </div>

          {/* STAFF / STUDENT CARDS */}

          {(recipientType === "staff" ||
            (recipientType === "student" && studentsLoaded)) && (
            <div className="abm-recipient-section">

              <div className="abm-list-toolbar">

                <div className="abm-list-info">
                  <UsersRound size={17} />

                  <span>
                    {recipientType === "staff"
                      ? "Staff Members"
                      : "Students"}
                  </span>

                  <span className="abm-count">
                    {validRecipients.length}
                  </span>

                  {selectedIds.length > 0 && (
                    <span className="abm-selected-count">
                      {selectedIds.length} selected
                    </span>
                  )}
                </div>

                {validRecipients.length > 0 && (
                  <button
                    type="button"
                    className="abm-select-all"
                    onClick={toggleAll}
                  >
                    <UserCheck size={15} />
                    {allSelected
                      ? "Deselect All"
                      : "Select All"}
                  </button>
                )}

              </div>

              {validRecipients.length > 0 ? (
                <div className="abm-recipient-grid">

                  {validRecipients.map((item) => {
                    const id = getId(item);
                    const selected = selectedIds.includes(id);

                    return (
                      <button
                        type="button"
                        key={id}
                        className={`abm-person-card ${
                          selected ? "selected" : ""
                        }`}
                        onClick={() => toggleSelection(id)}
                      >

                        <div className="abm-person-content">

                          <div className="abm-person-heading">

                            <span className="abm-person-name">
                              {getRecipientName(item)}
                            </span>

                            <span className="abm-phone-badge">
                              <Smartphone size={13} />

                              {getRecipientPhone(item) && (
                                <span>
                                  {getRecipientPhone(item)}
                                </span>
                              )}
                            </span>

                          </div>

                          {recipientType === "staff" ? (
                            <div className="abm-person-details">
                              <span>
                                Dept: {getDepartment(item)}
                              </span>

                              <span className="abm-detail-divider">
                                |
                              </span>

                              <span>
                                Desg: {getDesignation(item)}
                              </span>
                            </div>
                          ) : (
                            <div className="abm-person-details">

                              <span>
                                Roll No: {item.rollNo || item.roll || "-"}
                              </span>

                              <span className="abm-detail-divider">
                                |
                              </span>

                              <span>
                                Class: {item.className || classId}
                              </span>

                              <span className="abm-detail-divider">
                                |
                              </span>

                              <span>
                                Section: {item.section || sectionId}
                              </span>

                            </div>
                          )}

                        </div>

                        <span
                          className={`abm-person-select ${
                            selected ? "checked" : ""
                          }`}
                        >
                          {selected ? (
                            <CheckCircle2
                              size={21}
                              fill="currentColor"
                            />
                          ) : (
                            <UserRound size={17} />
                          )}
                        </span>

                      </button>
                    );
                  })}

                </div>
              ) : (
                <div className="abm-empty-state">
                  <UsersRound size={35} />
                  <h3>No recipients found</h3>
                  <p>
                    There are no recipients available to display.
                  </p>
                </div>
              )}

            </div>
          )}

          {/* MESSAGE COMPOSER */}

          {(recipientType === "staff" ||
            (recipientType === "student" && studentsLoaded)) && (
            <div className="abm-message-card">

              <div className="abm-message-title">
                Message
              </div>

              <div className="abm-message-template">
                Dear {recipientType === "staff" ? "Staff" : "Student"},
                important message

                <span className="abm-template-tag">[1]</span>
                <span className="abm-template-tag">[2]</span>

                Institute name
              </div>

              <textarea
                className="abm-message-input"
                placeholder="Enter message content for all fields (max 60 characters)"
                value={message}
                maxLength={60}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setNotice("");
                }}
              />

              <div className="abm-character-count">
                <span>
                  Field 1: {fieldOne.length}/30
                </span>

                <span>
                  Field 2: {fieldTwo.length}/30
                </span>
              </div>

              {/* SEND BUTTON */}

              <div className="abm-send-row">

                <button
                  type="button"
                  className="abm-send-button"
                  disabled={
                    selectedRecipients.length === 0 ||
                    !message.trim() ||
                    sending
                  }
                  onClick={handleSendMessage}
                >
                  {sending ? (
                    <Loader2
                      size={18}
                      className="abm-spin"
                    />
                  ) : (
                    <CheckCircle2 size={19} />
                  )}

                  {sending
                    ? "Sending..."
                    : "Send Message"}
                </button>

              </div>

              {/* SUCCESS / ERROR */}

              {notice && (
                <div
                  className={`abm-notice ${noticeType}`}
                  role="status"
                >
                  {notice}
                </div>
              )}

              {/* PREVIEW */}

              <div className="abm-preview">
                <strong>Preview:</strong>
                <span>{preview}</span>
              </div>

            </div>
          )}

        </>
      )}

    </div>
  );
}

export default Adminbulkmessage;
