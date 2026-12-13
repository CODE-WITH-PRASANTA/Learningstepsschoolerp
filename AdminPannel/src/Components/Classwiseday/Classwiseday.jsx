
import React, { useState } from "react";
import { Save, Loader2, CalendarDays } from "lucide-react";
import "./Classwiseday.css";

const API_BASE_URL = "";

// Temporary frontend structure.
// Replace these rows with backend data later.
const initialRows = [
  {
    id: 1,
    className: "5",
    streamName: "Secondary",
    workingDays: "",
  },
  {
    id: 2,
    className: "5",
    streamName: "Primary",
    workingDays: "",
  },
];

const Classwiseday = () => {
  const [rows, setRows] = useState(initialRows);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleWorkingDaysChange = (id, value) => {
    if (value !== "" && (!/^\d+$/.test(value) || Number(value) > 366)) {
      return;
    }

    setRows((prev) =>
      prev.map((row) =>
        row.id === id
          ? { ...row, workingDays: value }
          : row
      )
    );

    setMessage("");
  };

  const handleSave = async () => {
    const invalidRow = rows.some(
      (row) =>
        row.workingDays === "" ||
        Number(row.workingDays) < 1
    );

    if (invalidRow) {
      setMessage("Please enter working days for all rows.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      // Backend integration placeholder.
      // Connect your actual API endpoint here.

      if (!API_BASE_URL) {
        setMessage("Backend not connected yet.");
        return;
      }

      const response = await fetch(
        `${API_BASE_URL}/api/attendance/classwise-working-days`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ rows }),
        }
      );

      if (!response.ok) {
        throw new Error("Unable to save working days.");
      }

      setMessage("Working days saved successfully.");
    } catch (error) {
      setMessage(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cwd-page">

      <div className="cwd-card">

        {/* TABLE */}
        <div className="cwd-table-wrapper">
          <table className="cwd-table">

            <thead>
              <tr>
                <th>S. R. NO.</th>
                <th>CLASS NAME</th>
                <th>STREAM NAME</th>
                <th>WORKING DAY</th>
              </tr>
            </thead>

            <tbody>
              {rows.length > 0 ? (
                rows.map((row, index) => (
                  <tr key={row.id}>
                    <td data-label="S. R. NO.">
                      {index + 1}
                    </td>

                    <td data-label="CLASS NAME">
                      {row.className}
                    </td>

                    <td data-label="STREAM NAME">
                      {row.streamName}
                    </td>

                    <td data-label="WORKING DAY">
                      <input
                        type="number"
                        min="1"
                        max="366"
                        placeholder="Enter working days"
                        value={row.workingDays}
                        onChange={(e) =>
                          handleWorkingDaysChange(
                            row.id,
                            e.target.value
                          )
                        }
                        aria-label={`Working days for ${row.streamName}`}
                      />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="cwd-no-result">
                    Result not found
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        {/* SAVE SECTION */}
        {rows.length > 0 && (
          <div className="cwd-footer">

            <div className="cwd-message" role="status">
              {message}
            </div>

            <button
              type="button"
              className="cwd-save-btn"
              onClick={handleSave}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="cwd-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={17} />
                  Save
                </>
              )}
            </button>

          </div>
        )}

      </div>

    </div>
  );
};

export default Classwiseday;
