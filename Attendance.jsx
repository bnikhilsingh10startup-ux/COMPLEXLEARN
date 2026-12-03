import React, { useEffect, useMemo, useState } from "react";
import { ClipboardCheck, CalendarDays } from "lucide-react";

const KEY = "cl_attendance_v1";
const today = () => new Date().toISOString().slice(0,10);

export default function Attendance() {
  const [records,setRecords] = useState(() => {try{return JSON.parse(localStorage.getItem(KEY)||"{}")}catch{return {}}});
  const [date,setDate] = useState(today());
  const [subject,setSubject] = useState("General");
  useEffect(()=>localStorage.setItem(KEY,JSON.stringify(records)),[records]);
  const rows = Object.entries(records).filter(([key])=>key.startsWith(date+"|")).map(([key,status])=>({subject:key.split("|")[1],status}));
  const all = Object.values(records);
  const present = all.filter(x=>x==="Present").length;
  const absent = all.filter(x=>x==="Absent").length;
  const percent = all.length ? Math.round(present/all.length*100) : 0;
  function mark(status){setRecords({...records,[date+"|"+subject]:status})}
  return <section>
    <div className="page-heading"><div><div className="eyebrow">TRACK YOUR LEARNING</div><h1>Attendance</h1><p>Record and review your attendance by date and subject.</p></div></div>
    <div className="attendance-summary">
      <div className="attendance-stat"><b>{percent}%</b><span>Overall attendance</span></div>
      <div className="attendance-stat"><b>{present}</b><span>Present records</span></div>
      <div className="attendance-stat"><b>{absent}</b><span>Absent records</span></div>
    </div>
    <div className="planner-grid">
      <div className="panel reminder-form">
        <div className="panel-head"><div><h3>Mark attendance</h3><p>Select a date and subject.</p></div><ClipboardCheck/></div>
        <label>Date<input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label>
        <label>Subject<input value={subject} onChange={e=>setSubject(e.target.value)} maxLength="60" placeholder="Subject name"/></label>
        <div className="two-fields"><button className="primary-btn" type="button" onClick={()=>mark("Present")}>Present</button><button className="secondary-btn" type="button" onClick={()=>mark("Absent")}>Absent</button></div>
        <p className="muted small">Marking the same date and subject again updates that record.</p>
      </div>
      <div className="panel">
        <div className="panel-head"><div><h3>Records for {date}</h3><p>{rows.length} subject records</p></div><CalendarDays/></div>
        {rows.length?rows.map(r=><div className="reminder-item" key={r.subject}><div><b>{r.subject}</b><small>{r.status}</small></div><span className={r.status==="Present"?"correct-text":"wrong-text"}>{r.status}</span></div>):<div className="empty-state"><ClipboardCheck size={32}/><b>No attendance recorded</b><span>Choose a subject and mark present or absent.</span></div>}
      </div>
    </div>
    <p className="muted small">Attendance is stored locally in this browser. It is not yet shared with a teacher or school.</p>
  </section>;
}