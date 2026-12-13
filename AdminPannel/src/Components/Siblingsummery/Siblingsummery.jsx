
import React, { useMemo } from "react";
import "./Siblingsummery.css";

const DEFAULT_STUDENTS = [
  { id: 3, sNo: 3, scholarNo: "09", code: "", name: "Nandani Joshi", fatherName: "Naveen Chandra Joshi", contact: "9694949690", classNo: "5", section: "A", shift: "mmm", remark: "" },
  { id: 2, sNo: 2, scholarNo: "01", code: "", name: "SAKIL SK", fatherName: "SACHIB SK", contact: "123456", classNo: "5", section: "B", shift: "mmm", remark: "" },
  { id: 1, sNo: 1, scholarNo: "9999", code: "23", name: "Anjana", fatherName: "shiv", contact: "9876543210", classNo: "5", section: "A", shift: "m", remark: "" },
];

const money = (value) =>
  `₹ ${Number(value || 0).toLocaleString("en-IN")}`;

const number = (value) => Number(value || 0);

const getFees = (student) => {
  const fee = student.feeSummary || student.feeDetails || {};

  const openingAmount = number(fee.openingAmount ?? student.openingAmount);
  const currentYearFees = number(fee.currentYearFees ?? student.currentYearFees);

  const totalFees = number(
    fee.totalFees ?? student.totalFees ?? openingAmount + currentYearFees
  );

  const deposit = number(
    fee.deposit ?? student.deposit ?? student.totalDeposit
  );

  const discount = number(
    fee.discount ?? student.discount ?? student.totalDiscount
  );

  const due = number(
    fee.due ?? student.due ?? totalFees - deposit - discount
  );

  return {
    openingAmount,
    currentYearFees,
    totalFees,
    deposit,
    discount,
    due,
  };
};

export default function Siblingsummery({
  students = DEFAULT_STUDENTS,
}) {
  // Group students using an explicit sibling/family group ID.
  // Students without a group ID remain individual records.
  const groups = useMemo(() => {
    const validStudents = Array.isArray(students) ? students : [];
    const grouped = new Map();

    validStudents.forEach((student) => {
      const groupId = student.siblingGroupId ?? student.familyGroupId;
      const key = groupId
        ? `group-${groupId}`
        : `student-${student.id}`;

      if (!grouped.has(key)) {
        grouped.set(key, []);
      }

      grouped.get(key).push(student);
    });

    return Array.from(grouped.entries()).map(([id, members]) => {
      const summary = members.reduce(
        (total, student) => {
          const fee = getFees(student);

          Object.keys(total).forEach((key) => {
            total[key] += fee[key];
          });

          return total;
        },
        {
          openingAmount: 0,
          currentYearFees: 0,
          totalFees: 0,
          deposit: 0,
          discount: 0,
          due: 0,
        }
      );

      return { id, members, summary };
    });
  }, [students]);

  const handlePrint = () => {
    window.print();
  };

  const handleExcel = () => {
    if (!groups.length) {
      alert("No sibling summary data available.");
      return;
    }

    const headers = [
      "GROUP",
      "SR NO.",
      "SCHOLAR NO.",
      "MEMBER NAME",
      "FATHER NAME",
      "MOBILE",
      "CLASS",
      "SECTION",
      "STREAM",
      "OPENING AMOUNT",
      "CURRENT YEAR FEES",
      "TOTAL FEES",
      "DEPOSIT",
      "DISCOUNT",
      "DUE",
    ];

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csvRows = [headers.map(escapeCSV).join(",")];

    groups.forEach((group, groupIndex) => {
      group.members.forEach((student, index) => {
        const fee = getFees(student);

        csvRows.push(
          [
            `Group ${groupIndex + 1}`,
            student.sNo ?? index + 1,
            student.scholarNo,
            student.name,
            student.fatherName,
            student.contact,
            student.classNo,
            student.section,
            student.stream ?? "-",
            fee.openingAmount,
            fee.currentYearFees,
            fee.totalFees,
            fee.deposit,
            fee.discount,
            fee.due,
          ].map(escapeCSV).join(",")
        );
      });
    });

    const blob = new Blob(
      ["\uFEFF" + csvRows.join("\n")],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Sibling_Summary.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  const grandTotal = groups.reduce(
    (total, group) => {
      Object.keys(total).forEach((key) => {
        total[key] += group.summary[key];
      });
      return total;
    },
    {
      openingAmount: 0,
      currentYearFees: 0,
      totalFees: 0,
      deposit: 0,
      discount: 0,
      due: 0,
    }
  );

  return (
    <div className="sibling-page">

      {/* HEADER */}
      <div className="sibling-toolbar">
        <h2>Sibling Summary</h2>

        <div className="sibling-actions">
          <button
            type="button"
            className="sibling-btn print"
            onClick={handlePrint}
          >
            <span>▣</span> Print
          </button>

          <button
            type="button"
            className="sibling-btn excel"
            onClick={handleExcel}
          >
            <span>▦</span> Excel
          </button>
        </div>
      </div>

      {/* EMPTY STATE */}
      {groups.length === 0 ? (
        <div className="sibling-empty">
          <div className="sibling-empty-icon">▤</div>
          <h3>No results found</h3>
          <p>No sibling summary records are available.</p>
        </div>
      ) : (
        <>
          {/* SIBLING GROUPS */}
          <div className="sibling-groups">
            {groups.map((group, groupIndex) => (
              <section className="sibling-card" key={group.id}>

                {/* MEMBERS HEADING */}
                <div className="sibling-members-heading">
                  <span className="members-badge">MEMBERS:</span>

                  <div className="members-names">
                    {group.members.map((student, index) => (
                      <React.Fragment key={student.id}>
                        {index > 0 && ", "}
                        <strong>
                          {student.scholarNo || "-"} - {student.name}
                        </strong>
                        {" ("}
                        {student.classNo || "-"}-{student.section || "-"}
                        {student.stream ? `, ${student.stream}` : ""}
                        {")"}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                {/* FINANCIAL SUMMARY */}
                <div className="sibling-summary-grid">
                  <div className="sibling-summary-item">
                    <span>Total Opening Amount</span>
                    <strong>{money(group.summary.openingAmount)}</strong>
                  </div>

                  <div className="sibling-summary-item">
                    <span>Current Year Fees</span>
                    <strong>{money(group.summary.currentYearFees)}</strong>
                  </div>

                  <div className="sibling-summary-item">
                    <span>Total Fees</span>
                    <strong>{money(group.summary.totalFees)}</strong>
                  </div>

                  <div className="sibling-summary-item">
                    <span>Total Deposit</span>
                    <strong>{money(group.summary.deposit)}</strong>
                  </div>

                  <div className="sibling-summary-item">
                    <span>Total Discount</span>
                    <strong>{money(group.summary.discount)}</strong>
                  </div>

                  <div className="sibling-summary-item">
                    <span>Total Due</span>
                    <strong className="sibling-due">
                      {money(group.summary.due)}
                    </strong>
                  </div>
                </div>

                {/* MEMBER TABLE */}
                <div className="sibling-table-wrapper">
                  <table className="sibling-table">
                    <thead>
                      <tr>
                        <th>SR NO.</th>
                        <th>SCHOLAR NO.</th>
                        <th>MEMBER NAME</th>
                        <th>FATHER NAME</th>
                        <th>MOBILE</th>
                        <th>CLASS</th>
                        <th>SECTION</th>
                        <th>STREAM</th>
                        <th>OPENING AMOUNT</th>
                        <th>CURRENT YEAR FEES</th>
                        <th>TOTAL FEES</th>
                        <th>DEPOSIT</th>
                        <th>DISCOUNT</th>
                        <th>DUE</th>
                      </tr>
                    </thead>

                    <tbody>
                      {group.members.map((student, index) => {
                        const fee = getFees(student);

                        return (
                          <tr key={student.id}>
                            <td>{student.sNo ?? index + 1}</td>
                            <td>{student.scholarNo || "-"}</td>
                            <td className="member-name">
                              {student.name || "-"}
                            </td>
                            <td>{student.fatherName || "-"}</td>
                            <td>{student.contact || "-"}</td>
                            <td>{student.classNo || "-"}</td>
                            <td>{student.section || "-"}</td>
                            <td>{student.stream || "-"}</td>
                            <td>{money(fee.openingAmount)}</td>
                            <td>{money(fee.currentYearFees)}</td>
                            <td>{money(fee.totalFees)}</td>
                            <td>{money(fee.deposit)}</td>
                            <td>{money(fee.discount)}</td>
                            <td className="due-cell">{money(fee.due)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

              </section>
            ))}
          </div>

          {/* OVERALL TOTAL */}
          <div className="sibling-grand-total">
            <span>
              Total Sibling Groups: <strong>{groups.length}</strong>
            </span>

            <span>
              Total Students: <strong>
                {groups.reduce((sum, group) => sum + group.members.length, 0)}
              </strong>
            </span>

            <span>
              Overall Due: <strong>{money(grandTotal.due)}</strong>
            </span>
          </div>
        </>
      )}
    </div>
  );
}
