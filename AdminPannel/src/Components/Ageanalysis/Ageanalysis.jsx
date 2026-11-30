
import React, { useState } from "react";
import {
  ArrowLeft,
  ChevronRight,
  ChevronDown,
  Printer,
  FileSpreadsheet,
  CalendarDays,
} from "lucide-react";
import "./Ageanalysis.css";

const Ageanalysis = () => {
  const [ageFrom, setAgeFrom] = useState("");
  const [ageTo, setAgeTo] = useState("");
  const [date, setDate] = useState("2026-11-28");
  const [students, setStudents] = useState([]);
  const [searched, setSearched] = useState(false);

  const handleGet = () => {
    if (!ageFrom || !ageTo || !date) {
      alert("Please select Age From, Age To and Date.");
      return;
    }

    if (Number(ageFrom) > Number(ageTo)) {
      alert("Age From cannot be greater than Age To.");
      return;
    }

    // Connect your student API here.
    setStudents([]);
    setSearched(true);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExcel = () => {
    if (!students.length) {
      alert("No student records available to export.");
      return;
    }

    const headers = ["Class", "Stream", "Section", "Total Students"];
    const rows = students.map((student) => [
      student.className,
      student.stream,
      student.section,
      student.totalStudents,
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Age-Wise-Student.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="ageAnalysis">

      {/* HEADER */}
      

      {/* MAIN CONTENT */}
      <div className="ageAnalysis__content">

        {/* FILTER SECTION */}
        <div className="ageAnalysis__filters">

          <div className="ageAnalysis__field">
            <label>
              Age From <span>*</span>
            </label>

            <div className="ageAnalysis__selectWrap">
              <select
                value={ageFrom}
                onChange={(e) => setAgeFrom(e.target.value)}
              >
                <option value="">Select</option>
                {Array.from({ length: 30 }, (_, i) => i + 1).map(
                  (age) => (
                    <option key={age} value={age}>
                      {age} Years
                    </option>
                  )
                )}
              </select>

              <ChevronDown size={19} />
            </div>
          </div>

          <div className="ageAnalysis__field">
            <label>
              Age To <span>*</span>
            </label>

            <div className="ageAnalysis__selectWrap">
              <select
                value={ageTo}
                onChange={(e) => setAgeTo(e.target.value)}
              >
                <option value="">Select</option>
                {Array.from({ length: 30 }, (_, i) => i + 1).map(
                  (age) => (
                    <option key={age} value={age}>
                      {age} Years
                    </option>
                  )
                )}
              </select>

              <ChevronDown size={19} />
            </div>
          </div>

          <div className="ageAnalysis__field ageAnalysis__dateField">
            <label>
              Date <span>*</span>
            </label>

            <div className="ageAnalysis__dateWrap">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
              <CalendarDays size={18} />
            </div>
          </div>

          <button
            className="ageAnalysis__getBtn"
            onClick={handleGet}
          >
            Get
          </button>

        </div>

        {/* TABLE */}
        <div className="ageAnalysis__tableContainer">

          <table className="ageAnalysis__table">
            <thead>
              <tr>
                <th>#</th>
                <th>CLASS</th>
                <th>STREAM</th>
                <th>SECTION</th>
                <th>TOTAL STUDENTS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {students.length > 0 ? (
                students.map((student, index) => (
                  <tr key={student.id || index}>
                    <td>{index + 1}</td>
                    <td>{student.className}</td>
                    <td>{student.stream}</td>
                    <td>{student.section}</td>
                    <td>{student.totalStudents}</td>
                    <td>
                      <button
                        className="ageAnalysis__viewBtn"
                        onClick={() =>
                          console.log("View students", student)
                        }
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="ageAnalysis__emptyCell">
                    <div className="ageAnalysis__emptyState">

                      <div className="ageAnalysis__illustration">
                        <svg
                          viewBox="0 0 220 250"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <ellipse
                            cx="110"
                            cy="233"
                            rx="58"
                            ry="9"
                            fill="#E1F1FF"
                          />

                          {/* Hair */}
                          <path
                            d="M76 65 Q72 8 111 8 Q151 8 149 83 L145 132 L76 132Z"
                            fill="#202B42"
                          />

                          {/* Face */}
                          <ellipse
                            cx="110"
                            cy="57"
                            rx="28"
                            ry="35"
                            fill="#F5B89D"
                          />

                          {/* Hair front */}
                          <path
                            d="M82 54 Q78 17 108 15 Q139 14 140 47 Q128 30 108 35 Q95 46 82 54Z"
                            fill="#202B42"
                          />

                          {/* Eyes */}
                          <circle cx="100" cy="59" r="2.5" fill="#263449" />
                          <circle cx="120" cy="59" r="2.5" fill="#263449" />
                          <path
                            d="M104 76 Q110 80 116 76"
                            stroke="#B96C62"
                            strokeWidth="2"
                            fill="none"
                            strokeLinecap="round"
                          />

                          {/* Neck */}
                          <path
                            d="M101 86 L101 102 L119 102 L119 86"
                            fill="#F5B89D"
                          />

                          {/* Shirt */}
                          <path
                            d="M101 96 L84 103 L65 153 L83 164 L91 140 L89 191 L132 191 L129 140 L139 164 L157 153 L137 103 L119 96 Q110 109 101 96Z"
                            fill="#3478F6"
                          />

                          {/* Shirt detail */}
                          <path
                            d="M101 98 L110 113 L119 98"
                            stroke="#FFFFFF"
                            strokeWidth="2"
                            fill="none"
                          />

                          {/* ID Card */}
                          <rect
                            x="117"
                            y="119"
                            width="15"
                            height="22"
                            rx="2"
                            fill="#FFFFFF"
                          />
                          <circle cx="124.5" cy="125" r="3" fill="#80BFFF" />
                          <path
                            d="M120 134 H129"
                            stroke="#3478F6"
                            strokeWidth="2"
                          />

                          {/* Arms */}
                          <path
                            d="M67 110 L48 139 L57 146 L78 124"
                            stroke="#F5B89D"
                            strokeWidth="12"
                            fill="none"
                            strokeLinecap="round"
                          />

                          <path
                            d="M143 111 L162 145 L154 153 L136 125"
                            stroke="#F5B89D"
                            strokeWidth="12"
                            fill="none"
                            strokeLinecap="round"
                          />

                          {/* Pants */}
                          <path
                            d="M89 190 L131 190 L128 220 L125 230 L112 230 L109 203 L106 230 L92 230Z"
                            fill="#2452A4"
                          />

                          {/* Shoes */}
                          <path
                            d="M92 226 L106 226 L105 237 L89 237 Q84 233 92 226Z"
                            fill="#202B42"
                          />
                          <path
                            d="M115 226 L128 226 L134 237 L115 237Z"
                            fill="#202B42"
                          />

                          {/* Document */}
                          <rect
                            x="37"
                            y="125"
                            width="25"
                            height="33"
                            rx="3"
                            fill="#D8E8FF"
                            transform="rotate(-15 37 125)"
                          />
                        </svg>
                      </div>

                      <h3>
                        {searched
                          ? "No Student Found"
                          : "No Student Found"}
                      </h3>

                      <p>
                        No student records available for the selected age range.
                      </p>

                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>

        </div>

      </div>

    </div>
  );
};

export default Ageanalysis;
