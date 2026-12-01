
import React, { useMemo, useState } from "react";
import "./Tcmanagement.css";

const initialStudents = [
  {
    id: 1,
    srNo: "8888",
    name: "POOJA",
    fatherName: "HHJHJK",
    className: "5",
    stream: "Primary",
    section: "A",
    contact: "5454575658",
    tcDate: "14/5/2026",
    tcNumber: "1",
    remark: "TEST",
    photo: "",
    status: "issued",
  },
];

const formatNames = ["TC Format 1", "TC Format 2", "TC Format 3"];

const Tcmanagement = () => {
  const [students, setStudents] = useState(initialStudents);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(20);

  const [showLayout, setShowLayout] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState(0);
  const [activeFormat, setActiveFormat] = useState(0);

  const [showCreate, setShowCreate] = useState(false);
  const [showConfirm, setShowConfirm] = useState(null);
  const [openDropdown, setOpenDropdown] = useState(null);

  const [formData, setFormData] = useState({
    srNo: "",
    name: "",
    fatherName: "",
    className: "",
    stream: "",
    section: "",
    contact: "",
    tcDate: new Date().toLocaleDateString("en-GB"),
    tcNumber: "",
    remark: "",
  });

  // SEARCH
  const filteredStudents = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return students;

    return students.filter((student) =>
      [
        student.srNo,
        student.name,
        student.fatherName,
        student.className,
        student.stream,
        student.section,
        student.contact,
        student.tcDate,
        student.tcNumber,
        student.remark,
      ].some((item) =>
        String(item || "").toLowerCase().includes(value)
      )
    );
  }, [students, search]);

  // PAGINATION
  const totalPages = Math.max(
    1,
    Math.ceil(filteredStudents.length / perPage)
  );

  const safePage = Math.min(currentPage, totalPages);

  const displayedStudents = filteredStudents.slice(
    (safePage - 1) * perPage,
    safePage * perPage
  );

  const startRecord =
    filteredStudents.length === 0
      ? 0
      : (safePage - 1) * perPage + 1;

  const endRecord = Math.min(
    safePage * perPage,
    filteredStudents.length
  );

  // INPUT HANDLER
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // CREATE TC
  const handleCreateTC = (e) => {
    e.preventDefault();

    const newStudent = {
      ...formData,
      id: Date.now(),
      status: "issued",
      photo: "",
    };

    setStudents((prev) => [newStudent, ...prev]);

    setShowCreate(false);
    setCurrentPage(1);

    setFormData({
      srNo: "",
      name: "",
      fatherName: "",
      className: "",
      stream: "",
      section: "",
      contact: "",
      tcDate: new Date().toLocaleDateString("en-GB"),
      tcNumber: "",
      remark: "",
    });
  };

  // APPLY TC FORMAT
  const handleApplyFormat = () => {
    setActiveFormat(selectedFormat);
    setShowLayout(false);
  };

  // REVERT TC
  const handleRevert = () => {
    if (!showConfirm) return;

    setStudents((prev) =>
      prev.map((student) =>
        student.id === showConfirm
          ? { ...student, status: "reverted" }
          : student
      )
    );

    setShowConfirm(null);
  };

  // CSV EXPORT
  const handleExport = () => {
    const headers = [
      "SR NO",
      "STUDENT NAME",
      "FATHER NAME",
      "CLASS",
      "STREAM",
      "SECTION",
      "CONTACT",
      "TC DATE",
      "TC NUMBER",
      "REMARK",
      "STATUS",
    ];

    const rows = filteredStudents.map((student) => [
      student.srNo,
      student.name,
      student.fatherName,
      student.className,
      student.stream,
      student.section,
      student.contact,
      student.tcDate,
      student.tcNumber,
      student.remark,
      student.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "TC-Management.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  // PRINT
  const handlePrint = () => {
    window.print();
  };

  // CERTIFICATE PRINT
  const handleCertificate = (student) => {
    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      alert("Please allow pop-ups to print the certificate.");
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Transfer Certificate</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 35px;
            color: #24364d;
          }
          .certificate {
            border: 2px solid #3478F6;
            padding: 35px;
            min-height: 650px;
          }
          h1, h2 { text-align: center; }
          h1 { color: #2452A4; }
          .details {
            margin-top: 40px;
            line-height: 2.5;
          }
          .signatures {
            display: flex;
            justify-content: space-between;
            margin-top: 120px;
          }
          @media print {
            body { padding: 0; }
          }
        </style>
      </head>
      <body>
        <div class="certificate">
          <h1>DEMO SCHOOL</h1>
          <h2>TRANSFER CERTIFICATE</h2>
          <hr/>
          <div class="details">
            <p>TC Number: ${student.tcNumber}</p>
            <p>Admission / SR Number: ${student.srNo}</p>
            <p>Student Name: ${student.name}</p>
            <p>Father Name: ${student.fatherName}</p>
            <p>Class: ${student.className}</p>
            <p>Stream: ${student.stream}</p>
            <p>Section: ${student.section}</p>
            <p>Contact: ${student.contact}</p>
            <p>Date of Issue: ${student.tcDate}</p>
            <p>Remark: ${student.remark}</p>
          </div>
          <div class="signatures">
            <span>Class Teacher</span>
            <span>Principal</span>
          </div>
        </div>
        <script>
          window.onload = function() {
            window.print();
          };
        </script>
      </body>
      </html>
    `);

    printWindow.document.close();
  };

  // CERTIFICATE PREVIEW
  const CertificatePreview = ({ format }) => {
    if (format === 0) {
      return (
        <div className="tcManagement__formatPreview">
          <div className="tcPreview__top">
            <span>Reg No: NA</span>
            <span>Affiliation: NA</span>
          </div>

          <div className="tcPreview__school">
            <div className="tcPreview__logo">✺</div>
            <div>
              <strong>SPRINGDALE PUBLIC SCHOOL</strong>
              <small>Maliganj Road, Khurda, Uttar Pradesh</small>
              <small>Website: www.school.com</small>
              <b>TRANSFER CERTIFICATE</b>
            </div>
            <div className="tcPreview__seal">✓</div>
          </div>

          <div className="tcPreview__info">
            <span>TC Serial: 01</span>
            <span>Date: 14-May-2026</span>
          </div>

          <h4>TO WHOM IT MAY CONCERN</h4>

          <div className="tcPreview__paragraph">
            This is to certify that the student has studied in our
            institution and has completed the required academic
            formalities.
            <br /><br />
            The student has maintained good conduct and discipline
            throughout the academic session.
            <br /><br />
            This certificate is issued for official purposes.
          </div>

          <div className="tcPreview__signatures">
            <span>Class Teacher</span>
            <span>Head of Institution</span>
          </div>
        </div>
      );
    }

    if (format === 1) {
      return (
        <div className="tcManagement__formatPreview">
          <div className="tcPreview__school tcPreview__schoolTwo">
            <div className="tcPreview__logo">✺</div>
            <div>
              <strong>SPRINGDALE PUBLIC SCHOOL</strong>
              <small>Recognized Educational Institution</small>
              <small>Address | Contact | Email</small>
            </div>
          </div>

          <h4>TRANSFER CERTIFICATE (TC)</h4>

          <div className="tcPreview__serial">
            <span>Book No: 138</span>
            <span>Admission No: 4034</span>
          </div>

          <div className="tcPreview__details">
            {[
              ["1. Name of Pupil", "STUDENT NAME"],
              ["2. Father's Name", "FATHER NAME"],
              ["3. Mother's Name", "MOTHER NAME"],
              ["4. Nationality", "INDIAN"],
              ["5. Date of Birth", "DD/MM/YYYY"],
              ["6. Class", "PRIMARY"],
              ["7. Stream", "GENERAL"],
              ["8. Date of Admission", "DD/MM/YYYY"],
              ["9. Date of Leaving", "DD/MM/YYYY"],
              ["10. Reason for Leaving", "TRANSFER"],
              ["11. General Conduct", "GOOD"],
            ].map((item, index) => (
              <div key={index}>
                <span>{item[0]}</span>
                <span>{item[1]}</span>
              </div>
            ))}
          </div>

          <div className="tcPreview__signatures">
            <span>Class Teacher</span>
            <span>Principal</span>
          </div>
        </div>
      );
    }

    return (
      <div className="tcManagement__formatPreview">
        <div className="tcPreview__school tcPreview__schoolThree">
          <div className="tcPreview__logo">✺</div>
          <div>
            <strong>SPRINGDALE PUBLIC SCHOOL</strong>
            <small>Affiliated to Education Board</small>
            <small>Address and Contact Details</small>
            <b>Transfer Certificate (TC)</b>
          </div>
          <div className="tcPreview__person">👩🏻</div>
        </div>

        <div className="tcPreview__info">
          <span>Reg No: 000000</span>
          <span>TC No: 12345</span>
        </div>

        <div className="tcPreview__ruled">
          {[
            ["Certified That", "Student Name"],
            ["Son / Daughter of", "Father Name"],
            ["Mother's Name", "Mother Name"],
            ["Nationality", "INDIAN"],
            ["Resident of", "Address"],
            ["Date of Birth", "DD/MM/YYYY"],
            ["Joined School", "Primary"],
            ["Class", "5"],
            ["Date of Leaving", "DD/MM/YYYY"],
            ["Conduct", "GOOD"],
          ].map((item, index) => (
            <div key={index}>
              <span>{item[0]}</span>
              <span>{item[1]}</span>
            </div>
          ))}
        </div>

        <div className="tcPreview__signatures">
          <span>Class Teacher</span>
          <span>Headmaster / Principal</span>
        </div>
      </div>
    );
  };

  return (
    <div className="tcManagement">

      {/* =================================================
          TOOLBAR - HEADER REMOVED
      ================================================= */}

      <div className="tcManagement__toolbar">

        <div className="tcManagement__searchForm">
          <div className="tcManagement__searchBox">
            <input
              type="search"
              placeholder="Search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Search TC records"
            />

            {search && (
              <button
                type="button"
                className="tcManagement__clearSearch"
                onClick={() => {
                  setSearch("");
                  setCurrentPage(1);
                }}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>
        </div>

        <button
          type="button"
          className="tcManagement__createBtn"
          onClick={() => setShowCreate(true)}
        >
          <span>+</span>
          Create TC
        </button>

        <div className="tcManagement__toolbarRight">

          <button
            type="button"
            className="tcManagement__purpleBtn"
            onClick={() => {
              setSelectedFormat(activeFormat);
              setShowLayout(true);
            }}
          >
            <span>▦</span>
            TC Layout
          </button>

          <button
            type="button"
            className="tcManagement__iconBtn"
            onClick={handlePrint}
            title="Print"
            aria-label="Print"
          >
            ▣
          </button>

          <button
            type="button"
            className="tcManagement__iconBtn"
            onClick={handleExport}
            title="Export Excel / CSV"
            aria-label="Export"
          >
            ▧
          </button>

          <select
            className="tcManagement__pageSelect"
            value={perPage}
            onChange={(e) => {
              setPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
            aria-label="Records per page"
          >
            <option value={10}>10 Per Page</option>
            <option value={20}>20 Per Page</option>
            <option value={50}>50 Per Page</option>
            <option value={100}>100 Per Page</option>
          </select>

          <div className="tcManagement__pagination">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              aria-label="Previous page"
            >
              ‹
            </button>

            <span>
              {startRecord} - {endRecord}
            </span>

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() =>
                setCurrentPage((p) => Math.min(totalPages, p + 1))
              }
              aria-label="Next page"
            >
              ›
            </button>
          </div>

        </div>
      </div>

      {/* =================================================
          STUDENT TABLE
      ================================================= */}

      <div className="tcManagement__tableContainer">
        <table className="tcManagement__table">

          <thead>
            <tr>
              <th className="tcManagement__numberColumn">#</th>
              <th>PHOTO</th>
              <th>SR NO.</th>
              <th>STUDENT NAME</th>
              <th>FATHER NAME</th>
              <th>CLASS</th>
              <th>STREAM</th>
              <th>SECTION</th>
              <th>CONTACT</th>
              <th>TC DATE</th>
              <th>TC NUMBER</th>
              <th>REMARK</th>
              <th>CERTIFICATE</th>
              <th>REVERT</th>
            </tr>
          </thead>

          <tbody>
            {displayedStudents.length > 0 ? (
              displayedStudents.map((student, index) => (
                <tr key={student.id}>

                  <td className="tcManagement__numberColumn">
                    {(safePage - 1) * perPage + index + 1}
                  </td>

                  <td>
                    <div className="tcManagement__avatar">
                      {student.photo ? (
                        <img src={student.photo} alt={student.name} />
                      ) : (
                        student.name?.charAt(0) || "S"
                      )}
                    </div>
                  </td>

                  <td>{student.srNo}</td>
                  <td>{student.name}</td>
                  <td>{student.fatherName}</td>
                  <td>{student.className}</td>
                  <td>{student.stream}</td>
                  <td>{student.section}</td>
                  <td>{student.contact}</td>
                  <td>{student.tcDate}</td>
                  <td>{student.tcNumber}</td>
                  <td>{student.remark}</td>

                  <td>
                    <div className="tcManagement__actionWrapper">

                      <button
                        type="button"
                        className="tcManagement__dots"
                        onClick={() =>
                          setOpenDropdown(
                            openDropdown === student.id
                              ? null
                              : student.id
                          )
                        }
                        aria-label="Certificate options"
                      >
                        ⋮
                      </button>

                      {openDropdown === student.id && (
                        <div className="tcManagement__dropdown">
                          <button
                            type="button"
                            onClick={() => {
                              handleCertificate(student);
                              setOpenDropdown(null);
                            }}
                          >
                            <span>▤</span>
                            Print Certificate
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              handleExport();
                              setOpenDropdown(null);
                            }}
                          >
                            <span>↓</span>
                            Export Records
                          </button>
                        </div>
                      )}

                    </div>
                  </td>

                  <td>
                    <button
                      type="button"
                      className="tcManagement__revert"
                      title="Revert TC"
                      disabled={student.status === "reverted"}
                      onClick={() => setShowConfirm(student.id)}
                    >
                      ↶
                    </button>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="14" className="tcManagement__empty">
                  <div className="tcManagement__emptyIcon">⌕</div>
                  <h3>No Records Found</h3>
                  <p>
                    {search
                      ? `No student records match "${search}".`
                      : "There are no TC records available."}
                  </p>

                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                    >
                      Clear Search
                    </button>
                  )}
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

      {/* =================================================
          TC LAYOUT POPUP
      ================================================= */}

      {showLayout && (
        <div
          className="tcManagement__layoutOverlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowLayout(false);
            }
          }}
        >

          <div
            className="tcManagement__layoutModal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tc-layout-heading"
          >

            <button
              type="button"
              className="tcManagement__layoutClose"
              onClick={() => setShowLayout(false)}
              aria-label="Close layout popup"
            >
              ×
            </button>

            <h2
              className="tcManagement__layoutHeading"
              id="tc-layout-heading"
            >
              TC Format Layouts
            </h2>

            <div className="tcManagement__formatGrid">

              {formatNames.map((format, index) => (
                <button
                  type="button"
                  key={format}
                  className={`tcManagement__formatCard ${
                    selectedFormat === index ? "active" : ""
                  }`}
                  onClick={() => setSelectedFormat(index)}
                  aria-pressed={selectedFormat === index}
                >

                  {selectedFormat === index && (
                    <span className="tcManagement__activeMark">
                      ✓
                    </span>
                  )}

                  <CertificatePreview format={index} />

                  <span className="tcManagement__formatLabel">
                    {format}
                  </span>

                </button>
              ))}

            </div>

            <div className="tcManagement__layoutActions">

              <button
                type="button"
                className="tcManagement__layoutCancel"
                onClick={() => setShowLayout(false)}
              >
                Close
              </button>

              <button
                type="button"
                className="tcManagement__layoutApply"
                onClick={handleApplyFormat}
              >
                <span>▦</span>
                Change TC Format
              </button>

            </div>

          </div>
        </div>
      )}

      {/* =================================================
          CREATE TC POPUP
      ================================================= */}

      {showCreate && (
        <div
          className="tcManagement__overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowCreate(false);
            }
          }}
        >

          <div className="tcManagement__modal">

            <div className="tcManagement__modalHeader">
              <div>
                <h3>Create Transfer Certificate</h3>
                <p>Enter student details to create a new TC.</p>
              </div>

              <button
                type="button"
                onClick={() => setShowCreate(false)}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleCreateTC}>

              <div className="tcManagement__formGrid">

                <label>
                  SR Number <span>*</span>
                  <input
                    name="srNo"
                    value={formData.srNo}
                    onChange={handleInputChange}
                    placeholder="Enter SR number"
                    required
                  />
                </label>

                <label>
                  Student Name <span>*</span>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter student name"
                    required
                  />
                </label>

                <label>
                  Father Name <span>*</span>
                  <input
                    name="fatherName"
                    value={formData.fatherName}
                    onChange={handleInputChange}
                    placeholder="Enter father name"
                    required
                  />
                </label>

                <label>
                  Class <span>*</span>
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
                    <option value="">Select Stream</option>
                    <option value="Primary">Primary</option>
                    <option value="Secondary">Secondary</option>
                    <option value="Senior Secondary">Senior Secondary</option>
                  </select>
                </label>

                <label>
                  Section
                  <input
                    name="section"
                    value={formData.section}
                    onChange={handleInputChange}
                    placeholder="Enter section"
                  />
                </label>

                <label>
                  Contact
                  <input
                    type="tel"
                    name="contact"
                    value={formData.contact}
                    onChange={handleInputChange}
                    placeholder="Enter contact number"
                  />
                </label>

                <label>
                  TC Date <span>*</span>
                  <input
                    name="tcDate"
                    value={formData.tcDate}
                    onChange={handleInputChange}
                    placeholder="DD/MM/YYYY"
                    required
                  />
                </label>

                <label>
                  TC Number <span>*</span>
                  <input
                    name="tcNumber"
                    value={formData.tcNumber}
                    onChange={handleInputChange}
                    placeholder="Enter TC number"
                    required
                  />
                </label>

                <label>
                  Remark
                  <input
                    name="remark"
                    value={formData.remark}
                    onChange={handleInputChange}
                    placeholder="Enter remark"
                  />
                </label>

              </div>

              <div className="tcManagement__modalFooter">

                <button
                  type="button"
                  className="tcManagement__cancelBtn"
                  onClick={() => setShowCreate(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="tcManagement__saveBtn"
                >
                  Create TC
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

      {/* =================================================
          REVERT CONFIRMATION
      ================================================= */}

      {showConfirm !== null && (
        <div className="tcManagement__overlay">

          <div className="tcManagement__confirmModal">

            <div className="tcManagement__confirmIcon">
              ↶
            </div>

            <h3>Revert Transfer Certificate?</h3>

            <p>
              Are you sure you want to revert this student's
              Transfer Certificate?
            </p>

            <div className="tcManagement__modalFooter">

              <button
                type="button"
                className="tcManagement__cancelBtn"
                onClick={() => setShowConfirm(null)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="tcManagement__dangerBtn"
                onClick={handleRevert}
              >
                Yes, Revert
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Tcmanagement;
