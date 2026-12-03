import React, { useEffect, useState } from "react";
import { CalendarDays, Plus, Trash2 } from "lucide-react";

const DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const KEY = "cl_timetable_v1";

export default function Timetable() {
  const [items,setItems] = useState(() => { try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch{return []} });
  const [day,setDay] = useState("Monday");
  const [subject,setSubject] = useState("");
  const [start,setStart] = useState("09:00");
  const [end,setEnd] = useState("10:00");
  const [room,setRoom] = useState("");
  useEffect(()=>localStorage.setItem(KEY,JSON.stringify(items)),[items]);
  function add(e){
    e.preventDefault();
    if(!subject.trim()||!start||!end||end<=start)return;
    setItems([...items,{id:crypto.randomUUID(),day,subject:subject.trim(),start,end,room:room.trim()}]
      .sort((a,b)=>DAYS.indexOf(a.day)-DAYS.indexOf(b.day)||a.start.localeCompare(b.start)));
    setSubject("");setRoom("");
  }
  return <section>
    <div className="page-heading"><div><div className="eyebrow">STAY ORGANISED</div><h1>My Timetable</h1><p>Build a weekly class and study schedule.</p></div></div>
    <div className="planner-grid">
      <form className="panel reminder-form" onSubmit={add}>
        <div className="panel-head"><div><h3>Add a class</h3><p>Choose the day and time.</p></div><CalendarDays/></div>
        <label>Day<select value={day} onChange={e=>setDay(e.target.value)}>{DAYS.map(d=><option key={d}>{d}</option>)}</select></label>
        <label>Subject or activity<input value={subject} onChange={e=>setSubject(e.target.value)} placeholder="e.g. Mathematics" required maxLength="70"/></label>
        <div className="two-fields"><label>Start<input type="time" value={start} onChange={e=>setStart(e.target.value)} required/></label><label>End<input type="time" value={end} onChange={e=>setEnd(e.target.value)} required/></label></div>
        <label>Room (optional)<input value={room} onChange={e=>setRoom(e.target.value)} placeholder="e.g. Room 4"/></label>
        <button className="primary-btn full-btn"><Plus size={16}/> Add to timetable</button>
        {end<=start&&<p className="error-box">End time must be later than start time.</p>}
      </form>
      <div className="panel"><div className="panel-head"><div><h3>Weekly schedule</h3><p>{items.length} classes saved on this browser</p></div><CalendarDays/></div>
        {DAYS.map(d=>{const rows=items.filter(x=>x.day===d);return <div key={d} className="reminder-item"><div><b>{d}</b>{rows.length?rows.map(x=><small key={x.id}>{x.start}–{x.end} · {x.subject}{x.room?" · "+x.room:""}</small>):<small>No classes added</small>}</div>{rows.map(x=><button key={x.id} className="icon-btn danger" aria-label="Remove class" onClick={()=>setItems(items.filter(y=>y.id!==x.id))}><Trash2 size={15}/></button>)}</div>})}
      </div>
    </div>
    <p className="muted small">Your timetable is saved in this browser on this device.</p>
  </section>;
}