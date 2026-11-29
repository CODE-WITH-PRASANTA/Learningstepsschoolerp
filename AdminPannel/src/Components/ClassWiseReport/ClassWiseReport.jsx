import React, { useMemo } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import "./ClassWiseReport.css";

/*  Install once:  npm i jspdf jspdf-autotable  */

const TITLE = "Class Wise Report";

/* API data isi shape me map kar lena: { className, section, students } */
const SAMPLE_DATA = [
  { className: "5", section: "A", students: 2 },
  { className: "5", section: "B", students: 1 },
  { className: "6", section: "A", students: 4 },
];

/* ---------- Icons ---------- */
/* PDF logo: file + red "PDF" tag */
const PdfIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"
      fill="#fff"
      stroke="#94a3b8"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path d="M14 2v5h5" stroke="#94a3b8" strokeWidth="1.4" strokeLinejoin="round" />
    <rect x="2" y="11.5" width="15" height="7" rx="1.6" fill="#dc2626" />
    <text
      x="9.5"
      y="16.9"
      textAnchor="middle"
      fontSize="5.2"
      fontWeight="800"
      fontFamily="Arial, Helvetica, sans-serif"
      fill="#fff"
    >
      PDF
    </text>
  </svg>
);

const PrintIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 9V3h12v6" />
    <rect x="3" y="9" width="18" height="8" rx="2" />
    <path d="M6 14h12v7H6z" />
  </svg>
);

const ArrowIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

const escapeHtml = (v) =>
  String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const ClassWiseReport = ({ data = SAMPLE_DATA, onView, className = "" }) => {
  const total = useMemo(
    () => data.reduce((sum, r) => sum + (Number(r.students) || 0), 0),
    [data]
  );

  /* ---------- PDF download ---------- */
  const handleDownloadPdf = () => {
    const doc = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });
    doc.setFontSize(15);
    doc.setTextColor(12, 42, 67);
    doc.text(TITLE, 40, 40);

    autoTable(doc, {
      startY: 56,
      head: [["Sr. No.", "Class", "Section", "No. of Student"]],
      body: data.map((r, i) => [i + 1, r.className, r.section, r.students]),
      foot: [["Total", "", "", total]],
      theme: "grid",
      styles: { fontSize: 10, cellPadding: 7, halign: "center", textColor: [12, 42, 67], lineColor: [186, 230, 253] },
      headStyles: { fillColor: [2, 132, 199], textColor: 255 },
      footStyles: { fillColor: [240, 249, 255], textColor: [12, 42, 67], fontStyle: "bold" },
      columnStyles: { 0: { halign: "left" } },
    });

    doc.save("class-wise-report.pdf");
  };

  /* ---------- Print ---------- */
  const handlePrint = () => {
    const rows = data
      .map(
        (r, i) =>
          `<tr><td class="l">${i + 1}</td><td>${escapeHtml(r.className)}</td><td>${escapeHtml(r.section)}</td><td>${escapeHtml(r.students)}</td></tr>`
      )
      .join("");

    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${TITLE}</title>
<style>
  body{font-family:"Manrope",system-ui,Arial,sans-serif;color:#0c2a43;margin:24px}
  h2{margin:0 0 14px;font-size:18px}
  table{width:100%;border-collapse:collapse;font-size:13px}
  th,td{border:1px solid #bae6fd;padding:9px 12px;text-align:center}
  th{background:#0284c7;color:#fff;font-size:12px;letter-spacing:.4px;text-transform:uppercase}
  td.l,th.l{text-align:left}
  tfoot td{background:#f0f9ff;font-weight:800}
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
</style></head><body>
<h2>${TITLE}</h2>
<table>
  <thead><tr><th class="l">Sr. No.</th><th>Class</th><th>Section</th><th>No. of Student</th></tr></thead>
  <tbody>${rows}</tbody>
  <tfoot><tr><td class="l">Total</td><td></td><td></td><td>${total}</td></tr></tfoot>
</table></body></html>`;

    const iframe = document.createElement("iframe");
    iframe.setAttribute("aria-hidden", "true");
    iframe.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;";
    document.body.appendChild(iframe);

    const w = iframe.contentWindow;
    w.document.open();
    w.document.write(html);
    w.document.close();

    setTimeout(() => {
      w.focus();
      w.print();
      setTimeout(() => document.body.removeChild(iframe), 1000);
    }, 250);
  };

  return (
    <div className={`class-wise-report ${className}`}>
      {/* top-right icons */}
      <div className="cwr-toolbar">
        <button type="button" className="cwr-icon-btn cwr-icon-btn--pdf" onClick={handleDownloadPdf} title="Download PDF" aria-label="Download PDF">
          <PdfIcon />
        </button>
        <button type="button" className="cwr-icon-btn" onClick={handlePrint} title="Print" aria-label="Print">
          <PrintIcon />
        </button>
      </div>

      <div className="cwr-card">
        <div className="cwr-scroll">
          <table className="cwr-table">
            <thead>
              <tr>
                <th className="cwr-th cwr-th--left">SR. NO.</th>
                <th className="cwr-th">CLASS</th>
                <th className="cwr-th">SECTION</th>
                <th className="cwr-th">NO. OF STUDENT</th>
                <th className="cwr-th">ACTION</th>
              </tr>
            </thead>
            <tbody>
              {data.length === 0 && (
                <tr>
                  <td className="cwr-td cwr-td--empty" colSpan={5}>No data found</td>
                </tr>
              )}
              {data.map((r, i) => (
                <tr key={`${r.className}-${r.section}-${i}`}>
                  <td className="cwr-td cwr-td--left">{i + 1}</td>
                  <td className="cwr-td">{r.className}</td>
                  <td className="cwr-td">{r.section}</td>
                  <td className="cwr-td">{r.students}</td>
                  <td className="cwr-td">
                    <button
                      type="button"
                      className="cwr-action"
                      onClick={() => onView && onView(r)}
                      title="View details"
                      aria-label={`View class ${r.className} section ${r.section}`}
                    >
                      <ArrowIcon />
                    </button>
                  </td>
                </tr>
              ))}
              <tr className="cwr-total">
                <td className="cwr-td cwr-td--left">Total</td>
                <td className="cwr-td" />
                <td className="cwr-td" />
                <td className="cwr-td">{total}</td>
                <td className="cwr-td" />
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ClassWiseReport;