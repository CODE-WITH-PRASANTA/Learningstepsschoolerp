
import React, { useEffect, useState } from "react";
import "./Rollnolist.css";

const STORAGE_KEY = "schoolStudents";

const getStudents = () => {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(data) ? data : data.students || [];
  } catch {
    return [];
  }
};

const Rollnolist = () => {
  const [students, setStudents] = useState(getStudents);

  const [classNo, setClassNo] = useState("5");
  const [stream, setStream] = useState("Secondary");
  const [section, setSection] = useState("A");
  const [sort, setSort] = useState("name-asc");

  const [filters, setFilters] = useState({
    classNo: "5",
    stream: "Secondary",
    section: "A",
    sort: "name-asc",
  });

  const [searched, setSearched] = useState(false);

  // Refresh when admin adds new students
  useEffect(() => {
    const refreshStudents = () => {
      setStudents(getStudents());
    };

    window.addEventListener("storage", refreshStudents);
    window.addEventListener("studentsUpdated", refreshStudents);

    return () => {
      window.removeEventListener("storage", refreshStudents);
      window.removeEventListener("studentsUpdated", refreshStudents);
    };
  }, []);

  // Get filtered student records
  const filteredStudents = students.filter((student) => {
    const studentClass = String(
      student.classNo ?? student.class ?? student.standard ?? ""
    );

    const studentSection = String(student.section || "");

    const studentStream = String(
      student.stream || student.category || student.classCategory || ""
    );

    const matchesClass = studentClass === filters.classNo;
    const matchesSection =
      studentSection.toUpperCase() === filters.section;

    const matchesStream =
      !studentStream ||
      studentStream.toLowerCase() === filters.stream.toLowerCase();

    return matchesClass && matchesSection && matchesStream;
  });

  // Sort students
  const sortedStudents = [...filteredStudents].sort((a, b) => {
    const nameA = String(a.name || "").toLowerCase();
    const nameB = String(b.name || "").toLowerCase();

    if (filters.sort === "name-asc") {
      return nameA.localeCompare(nameB);
    }

    if (filters.sort === "name-desc") {
      return nameB.localeCompare(nameA);
    }

    const rollA = String(a.rollNo ?? a.rollNumber ?? "");
    const rollB = String(b.rollNo ?? b.rollNumber ?? "");

    return rollA.localeCompare(rollB, undefined, { numeric: true });
  });

  // Get button
  const handleGet = () => {
    setStudents(getStudents());

    setFilters({
      classNo,
      stream,
      section,
      sort,
    });

    setSearched(true);
  };

  return (
    <div className="rollnolist-page">

      {/* FILTER SECTION */}
      <div className="rollnolist-filters">

        <select
          value={classNo}
          onChange={(e) => setClassNo(e.target.value)}
          aria-label="Select class"
        >
          {Array.from({ length: 12 }, (_, i) => (
            <option key={i + 1} value={String(i + 1)}>
              {i + 1}
            </option>
          ))}
        </select>

        <select
          value={stream}
          onChange={(e) => setStream(e.target.value)}
          aria-label="Select stream"
        >
          <option value="">Select Stream</option>
          <option value="Secondary">Secondary</option>
          <option value="Primary">Primary</option>
        </select>

        <select
          value={section}
          onChange={(e) => setSection(e.target.value)}
          aria-label="Select section"
        >
          {["A", "B", "C", "D", "E", "F"].map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Sort students"
        >
          <option value="roll">Roll Number</option>
          <option value="name-asc">Name (A-Z)</option>
          <option value="name-desc">Name (Z-A)</option>
        </select>

        <button
          type="button"
          className="rollnolist-get-btn"
          onClick={handleGet}
        >
          Get
        </button>

      </div>

      {/* STUDENT TABLE */}
      <div className="rollnolist-table-wrapper">

        <table className="rollnolist-table">

          <thead>
            <tr>
              <th>SR NO.</th>
              <th>ROLL NO.</th>
              <th>SCHOLAR NO.</th>
              <th>NAME</th>
              <th>FATHER NAME</th>
              <th>MOBILE NO.</th>
            </tr>
          </thead>

          <tbody>
            {sortedStudents.length > 0 ? (
              sortedStudents.map((student, index) => (
                <tr key={student.id ?? student._id ?? index}>
                  <td>{index + 1}</td>

                  <td>
                    {student.rollNo ?? student.rollNumber ?? "-"}
                  </td>

                  <td>
                    {student.scholarNo ??
                      student.scholarNumber ??
                      student.admissionNo ??
                      "-"}
                  </td>

                  <td>{student.name || "-"}</td>

                  <td>
                    {student.fatherName ??
                      student.father_name ??
                      "-"}
                  </td>

                  <td>
                    {student.mobile ??
                      student.contact ??
                      student.phone ??
                      "-"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="rollnolist-empty">
                  {searched
                    ? "No student records found!"
                    : "No student records available!"}
                </td>
              </tr>
            )}
          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Rollnolist;
