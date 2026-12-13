import React, { useState, useMemo } from "react";
import "./StudentRegistration.css";

const initialData = [
  { id: 1, sr: "2020", name: "dummy", father: "dummy abc", cls: "5", stream: "Primary", route: "Patan", vehicle: "TEMPO", station: "vidhyadhr nagr", fees: 1200, active: true },
  { id: 2, sr: "011", name: "Raghav Sharma", father: "vishnu kumar sharma", cls: "5", stream: "Primary", route: "Patan", vehicle: "TEMPO", station: "vidhyadhr nagr", fees: 0, active: true },
  { id: 3, sr: "012", name: "Aarav Singh", father: "Rajesh Singh", cls: "6", stream: "Primary", route: "Nivaru", vehicle: "BUS-01", station: "Roopangarh", fees: 1500, active: true },
];

export default function StudentRegistration() {
  const [students, setStudents] = useState(initialData);
  const [cls, setCls] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]);
  const [popup, setPopup] = useState(null); // 'add' | 'edit' | 'print' | 'stop' | 'layouts' | null
  const [current, setCurrent] = useState(null);
  const [layout, setLayout] = useState(4);
  const [form, setForm] = useState({ sr:"", name:"", father:"", cls:"5", stream:"Primary", route:"", vehicle:"", station:"", fees:"" });

  const filtered = useMemo(() => students.filter(s =>
    (!cls || s.cls === cls) &&
    (!vehicle || s.vehicle === vehicle) &&
    (s.name.toLowerCase().includes(search.toLowerCase()) || s.sr.includes(search))
  ), [students, cls, vehicle, search]);

  const toggleSelect = (id) => setSelected(p => p.includes(id) ? p.filter(x=>x!==id) : [...p, id]);

  const openAdd = () => { setForm({ sr:"", name:"", father:"", cls:"5", stream:"Primary", route:"", vehicle:"", station:"", fees:"" }); setPopup("add"); };
  const openEdit = (s) => { setCurrent(s); setForm({...s}); setPopup("edit"); };
  const openPrint = (s) => { setCurrent(s); setPopup("print"); };
  const openStop = (s) => { setCurrent(s); setPopup("stop"); };

  const saveStudent = (e) => {
    e.preventDefault();
    if (popup === "add") setStudents([...students, { ...form, id: Date.now(), fees: Number(form.fees||0), active: true }]);
    else setStudents(students.map(s => s.id===current.id ? { ...form, id: s.id, fees: Number(form.fees||0) } : s));
    setPopup(null);
  };

  const confirmStop = () => {
    setStudents(students.map(s => s.id===current.id ? {...s, active:false} : s));
    setPopup(null);
  };

  const exportExcel = () => {
    const header = "Sr No,Student Name,Father Name,Class,Stream,Route,Vehicle,Station,Fees\n";
    const rows = filtered.map(s => `${s.sr},${s.name},${s.father},${s.cls},${s.stream},${s.route},${s.vehicle},${s.station},${s.fees}`).join("\n");
    const blob = new Blob([header+rows], { type: "text/csv" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "StudentRegistration.csv"; a.click();
  };

  const handlePrintAll = () => window.print();

  return (
    <div className="sr-page">
      {/* HEADER */}
      <div className="sr-topbar">
        <div>
          <h2>Transport Student Registration <span>Home &gt; Transport</span></h2>
          <p>Session: 2026-27 &nbsp;|&nbsp; Total: {filtered.length} Students</p>
        </div>
        <div className="sr-top-actions">
          <span className="sr-count">1 - {filtered.length}</span>
          <button className="btn-primary" onClick={openAdd}>+ New Registration</button>
          <button className="btn-icon" title="Excel" onClick={exportExcel}>⬇</button>
          <button className="btn-icon" title="Print" onClick={handlePrintAll}>🖨️</button>
        </div>
      </div>

      {/* FILTERS */}
      <div className="sr-filters">
        <select value={cls} onChange={e=>setCls(e.target.value)}><option value="">Select Class *</option>{["1","2","3","4","5","6"].map(c=><option key={c} value={c}>Class {c}</option>)}</select>
        <select><option>Select All</option><option>Active</option><option>Stopped</option></select>
        <select value={vehicle} onChange={e=>setVehicle(e.target.value)}><option value="">Select Vehicle *</option><option>TEMPO</option><option>BUS-01</option></select>
        <input className="sr-search" placeholder="🔍 Search Student..." value={search} onChange={e=>setSearch(e.target.value)} />
        <button className="btn-primary">Get</button>
        <button className="btn-primary" onClick={()=>setPopup("layouts")}>Id Card Layouts</button>
        <button className="btn-primary" onClick={handlePrintAll}>Print</button>
        <button className="btn-success" onClick={exportExcel}>Excel</button>
      </div>

      {/* TABLE / CARDS */}
      <div className="sr-table-wrap">
        <table className="sr-table">
          <thead><tr><th><input type="checkbox" onChange={e=>setSelected(e.target.checked?filtered.map(s=>s.id):[])} /></th><th>Index</th><th>Sr. No.</th><th>Student Name</th><th>Father's Name</th><th>Class</th><th>Stream</th><th>Route</th><th>Vehicle No</th><th>Station</th><th>Transport Fees</th><th>Action</th></tr></thead>
          <tbody>
            {filtered.map((s,i)=>(
              <tr key={s.id} className={!s.active?"stopped":""}>
                <td><input type="checkbox" checked={selected.includes(s.id)} onChange={()=>toggleSelect(s.id)} /></td>
                <td data-label="Index">{i+1}</td>
                <td data-label="Sr No">{s.sr}</td>
                <td data-label="Student" className="bold">{s.name} {!s.active && <span className="badge-stop">Stopped</span>}</td>
                <td data-label="Father">{s.father}</td>
                <td data-label="Class">{s.cls}</td>
                <td data-label="Stream">{s.stream}</td>
                <td data-label="Route">{s.route}</td>
                <td data-label="Vehicle"><span className="vehicle">{s.vehicle}</span></td>
                <td data-label="Station">{s.station}</td>
                <td data-label="Fees">₹ {s.fees}</td>
                <td data-label="Action"><div className="actions">
                  <button onClick={()=>openEdit(s)} title="Edit">✏️</button>
                  <button onClick={()=>openPrint(s)} title="Print">🖨️</button>
                  <button onClick={()=>openStop(s)} title="Stop Transport" disabled={!s.active}>⏱️</button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length===0 && <div className="empty">No students found 😔</div>}
      </div>

      {/* ADD / EDIT POPUP */}
      {(popup==="add"||popup==="edit") && (
        <div className="overlay" onClick={()=>setPopup(null)}><div className="modal modal-form" onClick={e=>e.stopPropagation()}>
          <button className="close" onClick={()=>setPopup(null)}>✕</button>
          <h3>{popup==="add"?"New Registration":"Edit Student"}</h3><p className="sub">Fill student & transport details</p>
          <form onSubmit={saveStudent} className="form-grid">
            <label>Sr No *<input required value={form.sr} onChange={e=>setForm({...form,sr:e.target.value})} placeholder="011"/></label>
            <label>Student Name *<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Student Name"/></label>
            <label>Father's Name *<input required value={form.father} onChange={e=>setForm({...form,father:e.target.value})} placeholder="Father Name"/></label>
            <label>Class<select value={form.cls} onChange={e=>setForm({...form,cls:e.target.value})}>{["1","2","3","4","5","6"].map(c=><option key={c}>{c}</option>)}</select></label>
            <label>Stream<select value={form.stream} onChange={e=>setForm({...form,stream:e.target.value})}><option>Primary</option><option>Upper Primary</option></select></label>
            <label>Route<input value={form.route} onChange={e=>setForm({...form,route:e.target.value})} placeholder="Patan"/></label>
            <label>Vehicle No<input value={form.vehicle} onChange={e=>setForm({...form,vehicle:e.target.value})} placeholder="TEMPO"/></label>
            <label>Station<input value={form.station} onChange={e=>setForm({...form,station:e.target.value})} placeholder="Station"/></label>
            <label>Transport Fees<input type="number" value={form.fees} onChange={e=>setForm({...form,fees:e.target.value})} placeholder="1200"/></label>
            <div className="modal-btns"><button type="button" className="btn-light" onClick={()=>setPopup(null)}>Cancel</button><button className="btn-primary big">{popup==="add"?"Save Registration":"Update"}</button></div>
          </form>
        </div></div>
      )}

      {/* PRINT / ID CARD POPUP */}
      {popup==="print" && current && (
        <div className="overlay" onClick={()=>setPopup(null)}><div className="modal" onClick={e=>e.stopPropagation()}>
          <button className="close" onClick={()=>setPopup(null)}>✕</button>
          <h3>Student ID Card Preview</h3>
          <div className={`id-card layout-${layout}`}>
            <div className="id-head">AGARWAL GROUP OF EDUCATION<br/><span>Nivaru Road, Jaipur, Rajasthan</span></div>
            <div className="id-body"><div className="avatar">👦</div><div><p><b>Student:</b> {current.name}</p><p><b>Father:</b> {current.father}</p><p><b>SR No:</b> {current.sr} &nbsp; <b>Class:</b> {current.cls}</p><p><b>Route:</b> {current.route} | {current.station}</p><p><b>Vehicle:</b> {current.vehicle}</p></div></div>
            <small>Authorised Signature</small>
          </div>
          <div className="modal-btns"><button className="btn-light" onClick={()=>setPopup(null)}>Close</button><button className="btn-primary" onClick={()=>window.print()}>🖨️ Print Card</button></div>
        </div></div>
      )}

      {/* STOP TRANSPORT POPUP */}
      {popup==="stop" && current && (
        <div className="overlay" onClick={()=>setPopup(null)}><div className="modal small" onClick={e=>e.stopPropagation()}>
          <div className="stop-icon">⏱️</div><h3>Stop Transport?</h3><p>Are you sure you want to stop transport for <b>{current.name}</b> ({current.route} - {current.vehicle})?</p>
          <div className="modal-btns"><button className="btn-light" onClick={()=>setPopup(null)}>Cancel</button><button className="btn-danger" onClick={confirmStop}>Yes, Stop Transport</button></div>
        </div></div>
      )}

      {/* ID CARD LAYOUTS POPUP - like your 2nd screenshot */}
      {popup==="layouts" && (
        <div className="overlay" onClick={()=>setPopup(null)}><div className="modal large" onClick={e=>e.stopPropagation()}>
          <button className="close" onClick={()=>setPopup(null)}>✕</button>
          <h3>Transport Student ID Card Layouts</h3>
          <div className="layouts-grid">{[1,2,3,4].map(n=>(
            <div key={n} className={`layout-thumb ${layout===n?"active":""}`} onClick={()=>setLayout(n)}>
              <div className={`thumb-card l${n}`}><span>AGARWAL GROUP</span><div className="t-avatar">👦</div><p>Student ID Card</p>{layout===n && <b className="tick">✓</b>}</div>
              <small>Layout {n}</small>
            </div>
          ))}</div>
          <div className="id-card layout-4 preview"><div className="id-head">AGARWAL GROUP OF EDUCATION</div><div className="id-body"><div className="avatar">👦</div><div><p><b>Student:</b> {students[0]?.name}</p><p><b>Route:</b> {students[0]?.route}</p></div></div></div>
          <div className="modal-btns"><button className="btn-light" onClick={()=>setPopup(null)}>Close</button><button className="btn-primary" onClick={()=>setPopup(null)}>Change Layout</button></div>
        </div></div>
      )}
    </div>
  );
}