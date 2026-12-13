
import React, { useState } from "react";
import "./Resultstructure.css";

const INITIAL_DIVISIONS = [
  { id: 1, name: "IST DIVISION", from: "100", to: "60" },
  { id: 2, name: "2ND DIVISION", from: "59", to: "38" },
  { id: 3, name: "", from: "", to: "" },
];

const INITIAL_GRADES = [
  { id: 1, name: "A1", from: "100", to: "91", point: "1" },
  { id: 2, name: "A2", from: "90", to: "81", point: "2" },
  { id: 3, name: "", from: "", to: "", point: "" },
];

export default function Resultstructure() {
  const [mode, setMode] = useState("division");

  const [divisions, setDivisions] = useState(INITIAL_DIVISIONS);
  const [grades, setGrades] = useState(INITIAL_GRADES);

  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState("");

  const rows = mode === "division" ? divisions : grades;
  const setRows = mode === "division" ? setDivisions : setGrades;

  const isGrade = mode === "grade";

  const updateRow = (id, field, value) => {
    setRows((previous) =>
      previous.map((row) =>
        row.id === id ? { ...row, [field]: value } : row
      )
    );

    setErrors((previous) => {
      const next = { ...previous };
      delete next[`${id}-${field}`];
      return next;
    });
  };

  const addMore = () => {
    const newRow = isGrade
      ? {
          id: Date.now() + Math.random(),
          name: "",
          from: "",
          to: "",
          point: "",
        }
      : {
          id: Date.now() + Math.random(),
          name: "",
          from: "",
          to: "",
        };

    setRows((previous) => [...previous, newRow]);
  };

  const deleteRow = (id) => {
    setRows((previous) => previous.filter((row) => row.id !== id));

    setErrors((previous) => {
      const next = { ...previous };

      Object.keys(next).forEach((key) => {
        if (key.startsWith(`${id}-`)) {
          delete next[key];
        }
      });

      return next;
    });
  };

  const validateRows = () => {
    const nextErrors = {};

    rows.forEach((row) => {
      if (!row.name.trim()) {
        nextErrors[`${row.id}-name`] = "Required";
      }

      if (row.from === "") {
        nextErrors[`${row.id}-from`] = "Required";
      } else if (
        Number(row.from) < 0 ||
        Number(row.from) > 100
      ) {
        nextErrors[`${row.id}-from`] = "Enter 0–100";
      }

      if (row.to === "") {
        nextErrors[`${row.id}-to`] = "Required";
      } else if (
        Number(row.to) < 0 ||
        Number(row.to) > 100
      ) {
        nextErrors[`${row.id}-to`] = "Enter 0–100";
      }

      if (
        row.from !== "" &&
        row.to !== "" &&
        Number(row.from) < Number(row.to)
      ) {
        nextErrors[`${row.id}-to`] = "To must not exceed From";
      }

      if (
        isGrade &&
        (row.point === "" || Number(row.point) < 0)
      ) {
        nextErrors[`${row.id}-point`] = "Enter grade point";
      }
    });

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateRows()) {
      setToast("Please complete all required fields.");
      return;
    }

    const savedData = {
      divisions,
      grades,
    };

    // Replace this local save with your backend API when connected.
    console.log("Result Structure:", savedData);

    setToast(
      `${isGrade ? "Grade" : "Division"} structure saved successfully!`
    );
  };

  const handleModeChange = (value) => {
    setMode(value);
    setErrors({});
    setToast("");
  };

  const renderInput = (row, field, label, type = "text") => {
    const errorKey = `${row.id}-${field}`;

    return (
      <div className="rs-input-wrap">
        <label className="rs-floating-label" htmlFor={errorKey}>
          {label}
        </label>

        <input
          id={errorKey}
          type={type}
          value={row[field]}
          onChange={(e) =>
            updateRow(row.id, field, e.target.value)
          }
          placeholder={label}
          min={type === "number" ? 0 : undefined}
          max={
            type === "number" && field !== "point"
              ? 100
              : undefined
          }
          step={type === "number" ? "any" : undefined}
          className={errors[errorKey] ? "rs-input-error" : ""}
          aria-invalid={Boolean(errors[errorKey])}
        />

        {errors[errorKey] && (
          <small className="rs-error-message">
            {errors[errorKey]}
          </small>
        )}
      </div>
    );
  };

  return (
    <div className="rs-page">

      {/* MODE SELECTOR */}
      <div className="rs-mode-selector">
        <label className="rs-radio-option">
          <input
            type="radio"
            name="resultMode"
            value="division"
            checked={mode === "division"}
            onChange={() => handleModeChange("division")}
          />
          <span className="rs-custom-radio" />
          <span>Division</span>
        </label>

        <label className="rs-radio-option">
          <input
            type="radio"
            name="resultMode"
            value="grade"
            checked={mode === "grade"}
            onChange={() => handleModeChange("grade")}
          />
          <span className="rs-custom-radio" />
          <span>Grade</span>
        </label>
      </div>

      {/* DESKTOP TABLE */}
      <div className="rs-table-wrapper">
        <table className="rs-table">
          <thead>
            <tr>
              <th>{isGrade ? "GRADE" : "DIVISION"}</th>
              <th>FROM (%)</th>
              <th>TO (%)</th>

              {isGrade && <th>GRADE POINT</th>}

              <th className="rs-action-heading">ACTION</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>
                  {renderInput(
                    row,
                    "name",
                    isGrade ? "Grade" : "Division"
                  )}
                </td>

                <td>
                  {renderInput(row, "from", "From", "number")}
                </td>

                <td>
                  {renderInput(row, "to", "To", "number")}
                </td>

                {isGrade && (
                  <td>
                    {renderInput(
                      row,
                      "point",
                      "Grade Point",
                      "number"
                    )}
                  </td>
                )}

                <td className="rs-action-cell">
                  <button
                    type="button"
                    className="rs-delete-btn"
                    onClick={() => deleteRow(row.id)}
                    title="Delete row"
                    aria-label="Delete row"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="17"
                      height="17"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 6h18" />
                      <path d="M8 6V4h8v2" />
                      <path d="M19 6l-1 14H6L5 6" />
                      <path d="M10 11v5M14 11v5" />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

          {/* ADD MORE */}
          <tfoot>
            <tr>
              <td colSpan={isGrade ? 5 : 4}>
                <button
                  type="button"
                  className="rs-add-more-btn"
                  onClick={addMore}
                >
                  <span className="rs-plus-icon">+</span>
                  Add More
                </button>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* MOBILE RESPONSIVE CARDS */}
      <div className="rs-mobile-list">
        {rows.map((row, index) => (
          <div className="rs-mobile-card" key={row.id}>
            <div className="rs-mobile-card-header">
              <span>
                {isGrade ? "Grade" : "Division"} {index + 1}
              </span>

              <button
                type="button"
                className="rs-delete-btn"
                onClick={() => deleteRow(row.id)}
                aria-label="Delete row"
                title="Delete row"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="17"
                  height="17"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 6h18" />
                  <path d="M8 6V4h8v2" />
                  <path d="M19 6l-1 14H6L5 6" />
                  <path d="M10 11v5M14 11v5" />
                </svg>
              </button>
            </div>

            <div className="rs-mobile-fields">
              <div>
                {renderInput(
                  row,
                  "name",
                  isGrade ? "Grade" : "Division"
                )}
              </div>

              <div>
                {renderInput(row, "from", "From (%)", "number")}
              </div>

              <div>
                {renderInput(row, "to", "To (%)", "number")}
              </div>

              {isGrade && (
                <div>
                  {renderInput(
                    row,
                    "point",
                    "Grade Point",
                    "number"
                  )}
                </div>
              )}
            </div>
          </div>
        ))}

        <button
          type="button"
          className="rs-add-more-btn rs-mobile-add"
          onClick={addMore}
        >
          <span className="rs-plus-icon">+</span>
          Add More
        </button>
      </div>

      {/* SAVE SECTION */}
      <div className="rs-save-section">
        {toast && (
          <div
            className={`rs-toast ${
              toast.includes("successfully") ? "rs-toast-success" : ""
            }`}
            role="status"
          >
            {toast}
            <button
              type="button"
              onClick={() => setToast("")}
              aria-label="Close message"
            >
              ×
            </button>
          </div>
        )}

        <button
          type="button"
          className="rs-save-btn"
          onClick={handleSave}
        >
          Save
        </button>
      </div>

    </div>
  );
}
