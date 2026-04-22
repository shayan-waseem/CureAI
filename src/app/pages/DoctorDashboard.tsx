// ─── DoctorDashboard.tsx ──────────────────────────────────────────────────────
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { DoctorSidebar, DOCTOR_STYLES } from "./DoctorSidebar";

const APPOINTMENTS_INIT = [
  { id:1, patient:"Sarah Johnson",   initials:"SJ", avCls:"a1", time:"10:00 AM", type:"General Checkup",   status:"pending" },
  { id:2, patient:"Michael Chen",    initials:"MC", avCls:"a2", time:"11:00 AM", type:"Follow-up",          status:"pending" },
  { id:3, patient:"Emily Williams",  initials:"EW", avCls:"a3", time:"2:00 PM",  type:"New Patient",        status:"accepted" },
  { id:4, patient:"Robert Martinez", initials:"RM", avCls:"a4", time:"3:30 PM",  type:"Consultation",       status:"pending" },
  { id:5, patient:"Aisha Khan",      initials:"AK", avCls:"a5", time:"5:00 PM",  type:"Lab Review",         status:"pending" },
];

const RECENT_PATIENTS = [
  { name:"Sarah Johnson",   age:34, condition:"Hypertension",   lastVisit:"Apr 20",  avCls:"a1" },
  { name:"Michael Chen",    age:52, condition:"Diabetes Type 2",lastVisit:"Apr 19",  avCls:"a2" },
  { name:"Emily Williams",  age:28, condition:"Anxiety",         lastVisit:"Apr 18",  avCls:"a3" },
];

export default function DoctorDashboard() {
  const navigate = useNavigate();
  const [appts, setAppts] = useState(APPOINTMENTS_INIT.map(a => ({ ...a })));
  const [toast, setToast] = useState<{msg:string; type:"ok"|"err"}|null>(null);
  const user = (() => { try { return JSON.parse(localStorage.getItem("cureai_user") || "{}"); } catch { return {}; } })();
  const doctorName = user?.name || "Dr. Smith";
  const today = new Date().toLocaleDateString("en-US", { weekday:"long", month:"long", day:"numeric" });

  useEffect(() => {
    const id = "dr-styles";
    if (!document.getElementById(id)) {
      const s = document.createElement("style"); s.id = id; s.textContent = DOCTOR_STYLES;
      document.head.appendChild(s);
    }
    const obs = new IntersectionObserver(entries => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) (e.target as HTMLElement).style.animation = `cardIn .5s ${i * 0.06}s cubic-bezier(.34,1.2,.64,1) both`;
      });
    }, { threshold:0.08 });
    document.querySelectorAll(".dr-stat-card,.dr-card").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const showToast = (msg: string, type: "ok"|"err" = "ok") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleAppt = (id: number, action: "accepted"|"rejected") => {
    setAppts(p => p.map(a => a.id === id ? { ...a, status: action } : a));
    const name = appts.find(a => a.id === id)?.patient;
    showToast(action === "accepted" ? `✓ Appointment with ${name} accepted` : `✗ Appointment with ${name} rejected`, action === "accepted" ? "ok" : "err");
  };

  const pending  = appts.filter(a => a.status === "pending").length;
  const accepted = appts.filter(a => a.status === "accepted").length;

  return (
    <div className="dr-root">
      <style>{DOCTOR_STYLES}</style>
      <div className="dr-grid"/>
      <div className="dr-orb dr-orb1"/><div className="dr-orb dr-orb2"/>
      <DoctorSidebar active="dashboard"/>

      <main className="dr-main">
        {/* Topbar */}
        <div className="dr-topbar">
          <div>
            <div className="dr-topbar-title">
              Good morning, <em style={{fontStyle:"italic",color:"#38b6ff"}}>{doctorName}</em> 👨‍⚕️
            </div>
            <div className="dr-topbar-sub">{today}</div>
          </div>
          <div className="dr-topbar-right">
            <div className="dr-status-badge"><span className="dr-status-dot"/>On Duty</div>
            <div className="dr-date-badge">🏥 General Practice</div>
          </div>
        </div>

        {/* Hero */}
        <div className="dr-hero">
          <div className="dr-hero-inner">
            <div className="dr-hero-text">
              <div className="dr-hero-pill">🩺 Today's Overview</div>
              <h2>You have <em>{appts.length} appointments</em> today.</h2>
              <p>{pending} still pending — {accepted} accepted. Stay on schedule!</p>
            </div>
            <div className="dr-hero-stats">
              <div className="dr-hero-stat"><div className="dr-hero-stat-num">{appts.length}</div><div className="dr-hero-stat-lbl">Today</div></div>
              <div className="dr-hero-stat"><div className="dr-hero-stat-num">250</div><div className="dr-hero-stat-lbl">Patients</div></div>
              <div className="dr-hero-stat"><div className="dr-hero-stat-num">48</div><div className="dr-hero-stat-lbl">Rx This Week</div></div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="dr-stat-grid">
          {[
            { cls:"s1", icls:"c1", icon:"👥", num:"250",  lbl:"Total Patients",      trend:"↑ +12% this month",  dir:"up" },
            { cls:"s2", icls:"c2", icon:"📅", num:String(appts.length), lbl:"Today's Appts", trend:`${pending} pending`, dir:"neu" },
            { cls:"s3", icls:"c3", icon:"📋", num:"48",   lbl:"Prescriptions",       trend:"This week",          dir:"neu" },
            { cls:"s4", icls:"c4", icon:"⭐", num:"4.9",  lbl:"Doctor Rating",        trend:"Last 30 reviews",    dir:"up" },
          ].map(s => (
            <div className={`dr-stat-card ${s.cls}`} key={s.lbl}>
              <div className={`dr-stat-icon ${s.icls}`}>{s.icon}</div>
              <div className="dr-stat-num">{s.num}</div>
              <div className="dr-stat-lbl">{s.lbl}</div>
              <div className={`dr-stat-trend ${s.dir}`}>{s.trend}</div>
            </div>
          ))}
        </div>

        <div style={{display:"grid", gridTemplateColumns:"1fr 340px", gap:"20px"}}>
          {/* Appointments */}
          <div className="dr-card">
            <div className="dr-card-head">
              <div className="dr-card-title"><span>📅</span> Today's Appointments</div>
              <span className="dr-card-action" onClick={() => navigate("/doctor/appointments")}>View all →</span>
            </div>
            {appts.map(a => (
              <div className="dr-row" key={a.id}>
                <div className={`dr-av ${a.avCls}`}>{a.initials}</div>
                <div>
                  <div className="dr-row-name">{a.patient}</div>
                  <div className="dr-row-sub">{a.type}</div>
                </div>
                <div style={{marginLeft:"auto", display:"flex", alignItems:"center", gap:"10px"}}>
                  <div style={{textAlign:"right"}}>
                    <div style={{fontSize:"12.5px",color:"#38b6ff",fontWeight:600}}>🕐 {a.time}</div>
                    <span className={`dr-badge ${a.status === "accepted" ? "green" : a.status === "rejected" ? "red" : "yellow"}`}>
                      {a.status}
                    </span>
                  </div>
                  {a.status === "pending" && (
                    <div style={{display:"flex",gap:"6px"}}>
                      <button className="dr-btn-success" onClick={() => handleAppt(a.id, "accepted")}>✓ Accept</button>
                      <button className="dr-btn-danger"  onClick={() => handleAppt(a.id, "rejected")}>✗ Reject</button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right column */}
          <div>
            {/* Quick actions */}
            <div className="dr-card">
              <div className="dr-card-head"><div className="dr-card-title"><span>⚡</span> Quick Actions</div></div>
              {[
                { icon:"📋", label:"Write Prescription",  sub:"Create for a patient",   path:"/doctor/prescriptions", col:"rgba(167,139,250,.12)", bdr:"rgba(167,139,250,.2)" },
                { icon:"👥", label:"View Patients",        sub:"Browse all records",      path:"/doctor/patients",      col:"rgba(52,211,153,.12)",  bdr:"rgba(52,211,153,.2)" },
                { icon:"📅", label:"Manage Appointments",  sub:"View full schedule",      path:"/doctor/appointments",  col:"rgba(56,182,255,.12)",  bdr:"rgba(56,182,255,.2)" },
              ].map(q => (
                <div key={q.label} className="dr-row" style={{cursor:"pointer"}} onClick={() => navigate(q.path)}>
                  <div style={{width:38,height:38,borderRadius:11,background:q.col,border:`1px solid ${q.bdr}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,flexShrink:0}}>
                    {q.icon}
                  </div>
                  <div>
                    <div className="dr-row-name">{q.label}</div>
                    <div className="dr-row-sub">{q.sub}</div>
                  </div>
                  <span style={{marginLeft:"auto",fontSize:14,color:"rgba(255,255,255,.2)"}}>→</span>
                </div>
              ))}
            </div>

            {/* Recent patients */}
            <div className="dr-card">
              <div className="dr-card-head">
                <div className="dr-card-title"><span>👥</span> Recent Patients</div>
                <span className="dr-card-action" onClick={() => navigate("/doctor/patients")}>All →</span>
              </div>
              {RECENT_PATIENTS.map(p => (
                <div className="dr-row" key={p.name}>
                  <div className={`dr-av ${p.avCls}`}>{p.name.split(" ").map(n=>n[0]).join("")}</div>
                  <div>
                    <div className="dr-row-name">{p.name}</div>
                    <div className="dr-row-sub">{p.condition} · Age {p.age}</div>
                  </div>
                  <div className="dr-row-right">
                    <div style={{fontSize:"11.5px",color:"rgba(255,255,255,.3)"}}>{p.lastVisit}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {toast && <div className={`dr-toast${toast.type === "err" ? " error" : ""}`}>{toast.msg}</div>}
    </div>
  );
}