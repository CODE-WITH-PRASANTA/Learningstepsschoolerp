
import React, { useState } from "react";
import "./Birthdate.css";

// Convert different date formats into YYYY-MM-DD
const normalizeDate = (value) => {
  if (!value) return "";

  const date = String(value).trim();

  // YYYY-MM-DD
  if (/^\d{4}-\d{2}-\d{2}/.test(date)) {
    return date.substring(0, 10);
  }

  // DD/MM/YYYY or DD-MM-YYYY
  const parts = date.split(/[/-]/);

  if (parts.length === 3 && parts[2].length === 4) {
    return `${parts[2]}-${parts[1].padStart(2, "0")}-${parts[0].padStart(2, "0")}`;
  }

  return "";
};

// Today's date in local time
const getToday = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// Empty-state illustration
const EmptyBirthdayIllustration = () => (
  <svg
    className="birthdayEmpty__illustration"
    viewBox="0 0 260 330"
    role="img"
    aria-label="No birthday found illustration"
  >
    {/* Speech bubble */}
    <g transform="rotate(-8 130 40)">
      <rect x="45" y="12" width="170" height="65" rx="12" fill="#3478F6" />
      <path d="M105 73 L125 98 L132 74" fill="#3478F6" />
      <text x="130" y="39" textAnchor="middle" fill="white"
        fontSize="17" fontWeight="700">Oops!</text>
      <text x="130" y="59" textAnchor="middle" fill="white"
        fontSize="13" fontWeight="600">Data Not Found</text>
    </g>

    {/* Shadow */}
    <ellipse cx="130" cy="308" rx="65" ry="10" fill="#EAF2FF" />

    {/* Hair behind body */}
    <path
      d="M89 132 C77 80 93 61 127 64 C166 64 180 105 167 158
      L158 211 L93 207 Z"
      fill="#20212A"
    />

    {/* Neck */}
    <rect x="116" y="130" width="27" height="34" rx="9" fill="#F3A184" />

    {/* Face */}
    <ellipse cx="130" cy="113" rx="35" ry="43" fill="#F6B39A" />

    {/* Hair front */}
    <path
      d="M96 109 C91 76 111 63 137 70 C158 76 169 94 162 116
      C151 104 142 94 135 81 C127 98 113 103 96 109 Z"
      fill="#20212A"
    />

    {/* Face details */}
    <ellipse cx="117" cy="115" rx="3" ry="4" fill="#24242A" />
    <ellipse cx="144" cy="115" rx="3" ry="4" fill="#24242A" />
    <path d="M124 134 Q130 139 136 134" fill="none"
      stroke="#C65E61" strokeWidth="2" strokeLinecap="round" />
    <circle cx="103" cy="129" r="5" fill="#EF8E8E" />
    <circle cx="156" cy="129" r="5" fill="#EF8E8E" />

    {/* Body / shirt */}
    <path
      d="M103 153 Q130 165 157 153 L174 224 L87 224 Z"
      fill="#55A7FF"
    />

    {/* Shirt collar */}
    <path d="M113 153 L130 174 L147 153" fill="none"
      stroke="#FFFFFF" strokeWidth="3" />

    {/* Left arm */}
    <path
      d="M96 165 L75 205 L87 216 L108 183"
      fill="#F6B39A" stroke="#F6B39A" strokeWidth="12"
      strokeLinecap="round"
    />

    {/* Right arm */}
    <path
      d="M164 165 L183 204 L173 214 L153 183"
      fill="#F6B39A" stroke="#F6B39A" strokeWidth="12"
      strokeLinecap="round"
    />

    {/* Trousers */}
    <path d="M91 220 L169 220 L160 285 L135 285 L130 244
      L124 285 L100 285 Z" fill="#2452A4" />

    {/* Shoes */}
    <path d="M99 282 L123 282 L119 299 L96 299 Q89 293 99 282"
      fill="#25252A" />
    <path d="M137 282 L161 282 L166 299 L140 299 Q132 293 137 282"
      fill="#25252A" />

    {/* Paper in hand */}
    <path d="M67 190 L89 185 L96 226 L73 230 Z" fill="#FFFFFF"
      stroke="#DCE9FF" strokeWidth="2" />
    <path d="M73 200 L86 197 M75 207 L88 204"
      stroke="#A7C8F7" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const Birthdate = ({
  students = [],
  onGetBirthdays,
}) => {
  const [selectedDate, setSelectedDate] = useState(getToday());
  const [birthdayStudents, setBirthdayStudents] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGetBirthdays = async () => {
    if (!selectedDate) {
      setError("Please select a date.");
      return;
    }

    setLoading(true);
    setError("");
    setSearched(true);

    try {
      let results = [];

      if (onGetBirthdays) {
        // Use your existing backend/API function
        const response = await onGetBirthdays(selectedDate);
        results = Array.isArray(response)
          ? response
          : response?.data || [];
      } else {
        // Search records supplied through the students prop
        results = students.filter((student) => {
          const dob =
            student.dateOfBirth ||
            student.dob ||
            student.birthDate ||
            student.date_of_birth;

          return normalizeDate(dob) === selectedDate;
        });
      }

      setBirthdayStudents(results);
    } catch (err) {
      console.error("Birthday search error:", err);
      setBirthdayStudents([]);
      setError("Unable to fetch birthday records. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="birthdayPage">
      <div className="birthdayPage__search">
        <div className="birthdayPage__dateGroup">
          <label htmlFor="birthdayDate">
            Date <span>*</span>
          </label>

          <input
            id="birthdayDate"
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>

        <button
          className="birthdayPage__getBtn"
          onClick={handleGetBirthdays}
          disabled={loading}
        >
          {loading ? "Loading..." : "Get"}
        </button>
      </div>

      {error && (
        <p className="birthdayPage__error">{error}</p>
      )}

      {/* Matching students */}
      {searched && birthdayStudents.length > 0 && (
        <div className="birthdayResults">
          <h2 className="birthdayResults__heading">
            Birthday Students
            <span>{birthdayStudents.length}</span>
          </h2>

          <div className="birthdayResults__grid">
            {birthdayStudents.map((student, index) => (
              <article
                className="birthdayStudent"
                key={student._id || student.id || index}
              >
                <div className="birthdayStudent__avatar">
                  {(student.name || student.studentName || "S")
                    .charAt(0)
                    .toUpperCase()}
                </div>

                <div className="birthdayStudent__info">
                  <h3>
                    {student.name ||
                      student.studentName ||
                      "Student"}
                  </h3>

                  <p>
                    Class: {student.className ||
                      student.class ||
                      student.standard ||
                      "—"}
                  </p>

                  <p>
                    Roll No: {student.rollNumber ||
                      student.rollNo ||
                      "—"}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* No birthday found */}
      {searched && birthdayStudents.length === 0 && !loading && !error && (
        <div className="birthdayEmpty">
          <EmptyBirthdayIllustration />

          <h2>No Birthday Found</h2>

          <p>
            No students have a birthday on the selected date.
          </p>
        </div>
      )}
    </section>
  );
};

export default Birthdate;
