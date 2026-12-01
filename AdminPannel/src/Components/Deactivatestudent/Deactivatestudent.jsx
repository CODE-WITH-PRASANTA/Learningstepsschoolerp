
import React, { useMemo, useState } from "react";
import "./Deactivatestudent.css";

const Deactivatestudent = ({
  students = [],
  onGet,
  onDelete,
  classOptions = ["5", "6", "7", "8", "9", "10", "11", "12"],
  streamOptions = ["Primary", "Secondary", "Science", "Commerce", "Arts"],
  sectionOptions = ["A", "B", "C", "D"],
}) => {
  const [selectedClass, setSelectedClass] = useState("5");
  const [selectedStream, setSelectedStream] = useState("");
  const [selectedSection, setSelectedSection] = useState("");

  // Initially, nothing is displayed.
  const [hasSearched, setHasSearched] = useState(false);
  const [filteredStudents, setFilteredStudents] = useState([]);

  const [selectedStudents, setSelectedStudents] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(20);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [message, setMessage] = useState("");

  // Student field helpers
  const getStudentId = (student, index) =>
    student._id ?? student.id ?? student.studentId ?? index;

  const getStudentClass = (student) =>
    String(
      student.className ??
      student.class ??
      student.class_name ??
      ""
    );

  const getStudentStream = (student) =>
    String(student.stream ?? student.streamName ?? "");

  const getStudentSection = (student) =>
    String(student.section ?? student.sectionName ?? "");

  // GET BUTTON
  const handleGet = () => {
    if (!selectedClass || !selectedStream || !selectedSection) {
      setMessage("Please select Class, Stream and Section.");
      return;
    }

    const result = (Array.isArray(students) ? students : []).filter(
      (student) => {
        return (
          getStudentClass(student) === String(selectedClass) &&
          getStudentStream(student).toLowerCase() ===
            selectedStream.toLowerCase() &&
          getStudentSection(student).toLowerCase() ===
            selectedSection.toLowerCase()
        );
      }
    );

    setFilteredStudents(result);
    setSelectedStudents([]);
    setCurrentPage(1);
    setHasSearched(true);
    setMessage("");

    if (onGet) {
      onGet({
        className: selectedClass,
        stream: selectedStream,
        section: selectedSection,
      });
    }
  };

  // PAGINATION
  const totalPages = Math.max(
    1,
    Math.ceil(filteredStudents.length / perPage)
  );

  const currentStudents = useMemo(() => {
    const start = (currentPage - 1) * perPage;
    return filteredStudents.slice(start, start + perPage);
  }, [filteredStudents, currentPage, perPage]);

  const startCount =
    filteredStudents.length === 0
      ? 0
      : (currentPage - 1) * perPage + 1;

  const endCount = Math.min(
    currentPage * perPage,
    filteredStudents.length
  );

  const changePage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      setSelectedStudents([]);
    }
  };

  const handlePageSize = (e) => {
    setPerPage(Number(e.target.value));
    setCurrentPage(1);
    setSelectedStudents([]);
  };

  // SELECT ALL
  const allCurrentSelected =
    currentStudents.length > 0 &&
    currentStudents.every((student, index) =>
      selectedStudents.includes(
        getStudentId(student, (currentPage - 1) * perPage + index)
      )
    );

  const handleSelectAll = (checked) => {
    const pageIds = currentStudents.map((student, index) =>
      getStudentId(student, (currentPage - 1) * perPage + index)
    );

    if (checked) {
      setSelectedStudents((prev) => [
        ...new Set([...prev, ...pageIds]),
      ]);
    } else {
      setSelectedStudents((prev) =>
        prev.filter((id) => !pageIds.includes(id))
      );
    }
  };

  const handleSelectStudent = (id) => {
    setSelectedStudents((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  // DELETE
  const handleDelete = () => {
    if (selectedStudents.length === 0) {
      setMessage("Please select at least one student to delete.");
      return;
    }

    setMessage("");
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    const remaining = filteredStudents.filter(
      (student, index) =>
        !selectedStudents.includes(getStudentId(student, index))
    );

    setFilteredStudents(remaining);

    if (onDelete) {
      onDelete(selectedStudents);
    }

    setSelectedStudents([]);
    setShowDeleteModal(false);
    setMessage("Selected students deleted successfully.");
  };

  // EMPTY STATE ILLUSTRATION
  const EmptyIllustration = () => (
    <svg
      className="ds-emptyIllustration"
      viewBox="0 0 420 420"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Oops, no student data found"
    >
      <ellipse cx="210" cy="385" rx="105" ry="13" fill="#E1F1FF" />

      {/* Blue notification banner */}
      <g transform="rotate(-8 210 48)">
        <rect
          x="78"
          y="12"
          width="264"
          height="92"
          rx="22"
          fill="#3478F6"
        />
        <text
          x="210"
          y="51"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="25"
          fontWeight="700"
        >
          Oops!
        </text>
        <text
          x="210"
          y="79"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="17"
          fontWeight="600"
        >
          Data Not Found
        </text>
      </g>

      {/* Hair */}
      <path
        d="M143 184 Q126 100 165 101 Q205 62 249 101 Q287 125 267 224 L259 301 L157 301 Z"
        fill="#20212A"
      />

      {/* Neck */}
      <path
        d="M190 241 L190 278 L232 278 L229 235 Z"
        fill="#F7AD91"
      />

      {/* Face */}
      <ellipse cx="210" cy="190" rx="64" ry="76" fill="#F9B49B" />

      {/* Front hair */}
      <path
        d="M148 176 Q139 107 189 103 Q244 91 271 145 Q277 163 267 188 Q246 173 219 130 Q197 169 149 179 Z"
        fill="#20212A"
      />

      {/* Ears */}
      <ellipse cx="146" cy="194" rx="12" ry="17" fill="#F7AD91" />
      <ellipse cx="274" cy="194" rx="12" ry="17" fill="#F7AD91" />

      {/* Eyes */}
      <ellipse cx="186" cy="189" rx="5" ry="8" fill="#25232A" />
      <ellipse cx="234" cy="189" rx="5" ry="8" fill="#25232A" />

      {/* Cheeks */}
      <ellipse cx="175" cy="216" rx="11" ry="8" fill="#EF8E91" />
      <ellipse cx="245" cy="216" rx="11" ry="8" fill="#EF8E91" />

      {/* Smile */}
      <path
        d="M194 229 Q210 244 226 229"
        stroke="#C9686C"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />

      {/* Arms */}
      <path
        d="M160 278 Q143 299 126 335 L139 345 Q165 319 179 298"
        fill="#F7AD91"
      />
      <path
        d="M260 278 Q278 307 295 336 L281 347 Q255 319 244 300"
        fill="#F7AD91"
      />

      {/* Blue shirt */}
      <path
        d="M181 263 L163 274 L144 303 L126 364 L294 364 L276 303 L257 274 L238 263 L210 291 Z"
        fill="#54A1F7"
      />

      {/* Shirt collar */}
      <path
        d="M181 264 L210 298 L238 264"
        stroke="#FFFFFF"
        strokeWidth="5"
        fill="none"
      />

      {/* Trousers */}
      <path
        d="M145 363 L275 363 L257 371 L249 337 L229 337 L210 371 L190 337 L172 371 L164 363 Z"
        fill="#2452A4"
      />
      <path
        d="M164 363 L190 363 L184 386 L153 386 Z"
        fill="#2452A4"
      />
      <path
        d="M229 363 L257 363 L268 386 L236 386 Z"
        fill="#2452A4"
      />

      {/* Shoes */}
      <path
        d="M153 383 L185 383 L179 396 L142 396 Q136 390 153 383"
        fill="#25252B"
      />
      <path
        d="M236 383 L267 383 L278 396 L246 396 Q236 394 236 383"
        fill="#25252B"
      />

      {/* Paper */}
      <g transform="rotate(-9 125 323)">
        <rect
          x="102"
          y="294"
          width="42"
          height="58"
          fill="#FFFFFF"
          stroke="#C8DEFF"
          strokeWidth="3"
        />
        <path
          d="M111 310 H134 M111 321 H131"
          stroke="#83B6FF"
          strokeWidth="3"
        />
      </g>
    </svg>
  );

  return (
    <div className="ds-page">

      {/* TOP FILTER BAR */}
      <div className="ds-toolbar">

        <div className="ds-filters">

          {/* CLASS */}
          <div className="ds-field">
            <label htmlFor="ds-class">Select Class</label>
            <select
              id="ds-class"
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
            >
              <option value="">Select Class</option>
              {classOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* STREAM */}
          <div className="ds-field">
            <label htmlFor="ds-stream">
              Select Stream <span>*</span>
            </label>
            <select
              id="ds-stream"
              value={selectedStream}
              onChange={(e) => setSelectedStream(e.target.value)}
            >
              <option value="">Select Stream</option>
              {streamOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* SECTION */}
          <div className="ds-field">
            <label htmlFor="ds-section">
              Select Section <span>*</span>
            </label>
            <select
              id="ds-section"
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
            >
              <option value="">Select Section</option>
              {sectionOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* GET */}
          <button
            type="button"
            className="ds-getBtn"
            onClick={handleGet}
          >
            Get
          </button>

        </div>

        {/* RIGHT TOOLBAR */}
        <div className="ds-toolbarRight">

          <button
            type="button"
            className="ds-deleteBtn"
            onClick={handleDelete}
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14M10 10v7m4-7v7" />
            </svg>
            Delete
          </button>

          <select
            className="ds-pageSize"
            value={perPage}
            onChange={handlePageSize}
            aria-label="Students per page"
          >
            <option value={10}>10 Per Page</option>
            <option value={20}>20 Per Page</option>
            <option value={50}>50 Per Page</option>
            <option value={100}>100 Per Page</option>
          </select>

          <div className="ds-pagination">

            <button
              type="button"
              onClick={() => changePage(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
            >
              «
            </button>

            <span className="ds-pageCount">
              {startCount} - {endCount}
            </span>

            <button
              type="button"
              onClick={() => changePage(currentPage + 1)}
              disabled={currentPage >= totalPages}
              aria-label="Next page"
            >
              »
            </button>

          </div>
        </div>
      </div>

      {/* MESSAGE */}
      {message && (
        <div className="ds-message" role="status">
          <span>{message}</span>
          <button
            type="button"
            onClick={() => setMessage("")}
            aria-label="Close message"
          >
            ×
          </button>
        </div>
      )}

      {/* CONTENT AREA */}
      <div className="ds-content">

        {!hasSearched ? null : filteredStudents.length === 0 ? (

          /* NO STUDENT FOUND */
          <div className="ds-emptyState">

            <EmptyIllustration />

            <h2>No Student Found</h2>

            <p>
              No deactivated students found in the selected
              class, stream and section.
            </p>

          </div>

        ) : (

          /* STUDENT TABLE */
          <div className="ds-tableWrapper">

            <table className="ds-table">

              <thead>
                <tr>
                  <th>
                    <input
                      type="checkbox"
                      checked={allCurrentSelected}
                      onChange={(e) =>
                        handleSelectAll(e.target.checked)
                      }
                      aria-label="Select all students"
                    />
                  </th>

                  <th>Sl. No.</th>
                  <th>Student Name</th>
                  <th>Admission No.</th>
                  <th>Class</th>
                  <th>Stream</th>
                  <th>Section</th>
                  <th>Mobile Number</th>
                </tr>
              </thead>

              <tbody>
                {currentStudents.map((student, index) => {
                  const absoluteIndex =
                    (currentPage - 1) * perPage + index;

                  const id = getStudentId(student, absoluteIndex);

                  return (
                    <tr key={id}>

                      <td>
                        <input
                          type="checkbox"
                          checked={selectedStudents.includes(id)}
                          onChange={() => handleSelectStudent(id)}
                          aria-label={`Select ${student.name || "student"}`}
                        />
                      </td>

                      <td>{absoluteIndex + 1}</td>

                      <td>
                        {student.name || student.studentName || "N/A"}
                      </td>

                      <td>
                        {student.admissionNo ||
                          student.admissionNumber ||
                          "N/A"}
                      </td>

                      <td>{getStudentClass(student) || "N/A"}</td>
                      <td>{getStudentStream(student) || "N/A"}</td>
                      <td>{getStudentSection(student) || "N/A"}</td>

                      <td>
                        {student.mobile ||
                          student.phone ||
                          student.mobileNumber ||
                          "N/A"}
                      </td>

                    </tr>
                  );
                })}
              </tbody>

            </table>

            <div className="ds-tableFooter">
              Showing {startCount} to {endCount} of{" "}
              {filteredStudents.length} students
            </div>

          </div>
        )}

      </div>

      {/* DELETE CONFIRMATION MODAL */}
      {showDeleteModal && (
        <div
          className="ds-modalOverlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowDeleteModal(false);
            }
          }}
        >
          <div
            className="ds-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ds-deleteTitle"
          >

            <div className="ds-modalIcon">
              <svg
                viewBox="0 0 24 24"
                width="28"
                height="28"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14M10 10v7m4-7v7" />
              </svg>
            </div>

            <h3 id="ds-deleteTitle">Delete Students?</h3>

            <p>
              Are you sure you want to delete{" "}
              {selectedStudents.length} selected student record(s)?
            </p>

            <div className="ds-modalActions">

              <button
                type="button"
                className="ds-cancelBtn"
                onClick={() => setShowDeleteModal(false)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="ds-confirmBtn"
                onClick={confirmDelete}
              >
                Yes, Delete
              </button>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Deactivatestudent;
