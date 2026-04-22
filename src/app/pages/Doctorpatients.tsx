// ─── DoctorPatients.tsx ───────────────────────────────────────────────────────
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { DoctorSidebar, DOCTOR_STYLES } from "./DoctorSidebar";

interface Patient {
  id: number; name: string; initials: string; avCls: string;
  age: number; gender: string; condition: string; status: "Active"|"Monitoring"|"Recovered";
  lastVisit: string; phone: string; email: string; bloodType: string;
  allergies: string; notes: string;
}

const PATIENTS: Patient[] = [
  { id:1, name:"Sarah Johnson",   initials:"SJ", avCls:"a1", age:34, gender:"Female", condition:"Hypertension",      status:"Active",     lastVisit:"Apr 20, 2026", phone:"+1 555-0101", email:"sarah.j@email.com",    bloodType:"A+",  allergies:"Penicillin",    notes:"BP well-controlled on Lisinopril 10mg. Monthly check recommended." },
  { id:2, name:"Michael Chen",    initials:"MC", avCls:"a2", age:52, gender:"Male",   condition:"Diabetes Type 2",   status:"Monitoring", lastVisit:"Apr 19, 2026", phone:"+1 555-0102", email:"m.chen@email.com",      bloodType:"O+",  allergies:"None",          notes:"HbA1c improving. Continue Metformin 850mg twice daily." },
  { id:3, name:"Emily Williams",  initials:"EW", avCls:"a3", age:28, gender:"Female", condition:"Anxiety Disorder",  status:"Active",     lastVisit:"Apr 18, 2026", phone:"+1 555-0103", email:"emily.w@email.com",     bloodType:"B-",  allergies:"Sulfa drugs",   notes:"Responding well to CBT. Sertraline 50mg ongoing." },
  { id:4, name:"Robert Martinez", initials:"RM", avCls:"a4", age:61, gender:"Male",   condition:"Osteoarthritis",    status:"Monitoring", lastVisit:"Apr 15, 2026", phone:"+1 555-0104", email:"r.martinez@email.com",  bloodType:"AB+", allergies:"NSAIDs",        notes:"Knee pain managed with physiotherapy. Next X-ray in 3 months." },
  { id:5, name:"Aisha Khan",      initials:"AK", avCls:"a5", age:41, gender:"Female", condition:"Migraine",          status:"Active",     lastVisit:"Apr 12, 2026", phone:"+1 555-0105", email:"aisha.k@email.com",     bloodType:"O-",  allergies:"Aspirin",       notes:"Sumatriptan 50mg PRN. Keeping a headache diary." },
  { id:6, name:"James Okafor",    initials:"JO", avCls:"a1", age:47, gender:"Male",   condition:"Asthma",            status:"Recovered",  lastVisit:"Mar 30, 2026", phone:"+1 555-0106", email:"j.okafor@email.com",    bloodType:"A-",  allergies:"Latex",         notes:"Seasonal asthma well-controlled. Salbutamol inhaler PRN." },
  { id:7, name:"Priya Sharma",    initials:"PS", avCls:"a2", age:29, gender:"Female", condition:"Iron Deficiency",   status:"Recovered",  lastVisit:"Mar 25, 2026", phone:"+1 555-0107", email:"priya.s@email.com",     bloodType:"B+",  allergies:"None",          notes:"Ferritin back to normal. Diet counseling completed." },
];

const STATUS_COLORS: Record<string,string> = {
  Active:"green", Monitoring:"yellow", Recovered:"blue"
};

export default function DoctorPatients() {
  const navigate = useNavigate();
  const [search,   setSearch]   = useState("");
  const [filter,   setFilter]   = useState("All");
  const [selected, setSelected] = useState<Patient|null>(null);
  const [toast,    setToast]    = useState<string|null>(null);

  useEffect(() => {
    const id = "dr-styles";
    if (!document.getElementById(id)) {
      const s = document.createElement("style"); s.id = id; s.textContent = DOCTOR_STYLES;
      document.head.appendChild(s);
    }
    const obs = new IntersectionObserver(entries => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) (e.target as HTMLElement).style.animation = `cardIn .5s ${i * 0.07}s cubic-bezier(.34,1.2,.64,1) both`;
      });
    }, { threshold:0.08 });
    document.querySelectorAll(".dr-stat-card,.dr-card").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 2800); };

  const filtered = PATIENTS.filter(p => {
    const q = search.toLowerCase();
    return (p.name.toLowerCase().includes(q) || p.condition.toLowerCase().includes(q)) &&
           (filter === "All" || p.status === filter);
  });

  return (
    <div className="dr-root">
      <style>{DOCTOR_STYLES}</style>
      <div className="dr-grid"/>
      <div className="dr-orb dr-orb1"/><div className="dr-orb dr-orb2"/>
      <DoctorSidebar active="patients"/>

      <main className="dr-main">
        <div className="dr-topbar">
          <div>
            <div className="dr-topbar-title">Patients</div>
            <div className="dr-topbar-sub">{PATIENTS.length} total patients in your care</div>
          </div>
          <div className="dr-topbar-right">
            <div className="dr-date-badge">👥 All Records</div>
          </div>
        </div>

        {/* Stat row */}
        <div className="dr-stat-grid">
          {[
            { cls:"s1",icls:"c1",icon:"👥",num:String(PATIENTS.length),lbl:"Total Patients",trend:"All time",dir:"neu"},
            { cls:"s2",icls:"c2",icon:"🟢",num:String(PATIENTS.filter(p=>p.status==="Active").length),lbl:"Active",trend:"Need attention",dir:"up"},
            { cls:"s3",icls:"c3",icon:"👁️",num:String(PATIENTS.filter(p=>p.status==="Monitoring").length),lbl:"Monitoring",trend:"Ongoing",dir:"neu"},
            { cls:"s4",icls:"c4",icon:"✅",num:String(PATIENTS.filter(p=>p.status==="Recovered").length),lbl:"Recovered",trend:"Great progress",dir:"up"},
          ].map(s=>(
            <div className={`dr-stat-card ${s.cls}`} key={s.lbl}
              onClick={()=>setFilter(s.lbl==="Total Patients"?"All":s.lbl)}
              style={{cursor:"pointer"}}>
              <div className={`dr-stat-icon ${s.icls}`}>{s.icon}</div>
              <div className="dr-stat-num">{s.num}</div>
              <div className="dr-stat-lbl">{s.lbl}</div>
              <div className={`dr-stat-trend ${s.dir}`}>{s.trend}</div>
            </div>
          ))}
        </div>

        {/* Search + pills */}
        <div style={{display:"flex",gap:"12px",marginBottom:"24px",flexWrap:"wrap",alignItems:"center",animation:"fadeUp .45s .18s both"}}>
          <div className="dr-search-wrap">
            <span className="dr-search-icon">🔍</span>
            <input className="dr-search" placeholder="Search by name or condition…" value={search} onChange={e=>setSearch(e.target.value)}/>
          </div>
          <div style={{display:"flex",gap:"6px"}}>
            {["All","Active","Monitoring","Recovered"].map(f=>(
              <button key={f} style={{
                padding:"8px 16px", borderRadius:"20px", cursor:"pointer", fontSize:"12.5px", fontFamily:"'Sora',sans-serif", fontWeight:500, transition:"all .18s",
                border: filter===f ? "1.5px solid #38b6ff" : "1.5px solid rgba(255,255,255,.08)",
                background: filter===f ? "rgba(56,182,255,.12)" : "rgba(255,255,255,.03)",
                color: filter===f ? "#38b6ff" : "rgba(255,255,255,.5)"
              }} onClick={()=>setFilter(f)}>{f}</button>
            ))}
          </div>
          <div style={{marginLeft:"auto",fontSize:"12.5px",color:"rgba(255,255,255,.3)"}}>
            {filtered.length} patient{filtered.length!==1?"s":""}
          </div>
        </div>

        {/* Patient list */}
        <div className="dr-card">
          {filtered.length > 0 ? filtered.map((p,i) => (
            <div className="dr-row" key={p.id} style={{cursor:"pointer"}} onClick={()=>setSelected(p)}>
              <div className={`dr-av ${p.avCls}`}>{p.initials}</div>
              <div style={{flex:1}}>
                <div className="dr-row-name">{p.name}</div>
                <div className="dr-row-sub">{p.condition} · Age {p.age} · {p.gender}</div>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:"12px"}}>
                <span className={`dr-badge ${STATUS_COLORS[p.status]}`}>{p.status}</span>
                <div style={{textAlign:"right"}}>
                  <div style={{fontSize:"11.5px",color:"rgba(255,255,255,.4)"}}>Last visit</div>
                  <div style={{fontSize:"12px",color:"rgba(255,255,255,.6)",marginTop:"2px"}}>{p.lastVisit}</div>
                </div>
                <span style={{fontSize:14,color:"rgba(255,255,255,.2)"}}>→</span>
              </div>
            </div>
          )) : (
            <div className="dr-empty">
              <div className="dr-empty-icon">🔍</div>
              <div className="dr-empty-title">No patients found</div>
              <div className="dr-empty-sub">Try adjusting your search or filter</div>
            </div>
          )}
        </div>
      </main>

      {/* Patient detail modal */}
      {selected && (
        <div className="dr-overlay" onClick={()=>setSelected(null)}>
          <div className="dr-modal" onClick={e=>e.stopPropagation()}>
            <div className="dr-modal-header">
              <div className={`dr-av ${selected.avCls}`} style={{width:50,height:50,borderRadius:14,fontSize:18}}>{selected.initials}</div>
              <div>
                <div className="dr-modal-title">{selected.name}</div>
                <div className="dr-modal-sub">{selected.condition} · Age {selected.age}</div>
              </div>
              <span className={`dr-badge ${STATUS_COLORS[selected.status]}`} style={{marginLeft:"auto",marginRight:"8px"}}>{selected.status}</span>
              <button className="dr-modal-close" onClick={()=>setSelected(null)}>×</button>
            </div>
            <div className="dr-modal-body">
              {[
                ["Gender",    selected.gender],
                ["Date of Birth","—"],
                ["Blood Type",selected.bloodType],
                ["Phone",     selected.phone],
                ["Email",     selected.email],
                ["Last Visit",selected.lastVisit],
                ["Allergies", selected.allergies],
              ].map(([k,v])=>(
                <div key={k} style={{display:"flex",gap:"12px",padding:"10px 14px",borderRadius:"11px",background:"rgba(255,255,255,.03)",border:"1px solid rgba(255,255,255,.06)",marginBottom:"8px"}}>
                  <span style={{fontSize:"11px",color:"rgba(255,255,255,.35)",textTransform:"uppercase",letterSpacing:".6px",fontWeight:600,width:90,flexShrink:0,paddingTop:2}}>{k}</span>
                  <span style={{fontSize:"13.5px",color:"rgba(255,255,255,.8)"}}>{v}</span>
                </div>
              ))}
              <div style={{padding:"12px 14px",borderRadius:"11px",background:"rgba(56,182,255,.05)",border:"1px solid rgba(56,182,255,.12)",marginTop:4}}>
                <div style={{fontSize:"11px",color:"rgba(255,255,255,.35)",textTransform:"uppercase",letterSpacing:".6px",fontWeight:600,marginBottom:6}}>Clinical Notes</div>
                <div style={{fontSize:"13px",color:"rgba(255,255,255,.65)",lineHeight:1.65}}>{selected.notes}</div>
              </div>
            </div>
            <div className="dr-modal-footer">
              <button className="dr-modal-cancel" onClick={()=>setSelected(null)}>Close</button>
              <button className="dr-modal-confirm" onClick={()=>{setSelected(null);showToast(`📋 Opening prescription for ${selected.name}`);navigate("/doctor/prescriptions");}}>
                Write Prescription →
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="dr-toast">{toast}</div>}
    </div>
  );
}