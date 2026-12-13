
import React, { useEffect, useMemo, useState } from "react";
import "./BulkEnrollment.css";

// ======================================================
// DEFAULT OPTIONS
// ======================================================

const DEFAULT_CLASSES = [
  "1", "2", "3", "4", "5", "6",
  "7", "8", "9", "10", "11", "12"
];

const DEFAULT_STREAMS = ["Primary", "Secondary"];

const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

// ======================================================
// DUMMY STUDENT DATABASE
// Generates students for every class and stream.
// Replace with API data when backend is connected.
// ======================================================

const FIRST_NAMES = [
  "Aarav", "Ananya", "Rahul", "Priya", "Rohan",
  "Sneha", "Aditya", "Ishita", "Arjun", "Kavya",
  "Aryan", "Diya", "Sahil", "Riya", "Krishna",
  "Pooja", "Aman", "Meera", "Vivek", "Sakshi",
  "Karan", "Neha", "Ritvik", "Anjali", "Dev",
  "Simran", "Abhishek", "Tanvi", "Manish", "Aditi"
];

const LAST_NAMES = [
  "Sharma", "Patnaik", "Das", "Mohanty", "Sahu",
  "Pradhan", "Mishra", "Behera", "Rout", "Singh",
  "Nayak", "Jena", "Gupta", "Reddy", "Kumar"
];

const generateDummyStudents = () => {
  const data = [];
  let id = 1;

  for (let classNumber = 1; classNumber <= 12; classNumber++) {
    for (const stream of DEFAULT_STREAMS) {
      for (let i = 0; i < 5; i++) {
        const firstName = FIRST_NAMES[(id * 3 + i) % FIRST_NAMES.length];
        const lastName = LAST_NAMES[(id * 2 + i) % LAST_NAMES.length];

        data.push({
          id,
          name: `${firstName} ${lastName}`,
          admissionNo: `ADM${String(id).padStart(4, "0")}`,
          rollNo: String(i + 1).padStart(2, "0"),
          className: String(classNumber),
          stream,
          phone: `98${String(10000000 + id * 137).slice(0, 8)}`,
          guardian: `${LAST_NAMES[(id + 3) % LAST_NAMES.length]} Parent`,
          transportAssigned: false,
        });

        id++;
      }
    }
  }

  return data;
};

const DEMO_STUDENTS = generateDummyStudents();

// ======================================================
// DUMMY TRANSPORT ROUTES
// ======================================================

const DEFAULT_ROUTES = [
  {
    id: 1,
    name: "Route 1 - Main Road",
    stations: ["Main Road", "Market Square", "School Gate"],
  },
  {
    id: 2,
    name: "Route 2 - City Center",
    stations: ["City Center", "Railway Station", "Hospital Square"],
  },
  {
    id: 3,
    name: "Route 3 - Viggy Nagar",
    stations: ["Viggy Nagar", "Fire Station", "Bus Stand"],
  },
  {
    id: 4,
    name: "Route 4 - Bhubaneswar",
    stations: ["Patia", "Jaydev Vihar", "Rasulgarh", "Master Canteen"],
  },
  {
    id: 5,
    name: "Route 5 - Residential Area",
    stations: ["Khandagiri", "Nayapalli", "Sailashree Vihar"],
  },
];

// ======================================================
// DUMMY FEE STRUCTURES
// ======================================================

const DEFAULT_FEES = [
  { id: 1, name: "Monthly Transport Fee", amount: 800 },
  { id: 2, name: "Quarterly Transport Fee", amount: 2200 },
  { id: 3, name: "Half Yearly Transport Fee", amount: 4200 },
  { id: 4, name: "Annual Transport Fee", amount: 8000 },
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);

// ======================================================
// MAIN COMPONENT
// ======================================================

const BulkEnrollment = ({
  students,
  routes = DEFAULT_ROUTES,
  feeStructures = DEFAULT_FEES,
  classes = DEFAULT_CLASSES,
  streams = DEFAULT_STREAMS,
  onGetStudents,
  onEnroll,
}) => {
  // STEP
  const [activeStep, setActiveStep] = useState(1);

  // STEP 1
  const [selectedClass, setSelectedClass] = useState("5");
  const [selectedStream, setSelectedStream] = useState("");
  const [studentList, setStudentList] = useState([]);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  // STEP 2
  const [selectedRoute, setSelectedRoute] = useState("");
  const [selectedStation, setSelectedStation] = useState("");

  // STEP 3
  const [selectedFee, setSelectedFee] = useState("");
  const [feeStartDate, setFeeStartDate] = useState("");
  const [feeEndDate, setFeeEndDate] = useState("");

  // GENERAL
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  // ======================================================
  // SELECTED ROUTE
  // ======================================================

  const currentRoute = useMemo(
    () =>
      routes.find(
        (route) => String(route.id) === String(selectedRoute)
      ),
    [routes, selectedRoute]
  );

  const availableStations = currentRoute?.stations || [];

  // ======================================================
  // SELECTED FEE
  // ======================================================

  const currentFee = useMemo(
    () =>
      feeStructures.find(
        (fee) => String(fee.id) === String(selectedFee)
      ),
    [feeStructures, selectedFee]
  );

  // ======================================================
  // RESET STATION ON ROUTE CHANGE
  // ======================================================

  useEffect(() => {
    setSelectedStation("");
  }, [selectedRoute]);

  // ======================================================
  // FILTER STUDENTS
  // ======================================================

  const filteredStudents = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();

    return studentList.filter((student) => {
      const name = (student.name || "").toLowerCase();
      const admission = (student.admissionNo || "").toLowerCase();

      return (
        !term ||
        name.includes(term) ||
        admission.includes(term)
      );
    });
  }, [studentList, searchTerm]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStudents.length / pageSize)
  );

  const paginatedStudents = filteredStudents.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const allVisibleSelected =
    paginatedStudents.length > 0 &&
    paginatedStudents.every((student) =>
      selectedStudents.includes(student.id)
    );

  // ======================================================
  // GET STUDENTS
  // ======================================================

  const handleGetStudents = async () => {
    if (!selectedClass || !selectedStream) {
      setMessage("Please select class and stream.");
      return;
    }

    setLoading(true);
    setMessage("");
    setHasSearched(true);
    setStudentList([]);
    setSelectedStudents([]);
    setCurrentPage(1);
    setSearchTerm("");

    try {
      let result;

      if (onGetStudents) {
        // Backend/API mode
        result = await onGetStudents({
          className: selectedClass,
          stream: selectedStream,
        });
      } else {
        // Demo mode
        const sourceStudents =
          Array.isArray(students) && students.length > 0
            ? students
            : DEMO_STUDENTS;

        result = sourceStudents;
      }

      const availableStudents = (
        Array.isArray(result) ? result : []
      ).filter((student) => {
        return (
          String(student.className) === String(selectedClass) &&
          String(student.stream).toLowerCase() ===
            String(selectedStream).toLowerCase() &&
          student.transportAssigned !== true
        );
      });

      setStudentList(availableStudents);
    } catch (error) {
      console.error("Student loading error:", error);
      setStudentList([]);
      setMessage("Unable to load students. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ======================================================
  // RESET RESULTS WHEN CLASS OR STREAM CHANGES
  // ======================================================

  const handleClassChange = (value) => {
    setSelectedClass(value);
    setStudentList([]);
    setSelectedStudents([]);
    setHasSearched(false);
    setMessage("");
    setCurrentPage(1);
  };

  const handleStreamChange = (value) => {
    setSelectedStream(value);
    setStudentList([]);
    setSelectedStudents([]);
    setHasSearched(false);
    setMessage("");
    setCurrentPage(1);
  };

  // ======================================================
  // SELECT INDIVIDUAL STUDENT
  // ======================================================

  const toggleStudent = (studentId) => {
    setSelectedStudents((previous) =>
      previous.includes(studentId)
        ? previous.filter((id) => id !== studentId)
        : [...previous, studentId]
    );
  };

  // ======================================================
  // SELECT ALL STUDENTS ON CURRENT PAGE
  // ======================================================

  const toggleSelectAll = () => {
    const visibleIds = paginatedStudents.map(
      (student) => student.id
    );

    if (allVisibleSelected) {
      setSelectedStudents((previous) =>
        previous.filter((id) => !visibleIds.includes(id))
      );
    } else {
      setSelectedStudents((previous) =>
        [...new Set([...previous, ...visibleIds])]
      );
    }
  };

  // ======================================================
  // NEXT STEP
  // ======================================================

  const handleNext = () => {
    setMessage("");

    if (activeStep === 1) {
      if (!hasSearched) {
        setMessage("Please click Get to load students.");
        return;
      }

      if (selectedStudents.length === 0) {
        setMessage("Please select at least one student.");
        return;
      }
    }

    if (activeStep === 2) {
      if (!selectedRoute || !selectedStation) {
        setMessage("Please select a route and station.");
        return;
      }
    }

    setActiveStep((previous) => Math.min(3, previous + 1));
  };

  // ======================================================
  // PREVIOUS STEP
  // ======================================================

  const handlePrevious = () => {
    setMessage("");
    setActiveStep((previous) => Math.max(1, previous - 1));
  };

  // ======================================================
  // FINISH ENROLLMENT
  // ======================================================

  const handleFinish = async () => {
    if (!selectedFee) {
      setMessage("Please select a transport fee structure.");
      return;
    }

    if (
      feeStartDate &&
      feeEndDate &&
      feeEndDate < feeStartDate
    ) {
      setMessage("Fee end date cannot be before start date.");
      return;
    }

    setSubmitting(true);
    setMessage("");

    const payload = {
      studentIds: selectedStudents,
      students: studentList.filter((student) =>
        selectedStudents.includes(student.id)
      ),
      className: selectedClass,
      stream: selectedStream,
      routeId: selectedRoute,
      routeName: currentRoute?.name,
      station: selectedStation,
      feeId: selectedFee,
      feeName: currentFee?.name,
      feeAmount: currentFee?.amount,
      startDate: feeStartDate,
      endDate: feeEndDate,
    };

    try {
      if (onEnroll) {
        await onEnroll(payload);
      }

      setMessage("Bulk enrollment completed successfully!");
    } catch (error) {
      console.error("Enrollment error:", error);
      setMessage("Enrollment failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // ======================================================
  // RESET
  // ======================================================

  const resetEnrollment = () => {
    setActiveStep(1);
    setSelectedClass("5");
    setSelectedStream("");
    setStudentList([]);
    setSelectedStudents([]);
    setSelectedRoute("");
    setSelectedStation("");
    setSelectedFee("");
    setFeeStartDate("");
    setFeeEndDate("");
    setHasSearched(false);
    setCurrentPage(1);
    setSearchTerm("");
    setMessage("");
  };

  // ======================================================
  // RENDER
  // ======================================================

  return (
    <div className="be-page">

      {/* ================================================
          STEP PROGRESS
      ================================================ */}

      <div className="be-stepper">

        {[
          {
            number: 1,
            title: "Step 1",
            subtitle: "Select Students",
          },
          {
            number: 2,
            title: "Step 2",
            subtitle: "Assign Transport & Route",
          },
          {
            number: 3,
            title: "Step 3",
            subtitle: "Set Transport Fees",
          },
        ].map((step, index) => (
          <React.Fragment key={step.number}>

            <div
              className={`be-step ${
                activeStep === step.number
                  ? "be-step--active"
                  : activeStep > step.number
                  ? "be-step--completed"
                  : ""
              }`}
            >
              <div className="be-step-circle">
                {activeStep > step.number ? "✓" : step.number}
              </div>

              <div className="be-step-content">
                <strong>{step.title}</strong>
                <span>{step.subtitle}</span>
              </div>
            </div>

            {index !== 2 && (
              <div
                className={`be-step-line ${
                  activeStep > step.number
                    ? "be-step-line--active"
                    : ""
                }`}
              />
            )}

          </React.Fragment>
        ))}

      </div>

      {/* ================================================
          STEP CONTENT
      ================================================ */}

      <div className="be-content">

        {/* ============================================
            STEP 1 - SELECT STUDENTS
        ============================================ */}

        {activeStep === 1 && (

          <div className="be-step-panel">

            <div className="be-filter-row">

              <div className="be-field">
                <label>
                  Select Class <span>*</span>
                </label>

                <select
                  value={selectedClass}
                  onChange={(e) =>
                    handleClassChange(e.target.value)
                  }
                >
                  {classes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="be-field">
                <label>
                  Select Stream <span>*</span>
                </label>

                <select
                  value={selectedStream}
                  onChange={(e) =>
                    handleStreamChange(e.target.value)
                  }
                >
                  <option value="">Select</option>

                  {streams.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                className="be-btn be-btn-primary be-get-btn"
                onClick={handleGetStudents}
                disabled={loading}
              >
                {loading ? "Loading..." : "Get"}
              </button>

              <div className="be-pagination-top">

                <select
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  aria-label="Rows per page"
                >
                  {PAGE_SIZE_OPTIONS.map((size) => (
                    <option key={size} value={size}>
                      {size} Per Page
                    </option>
                  ))}
                </select>

                <div className="be-page-controls">

                  <button
                    type="button"
                    onClick={() =>
                      setCurrentPage((p) => Math.max(1, p - 1))
                    }
                    disabled={currentPage === 1}
                  >
                    «
                  </button>

                  <span>
                    {filteredStudents.length
                      ? `${(currentPage - 1) * pageSize + 1} - ${Math.min(
                          currentPage * pageSize,
                          filteredStudents.length
                        )}`
                      : "0 - 0"}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setCurrentPage((p) =>
                        Math.min(totalPages, p + 1)
                      )
                    }
                    disabled={currentPage >= totalPages}
                  >
                    »
                  </button>

                </div>
              </div>

            </div>

            {/* STUDENT TOOLBAR */}

            {hasSearched && studentList.length > 0 && (

              <div className="be-student-toolbar">

                <div className="be-selected-count">
                  {selectedStudents.length} Students Selected
                </div>

                <input
                  type="search"
                  placeholder="Search student name or admission no..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                />

              </div>
            )}

            {/* STUDENT LOADING */}

            {loading ? (

              <div className="be-empty">
                <div className="be-loader" />
                <p>Loading students...</p>
              </div>

            ) : filteredStudents.length > 0 && hasSearched ? (

              <>

                {/* DESKTOP TABLE */}

                <div className="be-table-wrap">

                  <table className="be-table">

                    <thead>
                      <tr>
                        <th>
                          <input
                            type="checkbox"
                            checked={allVisibleSelected}
                            onChange={toggleSelectAll}
                          />
                        </th>
                        <th>Sl. No.</th>
                        <th>Student Name</th>
                        <th>Admission No.</th>
                        <th>Roll No.</th>
                        <th>Class</th>
                        <th>Stream</th>
                        <th>Guardian</th>
                      </tr>
                    </thead>

                    <tbody>
                      {paginatedStudents.map((student, index) => (

                        <tr key={student.id}>

                          <td>
                            <input
                              type="checkbox"
                              checked={selectedStudents.includes(student.id)}
                              onChange={() => toggleStudent(student.id)}
                            />
                          </td>

                          <td>
                            {(currentPage - 1) * pageSize + index + 1}
                          </td>

                          <td className="be-student-name">
                            {student.name}
                          </td>

                          <td>{student.admissionNo}</td>
                          <td>{student.rollNo}</td>
                          <td>{student.className}</td>
                          <td>{student.stream}</td>
                          <td>{student.guardian}</td>

                        </tr>

                      ))}
                    </tbody>

                  </table>

                </div>

                {/* MOBILE STUDENT CARDS */}

                <div className="be-mobile-students">

                  {paginatedStudents.map((student, index) => (

                    <label
                      className="be-student-card"
                      key={student.id}
                    >

                      <input
                        type="checkbox"
                        checked={selectedStudents.includes(student.id)}
                        onChange={() => toggleStudent(student.id)}
                      />

                      <div className="be-student-details">

                        <strong>{student.name}</strong>

                        <span>
                          Admission: {student.admissionNo}
                        </span>

                        <span>
                          Roll No: {student.rollNo} · Class {student.className}
                        </span>

                        <span>
                          {student.stream} · {student.guardian}
                        </span>

                      </div>

                      <span className="be-student-index">
                        {(currentPage - 1) * pageSize + index + 1}
                      </span>

                    </label>

                  ))}

                </div>

                {/* MOBILE PAGINATION */}

                <div className="be-mobile-pagination">

                  <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((p) => p - 1)}
                  >
                    Previous
                  </button>

                  <span>
                    Page {currentPage} of {totalPages}
                  </span>

                  <button
                    type="button"
                    disabled={currentPage >= totalPages}
                    onClick={() => setCurrentPage((p) => p + 1)}
                  >
                    Next
                  </button>

                </div>

              </>

            ) : (

              /* NO RESULT FOUND - NO DOLL */

              <div className="be-empty">
                <h3>No Result Found</h3>
              </div>

            )}

          </div>

        )}

        {/* ============================================
            STEP 2 - ASSIGN ROUTE & STATION
        ============================================ */}

        {activeStep === 2 && (

          <div className="be-step-panel">

            <div className="be-fields-grid be-route-grid">

              <div className="be-field">
                <label>
                  Select Route <span>*</span>
                </label>

                <select
                  value={selectedRoute}
                  onChange={(e) => setSelectedRoute(e.target.value)}
                >
                  <option value="">Select</option>

                  {routes.map((route) => (
                    <option key={route.id} value={route.id}>
                      {route.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="be-field">
                <label>
                  Select Station <span>*</span>
                </label>

                <select
                  value={selectedStation}
                  onChange={(e) => setSelectedStation(e.target.value)}
                  disabled={!selectedRoute || !availableStations.length}
                >
                  <option value="">Select Station</option>

                  {availableStations.map((station, index) => (
                    <option key={index} value={station}>
                      {station}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            {selectedRoute && selectedStation && (

              <div className="be-route-summary">

                <div>
                  <span>Selected Route</span>
                  <strong>{currentRoute?.name}</strong>
                </div>

                <div>
                  <span>Selected Station</span>
                  <strong>{selectedStation}</strong>
                </div>

                <div>
                  <span>Selected Students</span>
                  <strong>{selectedStudents.length}</strong>
                </div>

              </div>

            )}

          </div>

        )}

        {/* ============================================
            STEP 3 - TRANSPORT FEES
        ============================================ */}

        {activeStep === 3 && (

          <div className="be-step-panel">

            <div className="be-fee-layout">

              <div className="be-fee-form">

                <div className="be-field">
                  <label>
                    Select Transport Fee <span>*</span>
                  </label>

                  <select
                    value={selectedFee}
                    onChange={(e) => setSelectedFee(e.target.value)}
                  >
                    <option value="">Select Fee Structure</option>

                    {feeStructures.map((fee) => (
                      <option key={fee.id} value={fee.id}>
                        {fee.name} - {formatCurrency(fee.amount)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="be-fields-grid">

                  <div className="be-field">
                    <label>Fee Start Date</label>

                    <input
                      type="date"
                      value={feeStartDate}
                      onChange={(e) => setFeeStartDate(e.target.value)}
                    />
                  </div>

                  <div className="be-field">
                    <label>Fee End Date</label>

                    <input
                      type="date"
                      value={feeEndDate}
                      min={feeStartDate || undefined}
                      onChange={(e) => setFeeEndDate(e.target.value)}
                    />
                  </div>

                </div>

              </div>

              {/* ENROLLMENT SUMMARY */}

              <div className="be-fee-summary">

                <h3>Enrollment Summary</h3>

                <div>
                  <span>Total Students</span>
                  <strong>{selectedStudents.length}</strong>
                </div>

                <div>
                  <span>Route</span>
                  <strong>{currentRoute?.name || "—"}</strong>
                </div>

                <div>
                  <span>Station</span>
                  <strong>{selectedStation || "—"}</strong>
                </div>

                <div>
                  <span>Fee Structure</span>
                  <strong>{currentFee?.name || "—"}</strong>
                </div>

                <div className="be-total-fee">
                  <span>Fee Per Student</span>
                  <strong>
                    {currentFee
                      ? formatCurrency(currentFee.amount)
                      : "₹0"}
                  </strong>
                </div>

                <div className="be-grand-total">
                  <span>Total Enrollment Fee</span>

                  <strong>
                    {formatCurrency(
                      (Number(currentFee?.amount) || 0) *
                      selectedStudents.length
                    )}
                  </strong>
                </div>

              </div>

            </div>

          </div>

        )}

      </div>

      {/* ================================================
          VALIDATION / SUCCESS MESSAGE
      ================================================ */}

      {message && (

        <div
          className={`be-message ${
            message.includes("successfully")
              ? "be-message-success"
              : ""
          }`}
          role="status"
        >
          <span>{message}</span>

          {message.includes("successfully") && (
            <button
              type="button"
              onClick={resetEnrollment}
            >
              Start New Enrollment
            </button>
          )}

        </div>

      )}

      {/* ================================================
          BOTTOM NAVIGATION
      ================================================ */}

      <div className="be-footer">

        <button
          type="button"
          className="be-btn be-btn-outline"
          onClick={handlePrevious}
          disabled={activeStep === 1 || submitting}
        >
          Previous
        </button>

        {activeStep < 3 ? (

          <button
            type="button"
            className="be-btn be-btn-primary"
            onClick={handleNext}
          >
            Next
          </button>

        ) : (

          <button
            type="button"
            className="be-btn be-btn-primary"
            onClick={handleFinish}
            disabled={submitting}
          >
            {submitting ? "Processing..." : "Finish"}
          </button>

        )}

      </div>

    </div>
  );
};

export default BulkEnrollment;
